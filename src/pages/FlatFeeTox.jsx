import { Link } from "react-router-dom";

import GoldButton from "../components/GoldButton";
import ServiceCard from "../components/ServiceCard";
import BeforeAfterGallery from "../components/BeforeAfterGallery";
import Testimonials from "../components/Testimonials";
import FrequentlyAskedQuestions from "../components/FrequentlyAskedQuestions";

import { getServiceById } from "../lib/catalog";
import { trackBookingClick } from "../lib/analytics";
import { business } from "../content/business";

import {
  toxPackages,
  additionalToxServices,
  toxFaqs,
} from "../content/flatFeeTox";

function getPublishedService(id) {
  const service = getServiceById(id);

  return service?.publicationStatus === "published"
    ? service
    : null;
}

const packages = toxPackages
  .map((item) => ({
    ...item,
    service: getPublishedService(item.serviceId),
  }))
  .filter((item) => item.service);

const additionalServices = additionalToxServices
  .map(getPublishedService)
  .filter(Boolean);

function formatPrice(price) {
  if (!price || price.hidden || price.amount == null) {
    return "Contact for pricing";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price.amount);
}

export default function FlatFeeTox() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#34291F]">

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-40 lg:grid-cols-2 lg:pb-28 lg:pt-48">

          {/* Hero content */}
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[.25em] text-[#D4AD65]">
              Ultimate Health Spa · Leesburg, FL
            </p>

            <h1
              className="font-serif font-normal leading-[1.05] text-[#FCF8F2]"
              style={{
                fontSize: "clamp(3.5rem, 6vw, 6rem)",
                letterSpacing: "-0.035em",
              }}
            >
              Flat Fee
              <br />
              <span className="text-[#F4D993]">
                Tox.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-xl leading-9 text-[#E4D9C9]">
              Simple pricing. Personalized care.
            </p>

            <p className="mt-5 max-w-lg text-lg leading-8 text-[#D8CEC2]">
              Choose between Upper Face and Full Face
              treatments with clearly defined treatment
              areas and upfront pricing.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#tox-pricing"
                className="inline-flex items-center justify-center rounded-full bg-[#D4AD65] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#34291F] transition-colors duration-300 hover:bg-[#F4D993]"
              >
                Explore Pricing ↓
              </a>

              <Link
                to="/contact"
                className="border-b border-[#D4AD65] pb-1 text-sm font-medium text-[#FCF8F2] transition-colors hover:text-[#F4D993]"
              >
                Ask a Question
              </Link>
            </div>
          </div>

          {/* Hero photography */}
          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 border border-[#D4AD65]/60"
            />

            <img
              src="/images/treatments/amanda-injectables.webp"
              alt="Amanda providing an injectable treatment at Ultimate Health Spa"
              width="750"
              height="1000"
              fetchPriority="high"
              className="relative aspect-[3/4] w-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* Flat-fee pricing */}
      <section
        id="tox-pricing"
        className="scroll-mt-24 bg-[#F7F3EC] px-6 py-24 md:py-32"
      >
        <div className="mx-auto max-w-5xl">

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-5 text-sm font-medium uppercase tracking-[.25em] text-[#986E2D]">
              Transparent Pricing
            </p>

            <h2 className="text-balance font-serif text-4xl font-normal text-[#34291F] md:text-6xl">
              Choose Your Treatment
            </h2>

            <div className="mx-auto mt-8 h-px w-20 bg-[#D4AD65]" />

            <p className="mt-8 text-lg leading-8 text-stone-600">
              Both packages include Letybo or Xeomin.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {packages.map(({ service, areas }, index) => {
              const featured = index === 1;

              const bookingUrl =
                service.bookingUrlCandidate ||
                business.bookingUrl;

              return (
                <article
                  key={service.id}
                  className={[
                    "flex flex-col border p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl md:p-12",
                    featured
                      ? "border-[#D4AD65] bg-[#34291F] text-[#FCF8F2]"
                      : "border-[#D9CBB6] bg-[#FFFCF7] text-[#34291F]",
                  ].join(" ")}
                >
                  <p
                    className={[
                      "mb-5 text-xs font-semibold uppercase tracking-[.22em]",
                      featured
                        ? "text-[#F4D993]"
                        : "text-[#986E2D]",
                    ].join(" ")}
                  >
                    {areas.length} Treatment Areas
                  </p>

                  <h3 className="font-serif text-3xl md:text-4xl">
                    {service.name}
                  </h3>

                  <div className="mt-8 flex flex-wrap items-baseline gap-3">
                    <span
                      className={[
                        "font-serif text-5xl md:text-6xl",
                        featured
                          ? "text-[#F4D993]"
                          : "text-[#986E2D]",
                      ].join(" ")}
                    >
                      {formatPrice(service.price)}
                    </span>

                    {!service.price?.hidden &&
                      service.price?.amount != null && (
                        <span className="text-sm uppercase tracking-widest">
                          Flat Fee
                        </span>
                      )}
                  </div>

                  <div
                    className={[
                      "my-8 h-px",
                      featured
                        ? "bg-[#D4AD65]/40"
                        : "bg-[#D9CBB6]",
                    ].join(" ")}
                  />

                  <p className="mb-5 text-sm font-semibold uppercase tracking-wider">
                    What's Included
                  </p>

                  <ul className="flex-1 space-y-4">
                    {areas.map((area) => (
                      <li
                        key={area}
                        className="flex items-center gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className={
                            featured
                              ? "text-[#F4D993]"
                              : "text-[#986E2D]"
                          }
                        >
                          ✓
                        </span>

                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="mt-12"
                    onClickCapture={() =>
                      trackBookingClick(service, bookingUrl)
                    }
                  >
                    <GoldButton href={bookingUrl} external>
                      {service.bookingUrlCandidate
                        ? `Book ${service.name}`
                        : "View Booking Menu"}
                    </GoldButton>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-7 text-stone-600">
            Additional treatment areas may be available
            at an additional cost. Contact our team for
            questions about your treatment options.
          </p>

        </div>
      </section>

      {/* Individual treatments */}
      <section className="bg-white px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-5 text-sm font-medium uppercase tracking-[.25em] text-[#986E2D]">
              Additional Options
            </p>

            <h2 className="font-serif text-4xl font-normal text-[#34291F] md:text-5xl">
              Individual Treatments
            </h2>

            <p className="mt-6 text-lg leading-8 text-stone-600">
              These treatments are also available to book
              individually. Lip Flip and Tox Brow Lift are
              already included in Full Face Tox.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {additionalServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Treatment results */}
      <BeforeAfterGallery category="flat-fee-tox" />

      {/* Relevant testimonials */}
      <Testimonials
        category="flat-fee-tox"
        title="Our Clients' Experiences"
      />

      {/* Frequently asked questions */}
      <div className="bg-[#FCF8F2] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[.25em] text-[#986E2D]">
            Before Your Visit
          </p>

          <FrequentlyAskedQuestions
            faqs={toxFaqs}
            title="Flat Fee Tox FAQs"
            id="tox-faq"
          />
        </div>
      </div>

      {/* Final CTA */}
      <section className="bg-[#34291F] px-6 py-24 text-center md:py-32">
        <div className="mx-auto max-w-3xl">

          <p className="mb-5 text-sm uppercase tracking-[.25em] text-[#D4AD65]">
            Ultimate Health Spa
          </p>

          <h2 className="text-balance font-serif text-4xl font-normal text-[#FCF8F2] md:text-6xl">
            Ready to Book Your Visit?
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-[#D8CEC2]">
            Explore your treatment options and reserve
            your appointment at our Leesburg location.
          </p>

          <div className="mt-10">
            <GoldButton
              href={business.bookingUrl}
              external
            >
              Book Your Appointment
            </GoldButton>
          </div>

        </div>
      </section>
    </>
  );
}