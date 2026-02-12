const Sec6 = () => {
  return (
    <section className="bg-neutral-900 text-white py-20">
      <div
        className="max-w-6xl mx-auto px-6
                   flex flex-col md:flex-row
                   items-center justify-between
                   gap-8"
      >
        {/* Text */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl
                       font-bold text-center md:text-left capitalize">
          More features as <br /> your team grow
        </h2>

        {/* Button */}
        <button
          className="w-14 h-14 rounded-full
                     bg-white text-black text-xl
                     hover:scale-110 transition
                     flex items-center justify-center"
        >
          →
        </button>
      </div>
    </section>
  );
};

export default Sec6;
