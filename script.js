const apiKey = "7ba8837f8b494362a85bb8faffafd1fa";
// DOM elements
const newsForm = document.getElementById("newsForm");
const queryInput = document.getElementById("query");
const categoryTabs = document.querySelectorAll(".category-tab");
const newsCards = document.getElementById("newsCards");
const viewMoreBtn = document.getElementById("viewMoreBtn");

let currentCategory = "";
let currentQuery = "";
let currentPage = 1;
const PAGE_SIZE = 12;
let lastResponseArticles = [];

function renderCards(articles) {
  newsCards.classList.add("page-fade");
  setTimeout(() => newsCards.classList.remove("page-fade"), 700);
  newsCards.innerHTML = articles
    .map(
      (article) => `
            <div class="newspaper-card rounded-lg overflow-hidden flex flex-col">
              ${
                article.urlToImage
                  ? `<img src="${article.urlToImage}" alt="${article.title}" class="h-48 w-full object-cover" />`
                  : ""
              }
              <div class="p-4 flex flex-col flex-1">
                <span class="text-xs text-gray-500 mb-1">${
                  article.source && article.source.name
                    ? article.source.name
                    : ""
                }</span>
                <h3 class="text-xl headline text-gray-900 mb-2">${
                  article.title
                }</h3>
                <p class="text-gray-700 mb-2 flex-1 newspaper-font">${
                  article.description ? article.description : ""
                }</p>
                <div class="flex items-center justify-between text-xs text-gray-400">
                  <span>${article.author ? article.author : ""}</span>
                  <span>${
                    article.publishedAt
                      ? new Date(article.publishedAt).toLocaleDateString()
                      : ""
                  }</span>
                </div>
                <a href="${
                  article.url
                }" target="_blank" class="mt-2 inline-block text-blue-700 hover:underline font-medium">Read more</a>
              </div>
            </div>
          `
    )
    .join("");
}

async function fetchNews({ category = "", query = "", page = 1 } = {}) {
  let url = "";
  if (query) {
    url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}${
      category ? `&category=${category}` : ""
    }&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${apiKey}`;
  } else if (category) {
    url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${apiKey}`;
  } else {
    url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${apiKey}`;
  }
  newsCards.innerHTML =
    '<div class="col-span-full text-center text-gray-500">Loading...</div>';
  try {
    const response = await fetch(url);
    const data = await response.json();
    lastResponseArticles = data.articles || [];
    renderCards(lastResponseArticles);
  } catch (error) {
    newsCards.innerHTML =
      '<div class="col-span-full text-center text-red-500">Error fetching news.</div>';
  }
}

// Category tab click
categoryTabs.forEach((tab) => {
  tab.addEventListener("click", function () {
    currentCategory = tab.getAttribute("data-category");
    currentQuery = "";
    currentPage = 1;
    fetchNews({ category: currentCategory, page: currentPage });
    newsForm.reset();
  });
});

// Search submit
newsForm.addEventListener("submit", function (e) {
  e.preventDefault();
  currentQuery = queryInput.value.trim();
  currentPage = 1;
  fetchNews({
    category: currentCategory,
    query: currentQuery,
    page: currentPage,
  });
});

// Next page
viewMoreBtn.addEventListener("click", function () {
  currentPage++;
  fetchNews({
    category: currentCategory,
    query: currentQuery,
    page: currentPage,
  });
});

// Initial load: Home
fetchNews({ page: 1 });

// Initial load
fetchTopHeadlines();
