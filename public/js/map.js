mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
    container: 'map', // container ID
    style: "mapbox://style/mapbox/streets-v12",
    center: listing.geometry.coordinates, // starting position [lng, lat]
    zoom: 8 // starting zoom
});

const marker = new mapboxgl.Marker({ color: 'Red'})
    .setLngLat(listing.geometry.coordinates) //Listing.geometry.coordinates
    .setPopup(new mapboxgl.Popup({offset: 25}).setHTML(
        `<h5>${listing.title}</h5> 
         <p>Exact Location will be provided after booking</p>`
    ))
    .addTo(map);
