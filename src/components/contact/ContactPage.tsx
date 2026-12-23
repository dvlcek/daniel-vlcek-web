import Link from "@/components/site/MarketingLink";
import { ArrowLeft, ArrowUpRight, Clock3, Mail, Video } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";

import { BookingWizard } from "@/components/booking/BookingWizard";
import { Container } from "@/components/ui/Container";
import { legalContactEmail } from "@/lib/legal-details";

const focusClass = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8054]";

export function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-[#020609] text-white">
      <header className="border-b border-white/[0.08]">
        <Container>
          <div className="mx-auto flex min-h-14 max-w-[1180px] items-center justify-between gap-4 sm:min-h-16">
            <Link href="/" className={`${focusClass} inline-flex min-h-11 items-center text-[12px] font-semibold uppercase tracking-[0.24em] transition-opacity duration-150 hover:opacity-75 motion-reduce:transition-none`}>
              Daniel VLKO
            </Link>
            <Link href="/" className={`${focusClass} inline-flex min-h-11 items-center gap-2 text-[12px] text-white/65 transition-colors duration-150 hover:text-white motion-reduce:transition-none`}>
              <ArrowLeft size={15} strokeWidth={1.7} aria-hidden="true" />
              Back to website
            </Link>
          </div>
        </Container>
      </header>

      <Container className="pb-10 pt-5 sm:pb-16 sm:pt-8 lg:pt-11">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-4 sm:mb-6">
            <h1 id="booking-heading" className="text-[30px] font-medium leading-[1.05] tracking-[-0.055em] min-[380px]:text-[34px] sm:text-[49px] lg:text-[54px]">
              Book a strategy call<span className="text-[#FF8054]">.</span>
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[11px] text-white/75 min-[380px]:gap-x-4 min-[380px]:text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5"><Clock3 size={15} aria-hidden="true" />30 minutes</span>
              <span className="inline-flex items-center gap-1.5"><Video size={15} aria-hidden="true" />Video call</span>
              <span>Free, no obligation</span>
            </div>
          </div>

          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:gap-6">
            <section id="booking" aria-labelledby="booking-heading" className="min-w-0 scroll-mt-4 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#081015]">
              <BookingWizard />
            </section>

            <aside aria-label="About the strategy call" className="rounded-2xl border border-white/[0.1] bg-[#060B0F] px-4 py-4 sm:px-6 sm:py-5">
              <h2 className="text-[18px] font-medium tracking-[-0.025em]">What we’ll cover</h2>
              <p className="mt-1.5 text-sm leading-6 text-white/70">We’ll discuss what you want to improve, where your team gets stuck, and what makes sense to tackle first.</p>
              <div className="mt-4 border-t border-white/[0.1] pt-2">
                <a href={`mailto:${legalContactEmail}`} className={`${focusClass} inline-flex min-h-11 max-w-full items-center gap-2.5 text-sm text-white/85 hover:text-[#FF8054]`}>
                  <Mail size={16} className="shrink-0" aria-hidden="true" />
                  <span className="break-all">{legalContactEmail}</span>
                  <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
                </a>
                <details>
                  <summary className={`${focusClass} cursor-pointer py-2 text-sm text-white/85`}>Send an enquiry</summary>
                  <div className="mt-2"><ContactForm /></div>
                </details>
              </div>
            </aside>
          </div>
        </div>
      </Container>
    </main>
  );
}
