import { ArrowRight } from "lucide-react";
import articles from "../data/articles.json";

const Expeditions = () => {
  let expeditionArticles = [];

  articles.forEach(function (article) {
    if (article.category === "Expeditions") {
      expeditionArticles[expeditionArticles.length] = article;
    }
  });

  return (
    <section id="expeditions" className="py-20 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-full">
            <ArrowRight size={18} className="text-primary" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white font-heading">
              Expeditions
            </h2>
            <p className="text-gray-400 text-sm">
              Journeys to the most remote corners of the ocean
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expeditionArticles.map(function (article) {
            return (
              <div
                key={article.title}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-linear-to-t from-dark-bg/90 via-dark-bg/30 to-transparent z-10"></div>
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                />

                <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                  <div className="flex items-center gap-3 text-gray-300 text-xs mb-2">
                    <span>{article.date}</span>
                    <span>&amp; {article.author}</span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1 font-heading leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expeditions;
