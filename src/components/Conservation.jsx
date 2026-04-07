import { Waves, Calendar, User, ArrowRight } from "lucide-react";
import articles from "../data/articles.json";

const Conservation = () => {
  let conservationArticles = [];

  articles.forEach(function (article) {
    if (article.category === "Conservation") {
      conservationArticles[conservationArticles.length] = article;
    }
  });

  return (
    <section id="conservation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
            <Waves size={20} className="text-green-500" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary font-heading">
              Conservation
            </h2>
            <p className="text-text-muted text-sm">
              Protecting our oceans for future generations
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {conservationArticles.map(function (article) {
            return (
              <div
                key={article.title}
                className="group flex bg-slate-50 rounded-2xl overflow-hidden hover:shadow-sm transition duration-300"
              >
                <div className="overflow-hidden w-40 shrink-0">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full min-h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-5 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-text-muted text-xs mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={12} />
                      {article.author}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-text-primary mb-2 font-heading leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-text-secondary text-sm leading-relaxed mb-3 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <button className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition duration-300 w-fit">
                    Read Story
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Conservation;
