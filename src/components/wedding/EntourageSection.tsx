import floralDivider from "@/assets/floral-divider.png";

const EntourageSection = () => {
  const parents = [
    {
      role: "Parents of the Groom",
      members: [
        "Ivy V. Aven (Proxy for Father)",
        "Ira G. Valenzuela (Proxy for Mother)",
      ],
    },
    {
      role: "Parents of the Bride",
      members: ["Herbert R. Candia", "Evangeline L. Candia"],
    },
  ];

  const principalSponsorsLeft = [
    "Ms. Carmen M. Valenzuela",
    "Mr. Jimbo C. Gervacio",
    "Ms. Flordeliza M. Misa",
    "Ms. Mia Sheilla M. Enriquez",
    "Mr. Ramil J. Raqueño",
    "Mr. Arnaldo F. Cavite Jr.",
  ];

  const principalSponsorsRight = [
    "Mr. Roque L. Maravillas & Mrs. Maria Alma A. Maravillas",
    "Mr. Rommel L. Cruz & Mrs. Norena P. Cruz",
    "Mr. Antonio Reyes",
    "Mrs. Jonna Dean Aliño-Cubelo",
    "Ms. Alicia B. Salvador",
    "Mr. Michael C. Lopez",
  ];

  const secondarySponsors = [
    {
      role: "Candle Sponsors",
      members: ["Mr. Roque L. Maravillas", "Mrs. Maria Alma A. Maravillas"],
    },
    {
      role: "Cord Sponsors",
      members: ["Mr. Rommel L. Cruz", "Mrs. Norena P. Cruz"],
    },
    {
      role: "Veil Sponsors",
      members: ["Mr. Antonio Reyes", "Ms. Carmen M. Valenzuela"],
    },
  ];

  const weddingParty = [
    {
      role: "Groomsmen",
      members: [
        "Best Man: Rajae Dwight M. Del Rosario",
        "Ernest John G. Ilustre",
        "Cendrik T. Roque",
        "Allen G. Santos",
        "Aries A. Flores",
        "Erwin F. Cavite",
      ],
    },
    {
      role: "Bridesmaids",
      members: [
        "Maid of Honor: Francezka Evar A. Maravillas",
        "Fabrienne L. Candia",
        "Aren Mae L. Candia",
        "April Doroquest",
        "Sheena Mae T. Gracilla",
        "Trisha Ann A. Sacdalan",
      ],
    },
  ];

  const bearersAndFlowerGirl = [
    {
      role: "Flower Girl",
      members: ["Friane Paula C. Mendoza"],
    },
    {
      role: "Ring Bearer",
      members: ["Finch Raven C. Suela"],
    },
    {
      role: "Aras / Coin Bearer",
      members: ["Reign Francia C. Suela & Moth Ezykiel C. Malahay"],
    },
    {
      role: "Bible Bearer",
      members: ["Ivan V. Avena"],
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-section-cream overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/Whole_body_pic_side_2_8394e793.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_24%]"
        />
        <div className="absolute inset-0 bg-[#f4f7fb]/62" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
            Our Entourage
          </h2>
          <img
            src={floralDivider}
            alt="Decorative divider"
            className="w-40 mx-auto mb-4 opacity-70"
          />
          <p className="text-muted-foreground font-serif text-lg">
            The special people who will witness and bless our union
          </p>
        </div>

        <div className="space-y-6">
          {/* Parents */}
          <div className="grid md:grid-cols-2 gap-6">
            {parents.map((group) => (
              <div
                key={group.role}
                className="card-garden rounded-2xl p-6 text-center"
              >
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {group.role}
                </h3>
                <ul className="space-y-2">
                  {group.members.map((member, index) => (
                    <li key={index} className="text-foreground font-sans text-sm sm:text-base">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Principal Sponsors */}
          <div className="card-garden rounded-2xl p-6 sm:p-8 text-center">
            <h3 className="font-serif text-lg text-primary mb-5 pb-2 border-b border-sage-light">
              Principal Sponsors
            </h3>
            <div className="grid md:grid-cols-2 gap-4 md:gap-8">
              <ul className="space-y-2.5">
                {principalSponsorsLeft.map((member, index) => (
                  <li key={index} className="text-foreground font-sans text-sm sm:text-base">
                    {member}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {principalSponsorsRight.map((member, index) => (
                  <li key={index} className="text-foreground font-sans text-sm sm:text-base">
                    {member}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Candle, Cord, Veil Sponsors */}
          <div className="grid md:grid-cols-3 gap-6">
            {secondarySponsors.map((group) => (
              <div
                key={group.role}
                className="card-garden rounded-2xl p-6 text-center"
              >
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {group.role}
                </h3>
                <ul className="space-y-2">
                  {group.members.map((member, index) => (
                    <li key={index} className="text-foreground font-sans text-sm sm:text-base">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Groomsmen & Bridesmaids */}
          <div className="grid md:grid-cols-2 gap-6">
            {weddingParty.map((group) => (
              <div
                key={group.role}
                className="card-garden rounded-2xl p-6 text-center"
              >
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {group.role}
                </h3>
                <ul className="space-y-2">
                  {group.members.map((member, index) => (
                    <li key={index} className="text-foreground font-sans text-sm sm:text-base">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bearers & Flower Girl */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bearersAndFlowerGirl.map((group) => (
              <div
                key={group.role}
                className="card-garden rounded-2xl p-6 text-center"
              >
                <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                  {group.role}
                </h3>
                <ul className="space-y-2">
                  {group.members.map((member, index) => (
                    <li key={index} className="text-foreground font-sans text-sm sm:text-base">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EntourageSection;