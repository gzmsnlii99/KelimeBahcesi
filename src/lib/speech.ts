/** Türkçe seslendirme: önce ücretsiz Edge nöral TTS (/api/tts), yoksa Web Speech. */

let currentAudio: HTMLAudioElement | null = null;
let pendingAudioStop: (() => void) | null = null;
let speakToken = 0;
let neuralApiDisabled = import.meta.env.BASE_URL !== '/';
const urlCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();
const CACHE_LIMIT = 80;
const NEURAL_SPEAK_TIMEOUT_MS = 1200;

export type SpeechVoiceGender = 'female' | 'male';
export type SpeechAgeGroup = 'child' | 'teen' | 'young' | 'adult' | 'senior';

const FEMALE_NEURAL_VOICE = 'tr-TR-EmelNeural';
const MALE_NEURAL_VOICE = 'tr-TR-AhmetNeural';

interface VoiceProfile {
  voice: string;
  pitch?: string;
  rate: number;
  browserPitch: number;
  mmmRate: number;
}

/** Karakterin yaş grubu ve cinsiyetine göre en doğal konuşma ve "Mmm" ses profilini döndürür. */
function resolveVoiceProfile(
  gender: SpeechVoiceGender = 'female',
  ageGroup?: SpeechAgeGroup,
  customRate?: number,
): VoiceProfile {
  const voice = gender === 'male' ? MALE_NEURAL_VOICE : FEMALE_NEURAL_VOICE;
  const group = ageGroup ?? 'adult';

  if (group === 'child') {
    return gender === 'male'
      ? { voice, pitch: '+42%', rate: customRate ?? 0.92, browserPitch: 1.48, mmmRate: 1.38 }
      : { voice, pitch: '+24%', rate: customRate ?? 0.92, browserPitch: 1.38, mmmRate: 1.08 };
  }
  if (group === 'teen') {
    return gender === 'male'
      ? { voice, pitch: '+18%', rate: customRate ?? 0.89, browserPitch: 1.2, mmmRate: 1.15 }
      : { voice, pitch: '+10%', rate: customRate ?? 0.89, browserPitch: 1.15, mmmRate: 1.03 };
  }
  if (group === 'young') {
    return gender === 'male'
      ? { voice, pitch: '+6%', rate: customRate ?? 0.87, browserPitch: 1.05, mmmRate: 1.04 }
      : { voice, pitch: '+4%', rate: customRate ?? 0.87, browserPitch: 1.05, mmmRate: 1.0 };
  }
  if (group === 'senior') {
    return gender === 'male'
      ? { voice, pitch: '-12%', rate: customRate ?? 0.8, browserPitch: 0.82, mmmRate: 0.9 }
      : { voice, pitch: '-10%', rate: customRate ?? 0.8, browserPitch: 0.86, mmmRate: 0.9 };
  }
  return {
    voice,
    rate: customRate ?? 0.85,
    browserPitch: gender === 'male' ? 0.98 : 1.0,
    mmmRate: 1.0,
  };
}

function cacheKey(text: string, rate: number, voice: string, pitch = ''): string {
  return `${voice}|${pitch}|${rate.toFixed(2)}|${text.trim()}`;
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

function pickTurkishVoice(gender: SpeechVoiceGender = 'female'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  const tr = voices.filter((v) => v.lang.toLowerCase().startsWith('tr'));
  if (tr.length === 0) return null;
  if (gender === 'male') {
    const male = tr.find(
      (v) => MALE_VOICE.test(v.name) || MALE_VOICE.test(v.voiceURI),
    );
    if (male) return male;
    return tr.find((v) => !FEMALE_VOICE.test(v.name) && !FEMALE_VOICE.test(v.voiceURI)) ?? tr[0];
  }
  const female = tr.find(
    (v) => FEMALE_VOICE.test(v.name) || FEMALE_VOICE.test(v.voiceURI),
  );
  if (female) return female;
  return tr.find((v) => !MALE_VOICE.test(v.name) && !MALE_VOICE.test(v.voiceURI)) ?? null;
}

function speakBrowser(
  text: string,
  options: {
    volume?: number;
    rate?: number;
    pitch?: number;
    voiceGender?: SpeechVoiceGender;
  },
): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  const voice = pickTurkishVoice(options.voiceGender);
  if (!voice) return;
  stopAudio();
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'tr-TR';
  utter.rate = options.rate ?? 0.85;
  utter.pitch = options.pitch ?? 1.0;
  utter.volume = Math.max(0, Math.min(1, options.volume ?? 0.6));
  utter.voice = voice;
  window.speechSynthesis.speak(utter);
}

async function fetchNeuralUrl(
  text: string,
  rate: number,
  voice = FEMALE_NEURAL_VOICE,
  pitch?: string,
): Promise<string> {
  if (neuralApiDisabled) throw new Error('Statik yayında /api/tts yok');
  const key = cacheKey(text, rate, voice, pitch ?? '');
  const hit = urlCache.get(key);
  if (hit) return hit;

  const existing = inFlightCache.get(key);
  if (existing) return existing;

  const request = (async () => {
    const params = new URLSearchParams({
      text,
      rate: String(rate),
      voice,
      ...(pitch ? { pitch } : {}),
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

function fetchNeuralWithTimeout(
  text: string,
  rate: number,
  voice: string,
  pitch: string | undefined,
  timeoutMs: number,
): Promise<string> {
  const fetchPromise = fetchNeuralUrl(text, rate, voice, pitch);
  if (urlCache.has(cacheKey(text, rate, voice, pitch ?? ''))) return fetchPromise;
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
  options: {
    volume?: number;
    enabled?: boolean;
    rate?: number;
    voiceGender?: SpeechVoiceGender;
    voiceAge?: SpeechAgeGroup;
  } = {},
): Promise<void> {
  if (options.enabled === false) return;
  const trimmed = text.trim();
  if (!trimmed) return;

  const volume = options.volume ?? 0.6;
  const voiceGender = options.voiceGender ?? 'female';
  const profile = resolveVoiceProfile(voiceGender, options.voiceAge, options.rate);

  // Yeni cümle: önceki sesi anında kes, bekleyen istekleri geçersiz kıl.
  const token = ++speakToken;
  stopAudio();
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }

  try {
    const url = await fetchNeuralWithTimeout(
      trimmed,
      profile.rate,
      profile.voice,
      profile.pitch,
      NEURAL_SPEAK_TIMEOUT_MS,
    );
    if (token !== speakToken) return;
    await playUrl(url, volume, token);
  } catch {
    if (token !== speakToken) return;
    speakBrowser(trimmed, {
      volume,
      rate: profile.rate,
      pitch: profile.browserPitch,
      voiceGender,
    });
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
  options: {
    rate?: number;
    enabled?: boolean;
    voiceGender?: SpeechVoiceGender;
    voiceAge?: SpeechAgeGroup;
  } = {},
): void {
  if (options.enabled === false) return;
  const profile = resolveVoiceProfile(
    options.voiceGender ?? 'female',
    options.voiceAge,
    options.rate,
  );
  for (const t of texts) {
    const trimmed = t.trim();
    if (!trimmed) continue;
    void fetchNeuralUrl(trimmed, profile.rate, profile.voice, profile.pitch).catch(() => {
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

type MealSoundKind = 'eat' | 'drink' | 'mmm-female' | 'mmm-male';

let sharedMealCtx: AudioContext | null = null;
const mealBuffers: Partial<Record<MealSoundKind, AudioBuffer>> = {};
let mealLoadPromise: Promise<void> | null = null;
let stopActiveMealPlayback: (() => void) | null = null;

function getSharedAudioContext(): AudioContext | null {
  if (sharedMealCtx && sharedMealCtx.state !== 'closed') return sharedMealCtx;
  sharedMealCtx = openAudioContext();
  return sharedMealCtx;
}

function getMealSoundUrl(kind: MealSoundKind): string {
  return `${import.meta.env.BASE_URL}sounds/${kind}.mp3?v=3`;
}

/** Restoran oyunundaki yeme, içme ve keyifli "Mmm!" seslerini önceden yükler. */
export function preloadRestaurantSounds(): void {
  if (typeof window === 'undefined' || mealLoadPromise) return;
  const ctx = getSharedAudioContext();
  if (!ctx) return;

  const loadOne = async (kind: MealSoundKind) => {
    try {
      const res = await fetch(getMealSoundUrl(kind));
      if (!res.ok) return;
      const arr = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr);
      mealBuffers[kind] = decoded;
    } catch {
      // Yedek <audio> veya sentez kullanılacak
    }
  };

  mealLoadPromise = Promise.all([
    loadOne('eat'),
    loadOne('drink'),
    loadOne('mmm-female'),
    loadOne('mmm-male'),
  ]).then(() => undefined);
}

/** Çalmakta olan restoran yeme/içme efektini durdurur. */
export function stopMealAudio(): void {
  stopActiveMealPlayback?.();
  stopActiveMealPlayback = null;
}

/**
 * Gerçek yemek yeme (eat.mp3 ilk ~2.15 sn temiz çiğneme), tek içecek içme (drink.mp3)
 * ve karaktere uygun yaş/cinsiyet "Mmm!" beğenme sesini ardışık çalar.
 * Toplam tahmini süreyi (ms) döndürür.
 */
export function playRestaurantMealAudio(
  volume = 0.7,
  gender: SpeechVoiceGender = 'female',
  ageGroup?: SpeechAgeGroup,
): number {
  stopMealAudio();
  const vol = Math.max(0.25, Math.min(1, volume));
  const ctx = getSharedAudioContext();
  const mmmKind: MealSoundKind = gender === 'male' ? 'mmm-male' : 'mmm-female';
  const profile = resolveVoiceProfile(gender, ageGroup);

  if (ctx && mealBuffers.eat && mealBuffers.drink) {
    try {
      if (ctx.state === 'suspended') void ctx.resume();
      const now = ctx.currentTime;
      const eatDur = Math.min(2.15, mealBuffers.eat.duration);
      const drinkDur = mealBuffers.drink.duration;
      const mmmBuf = mealBuffers[mmmKind];
      const mmmDur = mmmBuf ? mmmBuf.duration / profile.mmmRate : 0;
      const gap = 0.08;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(Math.min(1.4, vol * 1.35), now);
      gain.connect(ctx.destination);

      const sources: AudioBufferSourceNode[] = [];
      const eatAt = 0.02;
      const drinkAt = eatAt + eatDur + gap;
      const mmmAt = drinkAt + drinkDur + gap;

      // Yemek çiğneme kesitini sonda yumuşak sönümleyerek çal
      const eatGain = ctx.createGain();
      eatGain.gain.setValueAtTime(1, now + eatAt);
      eatGain.gain.setValueAtTime(1, now + eatAt + Math.max(0.1, eatDur - 0.18));
      eatGain.gain.linearRampToValueAtTime(0.0001, now + eatAt + eatDur);
      eatGain.connect(gain);

      const eatSrc = ctx.createBufferSource();
      eatSrc.buffer = mealBuffers.eat;
      eatSrc.connect(eatGain);
      eatSrc.start(now + eatAt, 0, eatDur);
      sources.push(eatSrc);

      // Tek içecek içme sesi
      const drinkSrc = ctx.createBufferSource();
      drinkSrc.buffer = mealBuffers.drink;
      drinkSrc.connect(gain);
      drinkSrc.start(now + drinkAt);
      sources.push(drinkSrc);

      // Yaşa ve cinsiyete göre ayarlı doğal "Mmm!" sesi
      if (mmmBuf) {
        const mmmSrc = ctx.createBufferSource();
        mmmSrc.buffer = mmmBuf;
        mmmSrc.playbackRate.value = profile.mmmRate;
        mmmSrc.connect(gain);
        mmmSrc.start(now + mmmAt);
        sources.push(mmmSrc);
      }

      stopActiveMealPlayback = () => {
        sources.forEach((src) => {
          try {
            src.stop();
          } catch {
            /* yoksay */
          }
        });
        try {
          eatGain.disconnect();
          gain.disconnect();
        } catch {
          /* yoksay */
        }
      };

      const totalSec = mmmBuf ? mmmAt + mmmDur : drinkAt + drinkDur;
      return Math.round(totalSec * 1000);
    } catch {
      // <audio> yedeğine düş
    }
  }

  // Ön yükleme tamamlanmadıysa HTML5 <audio> ile ardışık çal
  try {
    preloadRestaurantSounds();
    const eatAudio = new Audio(getMealSoundUrl('eat'));
    const drinkAudio = new Audio(getMealSoundUrl('drink'));
    const mmmAudio = new Audio(getMealSoundUrl(mmmKind));
    eatAudio.volume = vol;
    drinkAudio.volume = vol;
    mmmAudio.volume = vol;
    mmmAudio.playbackRate = profile.mmmRate;
    drinkAudio.load();
    mmmAudio.load();

    let cancelled = false;
    let fallbackDrinkTimer: number | null = null;
    let fallbackMmmTimer: number | null = null;

    const startMmm = () => {
      if (cancelled) return;
      if (fallbackMmmTimer !== null) {
        window.clearTimeout(fallbackMmmTimer);
        fallbackMmmTimer = null;
      }
      void mmmAudio.play().catch(() => {
        /* yoksay */
      });
    };

    const startDrink = () => {
      if (cancelled) return;
      if (fallbackDrinkTimer !== null) {
        window.clearTimeout(fallbackDrinkTimer);
        fallbackDrinkTimer = null;
      }
      eatAudio.pause();
      drinkAudio.onended = startMmm;
      fallbackMmmTimer = window.setTimeout(startMmm, 2100);
      void drinkAudio.play().catch(() => {
        /* yoksay */
      });
    };

    eatAudio.onended = startDrink;
    fallbackDrinkTimer = window.setTimeout(startDrink, 2200);

    stopActiveMealPlayback = () => {
      cancelled = true;
      if (fallbackDrinkTimer !== null) window.clearTimeout(fallbackDrinkTimer);
      if (fallbackMmmTimer !== null) window.clearTimeout(fallbackMmmTimer);
      eatAudio.onended = null;
      drinkAudio.onended = null;
      eatAudio.pause();
      drinkAudio.pause();
      mmmAudio.pause();
    };

    void eatAudio.play().catch(() => {
      if (!cancelled) playEatingSound(vol);
    });
    return 5200;
  } catch {
    playEatingSound(vol);
    return 2300;
  }
}

/**
 * Restoran oyununda yedek olarak yemek yeme (çiğneme/kıtırtı) + içecek içme (hüpürdetme/lıkır lıkır)
 * seslerini Web Audio ile üretir.
 */
export function playEatingSound(volume = 0.7): void {
  try {
    const ctx = openAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();
    const now = ctx.currentTime;
    const vol = Math.max(0.1, Math.min(1, volume));

    // 1) YEMEK YEME SESİ (0.00 – 1.12 sn): 4 belirgin kıtırtılı çiğneme ısırığı ("ham-kıtır")
    const crunchLen = Math.floor(ctx.sampleRate * 0.12);
    const crunchBuf = ctx.createBuffer(1, crunchLen, ctx.sampleRate);
    const crunchData = crunchBuf.getChannelData(0);
    for (let i = 0; i < crunchLen; i += 1) {
      const env = Math.pow(1 - i / crunchLen, 0.7);
      // Kıtır tanecikli doku
      const grain = i % 24 < 6 ? 1 : 0.45;
      crunchData[i] = (Math.random() * 2 - 1) * env * grain;
    }

    const biteOffsets = [0.02, 0.3, 0.58, 0.86];
    biteOffsets.forEach((offset, idx) => {
      const start = now + offset;
      const noise = ctx.createBufferSource();
      noise.buffer = crunchBuf;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(950 + idx * 110, start);
      bandpass.frequency.exponentialRampToValueAtTime(620, start + 0.11);
      bandpass.Q.value = 1.2;

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0002, start);
      nGain.gain.linearRampToValueAtTime(vol * 0.48, start + 0.015);
      nGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);

      noise.connect(bandpass);
      bandpass.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(start);

      // Ağız kapama / çiğneme "ham" rezonansı
      const chewOsc = ctx.createOscillator();
      const chewFilter = ctx.createBiquadFilter();
      const chewGain = ctx.createGain();
      chewOsc.type = 'triangle';
      chewOsc.frequency.setValueAtTime(175 + idx * 14, start);
      chewOsc.frequency.exponentialRampToValueAtTime(280 + idx * 12, start + 0.055);
      chewOsc.frequency.exponentialRampToValueAtTime(145, start + 0.15);

      chewFilter.type = 'lowpass';
      chewFilter.frequency.setValueAtTime(750, start);

      chewGain.gain.setValueAtTime(0.0001, start);
      chewGain.gain.exponentialRampToValueAtTime(vol * 0.3, start + 0.02);
      chewGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

      chewOsc.connect(chewFilter);
      chewFilter.connect(chewGain);
      chewGain.connect(ctx.destination);
      chewOsc.start(start);
      chewOsc.stop(start + 0.17);
    });

    // 2) İÇECEK İÇME SESİ (1.20 – 2.22 sn): Pipetle çekme ("hüüp") + 2 yudum ("lıkır lıkır")
    const sipStart = now + 1.2;
    const slurpLen = Math.floor(ctx.sampleRate * 0.44);
    const slurpBuf = ctx.createBuffer(1, slurpLen, ctx.sampleRate);
    const slurpData = slurpBuf.getChannelData(0);
    for (let i = 0; i < slurpLen; i += 1) {
      const t = i / ctx.sampleRate;
      const flutter = 0.55 + 0.45 * Math.sin(2 * Math.PI * 24 * t);
      const fade = Math.min(1, t / 0.04) * Math.min(1, (0.44 - t) / 0.08);
      slurpData[i] = (Math.random() * 2 - 1) * flutter * fade;
    }

    const slurpSrc = ctx.createBufferSource();
    slurpSrc.buffer = slurpBuf;
    const slurpFilter = ctx.createBiquadFilter();
    slurpFilter.type = 'bandpass';
    slurpFilter.Q.value = 3.2;
    slurpFilter.frequency.setValueAtTime(850, sipStart);
    slurpFilter.frequency.exponentialRampToValueAtTime(2200, sipStart + 0.24);
    slurpFilter.frequency.exponentialRampToValueAtTime(1350, sipStart + 0.43);

    const slurpGain = ctx.createGain();
    slurpGain.gain.setValueAtTime(Math.max(0.0002, vol * 0.42), sipStart);
    slurpGain.gain.exponentialRampToValueAtTime(0.0001, sipStart + 0.44);

    slurpSrc.connect(slurpFilter);
    slurpFilter.connect(slurpGain);
    slurpGain.connect(ctx.destination);
    slurpSrc.start(sipStart);

    // İki belirgin yudum ("lıkır — lıkır")
    [
      { offset: 1.66, fStart: 250, fPeak: 640, dur: 0.18 },
      { offset: 1.9, fStart: 280, fPeak: 720, dur: 0.2 },
    ].forEach(({ offset, fStart, fPeak, dur }) => {
      const gStart = now + offset;
      const gOsc = ctx.createOscillator();
      const gGain = ctx.createGain();
      gOsc.type = 'sine';
      gOsc.frequency.setValueAtTime(fStart, gStart);
      gOsc.frequency.exponentialRampToValueAtTime(fPeak, gStart + dur * 0.72);
      gOsc.frequency.exponentialRampToValueAtTime(fStart * 1.15, gStart + dur);

      gGain.gain.setValueAtTime(0.0001, gStart);
      gGain.gain.exponentialRampToValueAtTime(vol * 0.34, gStart + 0.035);
      gGain.gain.exponentialRampToValueAtTime(0.0001, gStart + dur);

      gOsc.connect(gGain);
      gGain.connect(ctx.destination);
      gOsc.start(gStart);
      gOsc.stop(gStart + dur + 0.02);
    });

    window.setTimeout(() => void ctx.close(), 2700);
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
