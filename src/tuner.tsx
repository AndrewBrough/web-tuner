"use client";

import { useMemo, useState } from "react";
import styles from "./tuner.module.css";
import {
  frequencyForMidi,
  noteForMidi,
  TUNINGS,
  type GuitarString,
  type Tuning,
} from "./tuner-data";

const MIN_FREQUENCY = 70;
const MAX_FREQUENCY = 400;
const SCALE_PIXELS_PER_CENT = 0.62;

function Button({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${styles.tab} ${className ?? ""}`} {...props}>
      {children}
    </button>
  );
}

function NoteButton({
  guitarString,
  stringNumber,
  selected,
  onClick,
}: {
  guitarString: GuitarString;
  stringNumber: number;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`${styles.noteButton} ${selected ? styles.isSelected : ""}`}
      onClick={onClick}
      aria-label={`Select ${stringNumber}${stringNumber === 1 ? "st" : stringNumber === 2 ? "nd" : stringNumber === 3 ? "rd" : "th"} string, ${guitarString.note}`}
      aria-pressed={selected}
    >
      {guitarString.note.replace(/[0-9]/g, "").replace("♯", "")}
    </button>
  );
}

function TuningTab({
  tuningName,
  isOpen,
  onClick,
}: {
  tuningName: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
    >
      {tuningName}
      <svg
        className={`${styles.caret} ${isOpen ? styles.isOpen : ""}`}
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m2.5 4.5 3.5 3 3.5-3"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    </Button>
  );
}

function TuningMenu({
  selectedTuning,
  onSelect,
  onClose,
}: {
  selectedTuning: Tuning;
  onSelect: (tuning: Tuning) => void;
  onClose: () => void;
}) {
  return (
    <div className={styles.menuBackdrop}>
      <section
        className={styles.menu}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tuning-menu-title"
      >
        <div className={styles.menuHeader}>
          <div>
            <p className={styles.menuEyebrow}>Choose your setup</p>
            <h2 className={styles.menuTitle} id="tuning-menu-title">
              Guitar tuning
            </h2>
          </div>
          <button
            type="button"
            className={styles.menuClose}
            onClick={onClose}
            aria-label="Close tuning menu"
          >
            ×
          </button>
        </div>
        <div className={styles.tuningOptions}>
          {TUNINGS.map((tuning) => {
            const isCurrent = tuning.id === selectedTuning.id;

            return (
              <button
                type="button"
                key={tuning.id}
                className={`${styles.tuningOption} ${isCurrent ? styles.isCurrent : ""}`}
                onClick={() => onSelect(tuning)}
                aria-pressed={isCurrent}
              >
                <span className={styles.tuningOptionName}>
                  {tuning.name}
                  <span className={styles.tuningNotes}>
                    {tuning.strings.map((guitarString) => guitarString.note.replace(/[0-9]/g, "")).join("  ")}
                  </span>
                </span>
                {isCurrent && (
                  <span className={styles.checkmark} aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function Tuner() {
  const [selectedTuning, setSelectedTuning] = useState(TUNINGS[0]);
  const [selectedStringIndex, setSelectedStringIndex] = useState(0);
  const [frequency, setFrequency] = useState(82.4);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const focusedString = selectedTuning.strings[selectedStringIndex];
  const centsFromTarget = 1200 * Math.log2(frequency / focusedString.frequency);
  const isTuned = Math.abs(centsFromTarget) <= 5;
  const nearestMidi = Math.round(69 + 12 * Math.log2(frequency / 440));
  const currentNote = noteForMidi(nearestMidi);
  const tickNotes = useMemo(() => {
    const centerMidi = Math.round(69 + 12 * Math.log2(frequency / 440));

    return Array.from({ length: 13 }, (_, index) => centerMidi + index - 6);
  }, [frequency]);
  const targetOffset = centsFromTarget * SCALE_PIXELS_PER_CENT;
  const targetIsPinned = Math.abs(targetOffset) > 215;
  const targetPinClass =
    targetOffset < 0 ? styles.isLeft : styles.isRight;

  function chooseTuning(tuning: Tuning) {
    setSelectedTuning(tuning);
    setSelectedStringIndex(0);
    setIsMenuOpen(false);
  }

  return (
    <main className={styles.page}>
      <div className={styles.tuner}>
        <header className={styles.header}>
          <svg
            className={styles.brandMark}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 3v11m0 0c-2.2 0-4 1.8-4 4v3m4-7c2.2 0 4 1.8 4 4v3M5 6l3 2m11-2-3 2"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
            />
          </svg>
          <span>Web Tuner</span>
        </header>

        <section className={styles.readout} aria-live="polite">
          <div className={styles.frequency}>
            {frequency.toFixed(1)}
            <span className={styles.unit}>Hz</span>
          </div>
          <div className={styles.pitchStatus}>
            <span
              className={`${styles.statusDot} ${isTuned ? styles.isTuned : ""}`}
              aria-hidden="true"
            />
            <span>{currentNote}</span>
            <span aria-hidden="true">·</span>
            <span>{isTuned ? "In tune" : `${Math.round(centsFromTarget) > 0 ? "+" : ""}${Math.round(centsFromTarget)} cents`}</span>
          </div>
        </section>

        <section className={styles.scaleSection} aria-label="Pitch scale">
          <div className={styles.scaleCaption}>
            <span>Pitch</span>
            <span className={styles.cents}>
              {focusedString.note} target
            </span>
          </div>
          <div
            className={styles.scale}
            role="img"
            aria-label={`${currentNote} at ${frequency.toFixed(1)} hertz, ${Math.round(centsFromTarget)} cents from ${focusedString.note}`}
          >
            {tickNotes.map((midi) => {
              const tickFrequency = frequencyForMidi(midi);
              const offset = 1200 * Math.log2(tickFrequency / frequency);
              const noteName = noteForMidi(midi);
              const isFocused = midi === focusedString.midi;
              const isOctave = midi % 12 === 0;
              const position = `calc(50% + ${Number((offset * SCALE_PIXELS_PER_CENT).toFixed(2))}px)`;

              return (
                <div key={midi}>
                  <span
                    className={`${styles.tick} ${isOctave ? styles.isOctave : ""} ${isFocused ? styles.isFocused : ""}`}
                    style={{ left: position }}
                  />
                  <span className={styles.tickLabel} style={{ left: position }}>
                    <span
                      className={`${styles.noteLabel} ${isFocused ? styles.isFocused : ""}`}
                    >
                      {noteName}
                    </span>
                    <span className={styles.noteFrequency}>
                      {tickFrequency.toFixed(1)} Hz
                    </span>
                  </span>
                </div>
              );
            })}
            <span
              className={`${styles.scaleCenter} ${isTuned ? styles.isTuned : ""}`}
              aria-hidden="true"
            />
            {targetIsPinned && (
              <span
                className={`${styles.targetPin} ${targetPinClass}`}
                aria-hidden="true"
              >
                {targetOffset < 0 ? "←" : "→"} {focusedString.note}
              </span>
            )}
          </div>
        </section>

        <section className={styles.stringsSection} aria-label="Guitar strings">
          <p className={styles.sectionLabel}>Select a string</p>
          <div className={styles.stringButtons}>
            {selectedTuning.strings.map((guitarString, index) => (
              <NoteButton
                key={`${selectedTuning.id}-${index}`}
                guitarString={guitarString}
                stringNumber={6 - index}
                selected={index === selectedStringIndex}
                onClick={() => setSelectedStringIndex(index)}
              />
            ))}
          </div>
          <div className={styles.stringButtons} aria-hidden="true">
            {selectedTuning.strings.map((guitarString, index) => (
              <span className={styles.stringNumber} key={`${index}-${guitarString.note}`}>
                {6 - index}
              </span>
            ))}
          </div>
          <TuningTab
            tuningName={selectedTuning.name}
            isOpen={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          />
        </section>

        <section className={styles.sliderSection} aria-label="Simulated pitch input">
          <div className={styles.sliderHeader}>
            <label className={styles.sliderLabel} htmlFor="pitch-slider">
              Adjust pitch
            </label>
            <span className={styles.simulatedBadge}>Demo input</span>
          </div>
          <input
            className={styles.slider}
            id="pitch-slider"
            type="range"
            min={MIN_FREQUENCY}
            max={MAX_FREQUENCY}
            step="0.1"
            value={frequency}
            onChange={(event) => setFrequency(Number(event.target.value))}
            aria-valuetext={`${frequency.toFixed(1)} hertz`}
          />
          <div className={styles.sliderLimits} aria-hidden="true">
            <span>{MIN_FREQUENCY} Hz</span>
            <span>{MAX_FREQUENCY} Hz</span>
          </div>
        </section>
      </div>
      {isMenuOpen && (
        <TuningMenu
          selectedTuning={selectedTuning}
          onSelect={chooseTuning}
          onClose={() => setIsMenuOpen(false)}
        />
      )}
    </main>
  );
}
