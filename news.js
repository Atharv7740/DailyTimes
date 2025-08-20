// /api/news.js
export default async function handler(req, res) {
  const { category = "", query = "", page = 1 } = req.query;
  const PAGE_SIZE = 12;
  const apiKey = process.env.NEWS_API_KEY;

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

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
}
