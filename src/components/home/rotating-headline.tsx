"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const sentences = [
  ["Building", "AI-powered", "products."],
  ["Automating", "manual", "workflows."],
  ["Smart", "contracts", "on EVM."],
] as const;

const placeholders = ["Building", "AI-powered", "products."] as const;
const lineColors = ["var(--text)", "var(--accent)", "var(--text)"] as const;
const TYPE_SPEED = 70;
const ERASE_SPEED = 35;
const LINE_PAUSE = 150;
const HOLD_TIME = 2200;
const BETWEEN_SENTENCES = 400;
const LINE_COUNT = 3;

type Phase = "typing" | "line-pause" | "holding" | "erasing" | "between";

type AnimationState = {
  sentenceIndex: number;
  lineIndex: number;
  charIndex: number;
  phase: Phase;
};

const initialState: AnimationState = {
  sentenceIndex: 0,
  lineIndex: 0,
  charIndex: 0,
  phase: "typing",
};

function subscribeToReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeToVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot() {
  return !document.hidden;
}

function advanceAnimation(state: AnimationState): AnimationState {
  const sentence = sentences[state.sentenceIndex] ?? sentences[0];
  const currentLine = sentence[state.lineIndex] ?? "";

  switch (state.phase) {
    case "typing": {
      const charIndex = Math.min(state.charIndex + 1, currentLine.length);
      return {
        ...state,
        charIndex,
        phase: charIndex === currentLine.length ? "line-pause" : "typing",
      };
    }
    case "line-pause":
      return state.lineIndex < LINE_COUNT - 1
        ? { ...state, lineIndex: state.lineIndex + 1, charIndex: 0, phase: "typing" }
        : { ...state, phase: "holding" };
    case "holding":
      return { ...state, phase: "erasing" };
    case "erasing":
      if (state.charIndex > 0) {
        return { ...state, charIndex: state.charIndex - 1 };
      }
      if (state.lineIndex > 0) {
        const lineIndex = state.lineIndex - 1;
        return {
          ...state,
          lineIndex,
          charIndex: sentence[lineIndex]?.length ?? 0,
        };
      }
      return { ...state, phase: "between" };
    case "between":
      return {
        sentenceIndex: (state.sentenceIndex + 1) % sentences.length,
        lineIndex: 0,
        charIndex: 0,
        phase: "typing",
      };
  }
}

function getDelay(phase: Phase) {
  switch (phase) {
    case "typing":
      return TYPE_SPEED;
    case "line-pause":
      return LINE_PAUSE;
    case "holding":
      return HOLD_TIME;
    case "erasing":
      return ERASE_SPEED;
    case "between":
      return BETWEEN_SENTENCES;
  }
}

export function TypewriterHeadline({ isPaused = false }: { isPaused?: boolean }) {
  const [animationState, setAnimationState] = useState(initialState);
  const isReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const isPageVisible = useSyncExternalStore(
    subscribeToVisibility,
    getVisibilitySnapshot,
    () => true,
  );

  useEffect(() => {
    if (isReducedMotion || !isPageVisible || isPaused) return;

    const timeout = setTimeout(() => {
      setAnimationState((state) => advanceAnimation(state));
    }, getDelay(animationState.phase));

    return () => clearTimeout(timeout);
  }, [animationState, isPageVisible, isPaused, isReducedMotion]);

  const sentence = sentences[animationState.sentenceIndex] ?? sentences[0];

  return (
    <h1
      aria-label="Building AI-powered products"
      className="font-display text-[clamp(40px,6vw,76px)] font-bold leading-[0.95] tracking-[-0.045em]"
      style={{
        display: "flex",
        flexDirection: "column",
        lineHeight: "0.95",
        minHeight: "2.85em",
      }}
    >
      {placeholders.map((placeholder, lineIndex) => {
        const line = sentence[lineIndex] ?? placeholder;
        const isCurrentLine = lineIndex === animationState.lineIndex;
        const isVisibleText =
          isReducedMotion ||
          lineIndex < animationState.lineIndex ||
          (isCurrentLine && animationState.phase !== "between");
        const displayedText = isReducedMotion
          ? sentences[0][lineIndex]
          : isCurrentLine && animationState.phase !== "between"
            ? line.slice(0, animationState.charIndex) || "\u200b"
            : isVisibleText
              ? line
              : placeholder;

        return (
          <span
            key={lineIndex}
            className="block"
            style={{
              color: lineColors[lineIndex],
              display: "block",
              flex: "0 0 0.95em",
              height: "0.95em",
              lineHeight: "0.95em",
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
            aria-hidden="true"
          >
            <span style={{ visibility: isVisibleText ? "visible" : "hidden" }}>
              {displayedText}
            </span>
            {!isReducedMotion && isCurrentLine && animationState.phase !== "between" && (
              <span className="typewriter-caret" aria-hidden="true" />
            )}
          </span>
        );
      })}
    </h1>
  );
}
