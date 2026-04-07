import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email !== null && email !== "") {
      setEmail("");
    }
  };

  return (
    <section
      id="newsletter"
      className="py-20 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0e4d64 0%, #0c3d52 50%, #0a2d40 100%)",
      }}
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mb-4">
          Dive Deeper
        </h2>

        <p className="text-gray-300 text-sm mb-8 max-w-lg mx-auto leading-relaxed">
          Join 15,000+ ocean enthusiasts. Get the latest marine biology
          discoveries and conservation news delivered to your inbox weekly.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 bg-white/10 border border-white/20 rounded-full text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition duration-300"
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-white text-text-primary px-7 py-3 rounded-full text-sm font-semibold hover:bg-gray-100 transition duration-300 shrink-0"
          >
            Subscribe
          </button>
        </form>

        <p className="text-gray-400 text-xs mt-3">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
