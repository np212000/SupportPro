
import { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  Monitor,
  Wifi,
  Shield,
  Mail,
  Smartphone,
  HelpCircle,
  Clock,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

const articles = [
  {
    id: 1,
    title: "How to troubleshoot a laptop that won't start",
    category: "Hardware",
    icon: Monitor,
    readTime: "4 min read",
    description: "Follow these steps when your laptop does not turn on.",
    content: [
      "Check that your laptop charger is properly connected to both the laptop and the power outlet.",
      "Check whether the charging indicator light is visible.",
      "Disconnect external devices such as USB drives and external monitors.",
      "Hold the power button for 15 seconds, release it, and try turning the laptop on again.",
      "If the laptop still does not start, contact the technical support team.",
    ],
  },
  {
    id: 2,
    title: "Fix common software installation problems",
    category: "Software",
    icon: Monitor,
    readTime: "5 min read",
    description: "Resolve errors that occur while installing software.",
    content: [
      "Check whether your device meets the software's minimum system requirements.",
      "Make sure you have enough free storage space.",
      "Download the installer from the official software website.",
      "Right-click the installer and select Run as administrator.",
      "Restart your computer and try installing the software again.",
    ],
  },
  {
    id: 3,
    title: "How to fix an unstable internet connection",
    category: "Network",
    icon: Wifi,
    readTime: "3 min read",
    description: "Improve your internet connection and troubleshoot network issues.",
    content: [
      "Restart your Wi-Fi router and wait for it to reconnect.",
      "Check whether other devices can connect to the same network.",
      "Move closer to your Wi-Fi router to improve signal strength.",
      "Disconnect and reconnect your device to the network.",
      "If the problem continues, contact your internet service provider or support team.",
    ],
  },
  {
    id: 4,
    title: "Protect your account from suspicious login activity",
    category: "Security",
    icon: Shield,
    readTime: "4 min read",
    description: "Learn what to do when you receive an unexpected login alert.",
    content: [
      "Do not click suspicious links in unexpected emails or messages.",
      "Change your account password immediately using the official website.",
      "Use a strong password that you do not reuse on other websites.",
      "Enable two-factor authentication wherever available.",
      "Report suspicious login activity to the support team.",
    ],
  },
  {
    id: 5,
    title: "Troubleshooting email synchronization issues",
    category: "Email",
    icon: Mail,
    readTime: "3 min read",
    description: "Fix problems with emails not updating or synchronizing.",
    content: [
      "Check that your internet connection is working.",
      "Verify that your email account credentials are correct.",
      "Check whether your email storage quota is full.",
      "Refresh your inbox and restart your email application.",
      "If synchronization still fails, contact technical support.",
    ],
  },
  {
    id: 6,
    title: "Resolve common mobile application issues",
    category: "Mobile",
    icon: Smartphone,
    readTime: "4 min read",
    description: "Troubleshoot mobile app crashes, freezing, and loading issues.",
    content: [
      "Close the application completely and open it again.",
      "Check whether an update is available for the application.",
      "Restart your mobile device.",
      "Check that the application has the required permissions.",
      "If the issue continues, contact the support team with details of your device.",
    ],
  },
];

const categories = [
  "All",
  "Hardware",
  "Software",
  "Network",
  "Security",
  "Email",
  "Mobile",
];

function KnowledgeBase() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [sortBy, setSortBy] = useState("default");

  const filteredArticles = useMemo(() => {
  let result = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" ||
      article.category === selectedCategory;

    const searchText =
      `${article.title} ${article.description} ${article.category}`.toLowerCase();

    const matchesSearch = searchText.includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sortBy === "title") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "readingTime") {
    result.sort(
      (a, b) =>
        parseInt(a.readTime) - parseInt(b.readTime)
    );
  }

  return result;
}, [search, selectedCategory, sortBy]);

  if (selectedArticle) {
    const ArticleIcon = selectedArticle.icon;

    return (
      <div className="page-content">
        <button
          className="btn btn-light border mb-4 d-flex align-items-center gap-2"
          onClick={() => setSelectedArticle(null)}
        >
          <ArrowLeft size={17} />
          Back to Knowledge Base
        </button>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <div className="kb-article-icon mb-3">
              <ArticleIcon size={25} />
            </div>

            <span className="badge bg-danger-subtle text-danger mb-3">
              {selectedArticle.category}
            </span>

            <h2 className="fw-bold mb-3">{selectedArticle.title}</h2>

            <p className="text-muted mb-4">
              {selectedArticle.description}
            </p>

            <div className="d-flex align-items-center gap-2 text-muted small mb-4">
              <Clock size={15} />
              {selectedArticle.readTime}
            </div>

            <hr />

            <h5 className="fw-bold mb-4">Step-by-step solution</h5>

            <ol className="kb-steps">
              {selectedArticle.content.map((step, index) => (
                <li key={index}>
                  <span className="fw-semibold">
                    Step {index + 1}
                  </span>
                  <p className="text-muted mb-0 mt-1">{step}</p>
                </li>
              ))}
            </ol>

            <div className="alert alert-danger mt-4 mb-0">
              <strong>Still need help?</strong>
              <p className="mb-0 mt-1">
                Create a support ticket if these steps do not resolve your issue.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Knowledge Base</h3>
          <p className="text-muted mb-0">
            Find answers and helpful troubleshooting guides.
          </p>
        </div>

        <div className="badge bg-danger-subtle text-danger p-2">
          {articles.length} Help Articles
        </div>
      </div>

      <div className="kb-search-banner mb-4">
        <BookOpen size={35} className="mb-3" />
        <h4 className="fw-bold">How can we help you?</h4>
        <p className="mb-3">
          Search our help articles and find solutions quickly.
        </p>

        <div className="kb-search-input">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search articles, topics or keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <h5 className="fw-bold mb-3">Browse Categories</h5>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {categories.map((category) => (
          <button
            key={category}
            className={`btn btn-sm ${
              selectedCategory === category
                ? "btn-danger"
                : "btn-outline-secondary"
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
        
  <div className="d-flex align-items-center gap-2">
    <label className="small text-muted">Sort by:</label>

    <select
      className="form-select form-select-sm"
      style={{ width: "160px" }}
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
    >
      <option value="default">Default</option>
      <option value="title">Title (A–Z)</option>
      <option value="readingTime">Reading Time</option>
    </select>
  </div>
</div>

<div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Helpful Articles</h5>
        <span className="text-muted small">
          {filteredArticles.length} results
        </span>
      </div>

      <div className="row g-3">
        {filteredArticles.map((article) => {
          const ArticleIcon = article.icon;

          return (
            <div className="col-md-6 col-xl-4" key={article.id}>
              <div className="card h-100 border-0 shadow-sm kb-article-card">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="kb-article-icon">
                      <ArticleIcon size={23} />
                    </div>

                    <span className="badge bg-light text-secondary">
                      {article.category}
                    </span>
                  </div>

                  <h6 className="fw-bold mb-2">{article.title}</h6>

                  <p className="text-muted small mb-3">
                    {article.description}
                  </p>

                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="text-muted small d-flex align-items-center gap-1">
                      <Clock size={14} />
                      {article.readTime}
                    </span>

                    <button
                      className="btn btn-link text-danger text-decoration-none p-0 fw-semibold"
                      onClick={() => setSelectedArticle(article)}
                    >
                      Read More <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-5">
          <HelpCircle size={40} className="text-muted mb-3" />
          <h5>No articles found</h5>
          <p className="text-muted">
            Try another search term or category.
          </p>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default KnowledgeBase;
