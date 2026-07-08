import { useMemo, useState } from "react";
import type { Word } from "../types/Word";
import "./NounTest.css";

type NounTestProps = {
  word: Word;
  words: Word[];
  onComplete: () => void;
};

type TestStage = "gender" | "definition" | "result";

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

function NounTest({ word, words, onComplete }: NounTestProps) {
  const [stage, setStage] = useState<TestStage>("gender");
  const [genderAnswer, setGenderAnswer] = useState<string | null>(null);
  const [definitionAnswer, setDefinitionAnswer] = useState<string | null>(null);

  const genderCorrect = genderAnswer === word.genus;

  const definitionChoices = useMemo(() => {
    const wrongDefinitions = shuffle(
      words.filter(
        (item) =>
          item.lemma !== word.lemma &&
          item.first_definition
      )
    )
      .slice(0, 3)
      .map((item) => item.first_definition);

    return shuffle([
      word.first_definition,
      ...wrongDefinitions,
    ].filter(Boolean) as string[]);
  }, [word, words]);

  function handleGenderChoice(article: string) {
    setGenderAnswer(article);

    if (article === word.genus) {
      setStage("definition");
    } else {
      setStage("result");
    }
  }

  function handleDefinitionChoice(definition: string) {
    setDefinitionAnswer(definition);
    setStage("result");
  }

  return (
    <section className="noun-test">
      {stage === "gender" && (
        <>
          <h2>{word.lemma}</h2>

          <p>Welcher Artikel?</p>

          <div className="noun-test-buttons">
            <button
              className="article-der"
              onClick={() => handleGenderChoice("der")}
            >
              der
            </button>

            <button
              className="article-die"
              onClick={() => handleGenderChoice("die")}
            >
              die
            </button>

            <button
              className="article-das"
              onClick={() => handleGenderChoice("das")}
            >
              das
            </button>
          </div>
        </>
      )}

      {stage === "definition" && (
        <>
          <h2>
            {word.genus} {word.lemma}
          </h2>

          <p>Welche Bedeutung?</p>

          <div className="definition-buttons">
            {definitionChoices.map((choice, index) => (
              <button
                key={index}
                onClick={() => handleDefinitionChoice(choice)}
              >
                {choice}
              </button>
            ))}
          </div>
        </>
      )}

      {stage === "result" && (
        <>
          <h2>
            {genderCorrect ? "✓" : "✗"}{" "}
            {word.genus} {word.lemma}
          </h2>

          {word.plural && (
            <p>
              Plural: {word.plural}
            </p>
          )}

          <p>
            Definition:
          </p>

          <p>
            {word.first_definition}
          </p>

          {genderAnswer && !genderCorrect && (
            <p>
              Correct article: {word.genus}
            </p>
          )}

          {definitionAnswer && (
            <p>
              {definitionAnswer === word.first_definition
                ? "✓ Definition correct"
                : "✗ Definition incorrect"}
            </p>
          )}

          <button onClick={onComplete}>
            Next Word
          </button>
        </>
      )}
    </section>
  );
}

export default NounTest;