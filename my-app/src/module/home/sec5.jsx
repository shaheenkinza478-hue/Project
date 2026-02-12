const data = [
  {
    title: "Enterprise",
    desc:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.",
  },
  {
    title: "Everything you need",
    desc:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.",
  },
  {
    title: "No-code",
    desc:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.",
  },
];

const Sec5 = () => {
  return (
    <section className="w-full py-16 bg-black">
      <div className="max-w-7xl mx-auto px-6 space-y-10">

        {data.map((item, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row
                       md:items-center md:justify-between
                       gap-6 border-b border-gray-700 pb-6"
          >
            {/* Title */}
            <h2 className="text-2xl md:text-3xl font-semibold text-white">
              {item.title}
            </h2>

            {/* Description */}
            <p className="text-gray-300 max-w-xl">
              {item.desc}
            </p>

            {/* Arrow */}
            <button
              className="w-12 h-12 rounded-full bg-white text-black
                         text-xl flex items-center justify-center
                         hover:scale-110 transition"
            >
              →
            </button>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Sec5;
