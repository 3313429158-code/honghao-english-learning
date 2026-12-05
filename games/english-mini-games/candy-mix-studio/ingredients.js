"use strict";

const ingredientArt = {
  berry(draw, line) {
    draw("M12 21 Q27 12 44 21 Q55 31 43 45 Q35 54 29 55 Q19 53 9 38 Q3 27 12 21 Z");
    draw("M13 23 Q11 15 20 17 Q22 13 27 17 Q26 12 33 12 Q37 14 36 18 Q42 14 47 19 L39 25 L28 22 L21 26 Z", "#7cdb8a");
    line("M15 31 L16 33 M24 37 L24 39 M33 30 L34 32 M40 39 L39 41 M30 46 L31 48");
  },
  puff(draw, line) {
    draw("M12 42 Q8 34 13 20 Q29 13 46 21 Q49 30 49 42 Q48 47 32 49 Q16 49 12 42 Z");
    draw("M13 21 Q13 13 30 13 Q49 13 47 22 Q46 30 30 30 Q13 29 13 21 Z", "#ffe3f5");
    line("M19 35 L19 42 M40 34 L41 38");
  },
  lemon(draw, line) {
    draw("M7 22 L50 22 Q48 42 30 47 Q11 45 7 22 Z");
    draw("M12 23 L45 23 Q42 38 29 41 Q17 39 12 23 Z", "#fff1ac");
    line("M29 24 L29 40 M29 24 L18 35 M29 24 L40 34");
  },
  chip(draw, line) {
    draw("M10 39 Q18 36 25 25 Q29 17 39 14 Q38 22 43 30 Q49 34 50 42 Q47 50 29 50 Q11 50 10 39 Z");
    line("M18 39 Q26 43 36 39 M30 30 Q34 28 35 24");
  },
  milk(draw, line) {
    draw("M17 20 L19 12 L39 12 L44 22 L44 51 L15 51 L15 22 Z");
    draw("M15 22 L44 22 L44 36 L15 36 Z", "#9bdaf1");
    draw("M30 12 L32 22 L32 51 L44 51 L44 22 L39 12 Z", "#edc6f4");
    line("M19 43 L28 43 M19 47 L25 47");
  },
  juice(draw, line) {
    draw("M14 23 L45 23 L42 51 Q29 55 18 51 Z", "#edddff");
    draw("M16 30 Q29 32 44 30 L41 49 Q28 51 19 49 Z");
    line("M37 8 L31 28 M38 8 L45 8 M21 31 L24 45");
  },
  cream(draw, line) {
    draw("M40 25 Q50 20 54 27 Q60 38 43 44 L41 38 Q51 34 49 29 Q47 27 42 32 Z", "#a68bdc");
    draw("M8 17 Q11 15 17 16 Q25 11 38 15 Q47 17 46 24 L44 42 Q42 51 30 52 Q17 52 15 45 L13 26 Z", "#c5aff0");
    draw("M8 17 Q12 18 17 16 Q26 13 38 15 Q44 17 46 21 Q45 26 36 27 Q23 29 15 24 Z");
    line("M18 31 L20 42 M23 46 Q29 48 35 45");
  },
  honey(draw, line) {
    draw("M14 24 L18 18 L41 18 L45 24 L47 44 Q46 51 39 52 L20 52 Q13 51 12 45 Z");
    draw("M16 13 Q30 10 44 13 L45 20 L15 20 Z", "#c48cec");
    draw("M19 29 Q30 24 41 29 L41 44 Q30 46 19 44 Z", "#ffefd9");
    line("M24 33 L35 33 M25 38 L33 38");
  }
};

function ingredientIcon(id) {
  const item = ingredients[id];
  const canvas = document.createElement("canvas");
  canvas.className = "ingredient-icon";
  canvas.width = 120;
  canvas.height = 120;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const draw = (shape, fill = item.color) => {
    const path = new Path2D(shape);
    ctx.fillStyle = fill;
    ctx.fill(path);
    ctx.strokeStyle = "#784574";
    ctx.lineWidth = 1.9;
    ctx.stroke(path);
  };
  const line = (shape) => {
    ctx.strokeStyle = "#8a5279";
    ctx.lineWidth = 1.6;
    ctx.stroke(new Path2D(shape));
  };
  ingredientArt[item.icon](draw, line);
  return canvas;
}
