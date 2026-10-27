import { AnimatePresence, motion } from 'framer-motion';

interface WrongAnswerPopProps {
  active: boolean;
  simple?: boolean;
}

/** Yanlış seçimde kısa süre görünen çarpı + "Yanlış cevap" uyarısı. */
export function WrongAnswerPop({ active, simple = false }: WrongAnswerPopProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="wrong-pop"
          role="alert"
          aria-live="assertive"
          initial={simple ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: simple ? 0 : 0.22, ease: 'easeOut' }}
        >
          <motion.span
            className="wrong-pop__mark"
            aria-hidden="true"
            initial={simple ? false : { scale: 0.4, rotate: -25 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={
              simple ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 14 }
            }
          >
            ✗
          </motion.span>
          <span className="wrong-pop__body">
            <p className="wrong-pop__text">Yanlış cevap</p>
            <p className="wrong-pop__hint">Tekrar dene 💛</p>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
