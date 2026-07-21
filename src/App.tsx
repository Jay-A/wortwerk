import { useEffect, useState } from "react";
import { loadWords } from "./utils/csvLoader";
import type { Word } from "./types/Word";
import type { StudyMode } from "./types/StudyMode";
import FlashCard from "./components/FlashCard";
import NounTest from "./components/NounTest";
import VerbTest from "./components/VerbTest";
import "./App.css";

function pickRandomWord(wordList: Word[]) {
  const randomIndex = Math.floor(Math.random() * wordList.length);
  return wordList[randomIndex];
}

function App() {
  const [words, setWords] = useState<Word[]>([]);
  const [nounWords, setNounWords] = useState<Word[]>([]);
  const [verbWords, setVerbWords] = useState<Word[]>([]);
  const [currentWord, setCurrentWord] = useState<Word | null>(null);
  const [cardNumber, setCardNumber] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [mode, setMode] = useState<StudyMode>("flashcards");

  useEffect(() => {
    loadWords().then((loadedWords) => {
      const usableWords = loadedWords.filter(
        (word) => word.wortart !== "Affix"
      );

      const nouns = usableWords.filter(
        (word) => word.wortart === "Substantiv"
      );

      const verbs = usableWords.filter(
        (word) => word.wortart === "Verb"
      );

      setWords(usableWords);
      setNounWords(nouns);
      setVerbWords(verbs);

      setCurrentWord(pickRandomWord(usableWords));
      setCardNumber(1);
      setShowBack(false);
    });
  }, []);

  function handleNextWord() {
    const wordPool =
      mode === "substantiv-test"
        ? nounWords
        : mode === "verben-test"
          ? verbWords
          : words;

    if (wordPool.length === 0) return;

    setCurrentWord(pickRandomWord(wordPool));
    setCardNumber((number) => number + 1);
    setShowBack(false);
  }

  function handleFlip() {
    setShowBack((current) => !current);
  }

  function changeMode(newMode: StudyMode) {
    setMode(newMode);
    setShowBack(false);

    const wordPool =
      newMode === "substantiv-test"
        ? nounWords
        : newMode === "verben-test"
          ? verbWords
          : words;

    if (wordPool.length > 0) {
      setCurrentWord(pickRandomWord(wordPool));
      setCardNumber((number) => number + 1);
    }
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Enter") {
        handleFlip();
      }

      if (event.code === "Space") {
        event.preventDefault();
        handleNextWord();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [words, nounWords, mode]);

  if (words.length === 0) {
    return (
      <main>
        <h1>Wortwerk</h1>
        <p>Loading words...</p>
      </main>
    );
  }

  return (
    <main>

      <h1>Wortwerk</h1>

      <div className="mode-buttons">
        <button
          className={mode === "flashcards" ? "active-mode" : ""}
          onClick={() => changeMode("flashcards")}
        >
          Flashcards
        </button>

        <button
          className={mode === "substantiv-test" ? "active-mode" : ""}
          onClick={() => changeMode("substantiv-test")}
        >
          Substantiv-Test
        </button>

        <button
          className={mode === "verben-test" ? "active-mode" : ""}
          onClick={() => changeMode("verben-test")}
        >
          Verben-Test
        </button>
      </div>

      <p>
        Loaded words: {words.length}
      </p>

      {mode === "flashcards" && currentWord && (
        <FlashCard
          key={cardNumber}
          word={currentWord}
          showBack={showBack}
          onFlip={handleFlip}
        />
      )}

      {mode === "substantiv-test" && currentWord && (
        <NounTest
          key={cardNumber}
          word={currentWord}
          words={nounWords}
          onComplete={handleNextWord}
        />
      )}

      {mode === "verben-test" && currentWord && (
        <VerbTest
          key={cardNumber}
          word={currentWord}
          words={verbWords}
          onComplete={handleNextWord}
        />
      )}

      <div className="next-section">
        <img
          className="dog-photo"
          src={`${import.meta.env.BASE_URL}korra.png`}
          alt="Korra, the Wortwerk mascot"
        />

        <button
          className="next-button"
          onClick={handleNextWord}
        >
          Next Word
        </button>
      </div>

      <p>
        Enter: flip · Space: next
      </p>
      <footer>
        <p>
          <a
            href="https://github.com/jay-a/wortwerk"
            target="_blank"
            rel="noopener noreferrer"
          >
            View source on GitHub
          </a>
        </p>
      </footer>
    </main>
  );
}

export default App;