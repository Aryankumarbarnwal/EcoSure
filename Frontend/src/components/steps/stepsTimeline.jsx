const steps = [
  {
    step: "Step One",
    text: "Complete an organic system plan (OSP). OneCert’s certification packet has everything you need to get started today."
  },
  {
    step: "Step Two",
    text: "Implement your OSP and OneCert will review it for completeness and compliance."
  },
  {
    step: "Step Three",
    text: "OneCert will send an inspector to your operation to evaluate the performance of your OSP."
  },
  {
    step: "Step Four",
    text: "OneCert will review the inspector’s report for compliance to applicable standards."
  },
  {
    step: "Step Five",
    text: "OneCert will make a decision regarding your operation’s organic certification."
  }
];

export default function StepsTimeline() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-center text-4xl font-extrabold text-gray-900">
          Steps to Certification
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
          5 Steps to Successful Organic Certification
        </p>

        <div className="mt-20 space-y-12">
          {steps.map((item, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl shadow-xl p-8 flex gap-6 hover:-translate-y-1 transition"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">
                {i + 1}
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {item.step}
                </h3>
                <p className="mt-2 text-gray-600">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
