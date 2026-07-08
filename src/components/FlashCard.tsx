import type { Word } from "../types/Word";
import "./FlashCard.css";

type FlashCardProps = {
  word: Word;
  showBack: boolean;
  onFlip: () => void;
};

function FlashCard({ word, showBack, onFlip }: FlashCardProps) {
  return (
    <section
      className="flash-card"
      onClick={onFlip}
    >
      {!showBack ? (
        <>
          <h2>{word.lemma}</h2>
          <p>{word.wortart}</p>
          <small>Enter or click to flip</small>
        </>
      ) : (
        <>
          {word.genus && (
            <h2>
              {word.genus} {word.lemma}
            </h2>
          )}

          {word.plural && (
            <p>Plural: {word.plural}</p>
          )}

          {word.first_definition && (
            <p>{word.first_definition}</p>
          )}

          {word.english && (
            <p>{word.english}</p>
          )}

          <small>Enter or click to flip</small>
        </>
      )}
    </section>
  );
}

export default FlashCard;