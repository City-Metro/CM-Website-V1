export async function onRequest({ request, env }) {
  // Make sure the API key is configured.
  if (!env.CITYMETRO_API_KEY) {
    return new Response("API key is not configured.", {
      status: 500
    });
  }

  // Get the incoming URL.
  const incomingUrl = new URL(request.url);

  // Map the Pages route to your Gravitee Gateway route.
  const prefix = "/api/trip-planner";

  const upstreamUrl = new URL("https://api.citymetro.xyz");

  upstreamUrl.pathname =
    "/trip-planner" + incomingUrl.pathname.slice(prefix.length);

  upstreamUrl.search = incomingUrl.search;

  // Add the private Gravitee API key.
  const headers = new Headers(request.headers);
  headers.set("X-Gravitee-Api-Key", env.CITYMETRO_API_KEY);
  headers.delete("host");

  const options = {
    method: request.method,
    headers,
    redirect: "manual"
  };

  if (request.method !== "GET" && request.method !== "HEAD") {
    options.body = request.body;
  }

  // Forward the request to Gravitee.
  return fetch(new Request(upstreamUrl.toString(), options));
}
