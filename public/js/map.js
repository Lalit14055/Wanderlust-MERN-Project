    // const map = new mapboxgl.Map({
    //     accessToken:mapToken ,
    //     container: 'map', // container ID
    //     center: [75.063873,  21.042410], // starting position [lng, lat]. Note that lat must be set between -90 and 90
    //     zoom: 9 // starting zoom
    // });
if (coordinates.length === 2) {
    const map = new mapboxgl.Map({
        accessToken: mapToken,
        container: "map",
        center: coordinates,
        zoom: 9
    });

    const content = document.createElement("div");
    const heading = document.createElement("h5");
    heading.textContent = listingInfo.title;
    const text = document.createElement("p");
    text.textContent = listingInfo.location;
    content.append(heading, text);

    new mapboxgl.Marker({ color: "red" })
        .setLngLat(coordinates)
        .setPopup(new mapboxgl.Popup({ offset: 25 }).setDOMContent(content))
        .addTo(map);
}