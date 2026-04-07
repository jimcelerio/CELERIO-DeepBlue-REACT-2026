import { Waves } from "lucide-react";
import metrics from "../data/metrics.json";

const About = () => {
  return (
    <section id="about" className="py-20 bg-cyan-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center justify-center w-14 h-14 bg-primary rounded-full">
            <Waves size={26} className="text-white" />
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-text-primary font-heading mb-6">
          About DeepBlue
        </h2>

        <p className="text-text-secondary text-sm max-w-2xl mx-auto mb-12 leading-relaxed">
          DeepBlue is a community of ocean enthusiasts, marine biologists, and
          conservationists dedicated to sharing the wonders of our blue planet.
          Founded in 2020, we've grown to a community of over 15,000 readers who
          care deeply about marine life and ocean conservation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map(function (metric) {
            return (
              <div key={metric.id}>
                <div className="text-3xl font-bold text-primary mb-1">
                  {metric.value}
                </div>
                <div className="text-text-muted text-sm">{metric.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
