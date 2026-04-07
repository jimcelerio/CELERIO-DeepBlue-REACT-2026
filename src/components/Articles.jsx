import { useState } from "react";
import { Search, X, Fish, ArrowRight, Calendar, User } from "lucide-react";
import articles from "../data/articles.json";

const Articles = () => {
  const [searchQuery, setSearchQuery] = useState("");

  let filtered = [];

  articles.forEach(function (article) {
    let query = searchQuery.toLowerCase();
    if (
      article.title.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query)
    ) {
      filtered[filtered.length] = article;
    }
  });

  let hasResults = filtered.length > 0;
  let hasSearched = searchQuery !== null && searchQuery !== "";

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <section id="articles" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">
              Latest Stories
            </h2>
            <p className="text-text-muted text-sm">
              Curated insights from the frontlines of oceanography.
            </p>
          </div>

          <div className="relative w-full md:w-56">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Search stories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-light-bg border border-gray-200 rounded-full text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 transition duration-300"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition duration-300"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {hasSearched && !hasResults && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-50 rounded-full mb-4">
              <Fish size={32} className="text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">
              No stories found
            </h3>
            <p className="text-text-muted text-sm max-w-xs mx-auto mb-6">
              We couldn't find any articles matching "{searchQuery}". Try
              searching for a different title or author, or clear your search to
              see all stories.
            </p>
            <button
              onClick={clearSearch}
              className="inline-flex items-center gap-2 bg-primary text-white text-sm px-6 py-2.5 rounded-full hover:bg-primary-dark transition duration-300"
            >
              <X size={14} />
              Clear Search
            </button>
          </div>
        )}

        {hasResults && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(function (article) {
              return (
                <div
                  key={article.title}
                  className="group bg-white h-140 rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition duration-300"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-primary/90 text-white text-xs font-medium px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-4 text-text-muted text-xs mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        {article.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={12} />
                        {article.author}
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-text-primary mb-2 group-hover:text-primary transition duration-300 font-heading leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>

                    <button className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition duration-300">
                      Read Story
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Articles;
