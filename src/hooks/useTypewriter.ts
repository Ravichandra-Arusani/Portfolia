'use client';
import { useState, useEffect, useRef } from 'react';

const PHRASES = [
  'Vibe Coder',
  'AI Builder',
  'CS + Business Student',
  'Freelancer',
  'Problem Solver',
];

const TYPE_SPEED = 80;
const DELETE_SPEED = 40;
const PAUSE_AFTER_TYPE = 2000;
const PAUSE_AFTER_DELETE = 400;

type Phase = 'typing' | 'pausing' | 'deleting' | 'waiting';

export function useTypewriter() {
  const [displayed, setDisplayed] = useState('');
  const phraseIndex = useRef(0);
  const charIndex = useRef(0);
  const phase = useRef<Phase>('typing');

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    function tick() {
      const currentPhrase = PHRASES[phraseIndex.current];

      if (phase.current === 'typing') {
        if (charIndex.current < currentPhrase.length) {
          charIndex.current += 1;
          setDisplayed(currentPhrase.slice(0, charIndex.current));
          timeout = setTimeout(tick, TYPE_SPEED);
        } else {
          phase.current = 'pausing';
          timeout = setTimeout(tick, PAUSE_AFTER_TYPE);
        }
      } else if (phase.current === 'pausing') {
        phase.current = 'deleting';
        timeout = setTimeout(tick, DELETE_SPEED);
      } else if (phase.current === 'deleting') {
        if (charIndex.current > 0) {
          charIndex.current -= 1;
          setDisplayed(currentPhrase.slice(0, charIndex.current));
          timeout = setTimeout(tick, DELETE_SPEED);
        } else {
          phase.current = 'waiting';
          phraseIndex.current = (phraseIndex.current + 1) % PHRASES.length;
          timeout = setTimeout(tick, PAUSE_AFTER_DELETE);
        }
      } else if (phase.current === 'waiting') {
        phase.current = 'typing';
        timeout = setTimeout(tick, TYPE_SPEED);
      }
    }

    timeout = setTimeout(tick, TYPE_SPEED);
    return () => clearTimeout(timeout);
  }, []);

  return displayed;
}
