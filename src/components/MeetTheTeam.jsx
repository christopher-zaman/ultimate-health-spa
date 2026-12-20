import GoldButton from "./GoldButton";

const teamMembers = [
  {
    id: "amanda-gaskin",
    name: "Amanda Gaskin",
    credentials: "MSN, APRN",
    role: "Owner & Nurse Injector",
    image: "/images/team/amanda-gaskin-treatment-room.webp",
    position: "object-[center_30%]",
    bio: "As the owner and nurse injector behind Ultimate Health Spa, Amanda brings a personalized approach to aesthetic treatments and wellness. She takes the time to understand each client's goals and discuss treatment options tailored to their individual needs.",
    awards: [
      "SBA 2025 Woman-Owned Small Business Person of the Year",
      "Style Magazine's 2026 Business Woman of the Year",
    ],
    link: "/services/flat-fee-tox",
    button: "EXPLORE INJECTABLES",
  },
  {
    id: "soni-gomez",
    name: "Soni Gomez",
    credentials: "",
    role: "Waxing & Skincare Specialist",
    image: "/images/team/soni-gomez-portrait.webp",
    position: "object-[center_15%]",
    bio: "Soni specializes in professional waxing, personalized facials, brow treatments, and lash services. Her approach centers on helping clients feel comfortable, confident, and cared for throughout every appointment.",
    awards: [
      "Lake County's #1 Waxer",
    ],
    link: "/team/soni-gomez",
    button: "MEET SONI",
  },
];

export default function MeetTheTeam() {
  return (
    <section
      id="meet-the-team"
      aria-labelledby="team-heading"
      className="scroll-mt-24 bg-[#F7F3EC] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-5 text-sm font-medium uppercase tracking-[.25em] text-[#986E2D]">
            The People Behind Your Experience
          </p>

          <h2
            id="team-heading"
            className="font-serif text-4xl font-normal leading-tight text-[#34291F] md:text-6xl"
          >
            Meet Our Team
          </h2>

          <div className="mx-auto mt-8 h-px w-20 bg-[#D4AD65]" />

          <p className="mt-8 text-balance text-lg leading-8 text-stone-600">
            Get to know the people who make Ultimate
            Health Spa a welcoming destination for
            beauty, aesthetics, and wellness.
          </p>

        </div>

        {/* Team profiles */}
        <div className="grid gap-10 md:grid-cols-2">

          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="group flex h-full flex-col overflow-hidden border border-[#D9CBB6] bg-[#FFFCF7] transition-all duration-500 hover:border-[#B68B3B] hover:shadow-xl"
            >

              {/* Photography */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name} at Ultimate Health Spa`}
                  loading="lazy"
                  decoding="async"
                  className={[
                    "h-full w-full object-cover",
                    "transition-transform duration-700",
                    "group-hover:scale-105",
                    member.position,
                  ].join(" ")}
                />
              </div>

              {/* Biography */}
              <div className="flex flex-1 flex-col p-8 md:p-10">

                <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[#986E2D]">
                  {member.role}
                </p>

                <h3 className="font-serif text-4xl font-normal text-[#34291F]">
                  {member.name}
                </h3>

                {member.credentials && (
                  <p className="mt-2 text-sm font-medium tracking-wide text-[#986E2D]">
                    {member.credentials}
                  </p>
                )}

                <p className="mt-6 leading-8 text-stone-600">
                  {member.bio}
                </p>

                {/* Awards and recognition */}
                <div className="mt-8 border-t border-[#D9CBB6] pt-6">

                  <p className="mb-5 text-xs font-semibold uppercase tracking-[.18em] text-[#986E2D]">
                    Awards & Recognition
                  </p>

                  <ul className="space-y-4">
                    {member.awards.map((award) => (
                      <li
                        key={award}
                        className="flex items-start gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-[#B68B3B]"
                        >
                          ✦
                        </span>

                        <span className="text-sm font-medium leading-6 text-[#34291F]">
                          {award}
                        </span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Provider CTA */}
                <div className="mt-auto pt-10">
                  <GoldButton to={member.link}>
                    {member.button}
                  </GoldButton>
                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}