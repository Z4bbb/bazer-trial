import Image from "next/image";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { site, trust } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoogleBadge } from "@/components/ui/GoogleBadge";

const trustIcons = [ShieldCheck, MapPin, Clock];

// Split composition. Phones and tablets: a full-colour photo band on top, then
// the message on solid charcoal. Desktop (lg+): text on charcoal at the left, the
// photo in full colour at the right behind an angled edge. The photo is never
// faded or overlaid, and the headline never sits on top of it.
export function Hero() {
  return (
    <section
      id="top"
      className="focus-light relative isolate flex flex-col bg-iron pb-[clamp(18px,3.2vw,52px)] text-white lg:min-h-[min(calc(100svh-84px),46rem)] [clip-path:polygon(0_0,100%_0,100%_calc(100%-clamp(18px,3.2vw,52px)),0_100%)]"
    >
      <div className="relative flex flex-1 flex-col">
        <div className="relative h-[clamp(110px,20svh,240px)] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_100%,0_calc(100%-14px))] sm:h-[clamp(200px,26svh,280px)] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[max(54%,calc((100%-1200px)/2+42rem))] lg:h-auto lg:[clip-path:polygon(clamp(40px,6vw,96px)_0,100%_0,100%_100%,0_100%)]">
          <Image
            src="/images/hero-backhoe-trench.jpg"
            alt="A crew opening a trench with a backhoe on a grassy residential lot"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover object-[45%_38%] lg:object-[38%_45%]"
          />
        </div>

        <div className="flex flex-1 items-center">
          <Container className="py-5 sm:py-9 lg:py-8">
            <div className="max-w-[42rem]">
              <h1 className="display-type text-[clamp(2.05rem,9vw,3.4rem)] text-balance min-[360px]:text-[clamp(2.3rem,9vw,3.4rem)] lg:text-[clamp(2.2rem,3.3vw,3rem)] lg:text-wrap">
                <span className="text-amber">Septic repair</span> and new
                systems in {site.region}.
              </h1>

              <p className="mt-4 max-w-[30rem] text-base leading-relaxed text-pretty text-white/85 max-sm:[@media(max-height:760px)]:hidden sm:text-lg lg:mt-5">
                Backups, slow drains, a soggy yard, or a new build that needs a
                system: call or send a request.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-6">
                <Button href={site.phoneHref} size="lg">
                  <Phone size={20} strokeWidth={2.5} aria-hidden="true" />
                  Call {site.phoneDisplay}
                </Button>
                {/* Phones already have an Estimate button in the sticky bar. */}
                <Button
                  href="#estimate"
                  variant="outline-light"
                  size="lg"
                  className="max-sm:hidden"
                >
                  Request an estimate
                </Button>
              </div>

              <GoogleBadge className="mt-4" />
            </div>
          </Container>
        </div>
      </div>

      <div className="border-t border-white/20">
        <Container>
          <ul className="grid grid-cols-3 divide-x divide-white/15">
            {trust.map((t, i) => {
              const Icon = trustIcons[i];
              return (
                <li
                  key={t.label}
                  className="flex flex-col items-start gap-1.5 px-2 py-3 first:pl-0 sm:flex-row sm:items-center sm:gap-3 sm:px-6 sm:py-4"
                >
                  <Icon
                    size={20}
                    strokeWidth={2.25}
                    className="shrink-0 text-amber max-sm:[@media(max-height:620px)]:hidden"
                    aria-hidden="true"
                  />
                  <span className="text-[0.78rem] leading-tight font-bold tracking-wide uppercase sm:text-sm">
                    {t.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </Container>
      </div>
    </section>
  );
}
