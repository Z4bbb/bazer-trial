import Image from "next/image";
import { approachLead, steps } from "@/lib/site";
import { Container } from "@/components/ui/Container";

// Approach and process in one section: a short statement of how the company
// works, then three numbered steps. The "have this ready" tip lives in step 1.
export function HowItWorks() {
  return (
    <section id="how" className="bg-white py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-square overflow-hidden rounded-[4px] bg-iron sm:aspect-[16/10] lg:col-span-5 lg:aspect-[3/4]">
            <Image
              src="/images/risers-lids-level.jpg"
              alt="Two concrete septic tank lids, secured with chains, set in a mowed lawn"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[50%_60%] lg:object-[50%_50%]"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.14em] uppercase">
              <span aria-hidden="true" className="h-1 w-10 bg-amber" />
              Our approach
            </p>
            <h2 className="display-type text-[clamp(2.4rem,4.6vw,3.6rem)] text-balance">
              From first call to a plan.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-steel-dark">
              {approachLead}
            </p>

            <ol className="mt-8 border-b border-iron/15">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-iron/15 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-x-5"
                >
                  <span
                    aria-hidden="true"
                    className="display-type flex h-11 w-11 items-center justify-center bg-iron text-2xl text-amber sm:h-12 sm:w-12"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="heading-sub text-[1.25rem]">{s.title}</h3>
                    <p className="mt-1.5 max-w-xl leading-relaxed text-steel-dark">
                      {s.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
