import { agentRules } from "@/data/design-system";
import { Reveal } from "@/components/motion/reveal";
import { RulesIcon } from "@/components/ui/icons";

export function AgentRules() {
  return (
    <section aria-label="Rules for AI agents" className="pb-20">
      <Reveal>
        <p className="mb-6 inline-flex items-center gap-2 font-mono-label">
          <RulesIcon className="h-4 w-4" />
          <span>06 · RULES FOR AI AGENTS</span>
        </p>
        <div className="border-t border-[var(--border)]">
          {agentRules.map((rule) => (
            <div
              key={rule.number}
              className="grid grid-cols-[44px_1fr] items-baseline gap-4 border-b border-[var(--border)] py-4"
            >
              <span className="font-mono text-[12px] text-[var(--accent)]">
                {rule.number}
              </span>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[var(--text)]">
                {rule.text}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
