const test = require('node:test');
const assert = require('node:assert');
const { cleanCoords } = require('./');

test('a repeated bend is kept once and the name stays', () => {
  const line = {
    type: 'Feature',
    properties: { name: 'line' },
    geometry: { type: 'LineString', coordinates: [[0, 0], [0, 0], [1, 1]] }
  };
  const cleaned = cleanCoords(line);
  assert.equal(cleaned.properties.name, 'line');
  assert.deepEqual(cleaned.geometry.coordinates, [[0, 0], [1, 1]]);
});
