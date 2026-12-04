"use client";

import { ChevronDown } from "lucide-react";

type FaqItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  idPrefix: string;
};

export default function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
  idPrefix,
}: FaqItemProps) {
  const buttonId = `${idPrefix}-button`;
  const panelId = `${idPrefix}-panel`;

  return (
    <article
      className={`group relative overflow-hidden rounded-[1.5rem] border-2 bg-surface transition-[border-color,box-shadow] duration-250 ${
        isOpen
          ? "border-primary shadow-[0_5px_0_#bae6fd]"
          : "border-border hover:border-sky-bright"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-3 left-0 w-1.5 origin-top rounded-r-full bg-action transition-transform duration-250 ease-out ${
          isOpen ? "scale-y-100" : "scale-y-0"
        }`}
      />

      <button
        id={buttonId}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-ink transition-colors hover:bg-surface-sunk/50 focus-visible:ring-4 focus-visible:ring-primary/25 sm:px-6 sm:text-lg"
      >
        <span className="transition-colors duration-200 group-hover:text-primary">
          {question}
        </span>

        <span
          aria-hidden="true"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-250 ease-out ${
            isOpen
              ? "rotate-180 bg-primary text-white"
              : "rotate-0 bg-surface-sunk text-primary group-hover:bg-sky-bright/25"
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <div
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-250 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            className="border-t border-border bg-surface-sunk/45 px-5 py-4 sm:px-6"
          >
            <p
              className={`text-sm leading-relaxed text-muted transition-all duration-250 ease-out sm:text-base ${
                isOpen
                  ? "translate-y-0 opacity-100 delay-75"
                  : "-translate-y-1 opacity-0"
              }`}
            >
              {answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
