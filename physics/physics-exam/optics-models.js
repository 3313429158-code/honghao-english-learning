const rad = degrees => degrees * Math.PI / 180;
const deg = radians => radians * 180 / Math.PI;
export const round = (number, places = 1) => Number(number.toFixed(places));
export const cm = number => round(number) + " cm";
export const degrees = number => round(number) + "°";

export function waterRays(angle) {
  const incidence = rad(angle);
  const refraction = Math.asin(Math.sin(incidence) / 1.333);
  const hit = [372, 164];
  const emitterRadius = 103;
  const source = [hit[0] - emitterRadius * Math.sin(incidence), hit[1] - emitterRadius * Math.cos(incidence)];
  const target = [hit[0] + 114 * Math.sin(refraction), hit[1] + 114 * Math.cos(refraction)];
  return {source, hit, target, emitterRadius, incidence, refraction, readings: [degrees(angle), degrees(deg(refraction))]};
}

const spectrum = [
  {name: "红", color: "#fa4c38", index: 1.504},
  {name: "橙", color: "#ff8b38", index: 1.507},
  {name: "黄", color: "#ffdb4a", index: 1.510},
  {name: "绿", color: "#56d274", index: 1.514},
  {name: "蓝", color: "#3ba7ff", index: 1.519},
  {name: "靛", color: "#6d74fa", index: 1.524},
  {name: "紫", color: "#aa58ee", index: 1.531},
];
const prism = {left: [215, 228], tip: [340, 12], right: [465, 228], entry: [285, 107.04]};
const direction = rad(-13);
const inwardNormal = Math.atan2(125, 216);
const incidentSource = [92, prism.entry[1] - (prism.entry[0] - 92) * Math.tan(direction)];
const lightNames = {white: "白光", red: "红光", purple: "紫光"};

export function prismRays({light, distance, inserted}) {
  const screenX = 487 + distance * 5;
  const incidentColor = light === "white" ? "#fff7dc" : spectrum[light === "red" ? 0 : 6].color;
  const channels = light === "white" ? spectrum : [spectrum[light === "red" ? 0 : 6]];
  const rays = channels.map(channel => {
    const angleIn = inwardNormal + Math.asin(Math.sin(direction - inwardNormal) / channel.index);
    const entrySlope = Math.tan(angleIn);
    const exitFaceSlope = (prism.right[1] - prism.tip[1]) / (prism.right[0] - prism.tip[0]);
    const exitX = (prism.entry[1] - entrySlope * prism.entry[0] - prism.tip[1] + exitFaceSlope * prism.tip[0]) /
      (exitFaceSlope - entrySlope);
    const exitY = prism.entry[1] + (exitX - prism.entry[0]) * entrySlope;
    const angleOut = -inwardNormal + Math.asin(channel.index * Math.sin(angleIn + inwardNormal));
    return {...channel, exit: [exitX, exitY], target: [screenX, exitY + (screenX - exitX) * Math.tan(angleOut)]};
  });
  const bareSpot = [screenX, incidentSource[1] + (screenX - incidentSource[0]) * Math.tan(direction)];
  const spread = inserted && rays.length > 1;
  const width = spread ? round((rays.at(-1).target[1] - rays[0].target[1]) / 5) : null;
  const observation = spread ? "连续彩色光带" : (light === "white" ? "白色" : channels[0].name + "色") + "光斑";
  return {prism, inserted, screenX, rays, incidentSource, incidentColor, bareSpot, spread,
    readings: [lightNames[light], inserted ? "在光路中" : "移出光路", cm(distance), observation, width === null ? "—" : cm(width)]};
}

export const rgbChannels = [
  {key: "red", name: "红光", color: "#ff0000", beam: "#ff5b68"},
  {key: "green", name: "绿光", color: "#00ff00", beam: "#61ed74"},
  {key: "blue", name: "蓝光", color: "#0000ff", beam: "#6498ff"},
];
const mixed = ["无光（暗）", "红色", "绿色", "黄色", "蓝色", "品红色", "青色", "白色"];

export function mixedLight(state) {
  const mask = rgbChannels.reduce((result, channel, i) => result + Number(state[channel.key]) * (1 << i), 0);
  return {channels: rgbChannels.map(channel => ({...channel, active: state[channel.key]})),
    readings: [...rgbChannels.map(channel => state[channel.key] ? "开" : "关"), mixed[mask]]};
}

const eyeNames = {near: "近视模型眼", far: "远视模型眼"};
const lensNames = {none: "无镜片", concave: "凹透镜", convex: "凸透镜"};
const eyeGeometry = {spectacleX: 179, eyeX: 290, retinaX: 526, axis: 165, end: 691};
const eyeLengths = {near: 198, far: 267};

export function eyeRays({eye, glasses}) {
  const {spectacleX, eyeX, retinaX, axis, end} = eyeGeometry;
  const separation = eyeX - spectacleX;
  const retinaDistance = retinaX - eyeX;
  // Find the spectacle power that puts the matching model's focus on its retina.
  const correction = model => {
    const targetPower = 1 / retinaDistance - 1 / eyeLengths[model];
    return targetPower / (1 + separation * targetPower);
  };
  const power = glasses === "none" ? 0 : correction(glasses === "concave" ? "near" : "far");
  const eyeScale = 1 - separation * power;
  const combinedPower = power + eyeScale / eyeLengths[eye];
  const focusX = eyeX + eyeScale / combinedPower;
  const difference = round((focusX - retinaX) / 10);
  const focusSide = difference === 0 ? "视网膜上" : difference < 0 ? "视网膜前" : "视网膜后";
  const rays = [-48, -24, 0, 24, 48].map(height => {
    const afterEye = axis + height * eyeScale;
    const afterRetina = afterEye - height * (retinaX - eyeX) * combinedPower;
    return [[55, axis + height], [spectacleX, axis + height], [eyeX, afterEye],
      [retinaX, afterRetina], [end, afterEye - height * (end - eyeX) * combinedPower]];
  });
  return {...eyeGeometry, glasses, rays, focusX, readings: [eyeNames[eye], lensNames[glasses], focusSide,
    difference === 0 ? "0 mm" : Math.abs(difference) + " mm"]};
}
