const Sec2 = () => {
  return (
    <section className="bg-black text-white py-20">
      
      {/* Heading */}
      <div className="text-center mb-14 px-4">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Rite Advantages
        </h2>
        <p className="text-gray-400 mt-2">
          The best get money benefits with us
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-6
                      grid grid-cols-1 md:grid-cols-3
                      gap-8">

        {[
          { title: "Help Your Team Succeed", icon: "🚀" },
          { title: "Integrate With Tools", icon: "🔗" },
          { title: "Work Together", icon: "🤝" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-neutral-900 p-6 rounded-lg
                       hover:bg-neutral-800 hover:scale-105
                       transition-all duration-300"
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-3">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum is simply dummy text of printing industry.
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Sec2;
