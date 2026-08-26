export default async function sitemap() {
  const baseUrl = "https://whatscookin.app";

  const routes = [
    "",
    "/generate",
    "/scan",
    "/meal-planner",
    "/grocery-list",
    "/leftovers",
    "/community",
    "/login",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily",
    priority: route === "" ? 1.0 : 0.8,
  }));

  return routes;
}
