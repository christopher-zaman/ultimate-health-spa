import { useRef, useState } from "react";
import { beforeAfterResults } from "../content/beforeAfter";

export default function BeforeAfterGallery({
  category = null,
  title = "Real Results",
}) {
  const dialogRef = useRef(null);

  const [selectedResult, setSelectedResult] = useState(null);

  const results = category
    ? beforeAfterResults.filter((result) =>
        result.tags.includes(category)
      )
    : beforeAfterResults.filter((result) => result.featured);

  function openResult(result) {
    setSelectedResult(result);
    dialogRef.current?.showModal();
  }

  function closeResult() {
    dialogRef.current?.close();
  }

  if (!results.length) return null;

  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="bg-[#F7F3EC] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-5 text-sm font-medium text-balance uppercase tracking-[.25em] text-[#B68B3B]">
            Before & After
          </p>

          <h2
            id="before-after-heading"
            className="font-serif text-4xl font-normal leading-tight text-[#34291F] md:text-6xl"
          >
            {title}
          </h2>

          <div className="mx-auto mt-8 h-px w-20 bg-[#D4AD65]" />

          <p className="mx-auto mt-8 max-w-2xl text-lg text-balance leading-8 text-stone-600">
            Explore real treatment results from our clients at Ultimate Health Spa.
          </p>
        </div>

        {/* Results grid */}
        <div
          className={[
            "mx-auto grid gap-8",
            results.length === 1
              ? "max-w-sm"
              : results.length === 2
              ? "max-w-2xl md:grid-cols-2"
                : "max-w-5xl md:grid-cols-3",
          ].join(" ")}
        >
          {results.map((result) => (
            <article
              key={result.id}
              className="group flex h-full flex-col border border-[#D9CBB6] bg-[#FFFCF7] p-4 transition-all duration-500 hover:-translate-y-1 hover:border-[#B68B3B] hover:shadow-xl"
            >
              {/* Comparison image */}
              <button
                type="button"
                onClick={() => openResult(result)}
                aria-label={`Enlarge ${result.title} comparison`}
                className="relative block w-full cursor-zoom-in overflow-hidden bg-[#F7F3EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68B3B]"
              >
                <img
                  src={result.image}
                  alt={result.alt}
                  loading="lazy"
                  decoding="async"
                  width="750"
                  height="1332"
                  className="block h-auto w-full object-contain"
                />

                {/* Enlarge icon */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#34291F]/85 text-xl text-[#F4D993] transition-colors duration-300 group-hover:bg-[#34291F]"
                >
                  ⤢
                </span>
              </button>

              {/* Caption */}
              <div className="flex flex-1 flex-col items-center px-3 pb-5 pt-7 text-center">
                <p className="mb-3 text-xs font-medium uppercase text-balance tracking-[.18em] text-[#986E2D]">
                  {result.category}
                </p>

                <h3 className="font-serif text-2xl text-[#34291F]">
                  {result.title}
                </h3>

                <button
                  type="button"
                  onClick={() => openResult(result)}
                  className="mt-5 cursor-pointer border-b border-[#D4AD65] pb-1 text-sm font-medium text-[#795727] transition-colors duration-300 hover:text-[#34291F]"
                >
                  View Comparison
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mx-auto mt-12 max-w-2xl text-center text-balance text-sm leading-6 text-stone-600">
          Individual results may vary. Photographs are provided
          for illustrative purposes and do not guarantee a
          particular outcome.
        </p>

      </div>

      {/* Image lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Enlarged treatment comparison"
        onClose={() => setSelectedResult(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeResult();
          }
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] w-fit max-w-[94vw] overflow-auto border border-[#D4AD65]/50 bg-[#FFFCF7] p-0 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-4 md:p-6">

          {/* Close button */}
          <button
            type="button"
            onClick={closeResult}
            aria-label="Close comparison"
            className="absolute right-6 top-6 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#34291F] text-3xl text-white transition-colors hover:bg-[#795727]"
          >
            ×
          </button>

          {selectedResult && (
            <>
              <img
                src={selectedResult.image}
                alt={selectedResult.alt}
                className="mx-auto max-h-[78dvh] max-w-full object-contain"
              />

              <div className="pt-4 text-center">
                <h3 className="font-serif text-2xl text-[#34291F]">
                  {selectedResult.title}
                </h3>

                <p className="mt-1 text-sm text-balance text-stone-600">
                  {selectedResult.category}
                </p>
              </div>
            </>
          )}

        </div>
      </dialog>
    </section>
  );
}