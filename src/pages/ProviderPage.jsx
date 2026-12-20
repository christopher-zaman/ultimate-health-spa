import { Link } from "react-router-dom";
import GoldButton from "../components/GoldButton";
import Testimonials from "../components/Testimonials";
import { business } from "../content/business";
import { getServiceById } from "../lib/catalog";
import { trackBookingClick } from "../lib/analytics";
import { soni } from "../content/soni";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function priceLabel(price) {
  if (!price || price.hidden || price.amount == null) return "Contact for pricing";
  const value = currency.format(price.amount);
  if (price.displayAsPlus) return value + "+";
  return price.varies ? "From " + value : value;
}

function ServiceMenu({ group, labels }) {
  const services = group.ids.map(getServiceById)
    .filter((item) => item?.publicationStatus === "published");
  if (!services.length) return null;
  return (
    <section className="border-t border-[#B68B3B] pt-5">
      <h3 className="mb-4 font-serif text-3xl">{group.title}</h3>
      <ul className="divide-y divide-[#DDCFBA]">
        {services.map((service) => {
          const href = service.bookingUrlCandidate || business.bookingUrl;
          return (
            <li key={service.id}>
              <a href={href} target="_blank" rel="noopener noreferrer"
                onClick={() => trackBookingClick(service, href)}
                className="group flex min-h-14 items-center justify-between gap-4 py-3 hover:text-[#81591D]">
                <span className="group-hover:underline">
                  {labels[service.id] || service.name}
                </span>
                <span className="text-right text-sm text-[#795727]">
                  {priceLabel(service.price)} <span aria-hidden="true">↗</span>
                </span>
                <span className="sr-only">Open GlossGenius in a new tab</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function ProviderPage({ provider = soni }) {
  return (
    <>
      <section className="bg-[#34291F] text-[#FFFCF7]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-36 lg:grid-cols-2 lg:py-36">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[.2em] text-[#F4D993]">
              Meet the team · Leesburg, Florida
            </p>
            <h1 className="font-serif text-5xl md:text-7xl">{provider.name}</h1>
            <p className="mt-5 font-serif text-3xl text-[#F4D993]">{provider.title}</p>
            <p className="my-8 max-w-lg text-lg leading-8 text-[#E4D9C9]">{provider.intro}</p>
            <div className="flex flex-wrap items-center gap-6">
              <GoldButton href={business.bookingUrl} external>Book with {provider.firstName}</GoldButton>
              <a href="#provider-services" className="underline underline-offset-8">View services ↓</a>
            </div>
          </div>
          <img src={provider.portrait} width="750" height="1125" alt={provider.name}
            fetchPriority="high" className="mx-auto w-full max-w-sm border border-[#D4AD65] p-2" />
        </div>
      </section>

      <section id="provider-services" className="scroll-mt-20 bg-[#F7F3EC] px-6 py-20 text-[#34291F]">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-4xl md:text-5xl">Services with {provider.firstName}</h2>
          <p className="mb-12 mt-5 max-w-2xl leading-7 text-stone-700">
            Select a service to open GlossGenius. Check that {provider.firstName} is listed as
            your provider before confirming your appointment.
          </p>
          <div className="grid gap-12 md:grid-cols-2">
            {provider.groups.map((group) => (
              <ServiceMenu key={group.title} group={group} labels={provider.labels} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFCF7] px-6 py-16 text-[#34291F]">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <img src={provider.room} width="750" height="500" loading="lazy"
            alt={provider.firstName + " in the treatment room"} className="w-full" />
          <div>
            <h2 className="font-serif text-4xl">Plan your visit</h2>
            <p className="my-6 leading-7">Explore the full booking menu for more options and available appointment times.</p>
            <GoldButton href={business.bookingUrl} external>Open GlossGenius</GoldButton>
            <Link to="/services" className="mt-6 block underline underline-offset-4">Explore all spa services</Link>
          </div>
        </div>
      </section>
      <Testimonials category={provider.reviewTag} title={"What clients say about " + provider.firstName} />
    </>
  );
}
