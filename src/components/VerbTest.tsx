import { useMemo, useState } from "react";
import type { Word } from "../types/Word";
import "./VerbTest.css";

type Props = {
  word: Word;
  words: Word[];
  onComplete: () => void;
};

type TestStage =
  | "morphology"
  | "definition"
  | "result";

type MorphologyOption = {
  thirdPerson: string;
  participle: string;
};


function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}


/*
TODO: Jay
Improve linguistic quality of distractors.

Current strategy:
- Preserve the correct participle.
- Generate plausible incorrect forms.
- Future improvements:
  - handle separable prefixes
  - handle strong verb vowel changes
  - avoid accidentally generating valid words
  - use verb classes from CSV
*/

function generateParticipleOptions(
  participle?: string
): string[] {
  if (!participle) return [];

  const incorrect = new Set<string>();

  function addIncorrect(option?: string) {
    if (
      option &&
      option !== participle
    ) {
      incorrect.add(option);
    }
  }


  // t/en confusion
  if (participle.endsWith("en")) {
    addIncorrect(
      participle.slice(0, -2) + "t"
    );
  }

  if (participle.endsWith("t")) {
    addIncorrect(
      participle.slice(0, -1) + "en"
    );
  }


  // missing ge-
  if (participle.startsWith("ge")) {
    addIncorrect(
      participle.slice(2)
    );
  }


  // strong verb style vowel mutation
  const vowelSwaps: Record<string, string[]> = {
    a: ["ä", "e", "i"],
    e: ["i", "a"],
    i: ["e"],
    o: ["u", "ö"],
    u: ["o", "ü"],
  };

  for (const [vowel, replacements] of Object.entries(vowelSwaps)) {
    if (participle.includes(vowel)) {
      addIncorrect(
        participle.replace(
          vowel,
          replacements[0]
        )
      );
      break;
    }
  }


  // guarantee enough options without fake text
  return shuffle([
    participle,
    ...Array.from(incorrect),
  ]).slice(0, 4);
}



function VerbTest({
  word,
  words,
  onComplete,
}: Props) {

  const [stage, setStage] =
    useState<TestStage>("morphology");


  const [selectedAuxiliary, setSelectedAuxiliary] =
    useState<"haben" | "sein" | null>(null);


  const [selectedMorphology, setSelectedMorphology] =
    useState<number | null>(null);


  const [definitionAnswer, setDefinitionAnswer] =
    useState<string | null>(null);


  const [morphologyCorrect, setMorphologyCorrect] =
    useState(false);



  const options: MorphologyOption[] =
    useMemo(() => {

      return generateParticipleOptions(
        word.partizipII
      ).map((participle) => ({
        thirdPerson:
          word.thirdPersonSingularPresent ?? "",
        participle,
      }));

    }, [word]);



  const definitionChoices =
    useMemo(() => {

      const wrongDefinitions =
        shuffle(
          words.filter(
            (item) =>
              item.lemma !== word.lemma &&
              item.first_definition
          )
        )
        .slice(0, 3)
        .map(
          (item) =>
            item.first_definition
        );


      return shuffle(
        [
          word.first_definition,
          ...wrongDefinitions,
        ]
        .filter(Boolean) as string[]
      );

    }, [word, words]);



  function checkAnswers(
    auxiliary: "haben" | "sein",
    morphologyIndex: number
  ) {

    const selected =
      options[morphologyIndex];


    const auxiliaryCorrect =
      auxiliary === word.auxiliary;


    const formCorrect =
      selected.thirdPerson.trim() ===
        word.thirdPersonSingularPresent?.trim()
      &&
      selected.participle.trim() ===
        word.partizipII?.trim();


    const correct =
      auxiliaryCorrect &&
      formCorrect;


    setMorphologyCorrect(correct);


    if (correct) {
      setStage("definition");
    } else {
      setStage("result");
    }
  }



  function handleAuxiliaryChoice(
    auxiliary: "haben" | "sein"
  ) {

    setSelectedAuxiliary(auxiliary);


    if (
      selectedMorphology !== null
    ) {
      checkAnswers(
        auxiliary,
        selectedMorphology
      );
    }
  }



  function handleMorphologyChoice(
    index: number
  ) {

    setSelectedMorphology(index);


    if (
      selectedAuxiliary !== null
    ) {
      checkAnswers(
        selectedAuxiliary,
        index
      );
    }
  }



  function handleDefinitionChoice(
    definition: string
  ) {

    setDefinitionAnswer(definition);
    setStage("result");

  }



  return (
    <section className="verb-test">


      {stage === "morphology" && (

        <>

          <h2>
            {word.lemma}
          </h2>


          <h3>
            Hilfsverb
          </h3>


          <div className="aux-buttons">

            <button
              className={
                selectedAuxiliary === "haben"
                  ? "selected"
                  : ""
              }
              onClick={() =>
                handleAuxiliaryChoice("haben")
              }
            >
              haben
            </button>


            <button
              className={
                selectedAuxiliary === "sein"
                  ? "selected"
                  : ""
              }
              onClick={() =>
                handleAuxiliaryChoice("sein")
              }
            >
              sein
            </button>

          </div>



          <h3>
            Welche Formen sind richtig?
          </h3>


          <div className="morphology-options">

            {options.map(
              (option, index) => (

                <button
                  key={index}
                  className={
                    selectedMorphology === index
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    handleMorphologyChoice(index)
                  }
                >
                  {option.thirdPerson}
                  {" · "}
                  {option.participle}
                </button>

              )
            )}

          </div>

        </>

      )}



      {stage === "definition" && (

        <>

          <h2>
            {word.lemma}
          </h2>


          <p>
            Welche Bedeutung?
          </p>


          <div className="definition-buttons">

            {definitionChoices.map(
              (choice, index) => (

                <button
                  key={index}
                  onClick={() =>
                    handleDefinitionChoice(choice)
                  }
                >
                  {choice}
                </button>

              )
            )}

          </div>

        </>

      )}



      {stage === "result" && (

        <>

          <h2>
            {morphologyCorrect ? "✓" : "✗"}{" "}
            {word.lemma}
          </h2>


          <p>
            Correct form:
          </p>


          <p>
            {word.auxiliary}{" "}
            {word.thirdPersonSingularPresent}{" "}
            {word.partizipII}
          </p>


          <p>
            Definition:
          </p>


          <p>
            {word.first_definition}
          </p>


          {definitionAnswer && (

            <p>
              {
                definitionAnswer ===
                word.first_definition
                  ? "✓ Definition correct"
                  : "✗ Definition incorrect"
              }
            </p>

          )}


          <button
            onClick={onComplete}
          >
            Next Word
          </button>

        </>

      )}


    </section>
  );
}


export default VerbTest;