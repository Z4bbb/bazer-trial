import { Phone } from "lucide-react";
import { navLinks, photoCredits, services, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const linkClass =
  "text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="focus-light relative bg-iron text-white [clip-path:polygon(0_clamp(18px,3.2vw,52px),100%_0,100%_100%,0_100%)]">
      <Container className="pt-24 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pt-32 md:pb-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Logo variant="white" height={104} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
              Septic repair, new systems, drain fields, aerobic systems, pumps
              and lift stations, risers and lids.
            </p>
          </div>

          <nav aria-label="Services" className="md:col-span-3">
            <h2 className="heading-sub text-base text-white">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.name}>
                  <a href="#services" className={linkClass}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="heading-sub text-base text-white">Get in touch</h2>
            <a
              href={site.phoneHref}
              className="display-type mt-3 block text-[2.6rem] text-white transition-colors hover:text-amber"
            >
              {site.phoneDisplay}
            </a>
            <Button
              href={site.phoneHref}
              className="mt-4 w-full sm:w-auto"
              size="lg"
            >
              <Phone size={20} strokeWidth={2.5} aria-hidden="true" />
              Call now
            </Button>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 text-[0.8rem] leading-relaxed text-white/60">
          <p>
            &copy; {site.name} &middot; {site.region}
          </p>
          <p className="mt-3">
            <span className="font-semibold text-white/75">Image credits:</span>{" "}
            {photoCredits.map((c, i) => (
              <span key={c.sourceUrl}>
                {i > 0 && " · "}
                <a
                  href={c.sourceUrl}
                  className="underline underline-offset-2 hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.use}
                </a>{" "}
                by {c.author} (
                <a
                  href={c.licenseUrl}
                  className="underline underline-offset-2 hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.license}
                </a>
                , cropped)
              </span>
            ))}
          </p>
        </div>
      </Container>
    </footer>
  );
}
