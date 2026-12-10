import { steps } from "@/lib/site";
import { Container } from "@/components/ui/Container";

// Light, compact process band. The numerals are solid and the amber bar carries
// the accent, so contrast holds on the white background.
export function HowItWorks() {
  return (
    <section id="how" className="bg-white py-14 md:py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.14em] uppercase">
              <span aria-hidden="true" className="h-1 w-10 bg-amber" />
              How it works
            </p>
            <h2 className="display-type text-[clamp(2.25rem,4.2vw,3.25rem)]">
              From first call to a plan.
            </h2>
          </div>

          <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6 lg:col-span-8">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span
                  aria-hidden="true"
                  className="display-type block text-5xl leading-none"
                >
                  {i + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-3 mb-4 block h-1 w-10 bg-amber"
                />
                <h3 className="heading-sub text-[1.15rem] sm:text-[1.1rem] md:text-[1.2rem]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-steel-dark">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
