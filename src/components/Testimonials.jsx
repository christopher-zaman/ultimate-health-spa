import {
  testimonials,
  googleReviewsUrl,
} from "../content/testimonials";

export default function Testimonials({
  category = null,
  title = "Kind Words From Our Clients",
}) {
  const reviews = category
    ? testimonials.filter((review) =>
        review.tags.includes(category)
      )
    : testimonials.filter((review) => review.featured);

  if (!reviews.length) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#34291F] px-6 py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-5xl text-center">
          <p className="mb-5 text-sm font-medium uppercase tracking-[.25em] text-[#D4AD65]">
            Client Testimonials
          </p>

          <h2
            id="testimonials-heading"
            className="text-balance font-serif text-4xl font-normal leading-tight text-[#FCF8F2] md:text-5xl lg:text-6xl"
          >
            {title}
          </h2>

          <div className="mx-auto mt-8 h-px w-20 bg-[#D4AD65]" />
        </div>

        {/* Testimonial cards */}
        <div
          className={[
            "grid gap-7",
            reviews.length === 1
              ? "mx-auto max-w-2xl"
              : reviews.length === 2
                ? "mx-auto max-w-4xl md:grid-cols-2"
                : "lg:grid-cols-3",
          ].join(" ")}
        >
          {reviews.map((review) => (
            <figure
              key={review.id}
              className="flex h-full flex-col border border-[#D4AD65]/30 bg-[#403328] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#D4AD65]/70 md:p-10"
            >
              {/* Decorative quotation mark */}
              <span
                aria-hidden="true"
                className="mb-2 h-14 font-serif text-8xl leading-none text-[#D4AD65]"
              >
                &ldquo;
              </span>

              {/* Star rating */}
                <div
                className="mb-6 flex gap-1 text-lg text-[#D4AD65]"
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
                >
                {Array.from({ length: review.rating }, (_, index) => (
                    <span key={index} aria-hidden="true">
                    ★
                    </span>
                ))}
                </div>
                
              {/* Review */}
              <blockquote className="flex-1">
                <p className="font-serif text-xl leading-9 text-[#FCF8F2]">
                  {review.quote}
                </p>
              </blockquote>

              {/* Reviewer */}
              <figcaption className="mt-10 border-t border-[#D4AD65]/25 pt-6">
                <p className="text-lg font-medium text-[#F4D993]">
                  {review.name}
                </p>

                <p className="mt-2 text-sm text-[#D8CEC2]">
                  {review.category}
                </p>

                <p className="mt-3 text-xs uppercase tracking-[.18em] text-[#C9BBAA]">
                  {review.source + "\u00A0Review"}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Google reviews CTA */}
        <div className="mt-14 text-center">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-[#D4AD65] px-9 py-4 text-sm font-medium uppercase tracking-[.16em] text-[#F4D993] transition-all duration-300 hover:bg-[#D4AD65] hover:text-[#34291F]"
          >
            Read More Reviews

            <span
              aria-hidden="true"
              className="ml-3 text-lg"
            >
              ↗
            </span>
          </a>

          <p className="mt-6 text-sm text-[#C9BBAA]">
            Selected excerpts from Google reviews.
          </p>
        </div>

      </div>
    </section>
  );
}