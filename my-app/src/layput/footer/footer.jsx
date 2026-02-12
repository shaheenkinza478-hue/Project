const Footer = () => {
  return (
    <footer className="w-full bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-8
                      flex flex-col md:flex-row
                      items-center md:justify-between
                      gap-6">

        {/* Logo */}
        <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-blue-500 rotate-45"></div>
          <div className="w-3 h-3 bg-blue-400 rotate-45 -ml-1"></div>
        </div>

        {/* Links */}
        <div className="flex flex-col md:flex-row
                        items-center gap-4 md:gap-8
                        text-white text-sm">
          <a href="#" className="hover:text-blue-400 transition">Feature</a>
          <a href="#" className="hover:text-blue-400 transition">Solutions</a>
          <a href="#" className="hover:text-blue-400 transition">Pricing & Plan</a>
        </div>

        {/* Social / Image */}
        <div className="flex items-center">
          <img src="/image/logoz.png" alt="social" className="h-6" />
        </div>

      </div>
    </footer>
  );
};

export default Footer;
