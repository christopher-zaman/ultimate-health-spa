export default function FrequentlyAskedQuestions({
  faqs = [],
  title = "Frequently asked questions",
  id = "frequently-asked-questions",
  className = "",
}) {
  if (!faqs.length) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={className}
    >
      <h2
        id={`${id}-heading`}
        className="mb-8 font-serif text-3xl font-normal text-[#34291F] md:text-4xl"
      >
        {title}
      </h2>

      <div className="divide-y divide-[#D9CBB6] border-y border-[#D9CBB6]">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group py-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-[#34291F] transition-colors duration-300 hover:text-[#B68B3B] [&::-webkit-details-marker]:hidden">
              {faq.question}

              <span
                aria-hidden="true"
                className="shrink-0 text-2xl font-light text-[#B68B3B] transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>

            <p className="mt-4 max-w-3xl pr-6 leading-8 text-stone-600">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}