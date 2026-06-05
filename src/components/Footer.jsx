import Logo from "../components/Logo";

const Footer = () => {
  return (
    <footer className="bg-white/10 backdrop-blur-lg text-white border-t border-white/30 py-4 mt-25">
      <div className="max-w-7xl mx-auto  flex items-center justify-between">
        <Logo />
      </div>

      {/* Quick Links, Social Media & Exam Resources */}
      <div className="max-w-7xl mx-auto px-6 mt-8 rounded-lg">
        <p className="text-sm text-black/50 mb-6">
          Learn, Practice and Prepare for Competitive Exams
        </p>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 text-xs font-semibold tracking-widest uppercase text-black/50">
                Quick Links
              </th>
              <th className="px-4 py-3 text-xs font-semibold tracking-widest uppercase text-black/50">
                Social Media
              </th>
              <th className="px-4 py-3 text-xs font-semibold tracking-widest uppercase text-black/50">
                Exam Resources
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5 hover:bg-white/20 border  transition-colors">
              <td className="px-4 py-3">
                <a
                  href="/"
                  className="text-sm text-black/60 hover:text-white transition-colors"
                >
                  Home
                </a>
              </td>
              <td className="px-4 py-3">
                <a
                  href="#"
                  className="text-sm text-black/60 hover:text-pink-500 transition-colors"
                >
                  Instagram
                </a>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-black/60 hover:text-white transition-colors">
                  Government Exams
                </span>
              </td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/20 border  transition-colors">
              <td className="px-4 py-3">
                <a
                  href="/pyq"
                  className="text-sm text-black/60 hover:text-white transition-colors"
                >
                  PYQ Papers
                </a>
              </td>
              <td className="px-4 py-3">
                <a
                  href="#"
                  className="text-sm text-black/60 hover:text-red-600 transition-colors"
                >
                  YouTube
                </a>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-black/60 hover:text-white transition-colors">
                    JEE & NEET
                </span>
              </td>
            </tr>
            <tr className="border-b border-white/5 hover:bg-white/20 border  transition-colors">
              <td className="px-4 py-3">
                <a
                  href="/contact"
                  className="text-sm text-black/60 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </td>
              <td className="px-4 py-3">
                <a
                  href="#"
                  className="text-sm text-black/60 hover:text-blue-700 transition-colors"
                >
                  Facebook
                </a>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-black/60 hover:text-white transition-colors">
                  Study Materials
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="text-center text-sm mt-4 bg-amber-50/10 py-2 rounded-lg">
        <span className="mr-2">
          <a
            href="mailto:support@tasting.com"
            className="text-gray-700 hover:text-blue-700 transition-colors"
          >
            support@tasting.com
          </a>
        </span>
        <span className="text-gray-800">
          &copy; {new Date().getFullYear()} Edukare. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
