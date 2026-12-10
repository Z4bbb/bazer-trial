import Image from "next/image";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { services, site, trust } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoogleBadge } from "@/components/ui/GoogleBadge";

const trustIcons = [ShieldCheck, MapPin, Clock];

// The hero is sized to the visible screen (minus the sticky header) so the
// call button, Google badge and trust strip are all seen without scrolling.
// The headline scales with viewport height as well as width for the same reason.
export function Hero() {
  return (
    <section
      id="top"
      className="focus-light relative isolate flex flex-col overflow-hidden bg-iron pb-[clamp(18px,3.2vw,52px)] text-white lg:min-h-[min(calc(100svh-84px),46rem)] [clip-path:polygon(0_0,100%_0,100%_calc(100%-clamp(18px,3.2vw,52px)),0_100%)]"
    >
      {/* The photo is wider than the frame, so object-cover crops it: "sizes" is
          set above the frame width on smaller screens so the browser loads a
          large enough file. Photo fills the frame on phones and sits in the right-hand side on
          desktop so the subject stays clear of the headline. */}
      <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[66%]">
        <Image
          src="/images/hero-backhoe-trench.jpg"
          alt="A crew opening a trench with a backhoe on a grassy residential lot"
          fill
          preload
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1280px) 66vw, 170vw"
          className="object-cover object-[45%_42%]"
        />
        {/* Phones: even scrim for text contrast. Desktop: fade from the text side only. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-iron/60 md:bg-gradient-to-r md:from-iron md:via-iron/10 md:to-transparent"
        />
      </div>

      <div className="flex flex-1 items-center">
        <Container className="py-7 sm:py-12 lg:py-8">
          <div className="max-w-[48rem]">
            <h1 className="display-type text-[clamp(2.05rem,min(6.4vw,7.6vh),5.25rem)] min-[360px]:text-[clamp(2.4rem,min(6.4vw,7.6vh),5.25rem)]">
              Septic repair and <span className="text-amber">new systems</span>{" "}
              in {site.region}.
            </h1>

            <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-white/90 max-sm:[@media(max-height:700px)]:hidden sm:text-lg lg:mt-4">
              Slow drains, backups, a soggy yard, or a new build that needs a
              system? Tell us what&rsquo;s going on.
            </p>

            {/* The full list appears in Services below, so phones skip these tags. */}
            <ul
              aria-label="Services"
              className="mt-5 hidden flex-wrap gap-2 sm:flex lg:mt-4"
            >
              {services.map((s) => (
                <li
                  key={s.name}
                  className="rounded-[3px] border border-white/35 px-2.5 py-1 text-[0.8rem] font-semibold text-white/90"
                >
                  {s.name}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row lg:mt-6">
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

            {/* Below xl the badge sits here; from xl up it joins the trust strip. */}
            <GoogleBadge className="mt-5 xl:hidden" />
          </div>
        </Container>
      </div>

      {/* Trust strip: always in the flow, directly under the content. */}
      <div className="border-t border-white/20 bg-iron/85">
        <Container className="xl:flex xl:items-center xl:justify-between xl:gap-8">
          <ul className="grid grid-cols-3 divide-x divide-white/15 xl:flex xl:divide-x">
            {trust.map((t, i) => {
              const Icon = trustIcons[i];
              return (
                <li
                  key={t.label}
                  className="flex flex-col items-start gap-1.5 px-2 py-3 first:pl-0 sm:flex-row sm:items-center sm:gap-3 sm:px-6 sm:py-4 xl:py-3.5"
                >
                  <Icon
                    size={20}
                    strokeWidth={2.25}
                    className="shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <span className="text-[0.78rem] leading-tight font-bold tracking-wide uppercase sm:text-sm">
                    {t.label}
                  </span>
                </li>
              );
            })}
          </ul>
          <GoogleBadge className="max-xl:hidden" />
        </Container>
      </div>
    </section>
  );
}
