import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ActivityChrome } from '../components/ActivityChrome';
import { BigButton } from '../components/BigButton';
import { GrowthPop } from '../components/GrowthPop';
import { PlayScene } from '../components/PlayScene';
import { SoftPetals } from '../components/SoftPetals';
import { WordArt } from '../components/WordArt';
import {
  getSpeechRecognitionCtor,
  isSpeechRecognitionSupported,
  spokenMatches,
  stopSpeaking,
  type SpeechRecognitionEventLike,
  type SpeechRecognitionLike,
} from '../lib/speech';
import { useActivitySession } from '../hooks/useActivitySession';

/** Tarayıcının tanıma hatalarını çocuğa/danışana anlaşılır Türkçeyle anlat. */
function describeSpeechError(code: string): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Mikrofon izni kapalı. Adres çubuğundaki mikrofon simgesinden izin verip tekrar dene.';
    case 'audio-capture':
      return 'Mikrofon bulunamadı. Cihazda mikrofon bağlı mı kontrol et.';
    case 'network':
      return 'Konuşma tanıma internet istiyor. Bağlantıyı kontrol edip tekrar dene.';
    case 'no-speech':
      return 'Seni duyamadım. Mikrofona biraz yaklaşıp tekrar söyle.';
    case 'language-not-supported':
      return 'Tarayıcı Türkçe konuşmayı tanımıyor. Terapist butonuyla devam edebilirsin.';
    case 'aborted':
      return '';
    default:
      return 'Konuşma tanınamadı. Tekrar deneyelim.';
  }
}

export function Say() {
  const navigate = useNavigate();
  const session = useActivitySession('say');
  const {
    current,
    profile,
    feedback,
    locked,
    hint,
    setHint,
    markCorrect,
    markGentle,
    settings,
    speakWord,
  } = session;

  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [autoFailed, setAutoFailed] = useState(false);
  const [statusNote, setStatusNote] = useState('');
  const [playbackUrl, setPlaybackUrl] = useState<string | null>(null);
  const [showGrowth, setShowGrowth] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  /** Bu deneme sonuçlandı mı? (geç/çift gelen olayları yoksay) */
  const handledRef = useRef(true);
  const finalTextsRef = useRef<string[]>([]);
  const lastInterimRef = useRef('');
  const listenTimeoutRef = useRef<number | null>(null);

  const autoSupported = isSpeechRecognitionSupported();

  const cleanupRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    mediaRecorderRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (playbackUrl) {
      URL.revokeObjectURL(playbackUrl);
      setPlaybackUrl(null);
    }
  }, [playbackUrl]);

  const clearListenTimer = useCallback(() => {
    if (listenTimeoutRef.current !== null) {
      window.clearTimeout(listenTimeoutRef.current);
      listenTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    setHeard('');
    setAutoFailed(false);
    setStatusNote('');
    setListening(false);
    setShowGrowth(false);
    handledRef.current = true;
    finalTextsRef.current = [];
    lastInterimRef.current = '';
    clearListenTimer();
    recognitionRef.current?.abort();
    if (playbackUrl) {
      URL.revokeObjectURL(playbackUrl);
      setPlaybackUrl(null);
    }
    if (current) {
      const t = window.setTimeout(() => speakWord('Bu ne? Söyle!'), 200);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  useEffect(
    () => () => {
      handledRef.current = true;
      clearListenTimer();
      recognitionRef.current?.abort();
      recognitionRef.current = null;
    },
    [clearListenTimer],
  );

  useEffect(() => () => cleanupRecording(), [cleanupRecording]);

  const startRecordingOptional = async () => {
    if (!settings.playbackOwnVoice) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const rec = new MediaRecorder(stream);
      mediaRecorderRef.current = rec;
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (playbackUrl) URL.revokeObjectURL(playbackUrl);
        setPlaybackUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.start();
    } catch {
      // Mikrofon yoksa sessizce devam
    }
  };

  const stopRecordingOptional = () => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  const succeed = () => {
    if (!current) return;
    setShowGrowth(true);
    markCorrect(current);
  };

  /** Duyulan tüm adayları değerlendir, olumlu/olumsuz tek seferde bitir. */
  const settleListening = (phrases: string[]) => {
    if (handledRef.current) return;
    handledRef.current = true;
    stopRecordingOptional();
    clearListenTimer();
    setListening(false);
    try {
      recognitionRef.current?.abort();
    } catch {
      /* zaten bitmiş olabilir */
    }

    const candidates = Array.from(
      new Set(
        [...phrases, lastInterimRef.current]
          .map((p) => p.trim())
          .filter(Boolean),
      ),
    );

    const matched = current
      ? candidates.find((t) => spokenMatches(t, current.text))
      : undefined;

    // Eşleşen söyleyişi göster (ilk seçenek yanlış olabilir).
    const shown = matched ?? candidates[0];
    if (shown) setHeard(shown);

    if (matched) {
      setStatusNote('');
      succeed();
      return;
    }

    setAutoFailed(true);
    markGentle();
    setStatusNote(
      candidates.length
        ? 'Seni tam duyamadım. Biraz daha yüksek sesle tekrar söyle.'
        : 'Sesini duyamadım. Mikrofona yakın konuşup tekrar dene.',
    );
  };

  const startListen = async () => {
    if (locked || listening || !current) return;
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setHint('Mikrofon tanınamadı — terapist butonlarını kullan.');
      setStatusNote('Bu tarayıcı konuşmayı tanıyamıyor. Terapist butonuyla devam edebilirsin.');
      setAutoFailed(true);
      return;
    }

    // Varsa önceki dinlemeyi kapat, sesli ipucunu kes (mikrofon onu duymasın).
    handledRef.current = true;
    clearListenTimer();
    try {
      recognitionRef.current?.abort();
    } catch {
      /* yoksay */
    }
    stopSpeaking();

    handledRef.current = false;
    finalTextsRef.current = [];
    lastInterimRef.current = '';
    setHeard('');
    setAutoFailed(false);
    setStatusNote('');

    await startRecordingOptional();

    let rec: SpeechRecognitionLike;
    try {
      rec = new Ctor();
    } catch {
      setAutoFailed(true);
      setStatusNote('Mikrofon başlatılamadı. Sayfayı yenileyip tekrar dene.');
      return;
    }

    recognitionRef.current = rec;
    rec.lang = 'tr-TR';
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 5;

    setListening(true);
    setHint('Dinliyorum…');

    rec.onstart = () => {
      setHint('Dinliyorum…');
    };

    rec.onresult = (event: SpeechRecognitionEventLike) => {
      if (handledRef.current) return;
      const finals: string[] = [];
      let interim = '';

      const results = event.results;
      for (let i = 0; i < results.length; i += 1) {
        const result = results[i];
        if (!result) continue;
        const count = typeof result.length === 'number' ? result.length : 1;
        for (let j = 0; j < count; j += 1) {
          const text = result[j]?.transcript?.trim();
          if (!text) continue;
          if (result.isFinal) {
            finals.push(text);
          } else if (j === 0) {
            interim = interim ? `${interim} ${text}` : text;
          }
        }
      }

      if (interim) {
        lastInterimRef.current = interim;
        if (!finalTextsRef.current.length) setHeard(interim);
      }

      if (finals.length) {
        finalTextsRef.current = Array.from(
          new Set([...finalTextsRef.current, ...finals]),
        );
        setHeard(finalTextsRef.current[0]);
        // Kesin sonuç hedefe uyuyorsa beklemeden bitir.
        if (finalTextsRef.current.some((t) => spokenMatches(t, current.text))) {
          settleListening(finalTextsRef.current);
          return;
        }
      }

      setHint('Dinliyorum…');
    };

    rec.onerror = (event: { error: string }) => {
      if (handledRef.current) return;
      const heardSomething =
        finalTextsRef.current.length > 0 || Boolean(lastInterimRef.current);

      // Söylenmiş bir şey varsa hatayı değil, söyleneni değerlendir.
      if (heardSomething) {
        settleListening(finalTextsRef.current);
        return;
      }

      handledRef.current = true;
      stopRecordingOptional();
      clearListenTimer();
      setListening(false);
      setAutoFailed(true);
      const note = describeSpeechError(event.error);
      if (note) setStatusNote(note);
    };

    rec.onend = () => {
      setListening(false);
      stopRecordingOptional();
      if (handledRef.current) return;

      if (finalTextsRef.current.length || lastInterimRef.current) {
        settleListening(finalTextsRef.current);
      } else {
        handledRef.current = true;
        clearListenTimer();
      }
    };

    // 12 sn içinde sonuç gelmezse takılmasın.
    listenTimeoutRef.current = window.setTimeout(() => {
      if (handledRef.current) return;
      if (finalTextsRef.current.length || lastInterimRef.current) {
        settleListening(finalTextsRef.current);
        return;
      }
      handledRef.current = true;
      setListening(false);
      stopRecordingOptional();
      try {
        recognitionRef.current?.stop();
      } catch {
        /* yoksay */
      }
      setAutoFailed(true);
      setStatusNote('Sesini duyamadım. Mikrofona biraz daha yakın konuşup tekrar dene.');
    }, 12000);

    try {
      rec.start();
    } catch {
      handledRef.current = true;
      clearListenTimer();
      setListening(false);
      setAutoFailed(true);
      setStatusNote('Mikrofon başlatılamadı. İzin verilmiş mi kontrol edip tekrar dene.');
    }
  };

  const stopListen = () => {
    const heardSomething =
      finalTextsRef.current.length > 0 || Boolean(lastInterimRef.current);
    if (!handledRef.current && heardSomething) {
      settleListening(finalTextsRef.current);
      return;
    }
    handledRef.current = true;
    clearListenTimer();
    try {
      recognitionRef.current?.abort();
    } catch {
      /* yoksay */
    }
    setListening(false);
    stopRecordingOptional();
  };

  if (!profile) {
    return (
      <div className="screen">
        <p>Önce bir profil seç.</p>
        <BigButton onClick={() => navigate('/')}>Profil seç</BigButton>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="screen">
        <ActivityChrome title="Söyle" index={0} total={0} />
        <div className="placeholder-panel">
          <p>Bu seçim için henüz yeterli kelime yok.</p>
          <BigButton onClick={() => navigate('/play')}>Geri dön</BigButton>
        </div>
      </div>
    );
  }

  return (
    <div className="screen activity-screen activity-screen--immersive">
      <ActivityChrome
        title="Söyle"
        index={session.index}
        total={session.total}
        hint={hint || 'Bu ne? Söyle!'}
        simple={settings.simpleMode}
      />

      <PlayScene categoryId={current.category}>
        <div className="say-stage">
          <motion.div
            key={current.id}
            className={`say-emoji ${feedback === 'correct' ? 'is-correct' : ''} ${feedback === 'gentle' ? 'is-gentle' : ''} ${listening ? 'is-listening' : ''}`}
            initial={settings.simpleMode ? false : { scale: 0.85, opacity: 0 }}
            animate={
              feedback === 'correct' && !settings.simpleMode
                ? { scale: [1, 1.1, 1], opacity: 1 }
                : feedback === 'gentle' && !settings.simpleMode
                  ? { x: [0, -6, 6, 0], scale: 1, opacity: 1 }
                  : listening && !settings.simpleMode
                    ? { scale: [1, 1.04, 1], opacity: 1 }
                    : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <WordArt wordId={current.id} emoji={current.emoji} />
            {feedback === 'correct' && !settings.simpleMode ? <SoftPetals active /> : null}
          </motion.div>
          <p className="say-prompt">Bu ne? Söyle!</p>
          {heard ? (
            <p className="say-heard" aria-live="polite">
              Duyulan: <strong>{heard}</strong>
            </p>
          ) : listening ? (
            <p className="say-heard" aria-live="polite">
              Seni dinliyorum…
            </p>
          ) : null}
        </div>

        <div className="say-controls">
          {autoSupported ? (
            <button
              type="button"
              className={`mic-orb ${listening ? 'is-on' : ''}`}
              onClick={listening ? stopListen : startListen}
              disabled={locked}
              aria-label={listening ? 'Dinlemeyi durdur' : 'Mikrofonla söyle'}
            >
              <span aria-hidden="true">{listening ? '⏹️' : '🎤'}</span>
              <span>{listening ? 'Durdur' : 'Söyle'}</span>
            </button>
          ) : null}

          <div className="say-therapist" role="group" aria-label="Terapist onayı">
            <BigButton
              icon="✓"
              variant="primary"
              disabled={locked}
              onClick={succeed}
              aria-label="Doğru"
            >
              Doğru
            </BigButton>
            <BigButton
              icon="↻"
              variant="surface"
              disabled={locked}
              onClick={() => {
                setAutoFailed(true);
                markGentle();
              }}
              aria-label="Tekrar dene"
            >
              Tekrar dene
            </BigButton>
          </div>
          <p className="ink-soft" style={{ textAlign: 'center', fontSize: '0.95rem' }}>
            {statusNote
              ? statusNote
              : !autoSupported
                ? 'Konuşma tanıma yok — terapist onayını kullan.'
                : autoFailed
                  ? 'Bir daha deneyelim — istersen terapist butonunu kullan.'
                  : 'Mikrofona dokun, kelimeyi söyle. Terapist onayı da geçerli.'}
          </p>

          {playbackUrl && settings.playbackOwnVoice ? (
            <audio controls src={playbackUrl} aria-label="Kendi sesini dinle" />
          ) : null}
        </div>

        <GrowthPop
          active={showGrowth && feedback === 'correct'}
          wordId={current.id}
          emoji={current.emoji}
          simple={settings.simpleMode}
        />
      </PlayScene>
    </div>
  );
}
