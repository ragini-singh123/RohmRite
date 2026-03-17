mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
  container: "map", // container ID
  center: listingData.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
  zoom: 9, // starting zoom
});

const marker = new mapboxgl.Marker({ color: "red" })
  .setLngLat(listingData.geometry.coordinates) //Listings.geometry.coordinates
  .setPopup(
    new mapboxgl.Popup({ offset: 15 })
      .setHTML(`<h1>Welcome to ${listingData.location}</h1><p>Exact location provided after booking</p>`),
  )
  .addTo(map);
