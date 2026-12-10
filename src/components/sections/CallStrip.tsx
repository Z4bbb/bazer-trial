import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// Mid-page call prompt: a plain amber band, deliberately not decorated.
export function CallStrip() {
  return (
    <section aria-label="Call us" className="bg-amber text-iron">
      <Container className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <p className="display-type max-w-xl text-[clamp(1.9rem,3.6vw,2.75rem)]">
          Not sure what you need? Call and tell us what&rsquo;s happening.
        </p>
        <Button href={site.phoneHref} variant="ink" size="lg">
          <Phone size={20} strokeWidth={2.5} aria-hidden="true" />
          {site.phoneDisplay}
        </Button>
      </Container>
    </section>
  );
}
