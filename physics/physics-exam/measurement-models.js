const fixed = (n, precision = 1) => n.toFixed(precision);
export const grams = value => fixed(value) + " g";
export const ml = value => Number(fixed(value)) + " mL";
export const density = value => fixed(value, 2) + " g/cm³";
export const newtons = value => fixed(value) + " N";
export const setting = (value, unit) => Number(fixed(value)) + unit;
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

export const balanceSamples = {A: 37.4, B: 24.6, C: 43.2};
export const weightPieces = [50, 20, 20, 10, 5];

export function balanceModel({nuts, calibrated, sample, pieces, rider}) {
  const weights = weightPieces.filter((_, i) => pieces[i]);
  const load = weights.reduce((sum, weight) => sum + weight, 0);
  const left = balanceSamples[sample] ?? 0;
  const weighing = Boolean(sample);
  const imbalance = weighing ? load + rider - left : nuts - 2;
  const balanced = Math.abs(imbalance) < .001;
  const position = balanced ? "指向中央" : imbalance < 0 ? "偏左，左盘低" : "偏右，右盘低";
  const mass = weighing && balanced && calibrated ? load + rider : null;
  return {nuts, weights, load, rider, weighing, imbalance, position, mass};
}

export const metals = {aluminum: {name: "铝", rho: 2.7}, iron: {name: "铁", rho: 7.8}};

export function solidModel({material, volume, onScale}) {
  const {name, rho} = metals[material];
  return {material, name, volume, onScale, mass: onScale ? Number(fixed(volume * rho)) : 0, rho};
}

export const salts = {A: 1.08, B: 1.12};
export const emptyBeaker = 42;
export const initialBrine = 100;

export function saltModel({sample, stage, poured, initialMass}) {
  const rho = salts[sample];
  const left = initialBrine - poured;
  const onScale = stage === "start" || stage === "end";
  const scale = onScale ? Number(fixed(emptyBeaker + left * rho)) : 0;
  const complete = stage === "end" && initialMass !== null && poured > 0;
  const difference = complete ? Number(fixed(initialMass - scale)) : null;
  return {sample, stage, poured, left, onScale, scale, initialMass, complete, difference,
    calculatedDensity: complete ? difference / poured : null};
}

export const stones = {A: {mass: 54, volume: 20, size: 60}, B: {mass: 72, volume: 30, size: 84}};
export const cylinder = {base: 298, step: 1.8};

export function stoneModel({sample, water, stage, depth, initialVolume, initialMass}) {
  const {mass, volume, size} = stones[sample];
  const immersion = stage === "weighed" ? clamp((depth - 20) / 55, 0, 1) : 0;
  const displacement = volume * immersion ** 2 * (3 - 2 * immersion);
  const reading = water + displacement;
  const level = cylinder.base - reading * cylinder.step;
  const extra = Math.min(Math.max(0, cylinder.base - level - size - 4), Math.max(0, depth - 75));
  const y = level - size / 2 + immersion * size - Math.max(0, (20 - depth) * 1.65) + extra;
  const complete = stage === "weighed" && immersion === 1;
  const delta = complete ? reading - initialVolume : null;
  return {sample, mass, size, depth, stage, immersion, reading, y, complete, initialVolume,
    initialMass, delta, calculatedDensity: complete ? initialMass / delta : null};
}

export function springModel({zero, checked, divisions}) {
  const offset = zero + 1;
  const force = divisions / 5;
  const reading = (divisions + offset) / 5;
  const extension = force * .8;
  return {zero, checked, divisions, reading, force, extension, level: divisions + offset};
}
