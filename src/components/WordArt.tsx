import { PRODUCE_ART } from './ProduceArt';

interface WordArtProps {
  wordId?: string;
  emoji: string;
  className?: string;
}

/** Kelime görseli: özel SVG çizimi varsa onu, yoksa emojiyi gösterir. */
export function WordArt({ wordId, emoji, className }: WordArtProps) {
  const Art = wordId ? PRODUCE_ART[wordId] : undefined;
  if (Art) {
    return (
      <Art
        className={className ? `word-art-svg ${className}` : 'word-art-svg'}
        aria-hidden="true"
      />
    );
  }
  return (
    <span className={className} aria-hidden="true">
      {emoji}
    </span>
  );
}
