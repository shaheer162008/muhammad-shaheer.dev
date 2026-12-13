import { Reveal } from "@/components/motion/reveal";
import { PillLink } from "@/components/ui/button";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function ServicesCta() {
  return (
    <Reveal className="pt-10 pb-8">
      <PillLink href="/contact" variant="primary">
        <span>Start a conversation</span>
        <ArrowUpRightIcon className="h-4 w-4" />
      </PillLink>
    </Reveal>
  );
}
