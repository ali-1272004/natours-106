const mapElement = document.getElementById('tour-map');

if (mapElement && typeof mapboxgl !== 'undefined') {
  const locations = JSON.parse(mapElement.dataset.locations);
  const map = new mapboxgl.Map({
    accessToken: process.env.MAPBOX_ACCESS_TOKEN,
    container: 'tour-map',
    style: 'mapbox://styles/ali-1272004/cmx3lpp4y003t01qw8dlgf6a6',
    scrollZoom: false,
  });

  const bounds = new mapboxgl.LngLatBounds();

  locations.forEach((loc) => {
    // Create marker
    const el = document.createElement('div');
    el.className = 'marker';
    el.innerHTML = `<i class="fa-solid fa-location-dot fa-2xl"></i>`;

    // Add marker
    new mapboxgl.Marker({
      element: el,
      anchor: 'bottom'
    })
      .setLngLat(loc.coordinates)
      .addTo(map);

    // Add popup
    new mapboxgl.Popup({
      offset: 30
    })
      .setLngLat(loc.coordinates)
      .setHTML(`<p class="popup-content">Day ${loc.day}: ${loc.description}</p>`)
      .addTo(map);

    // Extend map bounds to include current location
    bounds.extend(loc.coordinates);
  });

  map.fitBounds(bounds, {
    padding: {
      top: 100,
      bottom: 100,
      left: 50,
      right: 50
    }
  });
}
