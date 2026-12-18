import { business } from "../content/business";
import GoldButton from "./GoldButton";

const heroImage = "/images/hero-facial-treatment.webp";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85svh] max-h-none items-center overflow-hidden bg-stone-800 lg:min-h-[min(85svh,900px)]">

      {/* Prioritized hero image */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/60 to-stone-900/20" />

      {/* Hero content */}
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40 md:pb-32 md:pt-44">

        <p className="mb-5 text-sm uppercase tracking-[.22em] text-amber-200">
          Ultimate Health Spa · Leesburg, Florida
        </p>

        <h1
          className="max-w-5xl text-white"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(3rem, 6.5vw, 6.5rem)",
            fontWeight: 400,
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
            wordSpacing: "0.06em",
          }}
        >
          Home of the
          <br />
          <span className="text-[#F4D993]">
            Flat Fee Botox
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-lg leading-relaxed text-stone-100 md:text-xl">
          Discover personalized aesthetic treatments,
          transparent pricing, and exceptional care in
          the heart of Leesburg.
        </p>

        <p className="mt-4 max-w-xl text-base leading-7 text-stone-200">
          Upper Face and Full Face packages include
          Letybo or Xeomin.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-5">

          <GoldButton to="/services/flat-fee-tox">
            EXPLORE FLAT FEE BOTOX
          </GoldButton>

          <a
            href={business.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/70 px-8 py-4 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-stone-900"
          >
            BOOK AN APPOINTMENT
          </a>

        </div>
      </div>
    </section>
  );
}