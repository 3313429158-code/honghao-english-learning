"use strict";

const drawings = {
  hat(ctx, draw, detail) {
    draw("M19 42 Q19 18 29 14 Q35 12 41 16 Q48 11 54 16 Q63 21 64 42 Q77 42 79 48 Q78 56 69 57 L12 57 Q4 53 6 49 Q8 44 19 42 Z");
    draw("M21 34 Q41 41 62 34 L64 43 Q43 50 19 42 Z", "#fff1a9");
    detail("M27 25 Q32 20 38 22");
  },
  boots(ctx, draw, detail) {
    ctx.translate(9, 10);
    ctx.scale(.78, .78);
    draw("M37 15 L55 12 L60 41 Q76 38 78 46 L77 57 Q75 63 67 62 L42 63 Q36 62 36 54 Z");
    draw("M7 17 L25 15 L29 43 Q46 39 49 47 Q53 56 47 63 L13 66 Q6 65 6 58 Z");
    draw("M7 17 L25 15 L27 24 L7 27 Z M37 15 L55 12 L57 21 L37 24 Z", "#fff1a9");
    detail("M10 57 Q26 59 45 54 M55 53 L75 51");
  },
  gloves(ctx, draw, detail) {
    draw("M51 59 L47 46 Q33 37 38 32 Q41 28 46 34 L43 23 Q42 18 47 16 Q51 14 54 24 L54 15 Q59 10 63 15 L64 25 Q66 17 71 20 Q76 22 73 41 L70 60 Z");
    draw("M17 61 L14 46 Q5 37 9 32 Q13 29 18 35 L17 23 Q18 18 22 18 Q25 18 26 29 L29 19 Q34 14 38 20 L38 32 Q43 25 47 29 Q50 31 47 42 Q44 49 38 52 L36 62 Z");
    draw("M16 55 L37 56 L36 63 L17 62 Z M50 54 L70 53 L70 60 L51 60 Z", "#fff1a9");
    detail("M28 44 L29 49 M56 41 L59 47");
  },
  badge(ctx, draw, detail) {
    draw("M23 49 L17 64 L28 63 L33 69 L41 57 Z M48 55 L57 68 L61 62 L70 62 L61 46 Z", "#ffcf64");
    draw("M42 8 Q62 8 68 23 Q75 39 61 53 Q45 67 28 55 Q13 48 16 31 Q18 13 42 8 Z");
    draw("M43 17 L48 28 L60 29 L51 38 L53 49 L43 43 L33 49 L35 38 L26 29 L38 28 Z", "#fff4b2");
    detail("M25 19 Q29 15 34 14");
  },
  scarf(ctx, draw, detail) {
    draw("M18 28 Q12 18 21 13 Q34 7 51 12 Q65 11 68 23 Q71 31 64 38 L72 57 L60 65 L52 49 L52 64 L38 66 L37 39 Q22 42 18 28 Z");
    draw("M18 27 Q43 15 65 26 L65 34 Q41 39 23 34 Z", "#fff1a9");
    detail("M45 39 L45 60 M59 42 L65 56 M40 60 L50 60 M61 57 L68 54");
  },
  mask(ctx, draw, detail) {
    draw("M7 26 Q16 13 30 20 L43 25 L59 20 Q74 13 81 23 L78 40 Q73 55 60 51 Q51 49 44 41 Q35 50 24 53 Q12 54 7 41 Z");
    draw("M13 34 Q23 27 36 35 Q29 44 23 44 Q16 42 13 34 Z M52 34 Q63 27 73 31 Q67 42 60 43 Q54 41 52 34 Z", "#fffaf0");
    detail("M30 23 L41 28 M67 22 L74 21");
  },
  crown(ctx, draw, detail) {
    draw("M12 24 L29 36 L43 16 L56 35 L73 22 L68 55 Q44 61 17 56 Z");
    draw("M17 47 Q42 52 70 46 L68 55 Q44 61 17 56 Z", "#fff1a9");
    draw("M42 28 L49 37 L43 45 L36 38 Z", "#fff4c3");
    detail("M19 29 L25 35 M59 38 L65 32");
  },
  cape(ctx, draw, detail) {
    draw("M24 14 Q39 8 43 20 Q47 9 60 13 L65 25 Q59 38 77 57 Q70 67 48 62 Q29 70 8 61 Q21 44 21 23 Z");
    draw("M24 15 Q36 13 43 21 Q49 12 60 14 L64 22 Q56 31 46 27 L32 29 Q25 26 21 23 Z", "#fff1a9");
    draw("M38 22 Q42 18 47 22 L48 30 L41 32 L36 29 Z", "#fff5a6");
    detail("M30 35 L23 56 M56 34 Q60 48 67 55");
  },
  glasses(ctx, draw, detail) {
    draw("M6 28 Q17 22 25 25 Q36 25 42 31 L46 31 Q53 23 66 25 Q75 24 81 30 L78 42 Q74 51 65 52 Q54 52 50 45 L46 38 L42 38 L37 46 Q29 55 17 50 Q7 46 6 34 Z");
    draw("M12 33 Q21 29 29 32 L36 34 Q31 50 19 44 Q13 41 12 33 Z M52 35 Q62 28 75 33 Q72 46 63 46 Q56 44 52 35 Z", "#ecf9ff");
    detail("M16 35 L22 38 M57 35 L64 38");
  }
};

function propIcon(prop) {
  const [color, shape] = prop.split(" ");
  const canvas = document.createElement("canvas");
  canvas.width = 176;
  canvas.height = 144;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  function draw(shapePath, fill = colors[color]) {
    const path = new Path2D(shapePath);
    ctx.fillStyle = fill;
    ctx.fill(path);
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = "#38203f";
    ctx.stroke(path);
  }
  function detail(shapePath) {
    ctx.strokeStyle = "#38203f88";
    ctx.lineWidth = 1.8;
    ctx.stroke(new Path2D(shapePath));
  }
  drawings[shape](ctx, draw, detail);
  return canvas;
}
