const container = document.getElementById('sky-container');

const app = new StellariumWebEngine.StarMap(container, {
  location: { latitude: -23.55, longitude: -46.63 }, // São Paulo
  date: new Date(),
  projection: 'stereographic',
  fov: 100,
  constellations: { show: true, names: true },
  planets: { show: true, labels: true },
  stars: { show: true }
});
