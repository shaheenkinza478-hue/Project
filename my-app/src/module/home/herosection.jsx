const Herosection = () => {
  return (
    <section className="bg-black text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6
                      grid grid-cols-1 md:grid-cols-2
                      gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Manage Your <br /> Big Project
          </h1>

          <p className="text-gray-400 mt-4 max-w-md mx-auto md:mx-0">
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's
            standard.
          </p>

          <button className="mt-6 inline-flex items-center gap-3
                             text-white hover:text-blue-400 transition">
            Get Started
            <span className="w-10 h-10 flex items-center justify-center
                             rounded-full bg-blue-600">
              →
            </span>
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hidden md:flex justify-center">
          <img
            src="/image/bg.png"
            alt="Hero"
            className="w-full max-w-md lg:max-w-lg object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default Herosection;
