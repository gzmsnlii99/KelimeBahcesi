/** Türkçe seslendirme: önce ücretsiz Edge nöral TTS (/api/tts), yoksa Web Speech. */

let currentAudio: HTMLAudioElement | null = null;
let pendingAudioStop: (() => void) | null = null;
let speakToken = 0;
let neuralApiDisabled = import.meta.env.BASE_URL !== '/';
const urlCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();
const CACHE_LIMIT = 80;
const NEURAL_SPEAK_TIMEOUT_MS = 1200;

function cacheKey(text: string, rate: number): string {
  return `${rate.toFixed(2)}|${text.trim()}`;
}

function rememberUrl(key: string, url: string): void {
  if (urlCache.has(key)) {
    URL.revokeObjectURL(urlCache.get(key)!);
  }
  urlCache.set(key, url);
  while (urlCache.size > CACHE_LIMIT) {
    const oldest = urlCache.keys().next().value;
    if (!oldest) break;
    const oldUrl = urlCache.get(oldest);
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    urlCache.delete(oldest);
  }
}

/** Kadın sesi tercih et — yedek tarayıcı sesi asla erkek ses olmasın. */
const FEMALE_VOICE = /emel|filiz|yelda|seda|zeynep|female|kadın|google|neural|natural|online/i;
const MALE_VOICE = /tolga|ahmet|mehmet|murat|erkek|male|adam/i;

function pickTurkishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  const tr = voices.filter((v) => v.lang.toLowerCase().startsWith('tr'));
  if (tr.length === 0) return null;
  const female = tr.find(
    (v) => FEMALE_VOICE.test(v.name) || FEMALE_VOICE.test(v.voiceURI),
  );
  if (female) return female;
  return tr.find((v) => !MALE_VOICE.test(v.name) && !MALE_VOICE.test(v.voiceURI)) ?? null;
}

function speakBrowser(
  text: string,
  options: { volume?: number; rate?: number },
): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  const voice = pickTurkishVoice();
  // Uygun kadın ses yoksa hiç konuşma (erkek ses / yabancı ses çıkmasın).
  if (!voice) return;
  stopAudio();
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'tr-TR';
  utter.rate = options.rate ?? 0.85;
  utter.volume = Math.max(0, Math.min(1, options.volume ?? 0.6));
  utter.voice = voice;
  window.speechSynthesis.speak(utter);
}

async function fetchNeuralUrl(text: string, rate: number): Promise<string> {
  if (neuralApiDisabled) throw new Error('Statik yayında /api/tts yok');
  const key = cacheKey(text, rate);
  const hit = urlCache.get(key);
  if (hit) return hit;

  const existing = inFlightCache.get(key);
  if (existing) return existing;

  const request = (async () => {
    const params = new URLSearchParams({
      text,
      rate: String(rate),
      voice: 'tr-TR-EmelNeural',
    });
    const res = await fetch(`/api/tts?${params.toString()}`);
    if (!res.ok) {
      if (res.status === 404) neuralApiDisabled = true;
      throw new Error(`TTS ${res.status}`);
    }
    const blob = await res.blob();
    if (!blob.size) throw new Error('Boş ses');
    const url = URL.createObjectURL(blob);
    rememberUrl(key, url);
    return url;
  })().finally(() => {
    inFlightCache.delete(key);
  });

  inFlightCache.set(key, request);
  return request;
}

function fetchNeuralWithTimeout(text: string, rate: number, timeoutMs: number): Promise<string> {
  const fetchPromise = fetchNeuralUrl(text, rate);
  if (urlCache.has(cacheKey(text, rate))) return fetchPromise;
  return new Promise<string>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error('TTS timeout'));
    }, timeoutMs);
    fetchPromise.then(
      (url) => {
        window.clearTimeout(timer);
        resolve(url);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function stopAudio(): void {
  const stop = pendingAudioStop;
  pendingAudioStop = null;
  if (!currentAudio) {
    stop?.();
    return;
  }
  const audio = currentAudio;
  currentAudio = null;
  audio.onended = null;
  audio.onerror = null;
  audio.pause();
  audio.src = '';
  stop?.();
}

function playUrl(url: string, volume: number, token: number): Promise<void> {
  return new Promise((resolve, reject) => {
    // Daha yeni bir konuşma isteği geldiyse bu sesi çalma.
    if (token !== speakToken) {
      resolve();
      return;
    }
    stopAudio();
    const audio = new Audio(url);
    currentAudio = audio;
    let settled = false;
    let onStop = () => {};
    const settle = (finish: () => void) => {
      if (settled) return;
      settled = true;
      if (pendingAudioStop === onStop) pendingAudioStop = null;
      finish();
    };
    // Yeni bir konuşma bu sesi kesse bile bekleyen söz çözülsün.
    onStop = () => settle(resolve);
    pendingAudioStop = onStop;
    audio.volume = Math.max(0, Math.min(1, volume));
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      settle(resolve);
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      settle(() => reject(new Error('Audio play failed')));
    };
    void audio.play().catch((err) => {
      if (currentAudio === audio) currentAudio = null;
      settle(() => reject(err));
    });
  });
}

export async function speak(
  text: string,
  options: { volume?: number; enabled?: boolean; rate?: number } = {},
): Promise<void> {
  if (options.enabled === false) return;
  const trimmed = text.trim();
  if (!trimmed) return;

  const volume = options.volume ?? 0.6;
  const rate = options.rate ?? 0.85;

  // Yeni cümle: önceki sesi anında kes, bekleyen istekleri geçersiz kıl.
  const token = ++speakToken;
  stopAudio();
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }

  try {
    const url = await fetchNeuralWithTimeout(trimmed, rate, NEURAL_SPEAK_TIMEOUT_MS);
    if (token !== speakToken) return;
    await playUrl(url, volume, token);
  } catch {
    if (token !== speakToken) return;
    speakBrowser(trimmed, { volume, rate });
  }
}

export function stopSpeaking(): void {
  speakToken += 1;
  stopAudio();
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/** Sesleri önceden yükle (etkinlik kartları için). */
export function prefetchSpeech(
  texts: string[],
  options: { rate?: number; enabled?: boolean } = {},
): void {
  if (options.enabled === false) return;
  const rate = options.rate ?? 0.85;
  for (const t of texts) {
    const trimmed = t.trim();
    if (!trimmed) continue;
    void fetchNeuralUrl(trimmed, rate).catch(() => {
      /* sessizce yoksay */
    });
  }
}

export type SpeechAlternativeLike = {
  transcript: string;
  confidence?: number;
};

export type SpeechResultLike = {
  isFinal: boolean;
  length?: number;
  [index: number]: SpeechAlternativeLike | undefined;
};

export type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<SpeechResultLike>;
};

export type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string; message?: string }) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
};

type RecognitionCtor = new () => SpeechRecognitionLike;

export function getSpeechRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as Window & {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

/** Türkçe karakter / büyük-küçük harf normalize. */
export function normalizeTr(text: string): string {
  return text
    .trim()
    .toLocaleLowerCase('tr-TR')
    .normalize('NFC')
    .replace(/\s+/g, ' ');
}

/** Noktalama ve fazla boşlukları temizle (tanıma çıktısı sık sık "elma." gibi gelir). */
export function normalizeSpoken(text: string): string {
  return normalizeTr(text)
    .replace(/[.,!?;:"'“”‘’()[\]{}…\-–—/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Yaygın Türkçe çekim ekleri — çocuk "elmayı/elmalar" dese de kökü yakalayalım. */
const TR_SUFFIXES = [
  'larından', 'lerinden', 'larını', 'lerini', 'larının', 'lerinin',
  'larında', 'lerinde', 'lardan', 'lerden', 'larla', 'lerle',
  'ları', 'leri', 'lar', 'ler',
  'nın', 'nin', 'nun', 'nün', 'ını', 'ini', 'unu', 'ünü',
  'sını', 'sini', 'suyu', 'süyü',
  'dan', 'den', 'tan', 'ten', 'da', 'de', 'ta', 'te',
  'yı', 'yi', 'yu', 'yü', 'ya', 'ye',
  'ın', 'in', 'un', 'ün', 'ı', 'i', 'u', 'ü', 'a', 'e',
].sort((a, b) => b.length - a.length);

function stemTr(word: string): string {
  if (word.length <= 4) return word;
  for (const suffix of TR_SUFFIXES) {
    // Kök en az 2 harf kalsın: "atlar" → "at", "sütler" → "süt".
    if (word.endsWith(suffix) && word.length - suffix.length >= 2) {
      return word.slice(0, word.length - suffix.length);
    }
  }
  return word;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function closeEnough(a: string, b: string): boolean {
  if (!a || !b) return false;
  if (a === b) return true;
  const shortest = Math.min(a.length, b.length);
  if (shortest >= 3 && (a.includes(b) || b.includes(a))) return true;
  const distance = levenshtein(a, b);
  if (shortest <= 4) return distance <= 1;
  if (shortest <= 7) return distance <= 2;
  return distance <= 3;
}

/**
 * Çocuğun söylediği cümle hedef kelimeyle eşleşiyor mu?
 * "Bu bir elma", "elmayı", "elmalar" gibi farklı söyleyişleri tolere eder.
 */
export function spokenMatches(heard: string, target: string): boolean {
  const said = normalizeSpoken(heard);
  const want = normalizeSpoken(target);
  if (!said || !want) return false;

  const wantStem = stemTr(want);
  const tokens = said.split(' ').filter(Boolean);
  const chunks = [...tokens];
  for (let i = 0; i < tokens.length - 1; i += 1) {
    chunks.push(`${tokens[i]} ${tokens[i + 1]}`);
  }

  return chunks.some((chunk) => {
    const candidate = chunk.trim();
    if (!candidate) return false;
    const candidateStem = stemTr(candidate);
    return (
      closeEnough(candidate, want) ||
      closeEnough(candidate, wantStem) ||
      closeEnough(candidateStem, want) ||
      closeEnough(candidateStem, wantStem)
    );
  });
}

/** Çocuğun söylediği cümle kabul edilen hedeflerden biriyle eşleşiyor mu? */
export function spokenMatchesAny(heard: string, targets: readonly string[]): boolean {
  return targets.some((target) => spokenMatches(heard, target));
}

/** Geriye dönük uyumluluk için eski ad. */
export function fuzzyMatchWord(heard: string, target: string): boolean {
  return spokenMatches(heard, target);
}

function openAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return Ctx ? new Ctx() : null;
}

export function playSoftTone(
  kind: 'click' | 'success' | 'gentle',
  volume = 0.6,
): void {
  try {
    const ctx = openAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = Math.max(0, Math.min(1, volume));

    /** Tek bir yumuşak ton üret (attack + üstel sönüm). */
    const tone = (
      type: OscillatorType,
      freq: number,
      level: number,
      duration: number,
      glideTo?: number,
      detune = 0,
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.detune.value = detune;
      osc.frequency.setValueAtTime(freq, now);
      if (glideTo) {
        osc.frequency.exponentialRampToValueAtTime(glideTo, now + duration * 0.85);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
      return osc;
    };

    if (kind === 'click') {
      tone('sine', 520, vol * 0.15, 0.08);
      window.setTimeout(() => void ctx.close(), 400);
    } else if (kind === 'success') {
      tone('sine', 660, vol * 0.15, 0.22);
      tone('sine', 990, vol * 0.09, 0.18, 1040);
      window.setTimeout(() => void ctx.close(), 500);
    } else {
      // Yanlış cevap: iki katmanlı, alçalan "buzz" — dikkat çekici ama kulak tırmalamıyor.
      const loud = vol * 0.26;
      tone('square', 415, loud, 0.38, 300);
      tone('sine', 208, loud * 0.75, 0.44, 150, 8);
      window.setTimeout(() => void ctx.close(), 600);
    }
  } catch {
    // Ses yoksa sessizce yoksay
  }
}

/** Doğru yiyecek eşleşmesinde kısa, neşeli kutlama sesi (~0.55 sn). */
export function playApplause(volume = 0.6): void {
  try {
    const ctx = openAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = Math.max(0, Math.min(1, volume));

    const playNote = (
      freq: number,
      startOffset: number,
      duration: number,
      amp: number,
      type: OscillatorType = 'triangle',
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + startOffset;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, amp), start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    const steps = [
      { freq: 523.25, offset: 0.0, duration: 0.14, level: 0.13 },
      { freq: 659.25, offset: 0.07, duration: 0.14, level: 0.14 },
      { freq: 783.99, offset: 0.14, duration: 0.16, level: 0.15 },
      { freq: 1046.5, offset: 0.21, duration: 0.32, level: 0.17 },
    ];
    for (const s of steps) {
      playNote(s.freq, s.offset, s.duration, vol * s.level, 'triangle');
    }
    // Son notada hafif parlak akor tınısı
    playNote(1567.98, 0.22, 0.24, vol * 0.05, 'sine');

    window.setTimeout(() => void ctx.close(), 700);
  } catch {
    // Ses yoksa sessizce yoksay
  }
}

/** Restoran oyununda yeme & içme efekti için neşeli çiğneme ve yudum sesi (~1.3 sn). */
export function playEatingSound(volume = 0.65): void {
  try {
    const ctx = openAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = Math.max(0, Math.min(1, volume));

    // Kısa gürültü tamponu ile 3 ritmik "kıtır-nyam" ısırığı
    const crunchLen = Math.floor(ctx.sampleRate * 0.075);
    const buffer = ctx.createBuffer(1, crunchLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < crunchLen; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / crunchLen);
    }

    const biteTimes = [0.02, 0.27, 0.52];
    biteTimes.forEach((offset, idx) => {
      const start = now + offset;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1050 + idx * 140, start);
      filter.Q.value = 1.6;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(Math.max(0.0002, vol * 0.28), start);
      nGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.075);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(start);

      // Yumuşak "nyam" tonu
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220 + idx * 25, start);
      osc.frequency.exponentialRampToValueAtTime(340 + idx * 25, start + 0.08);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.2), start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.11);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.12);
    });

    // İçecek yudumlama ("hüp" + neşeli nota)
    const sipStart = now + 0.8;
    const sipOsc = ctx.createOscillator();
    const sipGain = ctx.createGain();
    sipOsc.type = 'sine';
    sipOsc.frequency.setValueAtTime(360, sipStart);
    sipOsc.frequency.exponentialRampToValueAtTime(760, sipStart + 0.18);
    sipGain.gain.setValueAtTime(0.0001, sipStart);
    sipGain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.16), sipStart + 0.03);
    sipGain.gain.exponentialRampToValueAtTime(0.0001, sipStart + 0.22);
    sipOsc.connect(sipGain);
    sipGain.connect(ctx.destination);
    sipOsc.start(sipStart);
    sipOsc.stop(sipStart + 0.24);

    // Mutlu bitiş parıltısı
    [
      { freq: 659.25, offset: 1.0, dur: 0.14 },
      { freq: 987.77, offset: 1.09, dur: 0.22 },
    ].forEach(({ freq, offset, dur }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + offset);
      g.gain.setValueAtTime(0.0001, now + offset);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.14), now + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });

    window.setTimeout(() => void ctx.close(), 1500);
  } catch {
    // Ses yoksa sessizce yoksay
  }
}

/** Yanlış sipariş geldiğinde kısa, komik hoşnutsuzluk sesi. */
export function playAngrySound(volume = 0.6): void {
  try {
    const ctx = openAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = Math.max(0, Math.min(1, volume));

    [
      { start: 0, f1: 270, f2: 185, dur: 0.18 },
      { start: 0.17, f1: 220, f2: 125, dur: 0.28 },
    ].forEach(({ start, f1, f2, dur }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 650;
      osc.frequency.setValueAtTime(f1, now + start);
      osc.frequency.exponentialRampToValueAtTime(f2, now + start + dur);
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.16), now + start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    });

    window.setTimeout(() => void ctx.close(), 700);
  } catch {
    // Ses yoksa sessizce yoksay
  }
}
