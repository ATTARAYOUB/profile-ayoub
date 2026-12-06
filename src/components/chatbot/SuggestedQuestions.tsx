import { suggestedQuestions } from "../../data/chatbotKnowledge";

export function SuggestedQuestions({
  onSelect,
  disabled,
}: {
  onSelect: (question: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Suggested questions">
      {suggestedQuestions.map((question) => (
        <button
          key={question}
          type="button"
          onClick={() => onSelect(question)}
          disabled={disabled}
          className="rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1.5 text-left text-[11.5px] leading-snug text-ink/80 transition-colors hover:border-accent2/50 hover:bg-accent2/10 hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          {question}
        </button>
      ))}
    </div>
  );
}
