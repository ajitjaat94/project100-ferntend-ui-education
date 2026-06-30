import Navbar from "../components/Navbar";
// Pages Hero Use like - pyq-paper, Exam-prep

const PageHero = ({ title, subtitle, image }) => {
  return (
    <section className="relative min-h-80 sm:min-h-110 lg:min-h-120 overflow-hidden flex flex-col">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${image})` }}
      />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black/60 to-transparent z-2" />

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Navbar */}
        <Navbar />

        {/* Hero text */}
        <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 py-12 sm:py-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-white/40 mb-3">
            AJITONIX
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 leading-tight mb-4 max-w-2xl drop-shadow-lg">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-md drop-shadow">
            {subtitle}
          </p>

          {/* Divider accent */}
          <div className="mt-6 w-16 h-1 rounded-full bg-orange-500/70" />
        </div>
      </div>
    </section>
  );
};

export default PageHero;
