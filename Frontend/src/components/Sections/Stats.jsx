import FadeIn from "../Animations/FadeIn";

const stats = [
  { value: "25+", label: "Countries Served" },
  { value: "5000+", label: "Certified Clients" },
  { value: "15+", label: "Years of Expertise" },
  { value: "99%", label: "Client Satisfaction" },
];

const Stats = () => {
  return (
    <section className="py-20 bg-emerald-600">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center text-white">
        {stats.map((item, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div>
              <h3 className="text-4xl font-extrabold">
                {item.value}
              </h3>
              <p className="mt-2 text-emerald-100">
                {item.label}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default Stats;
