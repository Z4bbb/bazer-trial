import Image from "next/image";
import { services } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Services() {
  return (
    <section id="services" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.14em] uppercase">
                <span aria-hidden="true" className="h-1 w-10 bg-amber" />
                Services
              </p>
              <h2 className="display-type text-[clamp(2.5rem,5.4vw,4.25rem)]">
                Everything your septic system needs.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-steel-dark">
                From a backup in the yard to a brand-new system, here is what
                we do.
              </p>

              <div className="relative mt-9 aspect-[16/10] overflow-hidden rounded-[4px] bg-iron lg:aspect-[4/5]">
                <Image
                  src="/images/drain-field-chambers.jpg"
                  alt="A drain field trench lined with chambers, with a distribution box and an excavator behind it"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-[50%_62%] lg:object-[50%_50%]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-b border-iron/25">
              {services.map((s, i) => (
                <li
                  key={s.name}
                  className="group grid grid-cols-[3.75rem_1fr] gap-x-4 border-t border-iron/25 py-7 transition-colors hover:bg-white sm:grid-cols-[5.5rem_1fr] sm:py-8"
                >
                  <span
                    aria-hidden="true"
                    className="display-type text-5xl text-steel/70 transition-colors group-hover:text-iron sm:text-6xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="heading-sub text-[1.5rem] sm:text-[1.75rem]">
                      {s.name}
                    </h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-steel-dark">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Button
              href="#estimate"
              variant="outline-dark"
              size="lg"
              className="mt-8"
            >
              Request an estimate
            </Button>
          </div>
        </div>

      </Container>
    </section>
  );
}
