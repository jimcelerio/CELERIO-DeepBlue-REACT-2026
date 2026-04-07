import { Fish } from "lucide-react";
import articles from "../data/articles.json";

const MarineLife = () => {
  let marineArticles = [];

  articles.forEach(function (article) {
    if (article.category === "Marine Life" || article.category === "Deep Sea") {
      marineArticles[marineArticles.length] = article;
    }
  });

  return (
    <section id="marine-life" className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="flex items-center justify-center w-10 h-10 bg-cyan-100 rounded-full">
            <Fish size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary font-heading">
              Marine Life
            </h2>
            <p className="text-text-muted text-sm">
              Discover the incredible creatures of our oceans
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marineArticles.map(function (article) {
            return (
              <div
                key={article.title}
                className="group bg-white h-140 rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-4 text-text-muted text-xs mb-3">
                    <span>{article.date}</span>
                    <span>{article.author}</span>
                  </div>

                  <h3 className="text-base font-bold text-text-primary mb-2 group-hover:text-primary transition duration-300 font-heading leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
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

export default MarineLife;
