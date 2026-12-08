import type { Metadata } from "next";
import Image from "next/image";
import SiteFooter from "../ui/site-footer";
import SubpageHeader from "../ui/subpage-header";

export const metadata: Metadata = {
  title: "About | Borel Creative Services",
  description:
    "Who runs Borel Creative Services, and how we get Houston remodeling contractors exclusive homeowner leads.",
};

const BOOKING_URL = "https://calendar.app.google/BY7Ee6NkvKMk76Bd6";

export default function AboutPage() {
  return (
    <div className="home-page about-page">
      <SubpageHeader current="about" />

      <main>
        <section className="section about-intro">
          <div className="container">
            <p className="eyebrow">About Borel Creative Services</p>
            <h1 className="about-title">
              Exclusive leads. Fast follow-up. No retainers. On purpose.
            </h1>
            <p className="about-lede">
              Borel Creative Services is a Houston pay-per-lead service for home remodeling
              contractors: flooring, bathrooms, kitchens, and full remodels. We run the ads,
              follow up with every homeowner in under 60 seconds, and send you only
              verified inquiries that are never shared with another contractor.
            </p>
            <ul className="about-chips" aria-label="At a glance">
              <li>Houston-based</li>
              <li>Pay per qualified lead</li>
              <li>No monthly retainers</li>
            </ul>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container services-layout">
            <div>
              <p className="eyebrow">Meet the founder</p>
              <h2 className="services-headline">Joshua Nguyen</h2>
              <p className="about-aside">The person you talk to on your intro call.</p>
              <Image
                className="about-photo"
                src="/assets/joshua-nguyen.jpg"
                alt="Joshua Nguyen, founder of Borel Creative Services"
                width={833}
                height={1041}
                sizes="(max-width: 900px) 70vw, 320px"
              />
            </div>
            <div className="about-body">
              <p>
                Joshua Nguyen is the founder of Borel Creative Services. He is from Houston,
                and Houston is where he works.
              </p>
              <p>
                Before Borel, he interned at Rice Management Company, where he automated
                processes for the investment and operations teams using AI workflows.
              </p>
              <p>
                He started Borel after seeing that home service owners don&rsquo;t want to
                learn and build AI workflows themselves. So he handles it for them: the ads,
                the follow-up, and the systems behind them, so contractors get more
                qualified leads and can stay focused on the job.
              </p>
              <p className="about-note">
                Questions first?{" "}
                <a className="contact-link" href="mailto:joshuanguyen@borelcreativeservice.com">
                  joshuanguyen@borelcreativeservice.com
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container services-layout">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="services-headline">
                The ads find the homeowners. You quote and close.
              </h2>
              <p className="about-aside">
                One system, a limited number of contractors per area, and nothing shared.
              </p>
            </div>
            <div>
              <div className="about-cards">
                <article className="card">
                  <h3 className="services-headline">Job-specific local ads</h3>
                  <p>
                    Meta ads for your highest-margin work, only inside the Houston-area zip
                    codes you want.
                  </p>
                </article>
                <article className="card">
                  <h3 className="services-headline">60-second follow-up</h3>
                  <p>
                    Every homeowner gets a text within 60 seconds to confirm the project, so
                    they stay warm while you are on a job.
                  </p>
                </article>
                <article className="card">
                  <h3 className="services-headline">A limited roster</h3>
                  <p>
                    We only work with a limited number of contractors per trade in each
                    area, so we are not competing against our own clients.
                  </p>
                </article>
                <article className="card">
                  <h3 className="services-headline">Simple terms</h3>
                  <p>
                    Prepaid lead packs, starting at $75 per qualified lead. No long-term
                    contracts and no management retainers.
                  </p>
                </article>
              </div>
              <p className="about-note">
                See the full system on the{" "}
                <a className="contact-link" href="/#services">
                  home page
                </a>
                , or the results in our{" "}
                <a className="contact-link" href="/case-studies">
                  case studies
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="cta-box about-cta">
              <h2 className="cta-box-title">
                Want exclusive homeowner leads in your zip codes?
              </h2>
              <p className="cta-box-text">No monthly retainers, no long-term contracts.</p>
              <a
                className="cta-box-button"
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
              >
                Book a 20-Min Intro Call
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
