"use client";

import React, { useState, useEffect } from 'react';

const PHRASES = [
  "College in India",
  "Engineering College",
  "Medical College",
  "Dream Career Path"
];

const TYPE_SPEED = 60;
const DELETE_SPEED = 35;
const PAUSE_DURATION = 1800;

export function TypewriterEffect() {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentPhrase = PHRASES[phraseIndex];

    if (isDeleting) {
      if (text === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
        timeout = setTimeout(() => {}, 100);
      } else {
        timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, DELETE_SPEED);
      }
    } else {
      if (text === currentPhrase) {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, PAUSE_DURATION);
      } else {
        timeout = setTimeout(() => {
          setText(currentPhrase.slice(0, text.length + 1));
        }, TYPE_SPEED);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex]);

  return (
    <span className="text-[#a5abf0]">
      {text}
      <span className="cursor-blink font-light text-[#a5abf0] ml-[1px]">|</span>
    </span>
  );
}
