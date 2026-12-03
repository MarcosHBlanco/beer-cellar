const BASE_URL = "https://api.openbrewerydb.org/v1/breweries";

// Identify this app to Open Brewery DB, like a browser identifies itself
const REQUEST_HEADERS = {
	"User-Agent": "BeerCellar/1.0 (CPSC 2600 student project)",
	Accept: "application/json",
};

export async function searchOpenBreweries(query) {
	const url = `${BASE_URL}/search?query=${encodeURIComponent(query)}&per_page=10`;
	const response = await fetch(url, { headers: REQUEST_HEADERS });

	if (!response.ok) {
		throw new Error(`Open Brewery DB responded with ${response.status}`);
	}

	return response.json();
}

export async function fetchOpenBreweryId(obdbId) {
	const response = await fetch(`${BASE_URL}/${encodeURIComponent(obdbId)}`, {
		headers: REQUEST_HEADERS,
	});

	if (response.status === 404) {
		return null;
	}

	if (!response.ok) {
		throw new Error(`Open Brewery DB responded with ${response.status}`);
	}

	return response.json();
}
