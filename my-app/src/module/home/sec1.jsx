const Sec1 = () => {
  return (
    <section className="bg-neutral-900 text-white py-14">
      <div className="max-w-6xl mx-auto px-4
                      grid grid-cols-2 md:grid-cols-4
                      gap-8 text-center">

        {[
          { value: "32K+", label: "Users" },
          { value: "2.3K+", label: "Subscribers" },
          { value: "198+", label: "Country" },
          { value: "76%", label: "Profit" },
        ].map((item, i) => (
          <div
            key={i}
            className="hover:scale-105 transition-transform duration-300"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {item.value}
            </h2>
            <p className="text-gray-400 mt-1 tracking-wide">
              {item.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Sec1;
