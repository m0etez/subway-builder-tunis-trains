// Matériel roulant du métro léger de Tunis, du TGM, du RFR et de la banlieue sud. Sources et estimations : README.md
(function () {
  const api = window.SubwayBuilderAPI;
  const lightRail = api.trains.getTrainType('light-rail');
  const commuterRail = api.trains.getTrainType('commuter-rail');
  if (!lightRail || !commuterRail) {
    console.error('[Tunis Trains] type light-rail ou commuter-rail introuvable, rien n\'est ajouté');
    return;
  }
  const kmh = (v) => v / 3.6;
  const METRO = ['tunis-siemens', 'tunis-citadis', 'light-rail'];
  const TGM = ['tunis-tgm', 'tunis-tgm-crrc', 'commuter-rail'];

  // Une « voiture » du jeu = une caisse articulée, pour que la rame suive les courbes.
  function register({ base, tracks, street, id, name, description, stats, color, bodyColor, roofStyle }) {
    const perMetre = stats.carLength / base.stats.carLength; // coûts au mètre identiques au type de base du jeu
    api.trains.registerTrainType({
      ...base,
      id, name, description,
      stats: {
        ...base.stats,
        carCost: Math.round((base.stats.carCost * perMetre) / 1e4) * 1e4,
        carOperationalCostPerHour: Math.round(base.stats.carOperationalCostPerHour * perMetre),
        doorsPerCarPerSide: undefined, // le jeu le déduit de carLength
        ...stats,
      },
      compatibleTrackTypes: tracks,
      allowAtGradeRoadCrossing: street,
      appearance: { ...base.appearance, color, bodyColor, roofStyle, catenary: true },
    });
  }

  register({
    base: lightRail, tracks: METRO, street: true, color: '#4C9A3F',
    id: 'tunis-siemens',
    name: 'Siemens-Duewag (Tunis)',
    description: 'Rame verte de 1985, dérivée du TW 6000 de Hanovre. 30 m, en unité simple ou double.',
    bodyColor: '#5DAA4B',
    roofStyle: 'boxy',
    stats: {
      carLength: 15, carsPerCarSet: 2, minCars: 2, maxCars: 4, defaultCars: 4,
      trainWidth: 2.47, minStationLength: 30, minStationTurnRadius: 100,
      capacityPerCar: 75, seatsPerCar: 23,
      maxSpeed: kmh(80),
      maxAcceleration: 1.0,
      accelerationCurve: { a0: 1.0, a1: 1.0, v1: 9.5, v2: 16, exponent: 2 }, // 480 kW pour ~50 t en charge
      maxDeceleration: 1.2,
    },
  });

  register({
    base: lightRail, tracks: METRO, street: true, color: '#4C9A3F',
    id: 'tunis-citadis',
    name: 'Alstom Citadis 302 (Tunis)',
    description: 'Rame à plancher bas de 2007. Unidirectionnelle, toujours couplée dos à dos : 64 m.',
    bodyColor: '#E4E8E2',
    roofStyle: 'rounded',
    stats: {
      carLength: 6.4, carsPerCarSet: 10, minCars: 10, maxCars: 10, defaultCars: 10,
      trainWidth: 2.4, minStationLength: 64, minStationTurnRadius: 100,
      capacityPerCar: 53, seatsPerCar: 12,
      maxSpeed: kmh(70),
      maxAcceleration: 1.15,
      accelerationCurve: { a0: 1.15, a1: 1.15, v1: 8.5, v2: 15, exponent: 2 },
      maxDeceleration: 1.2,
    },
  });

  register({
    base: commuterRail, tracks: TGM, street: false, color: '#1E9FB4',
    id: 'tunis-tgm',
    name: 'TGM MAN (Tunis)',
    description: 'Train de banlieue Tunis-Goulette-Marsa de 1977 : une motrice et une remorque, en unité simple, double ou triple.',
    bodyColor: '#2AA5B8',
    roofStyle: 'boxy',
    stats: {
      carLength: 20, carsPerCarSet: 2, minCars: 2, maxCars: 6, defaultCars: 4,
      trainWidth: 2.8, minStationLength: 40, maxStationLength: 130, minStationTurnRadius: 150,
      capacityPerCar: 150, seatsPerCar: 45,
      maxSpeed: kmh(80),
      maxAcceleration: 0.8, // une voiture sur deux est motorisée
      accelerationCurve: { a0: 0.8, a1: 0.8, v1: 10, v2: 18, exponent: 2 },
      maxDeceleration: 1.0,
    },
  });

  register({
    base: commuterRail, tracks: TGM, street: false, color: '#1E9FB4',
    id: 'tunis-tgm-crrc',
    name: 'TGM CRRC (Tunis, 2028)',
    description: 'Future rame du TGM, commandée en 2026 et attendue vers 2028. 40 m, climatisée, en unité simple, double ou triple.',
    bodyColor: '#EEF1F2', // livrée non connue
    roofStyle: 'rounded',
    stats: {
      carLength: 20, carsPerCarSet: 2, minCars: 2, maxCars: 6, defaultCars: 4,
      trainWidth: 2.8, minStationLength: 40, maxStationLength: 130, minStationTurnRadius: 150,
      capacityPerCar: 200, seatsPerCar: 45,
      maxSpeed: kmh(100),
      maxAcceleration: 1.0,
      accelerationCurve: { a0: 1.0, a1: 1.0, v1: 11, v2: 20, exponent: 2 },
      maxDeceleration: 1.1,
    },
  });

  register({
    base: commuterRail, tracks: ['tunis-rfr', 'commuter-rail'], street: false, color: '#1F5FA8',
    id: 'tunis-rfr',
    name: 'RFR Hyundai Rotem (Tunis)',
    description: 'Automotrice du Réseau ferroviaire rapide, lignes D et E, en service depuis 2023. 4 voitures, 108 m, en unité simple ou double.',
    bodyColor: '#B9BEC4',
    roofStyle: 'rounded',
    stats: {
      carLength: 26.97, carsPerCarSet: 4, minCars: 4, maxCars: 8, defaultCars: 4,
      trainWidth: 3.1, minStationLength: 108, maxStationLength: 230, minStationTurnRadius: 300,
      capacityPerCar: 300, seatsPerCar: 62,
      maxSpeed: kmh(120),
      maxAcceleration: 1.0,
      accelerationCurve: { a0: 1.0, a1: 1.0, v1: 13, v2: 22, exponent: 2 },
      maxDeceleration: 1.1,
    },
  });

  register({
    base: commuterRail, tracks: ['tunis-ligne-a'], street: false, color: '#C8463C', // voie métrique : aucune autre voie compatible
    id: 'tunis-ligne-a',
    name: 'Ligne A Hyundai Rotem (Tunis)',
    description: 'Automotrice à voie métrique de la banlieue sud, Tunis - Borj Cédria, en service depuis 2012. 4 voitures, en unité simple ou double.',
    bodyColor: '#E3E6E8', // livrée non vérifiée
    roofStyle: 'rounded',
    stats: {
      carLength: 20, carsPerCarSet: 4, minCars: 4, maxCars: 8, defaultCars: 4,
      trainWidth: 2.8, minStationLength: 80, maxStationLength: 180, minStationTurnRadius: 200,
      capacityPerCar: 212, seatsPerCar: 48,
      maxSpeed: kmh(120),
      maxAcceleration: 0.9,
      accelerationCurve: { a0: 0.9, a1: 0.9, v1: 12, v2: 21, exponent: 2 },
      maxDeceleration: 1.0,
    },
  });

  console.log('[Tunis Trains] 6 rames ajoutées');
})();
