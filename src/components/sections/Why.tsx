import Image from "next/image";
import { approach, beforeYouCall } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function Why() {
  return (
    <section id="why" className="bg-paper-deep py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-iron lg:col-span-6 lg:aspect-[5/4]">
            <Image
              src="/images/risers-concrete-lids.jpg"
              alt="Two concrete septic tank lids with vent pipes set in a mowed lawn"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[35%_50%]"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.14em] uppercase">
              <span aria-hidden="true" className="h-1 w-10 bg-amber" />
              Our approach
            </p>
            <h2 className="display-type text-[clamp(2.4rem,4.3vw,3.6rem)]">
              Clear answers about your septic system.
            </h2>

            <ul className="mt-8 space-y-6">
              {approach.map((a) => (
                <li key={a.title} className="border-l-[6px] border-amber pl-5">
                  <h3 className="heading-sub text-[1.3rem]">{a.title}</h3>
                  <p className="mt-1.5 text-steel-dark">{a.detail}</p>
                </li>
              ))}
            </ul>

            <p className="mt-8 rounded-[4px] bg-white px-5 py-4 text-sm leading-relaxed text-iron/85">
              {beforeYouCall}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
