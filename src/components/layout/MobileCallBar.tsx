import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";

// Persistent call and estimate actions on phones. Hidden from md up, where
// the header already carries the call action. The page wrapper reserves the
// same height at the bottom so this bar never covers content.
export function MobileCallBar() {
  return (
    <div className="focus-light fixed inset-x-0 bottom-0 z-50 grid h-[4.5rem] grid-cols-[1.5fr_1fr] gap-2.5 border-t border-white/10 bg-iron px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <Button href={site.phoneHref} className="h-12 px-3 text-sm">
        <Phone size={18} strokeWidth={2.5} aria-hidden="true" />
        Call now
      </Button>
      <Button
        href="#estimate"
        variant="outline-light"
        className="h-12 px-3 text-sm"
      >
        Estimate
      </Button>
    </div>
  );
}
