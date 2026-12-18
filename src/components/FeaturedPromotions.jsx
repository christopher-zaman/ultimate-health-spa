import GoldButton from "./GoldButton";
import { toxPackages } from "../content/flatFeeTox";
import { getServiceById } from "../lib/catalog";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const packages = toxPackages
  .map(({ serviceId }) => getServiceById(serviceId))
  .filter(
    (service) =>
      service?.publicationStatus === "published" &&
      !service.price?.hidden &&
      service.price?.amount != null
  );

export default function FeaturedPromotions() {
  return (
    <section
      id="featured-promotions"
      aria-labelledby="featured-promotions-heading"
      className="bg-[#FFFCF7] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-5 text-sm font-medium uppercase tracking-[.25em] text-[#986E2D]">
            Ultimate Health Spa
          </p>

          <h2
            id="featured-promotions-heading"
            className="text-balance font-serif text-4xl font-normal leading-tight text-[#34291F] md:text-6xl"
          >
            Discover Our
            <span className="block text-[#B68B3B]">
              Signature Services
            </span>
          </h2>

          <div className="mx-auto mt-8 h-px w-20 bg-[#D4AD65]" />
        </div>

        {/* Featured cards */}
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Amanda */}
          <article className="group flex h-full flex-col overflow-hidden border border-[#D9CBB6] bg-white transition-all duration-500 hover:border-[#B68B3B] hover:shadow-xl">

            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="/images/treatments/amanda-injectables.webp"
                alt="Amanda providing an aesthetic treatment at Ultimate Health Spa"
                width="750"
                height="1000"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_40%] transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute bottom-0 left-0 bg-[#34291F] px-6 py-3">
                <p className="text-xs font-medium uppercase tracking-[.2em] text-[#F4D993]">
                  Aesthetic Treatments
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-8 md:p-12">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[#986E2D]">
                Amanda Gaskin, MSN, APRN
              </p>

              <h3 className="text-balance font-serif text-4xl font-normal leading-tight text-[#34291F] md:text-5xl">
                Flat Fee Botox
              </h3>

              <p className="mt-6 leading-8 text-stone-600">
                Choose the treatment areas that suit your
                aesthetic goals with straightforward,
                upfront pricing. Both packages include
                Letybo or Xeomin.
              </p>

              {/* Dynamic package pricing */}
              <div className="mt-8 border-y border-[#E5D8C3] py-5">

                {packages.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between gap-4 py-2"
                  >
                    <span className="text-base text-[#34291F]">
                      {service.name}
                    </span>

                    <span className="font-serif text-2xl text-[#986E2D]">
                      {priceFormatter.format(
                        service.price.amount
                      )}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-auto pt-10">
                <GoldButton to="/services/flat-fee-tox">
                  EXPLORE FLAT FEE BOTOX
                </GoldButton>
              </div>

            </div>
          </article>

          {/* Soni */}
          <article className="group flex h-full flex-col overflow-hidden border border-[#D9CBB6] bg-white transition-all duration-500 hover:border-[#B68B3B] hover:shadow-xl">

            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="/images/team/soni-gomez-portrait.webp"
                alt="Soni Gomez at Ultimate Health Spa"
                width="750"
                height="1125"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_15%] transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute bottom-0 left-0 bg-[#34291F] px-6 py-3">
                <p className="text-xs font-medium uppercase tracking-[.2em] text-[#F4D993]">
                  Beauty & Skincare
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-8 md:p-12">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[#986E2D]">
                Soni Gomez
              </p>

              <h3 className="text-balance font-serif text-4xl font-normal leading-tight text-[#34291F] md:text-5xl">
                Home of Lake County's
                <span className="block text-[#986E2D]">
                  #1 Waxer
                </span>
              </h3>

              <p className="mt-6 leading-8 text-stone-600">
                Discover personalized beauty and skincare
                services with Soni Gomez, from professional
                waxing and custom facials to brow and lash
                treatments.
              </p>

              {/* Service highlights */}
              <ul className="mt-8 grid grid-cols-1 gap-4 border-y border-[#E5D8C3] py-6 sm:grid-cols-2">

                {[
                  "Professional Waxing",
                  "Custom Facials",
                  "Brow Treatments",
                  "Lash Lift & Tint",
                ].map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-3 text-[#34291F]"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[#986E2D]"
                    >
                      ✓
                    </span>

                    {service}
                  </li>
                ))}

              </ul>

              <div className="mt-auto pt-10">
                <GoldButton to="/services/waxing-lashes">
                  EXPLORE SONI'S SERVICES
                </GoldButton>
              </div>

            </div>
          </article>

        </div>
      </div>
    </section>
  );
}