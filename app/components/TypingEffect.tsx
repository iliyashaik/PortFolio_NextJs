"use client";

import { useEffect, useState } from "react";

const phrases = [
  "scalable web apps.",
  "AI-driven solutions.",
  "cloud-native systems.",
  "accessible interfaces.",
  "secure REST APIs.",
];

const TypingEffect = () => {

  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      const timeout = setTimeout(() => setIsDeleting(true), delay);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setText(current.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      } else {
        setText(current.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, phrases]);

  return (
    <span className="nav__typing" aria-live="polite">
      <span className="nav__typing-prefix">I build</span>{" "}
      <span className="nav__typing-text">{text}</span>
      <span className="nav__typing-cursor" aria-hidden="true" />
    </span>
  );
}
export default TypingEffect;
