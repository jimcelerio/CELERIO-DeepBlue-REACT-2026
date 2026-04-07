import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-dark-bg"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1582967788606-a171f1080ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-linear-to-b from-dark-bg/80 via-dark-bg/60 to-dark-bg/90"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 text-center py-32">
        <div className="inline-block bg-cyan-400/15 text-cyan-400 text-xs font-medium px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase border border-cyan-400/30">
          Ocean Conservation Blog
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Discover the Secrets of <br className="hidden md:block" />
          the <span className="text-primary">Deep</span>
        </h1>

        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Exploring the mysteries of marine life, from the coral reefs to the
          abyssal plains. Join us in protecting our blue planet.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() =>
              document
                .querySelector("#articles")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 bg-primary text-white px-7 py-3 rounded-full hover:bg-primary-dark transition duration-300 text-sm font-medium"
          >
            Start Reading
            <ArrowRight size={16} />
          </button>
          <button
            onClick={() =>
              document
                .querySelector("#newsletter")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 bg-white/10 text-white px-7 py-3 rounded-full border border-white/20 hover:bg-white/20 transition duration-300 text-sm font-medium"
          >
            Latest Issue
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
