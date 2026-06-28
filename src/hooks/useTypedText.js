import { useEffect, useState } from "react";

/**
 * Types and deletes through a list of words in a loop.
 * Respects prefers-reduced-motion by freezing on the first word.
 */
export default function useTypedText(words, { typeSpeed = 80, deleteSpeed = 40, pause = 1400 } = {}) {
  const [text, setText] = useState("");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setText(words[0]);
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId;

    function loop() {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex++;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timeoutId = setTimeout(loop, pause);
          return;
        }
      } else {
        charIndex--;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
      timeoutId = setTimeout(loop, deleting ? deleteSpeed : typeSpeed);
    }

    loop();
    return () => clearTimeout(timeoutId);
  }, [words, typeSpeed, deleteSpeed, pause]);

  return text;
}
