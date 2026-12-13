import { tickerItems } from "@/data/home";

export function TechTicker() {
  return (
    <section
      aria-hidden="true"
      className="ticker-wrapper mt-24 w-full overflow-hidden border-y border-[var(--border)] py-5 select-none sm:mt-[120px]"
    >
      <div className="ticker-track">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className="flex shrink-0 items-center gap-12 pr-12"
          >
            {tickerItems.map((item) => (
              <span
                key={`${dupIndex}-${item}`}
                className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] whitespace-nowrap text-[var(--ticker-dim)] transition-colors duration-300 hover:text-[var(--text-muted)]"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
