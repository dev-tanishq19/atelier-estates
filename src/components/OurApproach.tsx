export default function OurApproach() {
  const APPROACH_ITEMS = [
    {
      number: "01",
      title: "Thoughtful Discovery",
      body: "We reject the notion of volume. Every property we represent is selected for its architectural integrity, its spatial relationship with its site, and the quiet confidence it brings to everyday life.",
    },
    {
      number: "02",
      title: "Architectural Rigour",
      body: "We look beyond superficial finishes to the bones of a building — its structural honesty, natural lighting dynamics, and enduring material palette that grows richer with time.",
    },
    {
      number: "03",
      title: "Uncompromising Service",
      body: "Acquiring or parting with an extraordinary residence is deeply personal. We maintain an intentionally small client roster, offering discreet, unhurried guidance from first viewing to final handover.",
    },
  ];

  return (
    <section className="section bg-white" id="approach" aria-label="Our approach">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="section-header">
          <span className="section-eyebrow">Our Philosophy</span>
          <h2 className="section-title">A considered way of working</h2>
          <p className="section-desc">
            Atelier Estates is founded on the belief that exceptional architecture requires
            a disciplined, patient, and deeply personal approach to property representation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {APPROACH_ITEMS.map((item, i) => (
            <div key={i} className="flex flex-col justify-between border-t border-charcoal/10 pt-10">
              <div>
                <span className="block text-3xl font-serif text-bronze mb-6 font-light">
                  {item.number}
                </span>
                <h3 className="text-xl md:text-2xl font-serif text-charcoal mb-4">
                  {item.title}
                </h3>
                <p className="text-base text-olive-dark leading-relaxed font-light">
                  {item.body}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-charcoal/5 flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-charcoal/40">
                <span>Atelier Principle</span>
                <span className="w-8 h-[1px] bg-charcoal/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
