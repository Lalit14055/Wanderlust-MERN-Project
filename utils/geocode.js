module.exports = async function geocode(location, country) {
    const q = encodeURIComponent(`${location}, ${country}`);
    const url = `https://api.mapbox.com/search/geocode/v6/forward?q=${q}&limit=1&access_token=${process.env.MAP_TOKEN}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`);
    const data = await res.json();
    return data.features[0]?.geometry;
};