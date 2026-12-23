// node check.js : charge le mod comme le jeu (new Function, mode strict) et vérifie les rames.
const assert = require('assert'), fs = require('fs'), path = require('path');
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
// light-rail du jeu 1.8.3
const light = { id: 'light-rail', name: 'Light Rail', description: '', compatibleTrackTypes: ['light-rail'], appearance: { color: '#008244' },
  stats: { maxAcceleration: 1.34, maxDeceleration: 1.34, maxSpeed: 24.4, maxSpeedLocalStation: 6.7, capacityPerCar: 77, carLength: 9.58, minCars: 3, maxCars: 12, carsPerCarSet: 3, carCost: 2e6, trainWidth: 2.65, minStationLength: 40, maxStationLength: 140, baseTrackCost: 25e3, baseStationCost: 4e7, trainOperationalCostPerHour: 220, carOperationalCostPerHour: 20, stopTimeSeconds: 25, parallelTrackSpacing: 3.22, trackClearance: 1.59, maxLateralAcceleration: 1, minTurnRadius: 25, maxSlopePercentage: 7, trackMaintenanceCostPerMeter: 140, stationMaintenanceCostPerYear: 1e5, tphLimit: 28, crossoverSpeed: 6.7 } };
// commuter-rail du jeu 1.8.3
const commuter = { id: 'commuter-rail', name: 'Commuter Rail', description: '', compatibleTrackTypes: ['commuter-rail'], appearance: { color: '#d97706' },
  stats: { ...light.stats, maxAcceleration: 0.894, maxSpeed: 35.76, maxSpeedLocalStation: null, capacityPerCar: 106, carLength: 26, minCars: 4, maxCars: 14, carsPerCarSet: 2, carCost: 35e5, trainWidth: 3.25, minTurnRadius: 88, maxSlopePercentage: 3.5, carOperationalCostPerHour: 35 } };
const reg = { 'light-rail': light, 'commuter-rail': commuter }, before = JSON.stringify([light, commuter]);
const window = { SubwayBuilderAPI: { trains: { getTrainType: (id) => reg[id], registerTrainType: (t) => { reg[t.id] = t; } } } };
new Function('window', '"use strict";' + read('index.js'))(window);

const m = JSON.parse(read('manifest.json'));
assert(m.id && m.name && m.version);
assert.deepStrictEqual(Object.keys(reg), ['light-rail', 'commuter-rail', 'tunis-siemens', 'tunis-citadis', 'tunis-tgm', 'tunis-tgm-crrc', 'tunis-rfr', 'tunis-ligne-a']);
assert.strictEqual(JSON.stringify([light, commuter]), before, 'types du jeu modifiés');
for (const id of Object.keys(reg).slice(2)) {
  const t = reg[id], s = t.stats;
  for (const k of Object.keys(light.stats)) if (k !== 'maxSpeedLocalStation') assert(Number.isFinite(s[k]) && s[k] > 0, `${id}.${k}`);
  assert(t.compatibleTrackTypes.includes(id) && t.compatibleTrackTypes.every((x) => reg[x]));
  for (const n of [s.minCars, s.maxCars, s.defaultCars]) assert.strictEqual(n % s.carsPerCarSet, 0);
  assert(s.maxCars * s.carLength <= s.maxStationLength && s.minStationLength >= s.minCars * s.carLength);
  console.log(id, `${s.minCars * s.carLength}-${s.maxCars * s.carLength} m`, `${s.maxCars * s.capacityPerCar} places`, `$${s.maxCars * s.carCost / 1e6}M`);
}
console.log('OK');
