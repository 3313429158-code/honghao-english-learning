'use strict';

const creatureArt = (() => {
  const designs = {
    sprout: {
      light: '#e7f8a5', base: '#8ec35c', shade: '#4c8d52', ink: '#34563d', pale: '#f6f3bf', cheek: '#ffb3a7', trim: '#ffdb66',
      flair: '✿', flavor: '抖了抖叶翼，花瓣飞出来了！',
      stories: ['翠绿蛋壳上团着两片小叶。', '顶着新芽，抱着半片蛋壳。', '展开两扇大叶翼，尾巴也抽了新芽。', '头顶金叶冠，三对叶翼完全展开。']
    },
    bunny: {
      light: '#fffafa', base: '#eddcfb', shade: '#b799d0', ink: '#563e72', pale: '#fff4f7', cheek: '#ffafc8', trim: '#f7a6c5',
      flair: '✦', flavor: '踩着粉云跳了一下！',
      stories: ['奶白蛋壳印着一片小粉云。', '一只长耳朵先从蛋壳里探出来。', '两只长耳朵立起来，披上软软的围巾。', '围巾变成云朵披风，耳边长出星星。']
    },
    otter: {
      light: '#e3c6a6', base: '#ad826a', shade: '#6c4e52', ink: '#573c45', pale: '#ffedcc', cheek: '#f5a7a1', trim: '#65e0dc',
      flair: '○', flavor: '抱着贝壳翻了个身！',
      stories: ['浅蓝蛋壳上有一圈小水波。', '两只圆耳朵露出来，怀里抱着小贝壳。', '长出扁尾巴，系上海蓝色的小领巾。', '披上海浪领，举起藏着珍珠的大贝壳。']
    },
    fox: {
      light: '#ffdd90', base: '#f49154', shade: '#c95344', ink: '#753e41', pale: '#fff0cb', cheek: '#f69296', trim: '#ffc65c',
      flair: '✧', flavor: '摇了摇尾巴，甩出几颗火星！',
      stories: ['蛋壳像晚霞一样橘，纹路像小火苗。', '两只三角耳朵顶开蛋壳，尾巴还短短的。', '蓬松的大尾巴卷过来，尾尖亮起来。', '三条火尾展开，额头亮起一颗金色火种。']
    },
    panda: {
      light: '#fffdf3', base: '#eeeede', shade: '#bdc9bf', ink: '#3b4d50', pale: '#ffffef', cheek: '#ffb1aa', trim: '#b8db6e',
      flair: '❋', flavor: '抱紧竹子，开心地左右摇！',
      stories: ['蛋壳上画着两片细细的竹叶。', '圆耳朵和黑眼圈先露出来。', '抱起一根嫩竹，背着一片卷起来的叶子。', '戴上竹叶冠，抱着一束长高的竹枝。']
    },
    owl: {
      light: '#e4d6fa', base: '#9a82d1', shade: '#6351a7', ink: '#46376a', pale: '#ffebca', cheek: '#ffa9c3', trim: '#ffe88e',
      flair: '☾', flavor: '扑了扑翅膀，抖落一圈月光！',
      stories: ['紫色蛋壳印着一弯小月亮。', '睁着圆眼睛探出来，翅膀还藏在壳里。', '短翼舒展开，胸前露出月牙纹。', '披上星屑羽翼，额前亮起一弯金月。']
    }
  };

  function paint(fill) {
    return fill.startsWith('#') && fill.length === 9
      ? ' fill="' + fill.slice(0, 7) + '" fill-opacity="' + (parseInt(fill.slice(7), 16) / 255).toFixed(2) + '"'
      : ' fill="' + fill + '"';
  }
  const path = (d, fill, stroke = 'none', width = 3.3) =>
    '<path d="' + d + '"' + paint(fill) + ' stroke="' + stroke + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const oval = (x, y, rx, ry, fill, rotate = 0) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"' + paint(fill) + ' transform="rotate(' + rotate + ' ' + x + ' ' + y + ')"/>';
  const group = (body, transform) => '<g transform="' + transform + '">' + body + '</g>';
  const sparkle = (x, y, size, fill) => group(
    path('M0 -14Q2 -3 13 0Q2 2 0 14Q-2 2 -13 0Q-2 -3 0 -14Z', fill),
    'translate(' + x + ' ' + y + ') scale(' + size + ')'
  );
  const mirror = (side) => side + group(side, 'translate(320 0) scale(-1 1)');
  const smile = (x, y, ink) => path('M' + (x - 8) + ' ' + y + 'q4 6 8 0q4 6 8 0', 'none', ink, 3.1);
  const leaf = (d, c, vein) =>
    path(d, 'url(#leaf)', c.ink, 3.1) + path(vein, 'none', '#d5ec97', 2.5);

  function eyes(c, y, gap, size = 1) {
    return [160 - gap, 160 + gap].map((x) =>
      group(oval(0, 0, 11, 15.8, c.ink) + oval(0, 5.1, 6.8, 7.7, '#6c4d6c')
        + oval(-3.4, -5.3, 4, 4.7, '#fff') + oval(4, .5, 1.8, 2.1, '#fff'), 'translate(' + x + ' ' + y + ') scale(' + size + ')')
    ).join('');
  }
  const blush = (c, y, gap) => oval(160 - gap, y, 12, 6, c.cheek, -8) + oval(160 + gap, y, 12, 6, c.cheek, 8);

  function mark(id, color) {
    const marks = {
      sprout: 'M-2 14Q-4 4 -13 -6Q-25 -17 -20 -22Q-7 -28 1 -13Q11 -29 24 -20Q27 -7 13 -5Q5 -2 2 14Z',
      bunny: 'M-21 7Q-28 1 -22 -5Q-19 -8 -13 -7Q-14 -18 -4 -19Q4 -20 9 -12Q20 -15 23 -5Q30 6 19 11L-16 11Z',
      otter: 'M-25 5Q-16 -4 -8 3T9 3T25 1L25 8Q16 14 9 10T-8 10T-25 12Z M-23 -8Q-13 -16 -4 -10T14 -10L24 -13L24 -6Q14 1 6 -3T-7 -3T-23 -1Z',
      fox: 'M2 -26Q4 -13 18 -3Q30 11 16 21Q1 34 -13 21Q-26 11 -16 -3Q-13 8 -6 9Q-11 -2 2 -26Z',
      panda: 'M-3 20L1 -21L5 -21L2 20Z M1 2Q-23 -1 -22 -16Q-10 -17 3 -5Z M3 10Q12 -13 24 -9Q24 4 3 14Z',
      owl: 'M12 -21Q-2 -12 3 2Q9 16 24 10Q10 31 -9 20Q-27 9 -20 -9Q-15 -25 12 -21Z'
    };
    return path(marks[id], color);
  }

  function shell(c, id, whole) {
    const shape = whole
      ? 'M160 62C127 62 89 106 83 163C72 232 107 261 160 261C214 261 248 232 237 163C231 106 193 62 160 62Z'
      : 'M78 206L96 216L113 205L132 223L152 210L169 223L187 207L205 220L221 206L242 215C243 252 215 272 161 272C112 272 79 249 78 206Z';
    const color = id === 'otter' ? '#278784' : c.shade;
    let piece = path(shape, 'url(#shell)', c.ink, 4.2);
    if (whole) {
      piece += path('M98 168Q109 101 148 80Q111 91 104 173Z', '#ffffffb0')
        + path('M199 87L190 109L203 120L190 143L207 152', 'none', '#ffffffa8', 3.5)
        + group(mark(id, color), 'translate(160 165) scale(1.29)')
        + oval(115, 201, 7, 4, '#ffffffa4', -35) + oval(206, 187, 7, 4, '#ffffffa4', 35)
        + sparkle(221, 93, .66, '#fff8d2') + sparkle(86, 120, .55, '#fff8d2');
    } else {
      piece += path('M92 228Q126 261 183 254Q163 273 125 257Q100 249 92 228Z', '#ffffff71')
        + group(mark(id, color), 'translate(161 246) scale(.57)')
        + path('M66 209l-12 -13l6 -11l13 15Z M245 195l12 -11l10 7l-14 14Z', 'url(#shell)', c.ink, 2.5);
    }
    return piece;
  }

  function sprout(c, stage) {
    const adult = stage === 3;
    const wings = stage < 2 ? '' : mirror(
      leaf(adult ? 'M132 226Q48 225 33 142Q78 146 113 173Q120 102 74 55Q45 130 98 177Q56 168 35 196Q69 249 132 226Z'
        : 'M143 225Q56 220 60 137Q119 151 142 204Z',
      c, 'M71 160Q89 190 128 218M84 91l26 75'));
    const body = path('M97 229Q87 204 105 183Q158 148 215 183Q244 215 221 244Q196 267 160 264Q109 267 97 229Z', 'url(#fur)', c.ink)
      + oval(160, 230, 37, 24, c.pale) + oval(114, 247, 20, 11, c.shade, -10) + oval(206, 247, 20, 11, c.shade, 10);
    const face = path('M160 84C112 82 85 109 83 149C79 184 110 205 154 207Q225 209 236 167C245 122 215 85 160 84Z', 'url(#fur)', c.ink, 4)
      + path('M96 146q18-31 37-28q-17 10-25 35Z', '#ffffff65')
      + oval(163, 177, 43, 24, c.pale) + eyes(c, 149, 31) + blush(c, 170, 48) + smile(160, 174, c.ink)
      + path('M149 115l10 -12l10 12l-10 9Z', c.trim, c.shade, 1.9);
    const sprigs = leaf('M158 96Q123 91 120 52Q152 54 165 83Q168 53 204 43Q198 89 165 95Z', c, 'M131 61q14 10 27 27M192 55q-18 11-27 34');
    const crown = adult ? path('M126 89l5 -18l17 9l11 -22l14 23l14 -11l8 19Z', 'url(#trim)', c.ink, 2.6)
      + sparkle(159, 72, .41, '#fff9d7') : '';
    return wings + body + face + sprigs + crown;
  }

  function bunny(c, stage) {
    const adult = stage === 3;
    const ears = stage === 1 ? path('M132 119Q97 104 91 68Q84 36 103 35Q123 37 142 102Q152 116 132 119Z', 'url(#fur)', c.ink)
      + path('M119 99Q104 83 100 54Q110 50 127 100Z', c.cheek)
      + path('M182 103Q207 47 226 64Q245 76 221 107Q206 126 182 121Z', 'url(#fur)', c.ink)
      + path('M204 100q10-27 20-26q5 10-14 30Z', c.cheek)
      : mirror(path('M120 120Q89 81 89 45Q91 18 107 24Q128 30 143 92L144 118Z', 'url(#fur)', c.ink, 3.8)
        + path('M123 99Q101 67 101 42Q106 35 114 51Q124 71 131 99Z', '#f8aeca'));
    const cape = stage >= 2 ? path(adult
      ? 'M114 180Q67 198 45 237Q46 259 69 255Q83 271 108 249Q132 277 158 247Q184 272 211 251Q233 263 248 246Q280 256 273 233Q240 184 201 174Z'
      : 'M117 187Q87 213 71 229Q83 244 103 232L103 251Q126 256 143 226Z', 'url(#trim)', c.ink, 3.2) : '';
    const trunk = oval(160, 216, 52, 47, c.shade) + oval(160, 215, 48, 44, 'url(#fur)')
      + oval(163, 226, 34, 27, c.pale) + oval(118, 250, 23, 12, c.pale, -10) + oval(202, 250, 23, 12, c.pale, 10);
    const face = path('M160 93Q223 93 238 143Q253 196 184 207Q118 222 90 184Q68 150 99 117Q124 93 160 93Z', 'url(#fur)', c.ink, 4.1)
      + eyes(c, 153, 30, 1.02) + blush(c, 174, 50)
      + path('M151 170Q160 164 169 170Q164 176 160 178Q156 175 151 170Z', '#cf779a')
      + smile(160, 179, c.ink) + path('M105 141q7-14 17-14', 'none', '#fff', 4);
    const scarf = stage >= 2 ? path('M116 200Q156 215 202 196Q217 205 205 218Q161 231 115 218Q107 208 116 200Z', 'url(#trim)', c.ink, 2.6)
      + path('M185 218q21 3 29 25l-13 -1l-5 11q-11-14-15-31Z', c.trim, c.ink, 2.4) : '';
    const stars = adult ? sparkle(111, 73, .95, '#ffeb87') + sparkle(218, 56, 1.1, '#fff0a6') + sparkle(249, 101, .61, '#fff0a6') : '';
    return cape + trunk + ears + face + scarf + stars;
  }

  function otter(c, stage) {
    const adult = stage === 3;
    const tail = stage >= 2 ? path('M193 215Q224 225 238 199Q249 168 269 174Q285 181 261 226Q244 254 200 257Z', 'url(#fur)', c.ink, 4.2)
      + path('M232 228q23-13 30-34', 'none', c.light, 3) : '';
    const coat = adult ? path('M120 175Q89 191 66 221Q55 234 42 222Q44 246 68 247Q83 249 95 241Q104 261 138 250L199 251Q240 259 257 228Q237 232 218 206Q197 182 185 176Z', 'url(#trim)', '#387f8d', 3.4)
      + path('M58 235q28 11 51-22M229 235q-20-5-31-22', 'none', '#d0ffff', 4) : '';
    const body = path('M102 222Q103 180 158 178Q216 178 222 223Q226 264 159 265Q97 267 102 222Z', 'url(#fur)', c.ink, 4)
      + oval(160, 224, 33, 34, c.pale) + oval(123, 253, 17, 9, c.shade, -14) + oval(200, 253, 17, 9, c.shade, 14);
    const ears = mirror(oval(100, 113, 21, 21, c.ink) + oval(100, 112, 17, 17, c.base) + oval(100, 112, 9, 9, c.cheek));
    const face = path('M160 91Q222 90 236 143Q246 181 213 198Q187 216 145 211Q86 209 84 172Q83 128 108 105Q130 90 160 91Z', 'url(#fur)', c.ink, 4)
      + path('M93 167Q118 147 141 167Q157 148 179 167Q205 151 229 170Q218 208 161 211Q103 210 93 167Z', c.pale)
      + eyes(c, 146, 28) + blush(c, 176, 48) + oval(160, 171, 10, 6.7, c.ink) + smile(160, 179, c.ink)
      + mirror(path('M124 180l-13 1m15 4l-10 3', 'none', '#a47970', 2.2));
    const scarf = stage >= 2 ? path('M119 199Q161 216 198 197Q208 203 198 216Q171 230 118 218Z', '#75dbdc', '#387f8d', 2.6)
      + path('M176 218l14 21l6 -10l10 1l-11 -18Z', '#75dbdc', '#387f8d', 2.2) : '';
    const clam = path('M131 231Q119 213 133 209Q136 200 145 203Q155 195 167 203Q178 201 182 207Q193 209 187 223Q184 235 161 244Z', '#f5bcaa', c.ink, 2.7)
      + path('M142 210l15 26m1 -31l4 32m8 -30l-6 30m16 -25l-12 24', 'none', '#ffeed3', 2.6)
      + (adult ? oval(160, 218, 8.5, 8.5, '#fffde5') + sparkle(178, 206, .57, '#fff') : '');
    const fins = oval(131, 231, 12, 8, c.base, 19) + oval(190, 228, 12, 8, c.base, -19);
    return tail + coat + body + ears + face + scarf + clam + fins;
  }

  function fox(c, stage) {
    const adult = stage === 3;
    const bigTail = path('M194 245Q203 215 244 176Q256 158 259 123Q293 165 289 198Q283 249 226 262Z', 'url(#fur)', c.ink, 3.8)
      + path('M253 143Q256 135 259 123Q279 151 285 170L271 168L266 180L258 169L246 173Z', c.pale);
    const tails = adult ? group(bigTail, 'translate(311 -4) scale(-1 1)') + group(bigTail, 'translate(86 -21) scale(.74 .92)') + bigTail
      : stage === 2 ? bigTail : path('M195 236q17-32 52-25q1 38-42 44Z', 'url(#fur)', c.ink, 3.5);
    const body = path('M101 224Q116 185 160 185Q207 186 220 226Q232 261 167 263Q102 266 101 224Z', 'url(#fur)', c.ink, 4)
      + path('M124 213Q159 229 198 209L187 235L178 231L171 251Q154 244 149 251L139 233L129 237Z', c.pale)
      + oval(115, 248, 18, 9, c.ink, -10) + oval(204, 248, 18, 9, c.ink, 10);
    const ears = mirror(path('M100 143L77 59Q73 45 86 51Q128 67 146 107Z', 'url(#fur)', c.ink, 4)
      + path('M102 119L86 61Q116 75 130 101Z', '#faacb5') + path('M78 57q16 1 24 23L83 76Z', c.shade));
    const face = path('M160 92Q216 94 238 146L254 155L240 167L256 173Q221 203 169 215Q158 219 147 214Q101 205 67 178L80 168L67 156Q87 153 92 137Q108 96 160 92Z', 'url(#fur)', c.ink, 4.1)
      + path('M81 176Q120 149 152 178L160 185L168 178Q199 151 241 176Q197 212 160 214Q121 212 81 176Z', c.pale)
      + eyes(c, 151, 30) + blush(c, 174, 50) + oval(160, 183, 11, 7, c.ink) + smile(160, 190, c.ink)
      + mirror(path('M103 138q7 -8 14 -7', 'none', '#fff2ba', 3.7));
    const ember = group(mark('fox', adult ? '#fff6aa' : '#ffdc87'), 'translate(160 120) scale(' + (adult ? .54 : .34) + ')')
      + (adult ? sparkle(91, 50, .84, '#fff0a6') + sparkle(244, 113, .74, '#fff0a6') : '');
    return tails + body + ears + face + ember;
  }

  function panda(c, stage) {
    const adult = stage === 3;
    const ears = mirror(oval(96, 104, 28, 27, c.ink) + oval(95, 103, 16, 15, '#637979') + oval(89, 94, 7, 3, '#9aaf9c', -28));
    const bag = stage === 2 ? leaf('M189 231Q208 178 253 175Q261 225 213 254Z', c, 'M246 189l-42 49') : '';
    const body = path('M96 224Q101 180 160 176Q215 176 224 224Q232 263 158 265Q91 263 96 224Z', 'url(#fur)', c.ink, 4)
      + oval(162, 228, 36, 24, c.pale) + oval(112, 239, 22, 19, c.ink, -16) + oval(203, 240, 22, 19, c.ink, 13);
    const face = path('M159 89Q220 89 237 141Q255 195 186 209Q120 223 87 184Q68 152 96 117Q122 87 159 89Z', 'url(#fur)', c.ink, 4)
      + mirror(oval(127, 152, 23, 29, '#596874', 25)) + eyes(c, 149, 30) + blush(c, 178, 49)
      + oval(160, 172, 9, 6, c.ink) + smile(160, 180, c.ink) + oval(149, 111, 32, 8, '#ffffffa0', -12);
    const bamboo = stage < 2 ? '' : group(
      path('M220 113L234 113L231 244L218 248Z', '#a0c970', '#52745b', 2.5)
      + path('M220 146h13m-14 30h13m-13 30h12', 'none', '#edf7ba', 2.9)
      + leaf('M226 142Q202 143 191 125Q213 118 228 136Z', c, 'M201 127l22 11')
      + leaf('M228 155Q244 123 267 133Q254 158 228 158Z', c, 'M252 140l-20 15')
      + oval(224, 218, 15, 10, '#596874', -17),
    adult ? 'translate(-10 -27) scale(1.08 1.1)' : 'translate(12 27) scale(.94 .87)');
    const crown = adult ? mirror(leaf('M158 109Q124 106 115 80Q149 79 161 100Z', c, 'M128 88l29 15'))
      + path('M155 102l6 -10l7 10l-7 8Z', c.trim, c.ink, 1.8) : '';
    return bag + body + ears + face + crown + bamboo;
  }

  function owl(c, stage) {
    const adult = stage === 3;
    const wings = adult ? mirror(
      path('M132 183Q89 129 34 123Q30 162 60 199L48 196Q59 223 78 225Q62 232 93 246Q115 251 133 227Z', 'url(#fur)', c.ink, 4.1)
      + path('M43 142Q65 178 101 197M57 177q18 26 46 37M66 208q16 20 42 21', 'none', '#d8c5f0', 3.5)
      + sparkle(72, 160, .57, '#ffebae') + sparkle(79, 214, .47, '#ffebae'))
      : stage === 2 ? mirror(path('M124 176Q78 163 76 195Q77 233 122 237Z', 'url(#fur)', c.ink, 3.4)
        + path('M87 192q14 21 30 28', 'none', c.light, 3)) : '';
    const body = path('M99 217Q107 176 160 179Q218 177 222 221Q225 259 159 264Q95 263 99 217Z', 'url(#fur)', c.ink, 4)
      + oval(159, 221, 41, 34, c.pale) + oval(132, 257, 13, 8, '#f5bd73', -9) + oval(188, 257, 13, 8, '#f5bd73', 9);
    const mask = path('M160 116Q142 97 114 109Q85 120 89 157Q89 191 126 194Q149 195 160 181Q175 195 197 194Q233 193 232 157Q235 121 205 109Q182 99 160 116Z', 'url(#mask)', '#b887b5', 2.4)
      + mirror(oval(130, 148, 24, 25, '#fff5dd')) + eyes(c, 149, 29.8, 1.04);
    const face = path('M160 87Q193 86 211 96Q224 88 234 73Q244 93 236 120Q253 159 233 190Q208 213 160 213Q110 214 89 192Q68 169 82 126Q73 91 87 75Q99 95 110 97Q133 87 160 87Z', 'url(#fur)', c.ink, 4.2)
      + mask + blush(c, 173, 50) + path('M151 166Q159 160 170 166L161 179Z', 'url(#trim)', '#aa6b62', 1.9);
    const moon = stage >= 2 ? group(mark('owl', adult ? '#fff0a1' : '#b88ec1'), adult
      ? 'translate(159 100) scale(.57)' : 'translate(159 228) scale(.48)') : '';
    return wings + body + face + moon + (adult ? sparkle(184, 81, .57, '#ffe88e') + sparkle(68, 120, .73, '#fff5bd') : '');
  }

  const draw = { sprout, bunny, otter, fox, panda, owl };
  const memo = new Map();

  function gradient(id, a, b, c) {
    return '<linearGradient id="' + id + '" x1="20%" x2="80%" y1="0%" y2="100%"><stop stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient>';
  }
  function render(id, stage) {
    const c = designs[id];
    const color = id === 'otter' ? '#c9fcf5' : c.light;
    const border = id === 'otter' ? '#6fccc9' : c.base;
    const defs = gradient('fur', c.light, c.base, c.shade) + gradient('shell', '#fffdf1', color, border)
      + gradient('leaf', '#e9f5b0', '#8cc675', '#528f62') + gradient('trim', '#fff6ca', c.trim, c.base)
      + gradient('mask', '#fffdfa', c.pale, '#f6c195')
      + '<radialGradient id="shadow"><stop stop-color="#172a2b" stop-opacity=".44"/><stop offset="1" stop-color="#172a2b" stop-opacity="0"/></radialGradient>';
    const accent = stage === 3 ? 'url(#fur)' : c.trim;
    const glow = stage === 3 ? path('M52 225Q9 155 67 76M259 77q53 49 20 117', 'none', c.trim, 2.3)
      + sparkle(44, 153, .62, accent) + sparkle(273, 130, .55, accent) : '';
    let creature = stage === 0 ? shell(c, id, true) : draw[id](c, stage);
    if (stage === 1) creature = group(creature, 'translate(26 52) scale(.84 .80)') + shell(c, id, false);
    if (stage === 2) creature = group(creature, 'translate(11 20) scale(.93)');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 296"><defs>' + defs + '</defs>'
      + oval(160, 271, 137, 19, 'url(#shadow)') + glow + creature + '</svg>';
  }
  function image(id, stage) {
    const key = id + ':' + stage;
    if (!memo.has(key)) memo.set(key, 'data:image/svg+xml,' + encodeURIComponent(render(id, stage)).replaceAll("'", '%27'));
    return memo.get(key);
  }
  return { designs, image };
})();
