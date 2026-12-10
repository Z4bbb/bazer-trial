import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EstimateForm } from "./EstimateForm";

export function Estimate() {
  return (
    <section id="estimate" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.14em] uppercase">
              <span aria-hidden="true" className="h-1 w-10 bg-amber" />
              Estimate
            </p>
            <h2 className="display-type text-[clamp(2.5rem,5.4vw,4.25rem)] text-balance">
              Start with a quick request.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-steel-dark">
              Choose the service you need and leave a number where we can reach you.
            </p>

            <div className="mt-10 border-t-4 border-iron pt-6">
              <p className="text-sm font-bold tracking-[0.1em] uppercase">
                Rather talk it through?
              </p>
              <a
                href={site.phoneHref}
                className="display-type mt-1 block text-[clamp(2.75rem,6vw,4.5rem)] transition-colors hover:text-steel-dark"
              >
                {site.phoneDisplay}
              </a>
              <Button
                href={site.phoneHref}
                size="lg"
                className="mt-5 w-full sm:w-auto"
              >
                <Phone size={20} strokeWidth={2.5} aria-hidden="true" />
                Call now
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EstimateForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
