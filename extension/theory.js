// Built from musickit scripts/ug-theory/entry.ts by `npm run ug-theory`. Don't edit: rebuild.
"use strict";
var MusickitTheory = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all6) => {
    for (var name in all6)
      __defProp(target, name, { get: all6[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod3) => __copyProps(__defProp({}, "__esModule", { value: true }), mod3);

  // scripts/ug-theory/entry.ts
  var entry_exports = {};
  __export(entry_exports, {
    DEFAULT_CHOICE: () => DEFAULT_CHOICE,
    KEY_SCALES: () => KEY_SCALES,
    METRO_CSS: () => METRO_CSS,
    METRO_MAX_BPM: () => METRO_MAX_BPM,
    METRO_MIN_BPM: () => METRO_MIN_BPM,
    Metro: () => Metro,
    Recorder: () => Recorder,
    TUNER_INSTRUMENTS: () => TUNER_INSTRUMENTS,
    analyse: () => analyse,
    barBeatsFor: () => barBeatsFor,
    chordBox: () => chordBox,
    chordBoxes: () => chordBoxes,
    createSmoother: () => createSmoother,
    detectPitch: () => detectPitch,
    explainChord: () => explainChord,
    findShift: () => findShift,
    hzToNote: () => hzToNote,
    isSilent: () => isSilent,
    keyLabelOf: () => keyLabelOf,
    keySteps: () => keySteps,
    lightDots: () => lightDots,
    metroDots: () => metroDots,
    mountMetroPanel: () => mountMetroPanel,
    noteName: () => noteName,
    notePc: () => notePc,
    numberChords: () => numberChords,
    parseChord: () => parseChord,
    parseKey: () => parseKey,
    readHz: () => readHz2,
    resolveChoice: () => resolveChoice2,
    rootPc: () => rootPc,
    sanitiseChoice: () => sanitiseChoice,
    songTuning: () => songTuning,
    transposeChord: () => transposeChord,
    tuningShift: () => tuningShift,
    wavOf: () => wavOf,
    withInstrument: () => withInstrument
  });

  // node_modules/@tonaljs/pitch-distance/node_modules/@tonaljs/pitch/dist/index.mjs
  function isNamedPitch(src) {
    return src !== null && typeof src === "object" && "name" in src && typeof src.name === "string" ? true : false;
  }
  function isPitch(pitch22) {
    return pitch22 !== null && typeof pitch22 === "object" && "step" in pitch22 && typeof pitch22.step === "number" && "alt" in pitch22 && typeof pitch22.alt === "number" && !isNaN(pitch22.step) && !isNaN(pitch22.alt) ? true : false;
  }
  var FIFTHS = [0, 2, 4, -1, 1, 3, 5];
  var STEPS_TO_OCTS = FIFTHS.map(
    (fifths) => Math.floor(fifths * 7 / 12)
  );
  function coordinates(pitch22) {
    const { step, alt, oct, dir = 1 } = pitch22;
    const f = FIFTHS[step] + 7 * alt;
    if (oct === void 0) {
      return [dir * f];
    }
    const o = oct - STEPS_TO_OCTS[step] - 4 * alt;
    return [dir * f, dir * o];
  }

  // node_modules/@tonaljs/pitch-distance/node_modules/@tonaljs/pitch-interval/dist/index.mjs
  var fillStr = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoInterval = Object.freeze({
    empty: true,
    name: "",
    num: NaN,
    q: "",
    type: "",
    step: NaN,
    alt: NaN,
    dir: NaN,
    simple: NaN,
    semitones: NaN,
    chroma: NaN,
    coord: [],
    oct: NaN
  });
  var INTERVAL_TONAL_REGEX = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})";
  var INTERVAL_SHORTHAND_REGEX = "(AA|A|P|M|m|d|dd)([-+]?\\d+)";
  var REGEX = new RegExp(
    "^" + INTERVAL_TONAL_REGEX + "|" + INTERVAL_SHORTHAND_REGEX + "$"
  );
  function tokenizeInterval(str) {
    const m = REGEX.exec(`${str}`);
    if (m === null) {
      return ["", ""];
    }
    return m[1] ? [m[1], m[2]] : [m[4], m[3]];
  }
  var cache = {};
  function interval(src) {
    return typeof src === "string" ? cache[src] || (cache[src] = parse(src)) : isPitch(src) ? interval(pitchName(src)) : isNamedPitch(src) ? interval(src.name) : NoInterval;
  }
  var SIZES = [0, 2, 4, 5, 7, 9, 11];
  var TYPES = "PMMPPMM";
  function parse(str) {
    const tokens = tokenizeInterval(str);
    if (tokens[0] === "") {
      return NoInterval;
    }
    const num2 = +tokens[0];
    const q = tokens[1];
    const step = (Math.abs(num2) - 1) % 7;
    const t2 = TYPES[step];
    if (t2 === "M" && q === "P") {
      return NoInterval;
    }
    const type = t2 === "M" ? "majorable" : "perfectable";
    const name = "" + num2 + q;
    const dir = num2 < 0 ? -1 : 1;
    const simple = num2 === 8 || num2 === -8 ? num2 : dir * (step + 1);
    const alt = qToAlt(type, q);
    const oct = Math.floor((Math.abs(num2) - 1) / 7);
    const semitones = dir * (SIZES[step] + alt + 12 * oct);
    const chroma2 = (dir * (SIZES[step] + alt) % 12 + 12) % 12;
    const coord = coordinates({ step, alt, oct, dir });
    return {
      empty: false,
      name,
      num: num2,
      q,
      step,
      alt,
      dir,
      type,
      simple,
      semitones,
      chroma: chroma2,
      coord,
      oct
    };
  }
  function qToAlt(type, q) {
    return q === "M" && type === "majorable" || q === "P" && type === "perfectable" ? 0 : q === "m" && type === "majorable" ? -1 : /^A+$/.test(q) ? q.length : /^d+$/.test(q) ? -1 * (type === "perfectable" ? q.length : q.length + 1) : 0;
  }
  function pitchName(props) {
    const { step, alt, oct = 0, dir } = props;
    if (!dir) {
      return "";
    }
    const calcNum = step + 1 + 7 * oct;
    const num2 = calcNum === 0 ? step + 1 : calcNum;
    const d = dir < 0 ? "-" : "";
    const type = TYPES[step] === "M" ? "majorable" : "perfectable";
    const name = d + num2 + altToQ(type, alt);
    return name;
  }
  function altToQ(type, alt) {
    if (alt === 0) {
      return type === "majorable" ? "M" : "P";
    } else if (alt === -1 && type === "majorable") {
      return "m";
    } else if (alt > 0) {
      return fillStr("A", alt);
    } else {
      return fillStr("d", type === "perfectable" ? alt : alt + 1);
    }
  }

  // node_modules/@tonaljs/pitch-note/node_modules/@tonaljs/pitch/dist/index.mjs
  function isNamedPitch2(src) {
    return src !== null && typeof src === "object" && "name" in src && typeof src.name === "string" ? true : false;
  }
  function isPitch2(pitch22) {
    return pitch22 !== null && typeof pitch22 === "object" && "step" in pitch22 && typeof pitch22.step === "number" && "alt" in pitch22 && typeof pitch22.alt === "number" && !isNaN(pitch22.step) && !isNaN(pitch22.alt) ? true : false;
  }
  var FIFTHS2 = [0, 2, 4, -1, 1, 3, 5];
  var STEPS_TO_OCTS2 = FIFTHS2.map(
    (fifths) => Math.floor(fifths * 7 / 12)
  );
  function coordinates2(pitch22) {
    const { step, alt, oct, dir = 1 } = pitch22;
    const f = FIFTHS2[step] + 7 * alt;
    if (oct === void 0) {
      return [dir * f];
    }
    const o = oct - STEPS_TO_OCTS2[step] - 4 * alt;
    return [dir * f, dir * o];
  }
  var FIFTHS_TO_STEPS = [3, 0, 4, 1, 5, 2, 6];
  function pitch2(coord) {
    const [f, o, dir] = coord;
    const step = FIFTHS_TO_STEPS[unaltered(f)];
    const alt = Math.floor((f + 1) / 7);
    if (o === void 0) {
      return { step, alt, dir };
    }
    const oct = o + 4 * alt + STEPS_TO_OCTS2[step];
    return { step, alt, oct, dir };
  }
  function unaltered(f) {
    const i = (f + 1) % 7;
    return i < 0 ? 7 + i : i;
  }

  // node_modules/@tonaljs/pitch-note/dist/index.mjs
  var fillStr2 = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoNote = Object.freeze({
    empty: true,
    name: "",
    letter: "",
    acc: "",
    pc: "",
    step: NaN,
    alt: NaN,
    chroma: NaN,
    height: NaN,
    coord: [],
    midi: null,
    freq: null
  });
  var cache2 = /* @__PURE__ */ new Map();
  var stepToLetter = (step) => "CDEFGAB".charAt(step);
  var altToAcc = (alt) => alt < 0 ? fillStr2("b", -alt) : fillStr2("#", alt);
  var accToAlt = (acc2) => acc2[0] === "b" ? -acc2.length : acc2.length;
  function note(src) {
    const stringSrc = JSON.stringify(src);
    const cached = cache2.get(stringSrc);
    if (cached) {
      return cached;
    }
    const value = typeof src === "string" ? parse2(src) : isPitch2(src) ? note(pitchName2(src)) : isNamedPitch2(src) ? note(src.name) : NoNote;
    cache2.set(stringSrc, value);
    return value;
  }
  var REGEX2 = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
  function tokenizeNote(str) {
    const m = REGEX2.exec(str);
    return m ? [m[1].toUpperCase(), m[2].replace(/x/g, "##"), m[3], m[4]] : ["", "", "", ""];
  }
  function coordToNote(noteCoord) {
    return note(pitch2(noteCoord));
  }
  var mod = (n, m) => (n % m + m) % m;
  var SEMI = [0, 2, 4, 5, 7, 9, 11];
  function parse2(noteName2) {
    const tokens = tokenizeNote(noteName2);
    if (tokens[0] === "" || tokens[3] !== "") {
      return NoNote;
    }
    const letter = tokens[0];
    const acc2 = tokens[1];
    const octStr = tokens[2];
    const step = (letter.charCodeAt(0) + 3) % 7;
    const alt = accToAlt(acc2);
    const oct = octStr.length ? +octStr : void 0;
    const coord = coordinates2({ step, alt, oct });
    const name = letter + acc2 + octStr;
    const pc = letter + acc2;
    const chroma2 = (SEMI[step] + alt + 120) % 12;
    const height = oct === void 0 ? mod(SEMI[step] + alt, 12) - 12 * 99 : SEMI[step] + alt + 12 * (oct + 1);
    const midi = height >= 0 && height <= 127 ? height : null;
    const freq = oct === void 0 ? null : Math.pow(2, (height - 69) / 12) * 440;
    return {
      empty: false,
      acc: acc2,
      alt,
      chroma: chroma2,
      coord,
      freq,
      height,
      letter,
      midi,
      name,
      oct,
      pc,
      step
    };
  }
  function pitchName2(props) {
    const { step, alt, oct } = props;
    const letter = stepToLetter(step);
    if (!letter) {
      return "";
    }
    const pc = letter + altToAcc(alt);
    return oct || oct === 0 ? pc + oct : pc;
  }

  // node_modules/@tonaljs/pitch-distance/dist/index.mjs
  function transpose(noteName2, intervalName) {
    const note3 = note(noteName2);
    const intervalCoord = Array.isArray(intervalName) ? intervalName : interval(intervalName).coord;
    if (note3.empty || !intervalCoord || intervalCoord.length < 2) {
      return "";
    }
    const noteCoord = note3.coord;
    const tr = noteCoord.length === 1 ? [noteCoord[0] + intervalCoord[0]] : [noteCoord[0] + intervalCoord[0], noteCoord[1] + intervalCoord[1]];
    return coordToNote(tr).name;
  }

  // node_modules/@tonaljs/collection/dist/index.mjs
  function rotate(times, arr) {
    const len = arr.length;
    const n = (times % len + len) % len;
    return arr.slice(n, len).concat(arr.slice(0, n));
  }
  function compact(arr) {
    return arr.filter((n) => n === 0 || n);
  }

  // node_modules/@tonaljs/pcset/node_modules/@tonaljs/pitch/dist/index.mjs
  function isNamedPitch3(src) {
    return src !== null && typeof src === "object" && "name" in src && typeof src.name === "string" ? true : false;
  }
  function isPitch3(pitch22) {
    return pitch22 !== null && typeof pitch22 === "object" && "step" in pitch22 && typeof pitch22.step === "number" && "alt" in pitch22 && typeof pitch22.alt === "number" && !isNaN(pitch22.step) && !isNaN(pitch22.alt) ? true : false;
  }
  var FIFTHS3 = [0, 2, 4, -1, 1, 3, 5];
  var STEPS_TO_OCTS3 = FIFTHS3.map(
    (fifths) => Math.floor(fifths * 7 / 12)
  );
  function coordinates3(pitch22) {
    const { step, alt, oct, dir = 1 } = pitch22;
    const f = FIFTHS3[step] + 7 * alt;
    if (oct === void 0) {
      return [dir * f];
    }
    const o = oct - STEPS_TO_OCTS3[step] - 4 * alt;
    return [dir * f, dir * o];
  }

  // node_modules/@tonaljs/pcset/node_modules/@tonaljs/pitch-interval/dist/index.mjs
  var fillStr3 = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoInterval2 = Object.freeze({
    empty: true,
    name: "",
    num: NaN,
    q: "",
    type: "",
    step: NaN,
    alt: NaN,
    dir: NaN,
    simple: NaN,
    semitones: NaN,
    chroma: NaN,
    coord: [],
    oct: NaN
  });
  var INTERVAL_TONAL_REGEX2 = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})";
  var INTERVAL_SHORTHAND_REGEX2 = "(AA|A|P|M|m|d|dd)([-+]?\\d+)";
  var REGEX3 = new RegExp(
    "^" + INTERVAL_TONAL_REGEX2 + "|" + INTERVAL_SHORTHAND_REGEX2 + "$"
  );
  function tokenizeInterval2(str) {
    const m = REGEX3.exec(`${str}`);
    if (m === null) {
      return ["", ""];
    }
    return m[1] ? [m[1], m[2]] : [m[4], m[3]];
  }
  var cache3 = {};
  function interval2(src) {
    return typeof src === "string" ? cache3[src] || (cache3[src] = parse3(src)) : isPitch3(src) ? interval2(pitchName3(src)) : isNamedPitch3(src) ? interval2(src.name) : NoInterval2;
  }
  var SIZES2 = [0, 2, 4, 5, 7, 9, 11];
  var TYPES2 = "PMMPPMM";
  function parse3(str) {
    const tokens = tokenizeInterval2(str);
    if (tokens[0] === "") {
      return NoInterval2;
    }
    const num2 = +tokens[0];
    const q = tokens[1];
    const step = (Math.abs(num2) - 1) % 7;
    const t2 = TYPES2[step];
    if (t2 === "M" && q === "P") {
      return NoInterval2;
    }
    const type = t2 === "M" ? "majorable" : "perfectable";
    const name = "" + num2 + q;
    const dir = num2 < 0 ? -1 : 1;
    const simple = num2 === 8 || num2 === -8 ? num2 : dir * (step + 1);
    const alt = qToAlt2(type, q);
    const oct = Math.floor((Math.abs(num2) - 1) / 7);
    const semitones = dir * (SIZES2[step] + alt + 12 * oct);
    const chroma2 = (dir * (SIZES2[step] + alt) % 12 + 12) % 12;
    const coord = coordinates3({ step, alt, oct, dir });
    return {
      empty: false,
      name,
      num: num2,
      q,
      step,
      alt,
      dir,
      type,
      simple,
      semitones,
      chroma: chroma2,
      coord,
      oct
    };
  }
  function qToAlt2(type, q) {
    return q === "M" && type === "majorable" || q === "P" && type === "perfectable" ? 0 : q === "m" && type === "majorable" ? -1 : /^A+$/.test(q) ? q.length : /^d+$/.test(q) ? -1 * (type === "perfectable" ? q.length : q.length + 1) : 0;
  }
  function pitchName3(props) {
    const { step, alt, oct = 0, dir } = props;
    if (!dir) {
      return "";
    }
    const calcNum = step + 1 + 7 * oct;
    const num2 = calcNum === 0 ? step + 1 : calcNum;
    const d = dir < 0 ? "-" : "";
    const type = TYPES2[step] === "M" ? "majorable" : "perfectable";
    const name = d + num2 + altToQ2(type, alt);
    return name;
  }
  function altToQ2(type, alt) {
    if (alt === 0) {
      return type === "majorable" ? "M" : "P";
    } else if (alt === -1 && type === "majorable") {
      return "m";
    } else if (alt > 0) {
      return fillStr3("A", alt);
    } else {
      return fillStr3("d", type === "perfectable" ? alt : alt + 1);
    }
  }

  // node_modules/@tonaljs/pcset/dist/index.mjs
  var EmptyPcset = {
    empty: true,
    name: "",
    setNum: 0,
    chroma: "000000000000",
    normalized: "000000000000",
    intervals: []
  };
  var setNumToChroma = (num2) => Number(num2).toString(2).padStart(12, "0");
  var chromaToNumber = (chroma2) => parseInt(chroma2, 2);
  var REGEX4 = /^[01]{12}$/;
  function isChroma(set) {
    return REGEX4.test(set);
  }
  var isPcsetNum = (set) => typeof set === "number" && set >= 0 && set <= 4095;
  var isPcset = (set) => set && isChroma(set.chroma);
  var cache4 = { [EmptyPcset.chroma]: EmptyPcset };
  function get(src) {
    const chroma2 = isChroma(src) ? src : isPcsetNum(src) ? setNumToChroma(src) : Array.isArray(src) ? listToChroma(src) : isPcset(src) ? src.chroma : EmptyPcset.chroma;
    return cache4[chroma2] = cache4[chroma2] || chromaToPcset(chroma2);
  }
  var IVLS = [
    "1P",
    "2m",
    "2M",
    "3m",
    "3M",
    "4P",
    "5d",
    "5P",
    "6m",
    "6M",
    "7m",
    "7M"
  ];
  function chromaToIntervals(chroma2) {
    const intervals2 = [];
    for (let i = 0; i < 12; i++) {
      if (chroma2.charAt(i) === "1") intervals2.push(IVLS[i]);
    }
    return intervals2;
  }
  function modes(set, normalize = true) {
    const pcs = get(set);
    const binary = pcs.chroma.split("");
    return compact(
      binary.map((_, i) => {
        const r = rotate(i, binary);
        return normalize && r[0] === "0" ? null : r.join("");
      })
    );
  }
  function isSubsetOf(set) {
    const s2 = get(set).setNum;
    return (notes2) => {
      const o = get(notes2).setNum;
      return s2 && s2 !== o && (o & s2) === o;
    };
  }
  function isSupersetOf(set) {
    const s2 = get(set).setNum;
    return (notes2) => {
      const o = get(notes2).setNum;
      return s2 && s2 !== o && (o | s2) === o;
    };
  }
  function chromaRotations(chroma2) {
    const binary = chroma2.split("");
    return binary.map((_, i) => rotate(i, binary).join(""));
  }
  function chromaToPcset(chroma2) {
    const setNum = chromaToNumber(chroma2);
    const normalizedNum = chromaRotations(chroma2).map(chromaToNumber).filter((n) => n >= 2048).sort()[0];
    const normalized = setNumToChroma(normalizedNum);
    const intervals2 = chromaToIntervals(chroma2);
    return {
      empty: false,
      name: "",
      setNum,
      chroma: chroma2,
      normalized,
      intervals: intervals2
    };
  }
  function listToChroma(set) {
    if (set.length === 0) {
      return EmptyPcset.chroma;
    }
    let pitch8;
    const binary = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (let i = 0; i < set.length; i++) {
      pitch8 = note(set[i]);
      if (pitch8.empty) pitch8 = interval2(set[i]);
      if (!pitch8.empty) binary[pitch8.chroma] = 1;
    }
    return binary.join("");
  }

  // node_modules/@tonaljs/chord-detect/node_modules/@tonaljs/chord-type/dist/index.mjs
  var CHORDS = [
    // ==Major==
    ["1P 3M 5P", "major", "M ^  maj"],
    ["1P 3M 5P 7M", "major seventh", "maj7 \u0394 ma7 M7 Maj7 ^7"],
    ["1P 3M 5P 7M 9M", "major ninth", "maj9 \u03949 ^9"],
    ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
    ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
    ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
    ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
    [
      "1P 3M 5P 7M 11A",
      "major seventh sharp eleventh",
      "maj#4 \u0394#4 \u0394#11 M7#11 ^7#11 maj7#11"
    ],
    // ==Minor==
    // '''Normal'''
    ["1P 3m 5P", "minor", "m min -"],
    ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
    [
      "1P 3m 5P 7M",
      "minor/major seventh",
      "m/ma7 m/maj7 mM7 mMaj7 m/M7 -\u03947 m\u0394 -^7 -maj7"
    ],
    ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
    ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
    ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
    ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
    ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
    // '''Diminished'''
    ["1P 3m 5d", "diminished", "dim \xB0 o"],
    ["1P 3m 5d 7d", "diminished seventh", "dim7 \xB07 o7"],
    ["1P 3m 5d 7m", "half-diminished", "m7b5 \xF8 -7b5 h7 h"],
    // ==Dominant/Seventh==
    // '''Normal'''
    ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
    ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
    ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
    ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
    // '''Altered'''
    ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
    ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
    ["1P 3M 7m 9m", "altered", "alt7"],
    // '''Suspended'''
    ["1P 4P 5P", "suspended fourth", "sus4 sus"],
    ["1P 2M 5P", "suspended second", "sus2"],
    ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
    ["1P 5P 7m 9M 11P", "eleventh", "11"],
    [
      "1P 4P 5P 7m 9m",
      "suspended fourth flat ninth",
      "b9sus phryg 7b9sus 7b9sus4"
    ],
    // ==Other==
    ["1P 5P", "fifth", "5"],
    ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
    ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
    ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
    [
      "1P 3M 5P 7M 9M 11A",
      "major sharp eleventh (lydian)",
      "maj9#11 \u03949#11 ^9#11"
    ],
    // ==Legacy==
    ["1P 2M 4P 5P", "", "sus24 sus4add9"],
    ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
    ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
    ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
    ["1P 3M 5A 7m 9M", "", "9#5 9+"],
    ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
    ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
    ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
    ["1P 3M 5A 9A", "", "+add#9"],
    ["1P 3M 5A 9M", "", "M#5add9 +add9"],
    ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
    ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
    ["1P 3M 5P 6M 9M 11A", "", "69#11"],
    ["1P 3m 5P 6M 9M", "", "m69 -69"],
    ["1P 3M 5P 6m 7m", "", "7b6"],
    ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
    ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
    ["1P 3M 5P 7M 9m", "", "M7b9"],
    ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
    ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
    ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
    ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
    ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
    ["1P 3M 5P 7m 9A 13M", "", "13#9"],
    ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
    ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
    ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
    ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
    ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
    ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
    ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
    ["1P 3M 5P 7m 9m 13M", "", "13b9"],
    ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
    ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
    ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
    ["1P 3M 5P 9m", "", "Maddb9"],
    ["1P 3M 5d", "", "Mb5"],
    ["1P 3M 5d 6M 7m 9M", "", "13b5"],
    ["1P 3M 5d 7M", "", "M7b5"],
    ["1P 3M 5d 7M 9M", "", "M9b5"],
    ["1P 3M 5d 7m", "", "7b5"],
    ["1P 3M 5d 7m 9M", "", "9b5"],
    ["1P 3M 7m", "", "7no5"],
    ["1P 3M 7m 13m", "", "7b13"],
    ["1P 3M 7m 9M", "", "9no5"],
    ["1P 3M 7m 9M 13M", "", "13no5"],
    ["1P 3M 7m 9M 13m", "", "9b13"],
    ["1P 3m 4P 5P", "", "madd4"],
    ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
    ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
    ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
    ["1P 3m 5P 9M", "", "madd9"],
    ["1P 3m 5d 6M 7M", "", "o7M7"],
    ["1P 3m 5d 7M", "", "oM7"],
    ["1P 3m 6m 7M", "", "mb6M7"],
    ["1P 3m 6m 7m", "", "m7#5"],
    ["1P 3m 6m 7m 9M", "", "m9#5"],
    ["1P 3m 5A 7m 9M 11P", "", "m11A"],
    ["1P 3m 6m 9m", "", "mb6b9"],
    ["1P 2M 3m 5d 7m", "", "m9b5"],
    ["1P 4P 5A 7M", "", "M7#5sus4"],
    ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
    ["1P 4P 5A 7m", "", "7#5sus4"],
    ["1P 4P 5P 7M", "", "M7sus4"],
    ["1P 4P 5P 7M 9M", "", "M9sus4"],
    ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
    ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
    ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
    ["1P 4P 7m 10m", "", "4 quartal"],
    ["1P 5P 7m 9m 11P", "", "11b9"]
  ];
  var data_default = CHORDS;
  var NoChordType = {
    ...EmptyPcset,
    name: "",
    quality: "Unknown",
    intervals: [],
    aliases: []
  };
  var dictionary = [];
  var index = {};
  function all() {
    return dictionary.slice();
  }
  function add(intervals, aliases, fullName) {
    const quality = getQuality(intervals);
    const chord2 = {
      ...get(intervals),
      name: fullName || "",
      quality,
      intervals,
      aliases
    };
    dictionary.push(chord2);
    if (chord2.name) {
      index[chord2.name] = chord2;
    }
    index[chord2.setNum] = chord2;
    index[chord2.chroma] = chord2;
    chord2.aliases.forEach((alias) => addAlias(chord2, alias));
  }
  function addAlias(chord2, alias) {
    index[alias] = chord2;
  }
  function getQuality(intervals) {
    const has = (interval7) => intervals.indexOf(interval7) !== -1;
    return has("5A") ? "Augmented" : has("3M") ? "Major" : has("5d") ? "Diminished" : has("3m") ? "Minor" : "Unknown";
  }
  data_default.forEach(
    ([ivls, fullName, names2]) => add(ivls.split(" "), names2.split(" "), fullName)
  );
  dictionary.sort((a, b) => a.setNum - b.setNum);

  // node_modules/@tonaljs/chord-detect/dist/index.mjs
  var namedSet = (notes) => {
    const pcToName = notes.reduce((record, n) => {
      const chroma2 = note(n).chroma;
      if (chroma2 !== void 0) {
        record[chroma2] = record[chroma2] || note(n).name;
      }
      return record;
    }, {});
    return (chroma2) => pcToName[chroma2];
  };
  function detect(source, options = {}) {
    const notes = source.map((n) => note(n).pc).filter((x) => x);
    if (note.length === 0) {
      return [];
    }
    const found = findMatches(notes, 1, options);
    return found.filter((chord2) => chord2.weight).sort((a, b) => b.weight - a.weight).map((chord2) => chord2.name);
  }
  var BITMASK = {
    // 3m 000100000000
    // 3M 000010000000
    anyThirds: 384,
    // 5P 000000010000
    perfectFifth: 16,
    // 5d 000000100000
    // 5A 000000001000
    nonPerfectFifths: 40,
    anySeventh: 3
  };
  var testChromaNumber = (bitmask) => (chromaNumber) => Boolean(chromaNumber & bitmask);
  var hasAnyThird = testChromaNumber(BITMASK.anyThirds);
  var hasPerfectFifth = testChromaNumber(BITMASK.perfectFifth);
  var hasAnySeventh = testChromaNumber(BITMASK.anySeventh);
  var hasNonPerfectFifth = testChromaNumber(BITMASK.nonPerfectFifths);
  function hasAnyThirdAndPerfectFifthAndAnySeventh(chordType2) {
    const chromaNumber = parseInt(chordType2.chroma, 2);
    return hasAnyThird(chromaNumber) && hasPerfectFifth(chromaNumber) && hasAnySeventh(chromaNumber);
  }
  function withPerfectFifth(chroma2) {
    const chromaNumber = parseInt(chroma2, 2);
    return hasNonPerfectFifth(chromaNumber) ? chroma2 : (chromaNumber | 16).toString(2);
  }
  function findMatches(notes, weight, options) {
    const tonic = notes[0];
    const tonicChroma = note(tonic).chroma;
    const noteName2 = namedSet(notes);
    const allModes = modes(notes, false);
    const found = [];
    allModes.forEach((mode, index7) => {
      const modeWithPerfectFifth = options.assumePerfectFifth && withPerfectFifth(mode);
      const chordTypes = all().filter((chordType2) => {
        if (options.assumePerfectFifth && hasAnyThirdAndPerfectFifthAndAnySeventh(chordType2)) {
          return chordType2.chroma === modeWithPerfectFifth;
        }
        return chordType2.chroma === mode;
      });
      chordTypes.forEach((chordType2) => {
        const chordName = chordType2.aliases[0];
        const baseNote = noteName2(index7);
        const isInversion = index7 !== tonicChroma;
        if (isInversion) {
          found.push({
            weight: 0.5 * weight,
            name: `${baseNote}${chordName}/${tonic}`
          });
        } else {
          found.push({ weight: 1 * weight, name: `${baseNote}${chordName}` });
        }
      });
    });
    return found;
  }

  // node_modules/@tonaljs/pitch/dist/index.mjs
  function isNamedPitch4(src) {
    return src !== null && typeof src === "object" && "name" in src && typeof src.name === "string" ? true : false;
  }
  function isPitch4(pitch22) {
    return pitch22 !== null && typeof pitch22 === "object" && "step" in pitch22 && typeof pitch22.step === "number" && "alt" in pitch22 && typeof pitch22.alt === "number" ? true : false;
  }
  var FIFTHS4 = [0, 2, 4, -1, 1, 3, 5];
  var STEPS_TO_OCTS4 = FIFTHS4.map(
    (fifths) => Math.floor(fifths * 7 / 12)
  );
  function coordinates4(pitch22) {
    const { step, alt, oct, dir = 1 } = pitch22;
    const f = FIFTHS4[step] + 7 * alt;
    if (oct === void 0) {
      return [dir * f];
    }
    const o = oct - STEPS_TO_OCTS4[step] - 4 * alt;
    return [dir * f, dir * o];
  }
  var FIFTHS_TO_STEPS2 = [3, 0, 4, 1, 5, 2, 6];
  function pitch4(coord) {
    const [f, o, dir] = coord;
    const step = FIFTHS_TO_STEPS2[unaltered2(f)];
    const alt = Math.floor((f + 1) / 7);
    if (o === void 0) {
      return { step, alt, dir };
    }
    const oct = o + 4 * alt + STEPS_TO_OCTS4[step];
    return { step, alt, oct, dir };
  }
  function unaltered2(f) {
    const i = (f + 1) % 7;
    return i < 0 ? 7 + i : i;
  }

  // node_modules/@tonaljs/pitch-interval/dist/index.mjs
  var fillStr4 = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoInterval3 = { empty: true, name: "", acc: "" };
  var INTERVAL_TONAL_REGEX3 = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})";
  var INTERVAL_SHORTHAND_REGEX3 = "(AA|A|P|M|m|d|dd)([-+]?\\d+)";
  var REGEX5 = new RegExp(
    "^" + INTERVAL_TONAL_REGEX3 + "|" + INTERVAL_SHORTHAND_REGEX3 + "$"
  );
  function tokenizeInterval3(str) {
    const m = REGEX5.exec(`${str}`);
    if (m === null) {
      return ["", ""];
    }
    return m[1] ? [m[1], m[2]] : [m[4], m[3]];
  }
  var cache5 = {};
  function interval3(src) {
    return typeof src === "string" ? cache5[src] || (cache5[src] = parse4(src)) : isPitch4(src) ? interval3(pitchName4(src)) : isNamedPitch4(src) ? interval3(src.name) : NoInterval3;
  }
  var SIZES3 = [0, 2, 4, 5, 7, 9, 11];
  var TYPES3 = "PMMPPMM";
  function parse4(str) {
    const tokens = tokenizeInterval3(str);
    if (tokens[0] === "") {
      return NoInterval3;
    }
    const num2 = +tokens[0];
    const q = tokens[1];
    const step = (Math.abs(num2) - 1) % 7;
    const t2 = TYPES3[step];
    if (t2 === "M" && q === "P") {
      return NoInterval3;
    }
    const type = t2 === "M" ? "majorable" : "perfectable";
    const name = "" + num2 + q;
    const dir = num2 < 0 ? -1 : 1;
    const simple = num2 === 8 || num2 === -8 ? num2 : dir * (step + 1);
    const alt = qToAlt3(type, q);
    const oct = Math.floor((Math.abs(num2) - 1) / 7);
    const semitones = dir * (SIZES3[step] + alt + 12 * oct);
    const chroma2 = (dir * (SIZES3[step] + alt) % 12 + 12) % 12;
    const coord = coordinates4({ step, alt, oct, dir });
    return {
      empty: false,
      name,
      num: num2,
      q,
      step,
      alt,
      dir,
      type,
      simple,
      semitones,
      chroma: chroma2,
      coord,
      oct
    };
  }
  function coordToInterval2(coord, forceDescending) {
    const [f, o = 0] = coord;
    const isDescending = f * 7 + o * 12 < 0;
    const ivl = forceDescending || isDescending ? [-f, -o, -1] : [f, o, 1];
    return interval3(pitch4(ivl));
  }
  function qToAlt3(type, q) {
    return q === "M" && type === "majorable" || q === "P" && type === "perfectable" ? 0 : q === "m" && type === "majorable" ? -1 : /^A+$/.test(q) ? q.length : /^d+$/.test(q) ? -1 * (type === "perfectable" ? q.length : q.length + 1) : 0;
  }
  function pitchName4(props) {
    const { step, alt, oct = 0, dir } = props;
    if (!dir) {
      return "";
    }
    const calcNum = step + 1 + 7 * oct;
    const num2 = calcNum === 0 ? step + 1 : calcNum;
    const d = dir < 0 ? "-" : "";
    const type = TYPES3[step] === "M" ? "majorable" : "perfectable";
    const name = d + num2 + altToQ3(type, alt);
    return name;
  }
  function altToQ3(type, alt) {
    if (alt === 0) {
      return type === "majorable" ? "M" : "P";
    } else if (alt === -1 && type === "majorable") {
      return "m";
    } else if (alt > 0) {
      return fillStr4("A", alt);
    } else {
      return fillStr4("d", type === "perfectable" ? alt : alt + 1);
    }
  }

  // node_modules/@tonaljs/core/node_modules/@tonaljs/pitch-note/dist/index.mjs
  var fillStr5 = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoNote2 = { empty: true, name: "", pc: "", acc: "" };
  var cache6 = /* @__PURE__ */ new Map();
  var stepToLetter2 = (step) => "CDEFGAB".charAt(step);
  var altToAcc2 = (alt) => alt < 0 ? fillStr5("b", -alt) : fillStr5("#", alt);
  var accToAlt2 = (acc2) => acc2[0] === "b" ? -acc2.length : acc2.length;
  function note2(src) {
    const stringSrc = JSON.stringify(src);
    const cached = cache6.get(stringSrc);
    if (cached) {
      return cached;
    }
    const value = typeof src === "string" ? parse5(src) : isPitch4(src) ? note2(pitchName5(src)) : isNamedPitch4(src) ? note2(src.name) : NoNote2;
    cache6.set(stringSrc, value);
    return value;
  }
  var REGEX6 = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
  function tokenizeNote2(str) {
    const m = REGEX6.exec(str);
    return m ? [m[1].toUpperCase(), m[2].replace(/x/g, "##"), m[3], m[4]] : ["", "", "", ""];
  }
  function coordToNote2(noteCoord) {
    return note2(pitch4(noteCoord));
  }
  var mod2 = (n, m) => (n % m + m) % m;
  var SEMI2 = [0, 2, 4, 5, 7, 9, 11];
  function parse5(noteName2) {
    const tokens = tokenizeNote2(noteName2);
    if (tokens[0] === "" || tokens[3] !== "") {
      return NoNote2;
    }
    const letter = tokens[0];
    const acc2 = tokens[1];
    const octStr = tokens[2];
    const step = (letter.charCodeAt(0) + 3) % 7;
    const alt = accToAlt2(acc2);
    const oct = octStr.length ? +octStr : void 0;
    const coord = coordinates4({ step, alt, oct });
    const name = letter + acc2 + octStr;
    const pc = letter + acc2;
    const chroma2 = (SEMI2[step] + alt + 120) % 12;
    const height = oct === void 0 ? mod2(SEMI2[step] + alt, 12) - 12 * 99 : SEMI2[step] + alt + 12 * (oct + 1);
    const midi = height >= 0 && height <= 127 ? height : null;
    const freq = oct === void 0 ? null : Math.pow(2, (height - 69) / 12) * 440;
    return {
      empty: false,
      acc: acc2,
      alt,
      chroma: chroma2,
      coord,
      freq,
      height,
      letter,
      midi,
      name,
      oct,
      pc,
      step
    };
  }
  function pitchName5(props) {
    const { step, alt, oct } = props;
    const letter = stepToLetter2(step);
    if (!letter) {
      return "";
    }
    const pc = letter + altToAcc2(alt);
    return oct || oct === 0 ? pc + oct : pc;
  }

  // node_modules/@tonaljs/core/node_modules/@tonaljs/pitch-distance/dist/index.mjs
  function transpose2(noteName2, intervalName) {
    const note3 = note2(noteName2);
    const intervalCoord = Array.isArray(intervalName) ? intervalName : interval3(intervalName).coord;
    if (note3.empty || !intervalCoord || intervalCoord.length < 2) {
      return "";
    }
    const noteCoord = note3.coord;
    const tr = noteCoord.length === 1 ? [noteCoord[0] + intervalCoord[0]] : [noteCoord[0] + intervalCoord[0], noteCoord[1] + intervalCoord[1]];
    return coordToNote2(tr).name;
  }
  function tonicIntervalsTransposer(intervals, tonic) {
    const len = intervals.length;
    return (normalized) => {
      if (!tonic)
        return "";
      const index7 = normalized < 0 ? (len - -normalized % len) % len : normalized % len;
      const octaves = Math.floor(normalized / len);
      const root = transpose2(tonic, [0, octaves]);
      return transpose2(root, intervals[index7]);
    };
  }
  function distance2(fromNote, toNote) {
    const from = note2(fromNote);
    const to = note2(toNote);
    if (from.empty || to.empty) {
      return "";
    }
    const fcoord = from.coord;
    const tcoord = to.coord;
    const fifths = tcoord[0] - fcoord[0];
    const octs = fcoord.length === 2 && tcoord.length === 2 ? tcoord[1] - fcoord[1] : -Math.floor(fifths * 7 / 12);
    const forceDescending = to.height === from.height && to.midi !== null && from.midi !== null && from.step > to.step;
    return coordToInterval2([fifths, octs], forceDescending).name;
  }

  // node_modules/@tonaljs/core/dist/index.mjs
  function deprecate(original, alternative, fn) {
    return function(...args) {
      console.warn(`${original} is deprecated. Use ${alternative}.`);
      return fn.apply(this, args);
    };
  }
  var isNamed = deprecate("isNamed", "isNamedPitch", isNamedPitch4);

  // node_modules/@tonaljs/chord-type/dist/index.mjs
  var CHORDS2 = [
    ["1P 3M 5P", "major", "M ^  maj"],
    ["1P 3M 5P 7M", "major seventh", "maj7 \u0394 ma7 M7 Maj7 ^7"],
    ["1P 3M 5P 7M 9M", "major ninth", "maj9 \u03949 ^9"],
    ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
    ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
    ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
    ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
    [
      "1P 3M 5P 7M 11A",
      "major seventh sharp eleventh",
      "maj#4 \u0394#4 \u0394#11 M7#11 ^7#11 maj7#11"
    ],
    ["1P 3m 5P", "minor", "m min -"],
    ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
    [
      "1P 3m 5P 7M",
      "minor/major seventh",
      "m/ma7 m/maj7 mM7 mMaj7 m/M7 -\u03947 m\u0394 -^7"
    ],
    ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
    ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
    ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
    ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
    ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
    ["1P 3m 5d", "diminished", "dim \xB0 o"],
    ["1P 3m 5d 7d", "diminished seventh", "dim7 \xB07 o7"],
    ["1P 3m 5d 7m", "half-diminished", "m7b5 \xF8 -7b5 h7 h"],
    ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
    ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
    ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
    ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
    ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
    ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
    ["1P 3M 7m 9m", "altered", "alt7"],
    ["1P 4P 5P", "suspended fourth", "sus4 sus"],
    ["1P 2M 5P", "suspended second", "sus2"],
    ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
    ["1P 5P 7m 9M 11P", "eleventh", "11"],
    [
      "1P 4P 5P 7m 9m",
      "suspended fourth flat ninth",
      "b9sus phryg 7b9sus 7b9sus4"
    ],
    ["1P 5P", "fifth", "5"],
    ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
    ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
    ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
    [
      "1P 3M 5P 7M 9M 11A",
      "major sharp eleventh (lydian)",
      "maj9#11 \u03949#11 ^9#11"
    ],
    ["1P 2M 4P 5P", "", "sus24 sus4add9"],
    ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
    ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
    ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
    ["1P 3M 5A 7m 9M", "", "9#5 9+"],
    ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
    ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
    ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
    ["1P 3M 5A 9A", "", "+add#9"],
    ["1P 3M 5A 9M", "", "M#5add9 +add9"],
    ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
    ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
    ["1P 3M 5P 6M 9M 11A", "", "69#11"],
    ["1P 3m 5P 6M 9M", "", "m69 -69"],
    ["1P 3M 5P 6m 7m", "", "7b6"],
    ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
    ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
    ["1P 3M 5P 7M 9m", "", "M7b9"],
    ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
    ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
    ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
    ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
    ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
    ["1P 3M 5P 7m 9A 13M", "", "13#9"],
    ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
    ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
    ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
    ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
    ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
    ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
    ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
    ["1P 3M 5P 7m 9m 13M", "", "13b9"],
    ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
    ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
    ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
    ["1P 3M 5P 9m", "", "Maddb9"],
    ["1P 3M 5d", "", "Mb5"],
    ["1P 3M 5d 6M 7m 9M", "", "13b5"],
    ["1P 3M 5d 7M", "", "M7b5"],
    ["1P 3M 5d 7M 9M", "", "M9b5"],
    ["1P 3M 5d 7m", "", "7b5"],
    ["1P 3M 5d 7m 9M", "", "9b5"],
    ["1P 3M 7m", "", "7no5"],
    ["1P 3M 7m 13m", "", "7b13"],
    ["1P 3M 7m 9M", "", "9no5"],
    ["1P 3M 7m 9M 13M", "", "13no5"],
    ["1P 3M 7m 9M 13m", "", "9b13"],
    ["1P 3m 4P 5P", "", "madd4"],
    ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
    ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
    ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
    ["1P 3m 5P 9M", "", "madd9"],
    ["1P 3m 5d 6M 7M", "", "o7M7"],
    ["1P 3m 5d 7M", "", "oM7"],
    ["1P 3m 6m 7M", "", "mb6M7"],
    ["1P 3m 6m 7m", "", "m7#5"],
    ["1P 3m 6m 7m 9M", "", "m9#5"],
    ["1P 3m 5A 7m 9M 11P", "", "m11A"],
    ["1P 3m 6m 9m", "", "mb6b9"],
    ["1P 2M 3m 5d 7m", "", "m9b5"],
    ["1P 4P 5A 7M", "", "M7#5sus4"],
    ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
    ["1P 4P 5A 7m", "", "7#5sus4"],
    ["1P 4P 5P 7M", "", "M7sus4"],
    ["1P 4P 5P 7M 9M", "", "M9sus4"],
    ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
    ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
    ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
    ["1P 4P 7m 10m", "", "4 quartal"],
    ["1P 5P 7m 9m 11P", "", "11b9"]
  ];
  var data_default2 = CHORDS2;
  var NoChordType2 = {
    ...EmptyPcset,
    name: "",
    quality: "Unknown",
    intervals: [],
    aliases: []
  };
  var dictionary2 = [];
  var index2 = {};
  function get2(type) {
    return index2[type] || NoChordType2;
  }
  var chordType = deprecate("ChordType.chordType", "ChordType.get", get2);
  function all2() {
    return dictionary2.slice();
  }
  var entries = deprecate("ChordType.entries", "ChordType.all", all2);
  function add2(intervals, aliases, fullName) {
    const quality = getQuality2(intervals);
    const chord2 = {
      ...get(intervals),
      name: fullName || "",
      quality,
      intervals,
      aliases
    };
    dictionary2.push(chord2);
    if (chord2.name) {
      index2[chord2.name] = chord2;
    }
    index2[chord2.setNum] = chord2;
    index2[chord2.chroma] = chord2;
    chord2.aliases.forEach((alias) => addAlias2(chord2, alias));
  }
  function addAlias2(chord2, alias) {
    index2[alias] = chord2;
  }
  function getQuality2(intervals) {
    const has = (interval7) => intervals.indexOf(interval7) !== -1;
    return has("5A") ? "Augmented" : has("3M") ? "Major" : has("5d") ? "Diminished" : has("3m") ? "Minor" : "Unknown";
  }
  data_default2.forEach(
    ([ivls, fullName, names2]) => add2(ivls.split(" "), names2.split(" "), fullName)
  );
  dictionary2.sort((a, b) => a.setNum - b.setNum);

  // node_modules/@tonaljs/scale-type/dist/index.mjs
  var SCALES = [
    // Basic scales
    ["1P 2M 3M 5P 6M", "major pentatonic", "pentatonic"],
    ["1P 2M 3M 4P 5P 6M 7M", "major", "ionian"],
    ["1P 2M 3m 4P 5P 6m 7m", "minor", "aeolian"],
    // Jazz common scales
    ["1P 2M 3m 3M 5P 6M", "major blues"],
    ["1P 3m 4P 5d 5P 7m", "minor blues", "blues"],
    ["1P 2M 3m 4P 5P 6M 7M", "melodic minor"],
    ["1P 2M 3m 4P 5P 6m 7M", "harmonic minor"],
    ["1P 2M 3M 4P 5P 6M 7m 7M", "bebop"],
    ["1P 2M 3m 4P 5d 6m 6M 7M", "diminished", "whole-half diminished"],
    // Modes
    ["1P 2M 3m 4P 5P 6M 7m", "dorian"],
    ["1P 2M 3M 4A 5P 6M 7M", "lydian"],
    ["1P 2M 3M 4P 5P 6M 7m", "mixolydian", "dominant"],
    ["1P 2m 3m 4P 5P 6m 7m", "phrygian"],
    ["1P 2m 3m 4P 5d 6m 7m", "locrian"],
    // 5-note scales
    ["1P 3M 4P 5P 7M", "ionian pentatonic"],
    ["1P 3M 4P 5P 7m", "mixolydian pentatonic", "indian"],
    ["1P 2M 4P 5P 6M", "ritusen"],
    ["1P 2M 4P 5P 7m", "egyptian"],
    // Source: https://en.wikipedia.org/wiki/Neapolitan_scale
    ["1P 3M 4P 5d 7m", "neapolitan major pentatonic"],
    ["1P 3m 4P 5P 6m", "vietnamese 1"],
    ["1P 2m 3m 5P 6m", "pelog"],
    ["1P 2m 4P 5P 6m", "kumoijoshi"],
    ["1P 2M 3m 5P 6m", "hirajoshi"],
    ["1P 2m 4P 5d 7m", "iwato"],
    ["1P 2m 4P 5P 7m", "in-sen"],
    ["1P 3M 4A 5P 7M", "lydian pentatonic", "chinese"],
    ["1P 3m 4P 6m 7m", "malkos raga"],
    ["1P 3m 4P 5d 7m", "locrian pentatonic", "minor seven flat five pentatonic"],
    ["1P 3m 4P 5P 7m", "minor pentatonic", "vietnamese 2"],
    ["1P 3m 4P 5P 6M", "minor six pentatonic"],
    ["1P 2M 3m 5P 6M", "flat three pentatonic", "kumoi"],
    ["1P 2M 3M 5P 6m", "flat six pentatonic"],
    ["1P 2m 3M 5P 6M", "scriabin"],
    ["1P 3M 5d 6m 7m", "whole tone pentatonic"],
    ["1P 3M 4A 5A 7M", "lydian #5p pentatonic"],
    ["1P 3M 4A 5P 7m", "lydian dominant pentatonic"],
    ["1P 3m 4P 5P 7M", "minor #7m pentatonic"],
    ["1P 3m 4d 5d 7m", "super locrian pentatonic"],
    // 6-note scales
    ["1P 2M 3m 4P 5P 7M", "minor hexatonic"],
    ["1P 2A 3M 5P 5A 7M", "augmented"],
    ["1P 2M 4P 5P 6M 7m", "piongio"],
    // Source: https://en.wikipedia.org/wiki/Neapolitan_scale
    ["1P 2m 3M 4A 6M 7m", "prometheus neapolitan"],
    ["1P 2M 3M 4A 6M 7m", "prometheus"],
    ["1P 2m 3M 5d 6m 7m", "mystery #1"],
    ["1P 2m 3M 4P 5A 6M", "six tone symmetric"],
    ["1P 2M 3M 4A 5A 6A", "whole tone", "messiaen's mode #1"],
    ["1P 2m 4P 4A 5P 7M", "messiaen's mode #5"],
    // 7-note scales
    ["1P 2M 3M 4P 5d 6m 7m", "locrian major", "arabian"],
    ["1P 2m 3M 4A 5P 6m 7M", "double harmonic lydian"],
    [
      "1P 2m 2A 3M 4A 6m 7m",
      "altered",
      "super locrian",
      "diminished whole tone",
      "pomeroy"
    ],
    ["1P 2M 3m 4P 5d 6m 7m", "locrian #2", "half-diminished", "aeolian b5"],
    [
      "1P 2M 3M 4P 5P 6m 7m",
      "mixolydian b6",
      "melodic minor fifth mode",
      "hindu"
    ],
    ["1P 2M 3M 4A 5P 6M 7m", "lydian dominant", "lydian b7", "overtone"],
    ["1P 2M 3M 4A 5A 6M 7M", "lydian augmented"],
    [
      "1P 2m 3m 4P 5P 6M 7m",
      "dorian b2",
      "phrygian #6",
      "melodic minor second mode"
    ],
    [
      "1P 2m 3m 4d 5d 6m 7d",
      "ultralocrian",
      "superlocrian bb7",
      "superlocrian diminished"
    ],
    ["1P 2m 3m 4P 5d 6M 7m", "locrian 6", "locrian natural 6", "locrian sharp 6"],
    ["1P 2A 3M 4P 5P 5A 7M", "augmented heptatonic"],
    // Source https://en.wikipedia.org/wiki/Ukrainian_Dorian_scale
    [
      "1P 2M 3m 4A 5P 6M 7m",
      "dorian #4",
      "ukrainian dorian",
      "romanian minor",
      "altered dorian"
    ],
    ["1P 2M 3m 4A 5P 6M 7M", "lydian diminished"],
    ["1P 2M 3M 4A 5A 7m 7M", "leading whole tone"],
    ["1P 2M 3M 4A 5P 6m 7m", "lydian minor"],
    ["1P 2m 3M 4P 5P 6m 7m", "phrygian dominant", "spanish", "phrygian major"],
    ["1P 2m 3m 4P 5P 6m 7M", "balinese"],
    // Source: https://en.wikipedia.org/wiki/Neapolitan_scale
    ["1P 2m 3m 4P 5P 6M 7M", "neapolitan major"],
    ["1P 2M 3M 4P 5P 6m 7M", "harmonic major"],
    ["1P 2m 3M 4P 5P 6m 7M", "double harmonic major", "gypsy"],
    ["1P 2M 3m 4A 5P 6m 7M", "hungarian minor"],
    ["1P 2A 3M 4A 5P 6M 7m", "hungarian major"],
    ["1P 2m 3M 4P 5d 6M 7m", "oriental"],
    ["1P 2m 3m 3M 4A 5P 7m", "flamenco"],
    ["1P 2m 3m 4A 5P 6m 7M", "todi raga"],
    ["1P 2m 3M 4P 5d 6m 7M", "persian"],
    ["1P 2m 3M 5d 6m 7m 7M", "enigmatic"],
    [
      "1P 2M 3M 4P 5A 6M 7M",
      "major augmented",
      "major #5",
      "ionian augmented",
      "ionian #5"
    ],
    ["1P 2A 3M 4A 5P 6M 7M", "lydian #9"],
    // 8-note scales
    ["1P 2m 2M 4P 4A 5P 6m 7M", "messiaen's mode #4"],
    ["1P 2m 3M 4P 4A 5P 6m 7M", "purvi raga"],
    ["1P 2m 3m 3M 4P 5P 6m 7m", "spanish heptatonic"],
    ["1P 2M 3m 3M 4P 5P 6M 7m", "bebop minor"],
    ["1P 2M 3M 4P 5P 5A 6M 7M", "bebop major"],
    ["1P 2m 3m 4P 5d 5P 6m 7m", "bebop locrian"],
    ["1P 2M 3m 4P 5P 6m 7m 7M", "minor bebop"],
    ["1P 2M 3M 4P 5d 5P 6M 7M", "ichikosucho"],
    ["1P 2M 3m 4P 5P 6m 6M 7M", "minor six diminished"],
    [
      "1P 2m 3m 3M 4A 5P 6M 7m",
      "half-whole diminished",
      "dominant diminished",
      "messiaen's mode #2"
    ],
    ["1P 3m 3M 4P 5P 6M 7m 7M", "kafi raga"],
    ["1P 2M 3M 4P 4A 5A 6A 7M", "messiaen's mode #6"],
    // 9-note scales
    ["1P 2M 3m 3M 4P 5d 5P 6M 7m", "composite blues"],
    ["1P 2M 3m 3M 4A 5P 6m 7m 7M", "messiaen's mode #3"],
    // 10-note scales
    ["1P 2m 2M 3m 4P 4A 5P 6m 6M 7M", "messiaen's mode #7"],
    // 12-note scales
    ["1P 2m 2M 3m 3M 4P 5d 5P 6m 6M 7m 7M", "chromatic"]
  ];
  var data_default3 = SCALES;
  var NoScaleType = {
    ...EmptyPcset,
    intervals: [],
    aliases: []
  };
  var dictionary3 = [];
  var index3 = {};
  function get3(type) {
    return index3[type] || NoScaleType;
  }
  function all3() {
    return dictionary3.slice();
  }
  function add3(intervals, name, aliases = []) {
    const scale = { ...get(intervals), name, intervals, aliases };
    dictionary3.push(scale);
    index3[scale.name] = scale;
    index3[scale.setNum] = scale;
    index3[scale.chroma] = scale;
    scale.aliases.forEach((alias) => addAlias3(scale, alias));
    return scale;
  }
  function addAlias3(scale, alias) {
    index3[alias] = scale;
  }
  data_default3.forEach(
    ([ivls, name, ...aliases]) => add3(ivls.split(" "), name, aliases)
  );

  // node_modules/@tonaljs/chord/dist/index.mjs
  var NoChord = {
    empty: true,
    name: "",
    symbol: "",
    root: "",
    rootDegree: 0,
    type: "",
    tonic: null,
    setNum: NaN,
    quality: "Unknown",
    chroma: "",
    normalized: "",
    aliases: [],
    notes: [],
    intervals: []
  };
  function tokenize(name) {
    const [letter, acc2, oct, type] = tokenizeNote2(name);
    if (letter === "") {
      return ["", name];
    }
    if (letter === "A" && type === "ug") {
      return ["", "aug"];
    }
    return [letter + acc2, oct + type];
  }
  function get4(src) {
    if (src === "") {
      return NoChord;
    }
    if (Array.isArray(src) && src.length === 2) {
      return getChord(src[1], src[0]);
    } else {
      const [tonic, type] = tokenize(src);
      const chord2 = getChord(type, tonic);
      return chord2.empty ? getChord(src) : chord2;
    }
  }
  function getChord(typeName, optionalTonic, optionalRoot) {
    const type = get2(typeName);
    const tonic = note2(optionalTonic || "");
    const root = note2(optionalRoot || "");
    if (type.empty || optionalTonic && tonic.empty || optionalRoot && root.empty) {
      return NoChord;
    }
    const rootInterval = distance2(tonic.pc, root.pc);
    const rootDegree = type.intervals.indexOf(rootInterval) + 1;
    if (!root.empty && !rootDegree) {
      return NoChord;
    }
    const intervals = Array.from(type.intervals);
    for (let i = 1; i < rootDegree; i++) {
      const num2 = intervals[0][0];
      const quality = intervals[0][1];
      const newNum = parseInt(num2, 10) + 7;
      intervals.push(`${newNum}${quality}`);
      intervals.shift();
    }
    const notes = tonic.empty ? [] : intervals.map((i) => transpose2(tonic, i));
    typeName = type.aliases.indexOf(typeName) !== -1 ? typeName : type.aliases[0];
    const symbol = `${tonic.empty ? "" : tonic.pc}${typeName}${root.empty || rootDegree <= 1 ? "" : "/" + root.pc}`;
    const name = `${optionalTonic ? tonic.pc + " " : ""}${type.name}${rootDegree > 1 && optionalRoot ? " over " + root.pc : ""}`;
    return {
      ...type,
      name,
      symbol,
      type: type.name,
      root: root.name,
      intervals,
      rootDegree,
      tonic: tonic.name,
      notes
    };
  }
  var chord = deprecate("Chord.chord", "Chord.get", get4);
  function transpose3(chordName, interval7) {
    const [tonic, type] = tokenize(chordName);
    if (!tonic) {
      return chordName;
    }
    return transpose2(tonic, interval7) + type;
  }
  function chordScales(name) {
    const s2 = get4(name);
    const isChordIncluded = isSupersetOf(s2.chroma);
    return all3().filter((scale) => isChordIncluded(scale.chroma)).map((scale) => scale.name);
  }
  function extended(chordName) {
    const s2 = get4(chordName);
    const isSuperset = isSupersetOf(s2.chroma);
    return all2().filter((chord2) => isSuperset(chord2.chroma)).map((chord2) => s2.tonic + chord2.aliases[0]);
  }
  function reduced(chordName) {
    const s2 = get4(chordName);
    const isSubset = isSubsetOf(s2.chroma);
    return all2().filter((chord2) => isSubset(chord2.chroma)).map((chord2) => s2.tonic + chord2.aliases[0]);
  }
  function degrees(chordName) {
    const { intervals, tonic } = get4(chordName);
    const transpose22 = tonicIntervalsTransposer(intervals, tonic);
    return (degree) => degree ? transpose22(degree > 0 ? degree - 1 : degree) : "";
  }
  function steps(chordName) {
    const { intervals, tonic } = get4(chordName);
    return tonicIntervalsTransposer(intervals, tonic);
  }
  var chord_default = {
    getChord,
    get: get4,
    detect,
    chordScales,
    extended,
    reduced,
    tokenize,
    transpose: transpose3,
    degrees,
    steps,
    chord
  };

  // node_modules/@tonaljs/duration-value/dist/index.mjs
  var DATA = [
    [
      0.125,
      "dl",
      ["large", "duplex longa", "maxima", "octuple", "octuple whole"]
    ],
    [0.25, "l", ["long", "longa"]],
    [0.5, "d", ["double whole", "double", "breve"]],
    [1, "w", ["whole", "semibreve"]],
    [2, "h", ["half", "minim"]],
    [4, "q", ["quarter", "crotchet"]],
    [8, "e", ["eighth", "quaver"]],
    [16, "s", ["sixteenth", "semiquaver"]],
    [32, "t", ["thirty-second", "demisemiquaver"]],
    [64, "sf", ["sixty-fourth", "hemidemisemiquaver"]],
    [128, "h", ["hundred twenty-eighth"]],
    [256, "th", ["two hundred fifty-sixth"]]
  ];
  var data_default4 = DATA;
  var VALUES = [];
  data_default4.forEach(
    ([denominator, shorthand, names2]) => add4(denominator, shorthand, names2)
  );
  function add4(denominator, shorthand, names2) {
    VALUES.push({
      empty: false,
      dots: "",
      name: "",
      value: 1 / denominator,
      fraction: denominator < 1 ? [1 / denominator, 1] : [1, denominator],
      shorthand,
      names: names2
    });
  }

  // node_modules/@tonaljs/interval/dist/index.mjs
  var IQ = "P m M m M P d P m M m M".split(" ");
  var add5 = combinator((a, b) => [a[0] + b[0], a[1] + b[1]]);
  var substract = combinator((a, b) => [a[0] - b[0], a[1] - b[1]]);
  function combinator(fn) {
    return (a, b) => {
      const coordA = interval3(a).coord;
      const coordB = interval3(b).coord;
      if (coordA && coordB) {
        const coord = fn(coordA, coordB);
        return coordToInterval2(coord).name;
      }
    };
  }

  // node_modules/@tonaljs/midi/dist/index.mjs
  var L2 = Math.log(2);
  var L440 = Math.log(440);
  var SHARPS = "C C# D D# E F F# G G# A A# B".split(" ");
  var FLATS = "C Db D Eb E F Gb G Ab A Bb B".split(" ");

  // node_modules/@tonaljs/note/dist/index.mjs
  var transpose4 = transpose;

  // node_modules/@tonaljs/roman-numeral/node_modules/@tonaljs/pitch/dist/index.mjs
  function isNamedPitch5(src) {
    return src !== null && typeof src === "object" && "name" in src && typeof src.name === "string" ? true : false;
  }
  function isPitch5(pitch22) {
    return pitch22 !== null && typeof pitch22 === "object" && "step" in pitch22 && typeof pitch22.step === "number" && "alt" in pitch22 && typeof pitch22.alt === "number" && !isNaN(pitch22.step) && !isNaN(pitch22.alt) ? true : false;
  }
  var FIFTHS5 = [0, 2, 4, -1, 1, 3, 5];
  var STEPS_TO_OCTS5 = FIFTHS5.map(
    (fifths) => Math.floor(fifths * 7 / 12)
  );
  function coordinates5(pitch22) {
    const { step, alt, oct, dir = 1 } = pitch22;
    const f = FIFTHS5[step] + 7 * alt;
    if (oct === void 0) {
      return [dir * f];
    }
    const o = oct - STEPS_TO_OCTS5[step] - 4 * alt;
    return [dir * f, dir * o];
  }

  // node_modules/@tonaljs/roman-numeral/node_modules/@tonaljs/pitch-interval/dist/index.mjs
  var fillStr6 = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoInterval4 = Object.freeze({
    empty: true,
    name: "",
    num: NaN,
    q: "",
    type: "",
    step: NaN,
    alt: NaN,
    dir: NaN,
    simple: NaN,
    semitones: NaN,
    chroma: NaN,
    coord: [],
    oct: NaN
  });
  var INTERVAL_TONAL_REGEX4 = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})";
  var INTERVAL_SHORTHAND_REGEX4 = "(AA|A|P|M|m|d|dd)([-+]?\\d+)";
  var REGEX7 = new RegExp(
    "^" + INTERVAL_TONAL_REGEX4 + "|" + INTERVAL_SHORTHAND_REGEX4 + "$"
  );
  function tokenizeInterval4(str) {
    const m = REGEX7.exec(`${str}`);
    if (m === null) {
      return ["", ""];
    }
    return m[1] ? [m[1], m[2]] : [m[4], m[3]];
  }
  var cache7 = {};
  function interval4(src) {
    return typeof src === "string" ? cache7[src] || (cache7[src] = parse6(src)) : isPitch5(src) ? interval4(pitchName6(src)) : isNamedPitch5(src) ? interval4(src.name) : NoInterval4;
  }
  var SIZES4 = [0, 2, 4, 5, 7, 9, 11];
  var TYPES4 = "PMMPPMM";
  function parse6(str) {
    const tokens = tokenizeInterval4(str);
    if (tokens[0] === "") {
      return NoInterval4;
    }
    const num2 = +tokens[0];
    const q = tokens[1];
    const step = (Math.abs(num2) - 1) % 7;
    const t2 = TYPES4[step];
    if (t2 === "M" && q === "P") {
      return NoInterval4;
    }
    const type = t2 === "M" ? "majorable" : "perfectable";
    const name = "" + num2 + q;
    const dir = num2 < 0 ? -1 : 1;
    const simple = num2 === 8 || num2 === -8 ? num2 : dir * (step + 1);
    const alt = qToAlt4(type, q);
    const oct = Math.floor((Math.abs(num2) - 1) / 7);
    const semitones = dir * (SIZES4[step] + alt + 12 * oct);
    const chroma2 = (dir * (SIZES4[step] + alt) % 12 + 12) % 12;
    const coord = coordinates5({ step, alt, oct, dir });
    return {
      empty: false,
      name,
      num: num2,
      q,
      step,
      alt,
      dir,
      type,
      simple,
      semitones,
      chroma: chroma2,
      coord,
      oct
    };
  }
  function qToAlt4(type, q) {
    return q === "M" && type === "majorable" || q === "P" && type === "perfectable" ? 0 : q === "m" && type === "majorable" ? -1 : /^A+$/.test(q) ? q.length : /^d+$/.test(q) ? -1 * (type === "perfectable" ? q.length : q.length + 1) : 0;
  }
  function pitchName6(props) {
    const { step, alt, oct = 0, dir } = props;
    if (!dir) {
      return "";
    }
    const calcNum = step + 1 + 7 * oct;
    const num2 = calcNum === 0 ? step + 1 : calcNum;
    const d = dir < 0 ? "-" : "";
    const type = TYPES4[step] === "M" ? "majorable" : "perfectable";
    const name = d + num2 + altToQ4(type, alt);
    return name;
  }
  function altToQ4(type, alt) {
    if (alt === 0) {
      return type === "majorable" ? "M" : "P";
    } else if (alt === -1 && type === "majorable") {
      return "m";
    } else if (alt > 0) {
      return fillStr6("A", alt);
    } else {
      return fillStr6("d", type === "perfectable" ? alt : alt + 1);
    }
  }

  // node_modules/@tonaljs/roman-numeral/dist/index.mjs
  var NoRomanNumeral = { empty: true, name: "", chordType: "" };
  var cache8 = {};
  function get5(src) {
    return typeof src === "string" ? cache8[src] || (cache8[src] = parse7(src)) : typeof src === "number" ? get5(NAMES[src] || "") : isPitch5(src) ? fromPitch(src) : isNamedPitch5(src) ? get5(src.name) : NoRomanNumeral;
  }
  function fromPitch(pitch8) {
    return get5(altToAcc(pitch8.alt) + NAMES[pitch8.step]);
  }
  var REGEX8 = /^(#{1,}|b{1,}|x{1,}|)(IV|I{1,3}|VI{0,2}|iv|i{1,3}|vi{0,2})([^IViv]*)$/;
  function tokenize2(str) {
    return REGEX8.exec(str) || ["", "", "", ""];
  }
  var ROMANS = "I II III IV V VI VII";
  var NAMES = ROMANS.split(" ");
  var NAMES_MINOR = ROMANS.toLowerCase().split(" ");
  function parse7(src) {
    const [name, acc2, roman, chordType2] = tokenize2(src);
    if (!roman) {
      return NoRomanNumeral;
    }
    const upperRoman = roman.toUpperCase();
    const step = NAMES.indexOf(upperRoman);
    const alt = accToAlt(acc2);
    const dir = 1;
    return {
      empty: false,
      name,
      roman,
      interval: interval4({ step, alt, dir }).name,
      acc: acc2,
      chordType: chordType2,
      alt,
      step,
      major: roman === upperRoman,
      oct: 0,
      dir
    };
  }

  // node_modules/@tonaljs/key/dist/index.mjs
  var Empty = Object.freeze([]);
  var NoKey = {
    type: "major",
    tonic: "",
    alteration: 0,
    keySignature: ""
  };
  var NoKeyScale = {
    tonic: "",
    grades: Empty,
    intervals: Empty,
    scale: Empty,
    triads: Empty,
    chords: Empty,
    chordsHarmonicFunction: Empty,
    chordScales: Empty,
    secondaryDominants: Empty,
    secondaryDominantSupertonics: Empty,
    substituteDominantsMinorRelative: Empty,
    substituteDominants: Empty,
    substituteDominantSupertonics: Empty,
    secondaryDominantsMinorRelative: Empty
  };
  var NoMajorKey = {
    ...NoKey,
    ...NoKeyScale,
    type: "major",
    minorRelative: "",
    scale: Empty,
    substituteDominants: Empty,
    secondaryDominantSupertonics: Empty,
    substituteDominantsMinorRelative: Empty
  };
  var NoMinorKey = {
    ...NoKey,
    type: "minor",
    relativeMajor: "",
    natural: NoKeyScale,
    harmonic: NoKeyScale,
    melodic: NoKeyScale
  };
  var mapScaleToType = (scale, list, sep = "") => list.map((type, i) => `${scale[i]}${sep}${type}`);
  function keyScale(grades, triads2, chordTypes, harmonicFunctions, chordScales2) {
    return (tonic) => {
      const intervals = grades.map((gr) => get5(gr).interval || "");
      const scale = intervals.map((interval7) => transpose4(tonic, interval7));
      const chords2 = mapScaleToType(scale, chordTypes);
      const secondaryDominants = scale.map((note22) => transpose4(note22, "5P")).map(
        (note22) => (
          // A secondary dominant is a V chord which:
          // 1. is not diatonic to the key,
          // 2. it must have a diatonic root.
          scale.includes(note22) && !chords2.includes(note22 + "7") ? note22 + "7" : ""
        )
      );
      const secondaryDominantSupertonics = supertonics(
        secondaryDominants,
        triads2
      );
      const substituteDominants = secondaryDominants.map((chord2) => {
        if (!chord2) return "";
        const domRoot = chord2.slice(0, -1);
        const subRoot = transpose4(domRoot, "5d");
        return subRoot + "7";
      });
      const substituteDominantSupertonics = supertonics(
        substituteDominants,
        triads2
      );
      return {
        tonic,
        grades,
        intervals,
        scale,
        triads: mapScaleToType(scale, triads2),
        chords: chords2,
        chordsHarmonicFunction: harmonicFunctions.slice(),
        chordScales: mapScaleToType(scale, chordScales2, " "),
        secondaryDominants,
        secondaryDominantSupertonics,
        substituteDominants,
        substituteDominantSupertonics,
        // @deprecated use secondaryDominantsSupertonic
        secondaryDominantsMinorRelative: secondaryDominantSupertonics,
        // @deprecated use secondaryDominantsSupertonic
        substituteDominantsMinorRelative: substituteDominantSupertonics
      };
    };
  }
  var supertonics = (dominants, targetTriads) => {
    return dominants.map((chord2, index7) => {
      if (!chord2) return "";
      const domRoot = chord2.slice(0, -1);
      const minorRoot = transpose4(domRoot, "5P");
      const target = targetTriads[index7];
      const isMinor = target.endsWith("m");
      return isMinor ? minorRoot + "m7" : minorRoot + "m7b5";
    });
  };
  var MajorScale = keyScale(
    "I II III IV V VI VII".split(" "),
    " m m   m dim".split(" "),
    "maj7 m7 m7 maj7 7 m7 m7b5".split(" "),
    "T SD T SD D T D".split(" "),
    "major,dorian,phrygian,lydian,mixolydian,minor,locrian".split(",")
  );
  var NaturalScale = keyScale(
    "I II bIII IV V bVI bVII".split(" "),
    "m dim  m m  ".split(" "),
    "m7 m7b5 maj7 m7 m7 maj7 7".split(" "),
    "T SD T SD D SD SD".split(" "),
    "minor,locrian,major,dorian,phrygian,lydian,mixolydian".split(",")
  );
  var HarmonicScale = keyScale(
    "I II bIII IV V bVI VII".split(" "),
    "m dim aug m   dim".split(" "),
    "mMaj7 m7b5 +maj7 m7 7 maj7 o7".split(" "),
    "T SD T SD D SD D".split(" "),
    "harmonic minor,locrian 6,major augmented,lydian diminished,phrygian dominant,lydian #9,ultralocrian".split(
      ","
    )
  );
  var MelodicScale = keyScale(
    "I II bIII IV V VI VII".split(" "),
    "m m aug   dim dim".split(" "),
    "m6 m7 +maj7 7 7 m7b5 m7b5".split(" "),
    "T SD T SD D  ".split(" "),
    "melodic minor,dorian b2,lydian augmented,lydian dominant,mixolydian b6,locrian #2,altered".split(
      ","
    )
  );

  // node_modules/@tonaljs/mode/node_modules/@tonaljs/pitch/dist/index.mjs
  function isNamedPitch6(src) {
    return src !== null && typeof src === "object" && "name" in src && typeof src.name === "string" ? true : false;
  }
  function isPitch6(pitch22) {
    return pitch22 !== null && typeof pitch22 === "object" && "step" in pitch22 && typeof pitch22.step === "number" && "alt" in pitch22 && typeof pitch22.alt === "number" && !isNaN(pitch22.step) && !isNaN(pitch22.alt) ? true : false;
  }
  var FIFTHS6 = [0, 2, 4, -1, 1, 3, 5];
  var STEPS_TO_OCTS6 = FIFTHS6.map(
    (fifths) => Math.floor(fifths * 7 / 12)
  );
  function coordinates6(pitch22) {
    const { step, alt, oct, dir = 1 } = pitch22;
    const f = FIFTHS6[step] + 7 * alt;
    if (oct === void 0) {
      return [dir * f];
    }
    const o = oct - STEPS_TO_OCTS6[step] - 4 * alt;
    return [dir * f, dir * o];
  }
  var FIFTHS_TO_STEPS3 = [3, 0, 4, 1, 5, 2, 6];
  function pitch6(coord) {
    const [f, o, dir] = coord;
    const step = FIFTHS_TO_STEPS3[unaltered3(f)];
    const alt = Math.floor((f + 1) / 7);
    if (o === void 0) {
      return { step, alt, dir };
    }
    const oct = o + 4 * alt + STEPS_TO_OCTS6[step];
    return { step, alt, oct, dir };
  }
  function unaltered3(f) {
    const i = (f + 1) % 7;
    return i < 0 ? 7 + i : i;
  }

  // node_modules/@tonaljs/mode/node_modules/@tonaljs/pitch-interval/dist/index.mjs
  var fillStr7 = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoInterval5 = Object.freeze({
    empty: true,
    name: "",
    num: NaN,
    q: "",
    type: "",
    step: NaN,
    alt: NaN,
    dir: NaN,
    simple: NaN,
    semitones: NaN,
    chroma: NaN,
    coord: [],
    oct: NaN
  });
  var INTERVAL_TONAL_REGEX5 = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})";
  var INTERVAL_SHORTHAND_REGEX5 = "(AA|A|P|M|m|d|dd)([-+]?\\d+)";
  var REGEX9 = new RegExp(
    "^" + INTERVAL_TONAL_REGEX5 + "|" + INTERVAL_SHORTHAND_REGEX5 + "$"
  );
  function tokenizeInterval5(str) {
    const m = REGEX9.exec(`${str}`);
    if (m === null) {
      return ["", ""];
    }
    return m[1] ? [m[1], m[2]] : [m[4], m[3]];
  }
  var cache9 = {};
  function interval5(src) {
    return typeof src === "string" ? cache9[src] || (cache9[src] = parse8(src)) : isPitch6(src) ? interval5(pitchName7(src)) : isNamedPitch6(src) ? interval5(src.name) : NoInterval5;
  }
  var SIZES5 = [0, 2, 4, 5, 7, 9, 11];
  var TYPES5 = "PMMPPMM";
  function parse8(str) {
    const tokens = tokenizeInterval5(str);
    if (tokens[0] === "") {
      return NoInterval5;
    }
    const num2 = +tokens[0];
    const q = tokens[1];
    const step = (Math.abs(num2) - 1) % 7;
    const t2 = TYPES5[step];
    if (t2 === "M" && q === "P") {
      return NoInterval5;
    }
    const type = t2 === "M" ? "majorable" : "perfectable";
    const name = "" + num2 + q;
    const dir = num2 < 0 ? -1 : 1;
    const simple = num2 === 8 || num2 === -8 ? num2 : dir * (step + 1);
    const alt = qToAlt5(type, q);
    const oct = Math.floor((Math.abs(num2) - 1) / 7);
    const semitones = dir * (SIZES5[step] + alt + 12 * oct);
    const chroma2 = (dir * (SIZES5[step] + alt) % 12 + 12) % 12;
    const coord = coordinates6({ step, alt, oct, dir });
    return {
      empty: false,
      name,
      num: num2,
      q,
      step,
      alt,
      dir,
      type,
      simple,
      semitones,
      chroma: chroma2,
      coord,
      oct
    };
  }
  function coordToInterval3(coord, forceDescending) {
    const [f, o = 0] = coord;
    const isDescending = f * 7 + o * 12 < 0;
    const ivl = forceDescending || isDescending ? [-f, -o, -1] : [f, o, 1];
    return interval5(pitch6(ivl));
  }
  function qToAlt5(type, q) {
    return q === "M" && type === "majorable" || q === "P" && type === "perfectable" ? 0 : q === "m" && type === "majorable" ? -1 : /^A+$/.test(q) ? q.length : /^d+$/.test(q) ? -1 * (type === "perfectable" ? q.length : q.length + 1) : 0;
  }
  function pitchName7(props) {
    const { step, alt, oct = 0, dir } = props;
    if (!dir) {
      return "";
    }
    const calcNum = step + 1 + 7 * oct;
    const num2 = calcNum === 0 ? step + 1 : calcNum;
    const d = dir < 0 ? "-" : "";
    const type = TYPES5[step] === "M" ? "majorable" : "perfectable";
    const name = d + num2 + altToQ5(type, alt);
    return name;
  }
  function altToQ5(type, alt) {
    if (alt === 0) {
      return type === "majorable" ? "M" : "P";
    } else if (alt === -1 && type === "majorable") {
      return "m";
    } else if (alt > 0) {
      return fillStr7("A", alt);
    } else {
      return fillStr7("d", type === "perfectable" ? alt : alt + 1);
    }
  }

  // node_modules/@tonaljs/mode/node_modules/@tonaljs/interval/dist/index.mjs
  var IQ2 = "P m M m M P d P m M m M".split(" ");
  var add6 = combinator2((a, b) => [a[0] + b[0], a[1] + b[1]]);
  var subtract = combinator2((a, b) => [a[0] - b[0], a[1] - b[1]]);
  function combinator2(fn) {
    return (a, b) => {
      const coordA = interval5(a).coord;
      const coordB = interval5(b).coord;
      if (coordA && coordB) {
        const coord = fn(coordA, coordB);
        return coordToInterval3(coord).name;
      }
    };
  }

  // node_modules/@tonaljs/mode/dist/index.mjs
  var MODES = [
    [0, 2773, 0, "ionian", "", "Maj7", "major"],
    [1, 2902, 2, "dorian", "m", "m7"],
    [2, 3418, 4, "phrygian", "m", "m7"],
    [3, 2741, -1, "lydian", "", "Maj7"],
    [4, 2774, 1, "mixolydian", "", "7"],
    [5, 2906, 3, "aeolian", "m", "m7", "minor"],
    [6, 3434, 5, "locrian", "dim", "m7b5"]
  ];
  var NoMode = {
    ...EmptyPcset,
    name: "",
    alt: 0,
    modeNum: NaN,
    triad: "",
    seventh: "",
    aliases: []
  };
  var modes2 = MODES.map(toMode);
  var index4 = {};
  modes2.forEach((mode2) => {
    index4[mode2.name] = mode2;
    mode2.aliases.forEach((alias) => {
      index4[alias] = mode2;
    });
  });
  function get6(name) {
    return typeof name === "string" ? index4[name.toLowerCase()] || NoMode : name && name.name ? get6(name.name) : NoMode;
  }
  function toMode(mode2) {
    const [modeNum, setNum, alt, name, triad, seventh, alias] = mode2;
    const aliases = alias ? [alias] : [];
    const chroma2 = Number(setNum).toString(2);
    const intervals = get3(name).intervals;
    return {
      empty: false,
      intervals,
      modeNum,
      chroma: chroma2,
      normalized: chroma2,
      name,
      setNum,
      alt,
      triad,
      seventh,
      aliases
    };
  }
  function chords(chords2) {
    return (modeName, tonic) => {
      const mode2 = get6(modeName);
      if (mode2.empty) return [];
      const triads2 = rotate(mode2.modeNum, chords2);
      const tonics = mode2.intervals.map((i) => transpose(tonic, i));
      return triads2.map((triad, i) => tonics[i] + triad);
    };
  }
  var triads = chords(MODES.map((x) => x[4]));
  var seventhChords = chords(MODES.map((x) => x[5]));

  // node_modules/@tonaljs/progression/node_modules/@tonaljs/chord-type/dist/index.mjs
  var CHORDS3 = [
    // ==Major==
    ["1P 3M 5P", "major", "M ^  maj"],
    ["1P 3M 5P 7M", "major seventh", "maj7 \u0394 ma7 M7 Maj7 ^7"],
    ["1P 3M 5P 7M 9M", "major ninth", "maj9 \u03949 ^9"],
    ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
    ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
    ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
    ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
    [
      "1P 3M 5P 7M 11A",
      "major seventh sharp eleventh",
      "maj#4 \u0394#4 \u0394#11 M7#11 ^7#11 maj7#11"
    ],
    // ==Minor==
    // '''Normal'''
    ["1P 3m 5P", "minor", "m min -"],
    ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
    [
      "1P 3m 5P 7M",
      "minor/major seventh",
      "m/ma7 m/maj7 mM7 mMaj7 m/M7 -\u03947 m\u0394 -^7 -maj7"
    ],
    ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
    ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
    ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
    ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
    ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
    // '''Diminished'''
    ["1P 3m 5d", "diminished", "dim \xB0 o"],
    ["1P 3m 5d 7d", "diminished seventh", "dim7 \xB07 o7"],
    ["1P 3m 5d 7m", "half-diminished", "m7b5 \xF8 -7b5 h7 h"],
    // ==Dominant/Seventh==
    // '''Normal'''
    ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
    ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
    ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
    ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
    // '''Altered'''
    ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
    ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
    ["1P 3M 7m 9m", "altered", "alt7"],
    // '''Suspended'''
    ["1P 4P 5P", "suspended fourth", "sus4 sus"],
    ["1P 2M 5P", "suspended second", "sus2"],
    ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
    ["1P 5P 7m 9M 11P", "eleventh", "11"],
    [
      "1P 4P 5P 7m 9m",
      "suspended fourth flat ninth",
      "b9sus phryg 7b9sus 7b9sus4"
    ],
    // ==Other==
    ["1P 5P", "fifth", "5"],
    ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
    ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
    ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
    [
      "1P 3M 5P 7M 9M 11A",
      "major sharp eleventh (lydian)",
      "maj9#11 \u03949#11 ^9#11"
    ],
    // ==Legacy==
    ["1P 2M 4P 5P", "", "sus24 sus4add9"],
    ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
    ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
    ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
    ["1P 3M 5A 7m 9M", "", "9#5 9+"],
    ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
    ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
    ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
    ["1P 3M 5A 9A", "", "+add#9"],
    ["1P 3M 5A 9M", "", "M#5add9 +add9"],
    ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
    ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
    ["1P 3M 5P 6M 9M 11A", "", "69#11"],
    ["1P 3m 5P 6M 9M", "", "m69 -69"],
    ["1P 3M 5P 6m 7m", "", "7b6"],
    ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
    ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
    ["1P 3M 5P 7M 9m", "", "M7b9"],
    ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
    ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
    ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
    ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
    ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
    ["1P 3M 5P 7m 9A 13M", "", "13#9"],
    ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
    ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
    ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
    ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
    ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
    ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
    ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
    ["1P 3M 5P 7m 9m 13M", "", "13b9"],
    ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
    ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
    ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
    ["1P 3M 5P 9m", "", "Maddb9"],
    ["1P 3M 5d", "", "Mb5"],
    ["1P 3M 5d 6M 7m 9M", "", "13b5"],
    ["1P 3M 5d 7M", "", "M7b5"],
    ["1P 3M 5d 7M 9M", "", "M9b5"],
    ["1P 3M 5d 7m", "", "7b5"],
    ["1P 3M 5d 7m 9M", "", "9b5"],
    ["1P 3M 7m", "", "7no5"],
    ["1P 3M 7m 13m", "", "7b13"],
    ["1P 3M 7m 9M", "", "9no5"],
    ["1P 3M 7m 9M 13M", "", "13no5"],
    ["1P 3M 7m 9M 13m", "", "9b13"],
    ["1P 3m 4P 5P", "", "madd4"],
    ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
    ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
    ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
    ["1P 3m 5P 9M", "", "madd9"],
    ["1P 3m 5d 6M 7M", "", "o7M7"],
    ["1P 3m 5d 7M", "", "oM7"],
    ["1P 3m 6m 7M", "", "mb6M7"],
    ["1P 3m 6m 7m", "", "m7#5"],
    ["1P 3m 6m 7m 9M", "", "m9#5"],
    ["1P 3m 5A 7m 9M 11P", "", "m11A"],
    ["1P 3m 6m 9m", "", "mb6b9"],
    ["1P 2M 3m 5d 7m", "", "m9b5"],
    ["1P 4P 5A 7M", "", "M7#5sus4"],
    ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
    ["1P 4P 5A 7m", "", "7#5sus4"],
    ["1P 4P 5P 7M", "", "M7sus4"],
    ["1P 4P 5P 7M 9M", "", "M9sus4"],
    ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
    ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
    ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
    ["1P 4P 7m 10m", "", "4 quartal"],
    ["1P 5P 7m 9m 11P", "", "11b9"]
  ];
  var data_default5 = CHORDS3;
  var NoChordType3 = {
    ...EmptyPcset,
    name: "",
    quality: "Unknown",
    intervals: [],
    aliases: []
  };
  var dictionary4 = [];
  var index5 = {};
  function add7(intervals, aliases, fullName) {
    const quality = getQuality3(intervals);
    const chord2 = {
      ...get(intervals),
      name: fullName || "",
      quality,
      intervals,
      aliases
    };
    dictionary4.push(chord2);
    if (chord2.name) {
      index5[chord2.name] = chord2;
    }
    index5[chord2.setNum] = chord2;
    index5[chord2.chroma] = chord2;
    chord2.aliases.forEach((alias) => addAlias4(chord2, alias));
  }
  function addAlias4(chord2, alias) {
    index5[alias] = chord2;
  }
  function getQuality3(intervals) {
    const has = (interval7) => intervals.indexOf(interval7) !== -1;
    return has("5A") ? "Augmented" : has("3M") ? "Major" : has("5d") ? "Diminished" : has("3m") ? "Minor" : "Unknown";
  }
  data_default5.forEach(
    ([ivls, fullName, names2]) => add7(ivls.split(" "), names2.split(" "), fullName)
  );
  dictionary4.sort((a, b) => a.setNum - b.setNum);

  // node_modules/@tonaljs/progression/node_modules/@tonaljs/pitch/dist/index.mjs
  function isNamedPitch7(src) {
    return src !== null && typeof src === "object" && "name" in src && typeof src.name === "string" ? true : false;
  }
  function isPitch7(pitch22) {
    return pitch22 !== null && typeof pitch22 === "object" && "step" in pitch22 && typeof pitch22.step === "number" && "alt" in pitch22 && typeof pitch22.alt === "number" && !isNaN(pitch22.step) && !isNaN(pitch22.alt) ? true : false;
  }
  var FIFTHS7 = [0, 2, 4, -1, 1, 3, 5];
  var STEPS_TO_OCTS7 = FIFTHS7.map(
    (fifths) => Math.floor(fifths * 7 / 12)
  );
  function coordinates7(pitch22) {
    const { step, alt, oct, dir = 1 } = pitch22;
    const f = FIFTHS7[step] + 7 * alt;
    if (oct === void 0) {
      return [dir * f];
    }
    const o = oct - STEPS_TO_OCTS7[step] - 4 * alt;
    return [dir * f, dir * o];
  }
  var FIFTHS_TO_STEPS4 = [3, 0, 4, 1, 5, 2, 6];
  function pitch7(coord) {
    const [f, o, dir] = coord;
    const step = FIFTHS_TO_STEPS4[unaltered4(f)];
    const alt = Math.floor((f + 1) / 7);
    if (o === void 0) {
      return { step, alt, dir };
    }
    const oct = o + 4 * alt + STEPS_TO_OCTS7[step];
    return { step, alt, oct, dir };
  }
  function unaltered4(f) {
    const i = (f + 1) % 7;
    return i < 0 ? 7 + i : i;
  }

  // node_modules/@tonaljs/progression/node_modules/@tonaljs/pitch-interval/dist/index.mjs
  var fillStr8 = (s2, n) => Array(Math.abs(n) + 1).join(s2);
  var NoInterval6 = Object.freeze({
    empty: true,
    name: "",
    num: NaN,
    q: "",
    type: "",
    step: NaN,
    alt: NaN,
    dir: NaN,
    simple: NaN,
    semitones: NaN,
    chroma: NaN,
    coord: [],
    oct: NaN
  });
  var INTERVAL_TONAL_REGEX6 = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})";
  var INTERVAL_SHORTHAND_REGEX6 = "(AA|A|P|M|m|d|dd)([-+]?\\d+)";
  var REGEX10 = new RegExp(
    "^" + INTERVAL_TONAL_REGEX6 + "|" + INTERVAL_SHORTHAND_REGEX6 + "$"
  );
  function tokenizeInterval6(str) {
    const m = REGEX10.exec(`${str}`);
    if (m === null) {
      return ["", ""];
    }
    return m[1] ? [m[1], m[2]] : [m[4], m[3]];
  }
  var cache10 = {};
  function interval6(src) {
    return typeof src === "string" ? cache10[src] || (cache10[src] = parse9(src)) : isPitch7(src) ? interval6(pitchName8(src)) : isNamedPitch7(src) ? interval6(src.name) : NoInterval6;
  }
  var SIZES6 = [0, 2, 4, 5, 7, 9, 11];
  var TYPES6 = "PMMPPMM";
  function parse9(str) {
    const tokens = tokenizeInterval6(str);
    if (tokens[0] === "") {
      return NoInterval6;
    }
    const num2 = +tokens[0];
    const q = tokens[1];
    const step = (Math.abs(num2) - 1) % 7;
    const t2 = TYPES6[step];
    if (t2 === "M" && q === "P") {
      return NoInterval6;
    }
    const type = t2 === "M" ? "majorable" : "perfectable";
    const name = "" + num2 + q;
    const dir = num2 < 0 ? -1 : 1;
    const simple = num2 === 8 || num2 === -8 ? num2 : dir * (step + 1);
    const alt = qToAlt6(type, q);
    const oct = Math.floor((Math.abs(num2) - 1) / 7);
    const semitones = dir * (SIZES6[step] + alt + 12 * oct);
    const chroma2 = (dir * (SIZES6[step] + alt) % 12 + 12) % 12;
    const coord = coordinates7({ step, alt, oct, dir });
    return {
      empty: false,
      name,
      num: num2,
      q,
      step,
      alt,
      dir,
      type,
      simple,
      semitones,
      chroma: chroma2,
      coord,
      oct
    };
  }
  function coordToInterval4(coord, forceDescending) {
    const [f, o = 0] = coord;
    const isDescending = f * 7 + o * 12 < 0;
    const ivl = forceDescending || isDescending ? [-f, -o, -1] : [f, o, 1];
    return interval6(pitch7(ivl));
  }
  function qToAlt6(type, q) {
    return q === "M" && type === "majorable" || q === "P" && type === "perfectable" ? 0 : q === "m" && type === "majorable" ? -1 : /^A+$/.test(q) ? q.length : /^d+$/.test(q) ? -1 * (type === "perfectable" ? q.length : q.length + 1) : 0;
  }
  function pitchName8(props) {
    const { step, alt, oct = 0, dir } = props;
    if (!dir) {
      return "";
    }
    const calcNum = step + 1 + 7 * oct;
    const num2 = calcNum === 0 ? step + 1 : calcNum;
    const d = dir < 0 ? "-" : "";
    const type = TYPES6[step] === "M" ? "majorable" : "perfectable";
    const name = d + num2 + altToQ6(type, alt);
    return name;
  }
  function altToQ6(type, alt) {
    if (alt === 0) {
      return type === "majorable" ? "M" : "P";
    } else if (alt === -1 && type === "majorable") {
      return "m";
    } else if (alt > 0) {
      return fillStr8("A", alt);
    } else {
      return fillStr8("d", type === "perfectable" ? alt : alt + 1);
    }
  }

  // node_modules/@tonaljs/progression/node_modules/@tonaljs/interval/dist/index.mjs
  var IQ3 = "P m M m M P d P m M m M".split(" ");
  var add8 = combinator3((a, b) => [a[0] + b[0], a[1] + b[1]]);
  var subtract2 = combinator3((a, b) => [a[0] - b[0], a[1] - b[1]]);
  function combinator3(fn) {
    return (a, b) => {
      const coordA = interval6(a).coord;
      const coordB = interval6(b).coord;
      if (coordA && coordB) {
        const coord = fn(coordA, coordB);
        return coordToInterval4(coord).name;
      }
    };
  }

  // node_modules/@tonaljs/scale/node_modules/@tonaljs/chord-type/dist/index.mjs
  var CHORDS4 = [
    // ==Major==
    ["1P 3M 5P", "major", "M ^  maj"],
    ["1P 3M 5P 7M", "major seventh", "maj7 \u0394 ma7 M7 Maj7 ^7"],
    ["1P 3M 5P 7M 9M", "major ninth", "maj9 \u03949 ^9"],
    ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
    ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
    ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
    ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
    [
      "1P 3M 5P 7M 11A",
      "major seventh sharp eleventh",
      "maj#4 \u0394#4 \u0394#11 M7#11 ^7#11 maj7#11"
    ],
    // ==Minor==
    // '''Normal'''
    ["1P 3m 5P", "minor", "m min -"],
    ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
    [
      "1P 3m 5P 7M",
      "minor/major seventh",
      "m/ma7 m/maj7 mM7 mMaj7 m/M7 -\u03947 m\u0394 -^7 -maj7"
    ],
    ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
    ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
    ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
    ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
    ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
    // '''Diminished'''
    ["1P 3m 5d", "diminished", "dim \xB0 o"],
    ["1P 3m 5d 7d", "diminished seventh", "dim7 \xB07 o7"],
    ["1P 3m 5d 7m", "half-diminished", "m7b5 \xF8 -7b5 h7 h"],
    // ==Dominant/Seventh==
    // '''Normal'''
    ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
    ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
    ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
    ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
    // '''Altered'''
    ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
    ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
    ["1P 3M 7m 9m", "altered", "alt7"],
    // '''Suspended'''
    ["1P 4P 5P", "suspended fourth", "sus4 sus"],
    ["1P 2M 5P", "suspended second", "sus2"],
    ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
    ["1P 5P 7m 9M 11P", "eleventh", "11"],
    [
      "1P 4P 5P 7m 9m",
      "suspended fourth flat ninth",
      "b9sus phryg 7b9sus 7b9sus4"
    ],
    // ==Other==
    ["1P 5P", "fifth", "5"],
    ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
    ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
    ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
    [
      "1P 3M 5P 7M 9M 11A",
      "major sharp eleventh (lydian)",
      "maj9#11 \u03949#11 ^9#11"
    ],
    // ==Legacy==
    ["1P 2M 4P 5P", "", "sus24 sus4add9"],
    ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
    ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
    ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
    ["1P 3M 5A 7m 9M", "", "9#5 9+"],
    ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
    ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
    ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
    ["1P 3M 5A 9A", "", "+add#9"],
    ["1P 3M 5A 9M", "", "M#5add9 +add9"],
    ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
    ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
    ["1P 3M 5P 6M 9M 11A", "", "69#11"],
    ["1P 3m 5P 6M 9M", "", "m69 -69"],
    ["1P 3M 5P 6m 7m", "", "7b6"],
    ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
    ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
    ["1P 3M 5P 7M 9m", "", "M7b9"],
    ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
    ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
    ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
    ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
    ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
    ["1P 3M 5P 7m 9A 13M", "", "13#9"],
    ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
    ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
    ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
    ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
    ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
    ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
    ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
    ["1P 3M 5P 7m 9m 13M", "", "13b9"],
    ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
    ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
    ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
    ["1P 3M 5P 9m", "", "Maddb9"],
    ["1P 3M 5d", "", "Mb5"],
    ["1P 3M 5d 6M 7m 9M", "", "13b5"],
    ["1P 3M 5d 7M", "", "M7b5"],
    ["1P 3M 5d 7M 9M", "", "M9b5"],
    ["1P 3M 5d 7m", "", "7b5"],
    ["1P 3M 5d 7m 9M", "", "9b5"],
    ["1P 3M 7m", "", "7no5"],
    ["1P 3M 7m 13m", "", "7b13"],
    ["1P 3M 7m 9M", "", "9no5"],
    ["1P 3M 7m 9M 13M", "", "13no5"],
    ["1P 3M 7m 9M 13m", "", "9b13"],
    ["1P 3m 4P 5P", "", "madd4"],
    ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
    ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
    ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
    ["1P 3m 5P 9M", "", "madd9"],
    ["1P 3m 5d 6M 7M", "", "o7M7"],
    ["1P 3m 5d 7M", "", "oM7"],
    ["1P 3m 6m 7M", "", "mb6M7"],
    ["1P 3m 6m 7m", "", "m7#5"],
    ["1P 3m 6m 7m 9M", "", "m9#5"],
    ["1P 3m 5A 7m 9M 11P", "", "m11A"],
    ["1P 3m 6m 9m", "", "mb6b9"],
    ["1P 2M 3m 5d 7m", "", "m9b5"],
    ["1P 4P 5A 7M", "", "M7#5sus4"],
    ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
    ["1P 4P 5A 7m", "", "7#5sus4"],
    ["1P 4P 5P 7M", "", "M7sus4"],
    ["1P 4P 5P 7M 9M", "", "M9sus4"],
    ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
    ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
    ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
    ["1P 4P 7m 10m", "", "4 quartal"],
    ["1P 5P 7m 9m 11P", "", "11b9"]
  ];
  var data_default6 = CHORDS4;
  var NoChordType4 = {
    ...EmptyPcset,
    name: "",
    quality: "Unknown",
    intervals: [],
    aliases: []
  };
  var dictionary5 = [];
  var index6 = {};
  function add9(intervals, aliases, fullName) {
    const quality = getQuality4(intervals);
    const chord2 = {
      ...get(intervals),
      name: fullName || "",
      quality,
      intervals,
      aliases
    };
    dictionary5.push(chord2);
    if (chord2.name) {
      index6[chord2.name] = chord2;
    }
    index6[chord2.setNum] = chord2;
    index6[chord2.chroma] = chord2;
    chord2.aliases.forEach((alias) => addAlias5(chord2, alias));
  }
  function addAlias5(chord2, alias) {
    index6[alias] = chord2;
  }
  function getQuality4(intervals) {
    const has = (interval7) => intervals.indexOf(interval7) !== -1;
    return has("5A") ? "Augmented" : has("3M") ? "Major" : has("5d") ? "Diminished" : has("3m") ? "Minor" : "Unknown";
  }
  data_default6.forEach(
    ([ivls, fullName, names2]) => add9(ivls.split(" "), names2.split(" "), fullName)
  );
  dictionary5.sort((a, b) => a.setNum - b.setNum);

  // src/features/theory/theory.ts
  var MAJOR = [0, 2, 4, 5, 7, 9, 11];
  var HARMONIC_MINOR = [0, 2, 3, 5, 7, 8, 11];
  var MELODIC_MINOR = [0, 2, 3, 5, 7, 9, 11];
  var FAMILIES = [
    {
      id: "major",
      label: "Major modes",
      parent: MAJOR,
      parentName: "major scale",
      names: ["Ionian (major)", "Dorian", "Phrygian", "Lydian", "Mixolydian", "Aeolian (natural minor)", "Locrian"],
      info: [
        { char: 'Natural 4th and 7th: the "plain" major sound.', mood: "Bright, resolved, stable.", use: "Pop, folk and classical. Imaj7 over everything.", vamp: [0, 3, 4, 5] },
        { char: "Natural 6th (\u266E6) over a minor 3rd and \u266D7.", mood: "Minor but warm and hopeful: soul, funk, jazz-rock.", use: 'Groove vamps over i7 \u2013 IV7 ("So What", Santana).', vamp: [0, 3] },
        { char: "\u266D2, the half step right above the root.", mood: "Dark, tense, Spanish and flamenco flavored.", use: "i \u2013 \u266DII vamps; flamenco and metal riffs.", vamp: [0, 1] },
        { char: "\u266F4, the raised 4th.", mood: "Bright, floating, dreamy: film-score wonder.", use: "Imaj7 \u2013 II vamp; the \u266F11 colour on IVmaj7.", vamp: [0, 1] },
        { char: "\u266D7 on an otherwise major scale.", mood: "Bluesy-bright, rock and folk swagger.", use: "I \u2013 \u266DVII \u2013 IV vamps; dominant 7 chords.", vamp: [0, 6, 3] },
        { char: "\u266D6 (plus \u266D3 and \u266D7): the natural minor sound.", mood: "Sad, serious: standard rock and pop minor.", use: "i \u2013 \u266DVI \u2013 \u266DVII; the relative minor of a major key.", vamp: [0, 5, 6] },
        { char: "\u266D5 and \u266D2: an unstable diminished tonic.", mood: "Dissonant; rarely used as a home key.", use: "Over m7\u266D5 chords (the ii of a minor ii\u2013V\u2013i).", vamp: [0, 1] }
      ]
    },
    {
      id: "harm",
      label: "Harmonic minor modes",
      parent: HARMONIC_MINOR,
      parentName: "harmonic minor",
      names: ["Harmonic minor", "Locrian \u266E6", "Ionian \u266F5", "Dorian \u266F4", "Phrygian dominant", "Lydian \u266F2", "Ultralocrian"],
      info: [
        { char: "Raised 7th, leaving an augmented 2nd between \u266D6 and 7.", mood: "Classical drama with a Middle-Eastern tinge.", use: "The V7 \u2013 i cadence in minor keys.", vamp: [0, 3, 4] },
        { char: "Natural 6th against the \u266D5.", mood: "Dark, but less unstable than plain Locrian.", use: "Over the m7\u266D5 of a minor ii\u2013V\u2013i.", vamp: [0] },
        { char: "\u266F5 on a major scale.", mood: "Bright with an unsettled lift.", use: "Over maj7\u266F5 (the III+ of harmonic minor).", vamp: [0] },
        { char: "\u266F4 over a minor 3rd and natural 6th.", mood: "Gypsy / Romanian minor.", use: "Over minor chords with a \u266F11 colour.", vamp: [0] },
        { char: "\u266D2 with a major 3rd.", mood: "Spanish, flamenco, Middle-Eastern.", use: "Over V7(\u266D9) resolving to a minor i.", vamp: [0, 1] },
        { char: "\u266F2 (augmented 2nd) together with \u266F4.", mood: "Exotic and shimmering.", use: "Over maj7\u266F11 with a \u266F9 colour.", vamp: [0] },
        { char: "\u266D\u266D7 (a diminished 7th) on top of \u266D4 and \u266D5.", mood: "Maximum tension.", use: "Over dim7 chords.", vamp: [0] }
      ]
    },
    {
      id: "mel",
      label: "Melodic minor modes",
      parent: MELODIC_MINOR,
      parentName: "melodic minor",
      names: ["Melodic minor", "Dorian \u266D2", "Lydian augmented", "Lydian dominant", "Mixolydian \u266D6", "Locrian \u266E2", "Altered"],
      info: [
        { char: "Natural 6th and 7th over a minor 3rd.", mood: "Smooth, jazzy minor.", use: "Minor-major tonic: m(maj7).", vamp: [0, 3] },
        { char: "\u266D2 together with a natural 6th.", mood: "Dark yet smooth.", use: "Over m7(\u266D9) and sus\u266D9 chords.", vamp: [0] },
        { char: "\u266F4 and \u266F5 on a major scale.", mood: "Floating, ethereal.", use: "Over maj7\u266F5.", vamp: [0] },
        { char: '\u266F4 with \u266D7: the "overtone" scale.', mood: "Bright dominant sound.", use: "Over 7\u266F11 chords and tritone-sub dominants.", vamp: [0] },
        { char: "\u266D6 with a major 3rd.", mood: "Major but sombre.", use: "Over 7\u266D13 chords.", vamp: [0] },
        { char: "Natural 2nd on a Locrian base.", mood: "A smoother half-diminished.", use: "Over m7\u266D5 chords.", vamp: [0] },
        { char: "\u266D9, \u266F9, \u266D5 and \u266F5: every tension altered.", mood: "Maximum dominant tension.", use: "Over 7alt chords resolving to I.", vamp: [0] }
      ]
    },
    {
      id: "other",
      label: "Other scales",
      parent: MAJOR,
      parentName: "scale",
      names: ["Double harmonic major", "Persian", "Hungarian minor", "Neapolitan minor", "Neapolitan major", "Enigmatic"],
      scales: [
        [0, 1, 4, 5, 7, 8, 11],
        [0, 1, 4, 5, 6, 8, 11],
        [0, 2, 3, 6, 7, 8, 11],
        [0, 1, 3, 5, 7, 8, 11],
        [0, 1, 3, 5, 7, 9, 11],
        [0, 1, 4, 6, 8, 10, 11]
      ],
      info: [
        { char: "\u266D2 and \u266D6 around a major 3rd and 7: two augmented 2nds.", mood: "Byzantine, Arabic, snake-charmer exotic.", use: "Over a major tonic with a \u266DII pull (I \u2013 \u266DII \u2013 I).", vamp: [0, 1] },
        { char: "Double harmonic with a \u266D5 instead of the 5th.", mood: "Dark, eerie, Middle-Eastern.", use: "Over a major \u266D5 tonic; colour lines over a drone.", vamp: [0, 1] },
        { char: "Harmonic minor with a \u266F4: augmented 2nds on both sides.", mood: "Gypsy, Eastern European drama.", use: "Over minor and m(maj7) chords with a \u266F11.", vamp: [0, 4] },
        { char: "Harmonic minor with a \u266D2.", mood: "Dark, operatic, Phrygian minor.", use: "Over i \u2013 \u266DII \u2013 V7 in minor keys.", vamp: [0, 1] },
        { char: "Melodic minor with a \u266D2.", mood: "Dark but smooth, a little regal.", use: "Over minor tonics with a \u266D9 colour.", vamp: [0, 1] },
        { char: "\u266D2, 3, then \u266F4 \u266F5 \u266F6 rising whole steps to 7.", mood: "Puzzling and unresolved (Verdi's scala enigmatica).", use: "Melodic colour over a drone rather than chords.", vamp: [0] }
      ]
    }
  ];
  var shortModeName = (name) => name.replace(/ \(.*\)/, "");
  var modeSteps = (family, k) => family.scales?.[k] ?? rotate2(family.parent, k);
  function rotate2(steps2, k) {
    const base = steps2[k];
    return steps2.map((_, i) => (steps2[(k + i) % 7] - base + 12) % 12);
  }
  var LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
  var LETTER_PC = [0, 2, 4, 5, 7, 9, 11];
  var ACCIDENTAL = { "-2": "\u266D\u266D", "-1": "\u266D", "0": "", "1": "\u266F", "2": "\u266F\u266F" };
  var DEFAULT_KEY_PC = 4;
  var TONICS = [
    { name: "C", pc: 0, letter: 0 },
    { name: "D\u266D", pc: 1, letter: 1 },
    { name: "D", pc: 2, letter: 1 },
    { name: "E\u266D", pc: 3, letter: 2 },
    { name: "E", pc: 4, letter: 2 },
    { name: "F", pc: 5, letter: 3 },
    { name: "F\u266F", pc: 6, letter: 3 },
    { name: "G", pc: 7, letter: 4 },
    { name: "A\u266D", pc: 8, letter: 5 },
    { name: "A", pc: 9, letter: 5 },
    { name: "B\u266D", pc: 10, letter: 6 },
    { name: "B", pc: 11, letter: 6 }
  ];
  function spell(letterIdx, pc, steps2) {
    return steps2.map((st, d) => {
      const L = (letterIdx + d) % 7;
      const target = (pc + st) % 12;
      const diff = (target - LETTER_PC[L] + 18) % 12 - 6;
      const acc2 = ACCIDENTAL[String(diff)];
      return LETTERS[L] + (acc2 !== void 0 ? acc2 : "?");
    });
  }
  var tonicName = (pc) => (TONICS.find((t2) => t2.pc === pc) ?? TONICS[0]).name;
  var SEVENTH_TABLE = {
    maj: { 11: "maj7", 10: "7", 9: "6" },
    min: { 10: "m7", 11: "m(maj7)", 9: "m6" },
    dim: { 10: "m7\u266D5", 9: "dim7", 11: "dim(maj7)" },
    aug: { 11: "maj7\u266F5", 10: "7\u266F5" },
    other: {}
  };
  var EXTENSION_NAMES = {
    maj7: { "9": "maj9", "\u266D9": "maj7(\u266D9)", "\u266F9": "maj7(\u266F9)", "11": "maj7(11)", "\u266F11": "maj7\u266F11", "13": "maj13", "\u266D13": "maj7(\u266D13)" },
    "7": { "9": "9", "\u266D9": "7\u266D9", "\u266F9": "7\u266F9", "11": "11", "\u266F11": "7\u266F11", "13": "13", "\u266D13": "7\u266D13" },
    m7: { "9": "m9", "\u266D9": "m7(\u266D9)", "\u266F9": "m7(\u266F9)", "11": "m11", "\u266F11": "m7(\u266F11)", "13": "m13", "\u266D13": "m7(\u266D13)" }
  };
  function extensionName(seventh, ext) {
    const table = EXTENSION_NAMES[seventh];
    return table && table[ext] || `${seventh}(${ext})`;
  }
  var TRIAD_SUFFIX = { maj: "", min: "m", dim: "dim", aug: "aug", other: "?" };
  var ODD_TRIADS = {
    "4,6": { suf: "(\u266D5)", sev: { 11: "maj7\u266D5", 10: "7\u266D5" } },
    "3,8": { suf: "m(\u266F5)", sev: { 10: "m7\u266F5", 11: "m(maj7\u266F5)" } },
    "2,7": { suf: "sus2", sev: { 10: "7sus2", 11: "maj7sus2", 9: "6sus2" } },
    "5,7": { suf: "sus4", sev: { 10: "7sus4", 11: "maj7sus4" } },
    "2,6": { suf: "sus2(\u266D5)", sev: {} },
    "4,9": { suf: "6(no5)", sev: {} }
  };
  var acc = (diff) => diff < 0 ? "\u266D".repeat(-diff) : "\u266F".repeat(diff);
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
  function analyseDegree(steps2, names2, d) {
    const g = (i) => (steps2[(d + i) % 7] - steps2[d] + 12) % 12;
    const second = g(1), third = g(2), fourth = g(3), fifth = g(4), sixth = g(5), sev = g(6);
    const tri = third === 4 && fifth === 7 ? "maj" : third === 3 && fifth === 7 ? "min" : third === 3 && fifth === 6 ? "dim" : third === 4 && fifth === 8 ? "aug" : "other";
    const odd = tri === "other" ? ODD_TRIADS[`${third},${fifth}`] : void 0;
    const triSuffix = odd?.suf ?? TRIAD_SUFFIX[tri];
    const seventh = SEVENTH_TABLE[tri][sev] || odd?.sev[sev] || triSuffix;
    const root = names2[d];
    const diffMajor = steps2[d] - MAJOR[d];
    let numeral = ROMAN[d];
    if (tri === "min" || tri === "dim") numeral = numeral.toLowerCase();
    const prefix = diffMajor < 0 ? "\u266D".repeat(-diffMajor) : diffMajor > 0 ? "\u266F".repeat(diffMajor) : "";
    const roman = prefix + numeral + (tri === "dim" ? "\xB0" : tri === "aug" ? "+" : "");
    const formula = ["R", acc(third - 4) + "3", acc(fifth - 7) + "5", acc(sev - 11) + "7"];
    const degrees2 = [0, 2, 4, 6].map((o) => (d + o) % 7 + 1);
    const slots = [null, null, null, null];
    const sn = names2[(d + 1) % 7];
    if (second === 1) slots[0] = { label: "\u266D2", note: sn, kids: [{ text: root + "sus\u266D2", dashed: true }, { text: root + extensionName(seventh, "\u266D9"), dashed: true }] };
    else if (second === 2) slots[0] = { label: "M2", note: sn, kids: [{ text: root + "sus2" }, { text: root + extensionName(seventh, "9") }] };
    else if (second === 3) slots[0] = { label: "\u266F2", note: sn, kids: [{ text: root + extensionName(seventh, "\u266F9"), dashed: true }] };
    const fn = names2[(d + 3) % 7];
    if (fourth === 5) slots[1] = { label: "P4", note: fn, kids: [{ text: root + "sus4" }, { text: root + extensionName(seventh, "11"), dashed: third === 4 }] };
    else if (fourth === 6) slots[1] = { label: "\u266F4", note: fn, kids: [{ text: root + "sus\u266F4", dashed: true }, { text: root + extensionName(seventh, "\u266F11") }] };
    const xn = names2[(d + 5) % 7];
    if (sixth === 9) {
      const kids = [];
      if (tri === "maj") kids.push({ text: root + "6" });
      else if (tri === "min") kids.push({ text: root + "m6" });
      kids.push({ text: root + extensionName(seventh, "13") });
      slots[2] = { label: "M6", note: xn, kids };
    } else if (sixth === 8) slots[2] = { label: "\u266D6", note: xn, kids: [{ text: root + extensionName(seventh, "\u266D13"), dashed: true }] };
    const vn = names2[(d + 6) % 7];
    slots[3] = { label: sev === 11 ? "M7" : sev === 10 ? "\u266D7" : "\u266D\u266D7", note: vn, kids: [{ text: root + seventh }] };
    return { degree: d, root, tri, seventh, roman, formula, degrees: degrees2, slots, triadName: root + triSuffix, seventhName: root + seventh };
  }
  function makeKeyContext(tonicPc, familyIndex, modeIndex) {
    const tonic = TONICS.find((t2) => t2.pc === tonicPc) ?? TONICS[0];
    const family = FAMILIES[familyIndex];
    const steps2 = modeSteps(family, modeIndex);
    const names2 = spell(tonic.letter, tonic.pc, steps2);
    const chords2 = [0, 1, 2, 3, 4, 5, 6].map((d) => analyseDegree(steps2, names2, d));
    const parentPc = family.scales ? tonic.pc : (tonic.pc - family.parent[modeIndex] + 12) % 12;
    return { tonic, familyIndex, modeIndex, steps: steps2, names: names2, chords: chords2, modeName: shortModeName(family.names[modeIndex]), parentTonic: tonicName(parentPc) };
  }
  function degreeLabel(pc, ctx) {
    const rel = (pc - ctx.tonic.pc + 12) % 12;
    const S = ctx.steps;
    let i = S.indexOf(rel);
    if (i >= 0) return i === 0 ? "R" : String(i + 1);
    i = S.indexOf((rel + 1) % 12);
    if (i >= 0) return "\u266D" + (i + 1);
    i = S.indexOf((rel + 11) % 12);
    if (i >= 0) return "\u266F" + (i + 1);
    return "?";
  }
  var MODE_LIST = FAMILIES.flatMap(
    (family) => family.names.map((nm, k) => ({ name: shortModeName(nm), rel: new Set(modeSteps(family, k)), family, k }))
  );

  // src/features/theory/scales.ts
  var slugify = (s2) => s2.toLowerCase().replace(/♮/g, "natural-").replace(/♭/g, "flat-").replace(/♯/g, "sharp-").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  var MODE_PAGES = FAMILIES.flatMap(
    (fam, familyIndex) => fam.names.map((full, modeIndex) => {
      const name = shortModeName(full);
      return { slug: slugify(name === "Ionian" ? "major-ionian" : name === "Aeolian" ? "natural-minor-aeolian" : name), name, familyIndex, modeIndex };
    })
  );
  var findModePage = (slug) => MODE_PAGES.find((m) => m.slug === slug);

  // src/features/theory/keySlug.ts
  var keySlug = (pc) => {
    const t2 = TONICS[(pc % 12 + 12) % 12];
    return t2.name[0].toLowerCase() + (t2.name.includes("\u266F") ? "-sharp" : t2.name.includes("\u266D") ? "-flat" : "");
  };
  var keyName = (pc) => TONICS[(pc % 12 + 12) % 12].name;
  var scaleHref = (slug, pc, hash = "") => `/theory/scales/${slug}/${keySlug(pc)}${hash}`;

  // src/features/theory/tunings.ts
  var SHARPS2 = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  var s = (spec) => spec.split(" ").map((n) => {
    const m = /^([A-G]#?)(-?\d)$/.exec(n);
    if (!m) throw new Error(`bad note ${n}`);
    const octave = Number(m[2]);
    return { name: m[1], octave, midi: (octave + 1) * 12 + SHARPS2.indexOf(m[1]) };
  });
  var t = (id, name, spec, note3) => ({ id, name, strings: s(spec), note: note3 });
  var INSTRUMENTS = [
    { id: "chromatic", name: "Chromatic", minHz: 40, tunings: [] },
    {
      id: "guitar",
      name: "Guitar",
      minHz: 50,
      tunings: [
        t("standard", "Standard", "E2 A2 D3 G3 B3 E4", "The default: fourths between strings, a major third between G and B."),
        t("half-down", "Half step down", "D#2 G#2 C#3 F#3 A#3 D#4", "Standard shifted down a semitone. Easier bends, darker sound; Hendrix, SRV, Van Halen."),
        t("d-standard", "D standard", "D2 G2 C3 F3 A3 D4", "Standard shifted down a whole tone. Heavy rock and metal."),
        t("drop-d", "Drop D", "D2 A2 D3 G3 B3 E4", "Low E down to D. One-finger power chords and a deeper low end."),
        t("c-sharp-standard", "C\u266F standard", "C#2 F#2 B2 E3 G#3 C#4", "Standard shifted down three semitones."),
        t("c-standard", "C standard", "C2 F2 A#2 D#3 G3 C4", "Standard shifted down four semitones. Thick strings keep the low C firm."),
        t("b-standard", "B standard", "B1 E2 A2 D3 F#3 B3", "Standard shifted down five semitones, the range of a baritone guitar."),
        t("drop-c-sharp", "Drop C\u266F", "C#2 G#2 C#3 F#3 A#3 D#4", "Half step down with the low string dropped another tone."),
        t("drop-c", "Drop C", "C2 G2 C3 F3 A3 D4", "D standard with the low string dropped another tone."),
        t("dadgad", "DADGAD", "D2 A2 D3 G3 A3 D4", "Modal and open-sounding; Celtic and folk fingerstyle."),
        t("open-g", "Open G", "D2 G2 D3 G3 B3 D4", "Strums a G major chord open. Slide and Keith Richards riffs."),
        t("open-d", "Open D", "D2 A2 D3 F#3 A3 D4", "Strums a D major chord open. Slide and folk."),
        t("open-e", "Open E", "E2 B2 E3 G#3 B3 E4", "Strums an E major chord open. Slide blues."),
        t("open-c", "Open C", "C2 G2 C3 G3 C4 E4", "Wide, resonant open C major.")
      ]
    },
    {
      id: "bass",
      name: "Bass",
      minHz: 25,
      tunings: [
        t("standard", "Standard (4)", "E1 A1 D2 G2", "An octave below the guitar's four lowest strings."),
        t("drop-d", "Drop D", "D1 A1 D2 G2"),
        t("five", "5-string", "B0 E1 A1 D2 G2", "Adds a low B below standard."),
        t("half-down", "Half step down", "D#1 G#1 C#2 F#2")
      ]
    },
    {
      id: "ukulele",
      name: "Ukulele",
      minHz: 100,
      tunings: [
        t("standard", "Standard (high G)", "G4 C4 E4 A4", "Re-entrant: the G string is higher than the C next to it, the 'my dog has fleas' sound."),
        t("low-g", "Low G", "G3 C4 E4 A4", "Linear tuning with a low G for a fuller range."),
        t("d-tuning", "D tuning", "A4 D4 F#4 B4", "Old-style, a tone higher than standard."),
        t("baritone", "Baritone", "D3 G3 B3 E4", "Same as the top four strings of a guitar.")
      ]
    },
    { id: "violin", name: "Violin", minHz: 150, tunings: [t("standard", "Standard", "G3 D4 A4 E5", "Perfect fifths.")] },
    { id: "viola", name: "Viola", minHz: 100, tunings: [t("standard", "Standard", "C3 G3 D4 A4", "A fifth below the violin.")] },
    { id: "cello", name: "Cello", minHz: 50, tunings: [t("standard", "Standard", "C2 G2 D3 A3", "An octave below the viola.")] },
    { id: "mandolin", name: "Mandolin", minHz: 150, tunings: [t("standard", "Standard", "G3 D4 A4 E5", "Like the violin, in four pairs of strings.")] },
    {
      id: "banjo",
      name: "Banjo",
      minHz: 100,
      tunings: [
        t("open-g", "Open G (5-string)", "G4 D3 G3 B3 D4", "The short fifth string is the high drone G, played by the thumb."),
        t("double-c", "Double C", "G4 C3 G3 C4 D4")
      ]
    }
  ];
  var instrumentById = (id) => INSTRUMENTS.find((i) => i.id === id);

  // src/features/tuner/pitch.ts
  var FRAME_MS = 1e3 / 30;
  function detectPitch(buf, sampleRate, opts = {}) {
    const { minHz = 60, maxHz = 1e3, threshold = 0.12, minRms = 3e-3 } = opts;
    const W = Math.floor(buf.length / 2);
    let sum = 0;
    for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
    if (Math.sqrt(sum / buf.length) < minRms) return null;
    const minTau = Math.max(2, Math.floor(sampleRate / maxHz));
    const maxTau = Math.min(W - 1, Math.ceil(sampleRate / minHz));
    const d = new Float32Array(maxTau + 1);
    for (let tau2 = 1; tau2 <= maxTau; tau2++) {
      let s2 = 0;
      for (let i = 0; i < W; i++) {
        const x = buf[i] - buf[i + tau2];
        s2 += x * x;
      }
      d[tau2] = s2;
    }
    const n = new Float32Array(maxTau + 1);
    n[0] = 1;
    let run = 0;
    for (let tau2 = 1; tau2 <= maxTau; tau2++) {
      run += d[tau2];
      n[tau2] = run === 0 ? 1 : d[tau2] * tau2 / run;
    }
    let tau = -1;
    for (let t2 = minTau; t2 <= maxTau; t2++) {
      if (n[t2] < threshold) {
        while (t2 + 1 <= maxTau && n[t2 + 1] < n[t2]) t2++;
        tau = t2;
        break;
      }
    }
    if (tau < 0) return null;
    let better = tau;
    if (tau > 1 && tau < maxTau) {
      const a = n[tau - 1], b = n[tau], c = n[tau + 1];
      const den = 2 * (2 * b - a - c);
      if (den !== 0) better = tau + (c - a) / den;
    }
    return { freq: sampleRate / better, clarity: 1 - n[tau] };
  }
  var NAMES2 = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  function hzToNote(hz, a4 = 440) {
    const exact = 69 + 12 * Math.log2(hz / a4);
    const midi = Math.round(exact);
    return { midi, name: NAMES2[(midi % 12 + 12) % 12], octave: Math.floor(midi / 12) - 1, cents: (exact - midi) * 100, target: a4 * 2 ** ((midi - 69) / 12) };
  }
  var GUITAR_STRINGS = INSTRUMENTS.find((i) => i.id === "guitar").tunings[0].strings;
  function nearestString(hz, a4 = 440, strings = GUITAR_STRINGS) {
    let best = 0, bestAbs = Infinity, cents = 0;
    strings.forEach((s2, i) => {
      const c = 1200 * Math.log2(hz / (a4 * 2 ** ((s2.midi - 69) / 12)));
      if (Math.abs(c) < bestAbs) {
        bestAbs = Math.abs(c);
        best = i;
        cents = c;
      }
    });
    return { index: best, cents };
  }
  var SMOOTH_N = 6;
  var JUMP_CENTS = 50;
  function createSmoother() {
    let hist = [];
    let pending = null;
    const avg = () => {
      let s2 = 0, ws = 0;
      hist.forEach((h, i) => {
        const w = (i + 1) * h.w;
        s2 += h.c * w;
        ws += w;
      });
      return s2 / ws;
    };
    return {
      push(p) {
        const r = { c: 1200 * Math.log2(p.freq), w: Math.max(0.05, p.clarity) };
        if (hist.length && Math.abs(r.c - avg()) > JUMP_CENTS) {
          if (pending && Math.abs(r.c - pending.c) <= JUMP_CENTS) {
            hist = [pending];
            pending = null;
          } else {
            pending = r;
            return 2 ** (avg() / 1200);
          }
        } else pending = null;
        hist.push(r);
        if (hist.length > SMOOTH_N) hist.shift();
        return 2 ** (avg() / 1200);
      },
      reset() {
        hist = [];
        pending = null;
      }
    };
  }

  // src/features/tuner/choice.ts
  var TUNER_INSTRUMENTS = ["chromatic", "guitar", "bass", "ukulele", "violin"].map((id) => instrumentById(id));
  var DEFAULT_CHOICE = { instrument: "guitar", tuning: "standard", a4: 440 };
  var A4_MIN = 400;
  var A4_MAX = 480;
  var clampA4 = (n) => Math.max(A4_MIN, Math.min(A4_MAX, Math.round(n * 10) / 10));
  function sanitiseChoice(raw) {
    const inst = TUNER_INSTRUMENTS.find((i) => i.id === raw?.instrument);
    if (!inst) return null;
    const tuning = inst.tunings.find((t2) => t2.id === raw?.tuning)?.id ?? inst.tunings[0]?.id ?? "";
    const a4 = Number(raw?.a4);
    return { instrument: inst.id, tuning, a4: Number.isFinite(a4) && a4 > 0 ? clampA4(a4) : 440 };
  }
  var withInstrument = (c, id) => ({ ...c, instrument: id, tuning: instrumentById(id)?.tunings[0]?.id ?? "" });
  function resolveChoice(c) {
    const instrument = instrumentById(c.instrument) ?? instrumentById(DEFAULT_CHOICE.instrument);
    return { instrument, tuning: instrument.tunings.find((t2) => t2.id === c.tuning) ?? instrument.tunings[0] };
  }
  function readHz(hz, c) {
    const note3 = hzToNote(hz, c.a4);
    const strings = resolveChoice(c).tuning?.strings ?? [];
    if (!strings.length) return { name: note3.name, octave: note3.octave, cents: note3.cents, heard: note3, string: null };
    const t2 = nearestString(hz, c.a4, strings);
    const s2 = strings[t2.index];
    return { name: s2.name, octave: s2.octave, cents: t2.cents, heard: note3, string: t2.index };
  }

  // src/lib/chordKit/shapes.ts
  var N = null;
  var SHAPES = [
    // ---------- root on the 6th string (low E) ----------
    { rs: 6, suf: "", fam: "major", ext: "triad", f: [0, 2, 2, 1, 0, 0], fg: [1, 3, 4, 2, 1, 1], tags: ["rock", "pop", "barre"], exp: [0, 4, 7], note: "The classic E-shape barre chord." },
    { rs: 6, suf: "m", fam: "minor", ext: "triad", f: [0, 2, 2, 0, 0, 0], fg: [1, 3, 4, 1, 1, 1], tags: ["rock", "pop", "barre"], exp: [0, 3, 7], note: "The classic Em-shape barre chord." },
    { rs: 6, suf: "7", fam: "dominant", ext: "7", f: [0, 2, 0, 1, 0, 0], fg: [1, 3, 1, 2, 1, 1], tags: ["blues", "rock", "funk", "barre"], exp: [0, 4, 7, 10], note: "Blues and rock-and-roll workhorse." },
    { rs: 6, suf: "maj7", fam: "major", ext: "7", f: [0, 2, 1, 1, 0, 0], fg: [1, 4, 2, 3, 1, 1], tags: ["jazz", "bossa", "pop", "soul", "barre"], exp: [0, 4, 7, 11] },
    { rs: 6, suf: "m7", fam: "minor", ext: "7", f: [0, 2, 0, 0, 0, 0], fg: [1, 3, 1, 1, 1, 1], tags: ["soul", "funk", "jazz", "bossa", "barre"], exp: [0, 3, 7, 10] },
    { rs: 6, suf: "7", v: "shell", fam: "dominant", ext: "7", f: [0, N, 0, 1, N, N], tags: ["jazz", "bossa", "shell", "compact"], exp: [0, 4, 10], note: "Root, 7th, 3rd: the jazz comping essential." },
    { rs: 6, suf: "maj7", v: "shell", fam: "major", ext: "7", f: [0, N, 1, 1, N, N], tags: ["jazz", "bossa", "shell", "compact"], exp: [0, 4, 11] },
    { rs: 6, suf: "m7", v: "shell", fam: "minor", ext: "7", f: [0, N, 0, 0, N, N], tags: ["jazz", "bossa", "soul", "shell", "compact"], exp: [0, 3, 10] },
    { rs: 6, suf: "9", fam: "dominant", ext: "9", f: [0, -1, 0, -1, N, N], tags: ["funk", "soul", "jazz", "compact"], exp: [0, 2, 4, 10], n: { 2: "9" }, note: "The funk and soul staple: 9th on top." },
    { rs: 6, suf: "maj9", fam: "major", ext: "9", f: [0, -1, 1, -1, N, N], tags: ["jazz", "bossa", "soul", "compact"], exp: [0, 2, 4, 11], n: { 2: "9" } },
    { rs: 6, suf: "m9", fam: "minor", ext: "9", f: [0, -2, 0, -1, N, N], tags: ["soul", "jazz", "bossa", "compact"], exp: [0, 2, 3, 10], n: { 2: "9" } },
    { rs: 6, suf: "m11", fam: "minor", ext: "11", f: [0, N, 0, 0, -2, N], tags: ["soul", "funk", "compact"], exp: [0, 3, 5, 10], n: { 5: "11" }, note: "Open, floating minor colour." },
    { rs: 6, suf: "13", fam: "dominant", ext: "13", f: [0, N, 0, 1, 2, N], tags: ["jazz", "bossa", "funk", "compact"], exp: [0, 4, 9, 10], n: { 9: "13" }, note: "Big-band and funk horn-section sound." },
    { rs: 6, suf: "7sus4", fam: "sus", ext: "7", f: [0, 2, 0, 2, 0, 0], fg: [1, 3, 1, 4, 1, 1], tags: ["funk", "soul", "rock", "sus", "barre"], exp: [0, 5, 7, 10], n: { 5: "4" } },
    { rs: 6, suf: "7\u266F5", fam: "altered", ext: "7", f: [0, N, 0, 1, 1, N], tags: ["jazz", "funk", "altered", "compact"], exp: [0, 4, 8, 10] },
    { rs: 6, suf: "7\u266F9", fam: "dominant", ext: "9", f: [0, -1, 0, 0, N, N], tags: ["funk", "rock", "blues", "altered", "compact"], exp: [0, 3, 4, 10], n: { 3: "\u266F9" }, note: 'The "Hendrix chord".' },
    { rs: 6, suf: "m7\u266D5", v: "drop 3", fam: "altered", ext: "7", f: [0, N, 0, 0, -1, N], tags: ["jazz", "bossa", "compact"], exp: [0, 3, 6, 10], n: { 6: "\u266D5" } },
    // ---------- root on the 5th string (A) ----------
    { rs: 5, suf: "", fam: "major", ext: "triad", f: [N, 0, 2, 2, 2, 0], fg: [N, 1, 2, 3, 4, 1], tags: ["rock", "pop", "barre"], exp: [0, 4, 7], note: "The classic A-shape barre chord." },
    { rs: 5, suf: "m", fam: "minor", ext: "triad", f: [N, 0, 2, 2, 1, 0], fg: [N, 1, 3, 4, 2, 1], tags: ["rock", "pop", "barre"], exp: [0, 3, 7] },
    { rs: 5, suf: "7", fam: "dominant", ext: "7", f: [N, 0, 2, 0, 2, 0], fg: [N, 1, 3, 1, 4, 1], tags: ["blues", "rock", "funk", "barre"], exp: [0, 4, 7, 10] },
    { rs: 5, suf: "maj7", fam: "major", ext: "7", f: [N, 0, 2, 1, 2, 0], fg: [N, 1, 3, 2, 4, 1], tags: ["jazz", "bossa", "pop", "soul", "barre"], exp: [0, 4, 7, 11] },
    { rs: 5, suf: "m7", fam: "minor", ext: "7", f: [N, 0, 2, 0, 1, 0], fg: [N, 1, 3, 1, 2, 1], tags: ["soul", "funk", "jazz", "bossa", "barre"], exp: [0, 3, 7, 10] },
    { rs: 5, suf: "7", v: "shell", fam: "dominant", ext: "7", f: [N, 0, N, 0, 2, N], tags: ["jazz", "bossa", "shell", "compact"], exp: [0, 4, 10] },
    { rs: 5, suf: "maj7", v: "shell", fam: "major", ext: "7", f: [N, 0, N, 1, 2, N], tags: ["jazz", "bossa", "shell", "compact"], exp: [0, 4, 11] },
    { rs: 5, suf: "m7", v: "shell", fam: "minor", ext: "7", f: [N, 0, N, 0, 1, N], tags: ["jazz", "bossa", "soul", "shell", "compact"], exp: [0, 3, 10] },
    { rs: 5, suf: "9", fam: "dominant", ext: "9", f: [N, 0, -1, 0, 0, N], fg: [N, 2, 1, 3, 3, N], tags: ["funk", "soul", "jazz", "compact"], exp: [0, 2, 4, 10], n: { 2: "9" }, note: "Compact 4-string 9th; great for rhythm chops." },
    { rs: 5, suf: "maj9", fam: "major", ext: "9", f: [N, 0, -1, 1, 0, N], tags: ["jazz", "bossa", "soul", "compact"], exp: [0, 2, 4, 11], n: { 2: "9" } },
    { rs: 5, suf: "m9", fam: "minor", ext: "9", f: [N, 0, -2, 0, 0, N], tags: ["soul", "jazz", "bossa", "compact"], exp: [0, 2, 3, 10], n: { 2: "9" } },
    { rs: 5, suf: "m11", fam: "minor", ext: "11", f: [N, 0, -2, 0, N, -2], tags: ["soul", "funk", "compact"], exp: [0, 3, 5, 10], n: { 5: "11" } },
    { rs: 5, suf: "13", fam: "dominant", ext: "13", f: [N, 0, -1, 0, N, 2], tags: ["jazz", "bossa", "funk", "compact"], exp: [0, 4, 9, 10], n: { 9: "13" } },
    { rs: 5, suf: "7sus4", fam: "sus", ext: "7", f: [N, 0, 2, 0, 3, 0], fg: [N, 1, 3, 1, 4, 1], tags: ["funk", "soul", "rock", "sus", "barre"], exp: [0, 5, 7, 10], n: { 5: "4" } },
    { rs: 5, suf: "aug", fam: "altered", ext: "triad", f: [N, 0, -1, -2, -2, N], tags: ["jazz", "altered", "compact"], exp: [0, 4, 8] },
    { rs: 5, suf: "dim7", fam: "altered", ext: "7", f: [N, 0, 1, -1, 1, N], fg: [N, 2, 3, 1, 4, N], tags: ["jazz", "bossa", "gospel", "altered", "compact"], exp: [0, 3, 6, 9], n: { 6: "\u266D5", 9: "\u266D\u266D7" } },
    { rs: 5, suf: "m7\u266D5", fam: "altered", ext: "7", f: [N, 0, 1, 0, 1, N], fg: [N, 1, 3, 2, 4, N], tags: ["jazz", "bossa", "compact"], exp: [0, 3, 6, 10], n: { 6: "\u266D5" } },
    { rs: 5, suf: "7\u266F9", fam: "dominant", ext: "9", f: [N, 0, -1, 0, 1, N], tags: ["funk", "rock", "blues", "altered", "compact"], exp: [0, 3, 4, 10], n: { 3: "\u266F9" }, note: 'Same "Hendrix chord" shape, one string group over.' },
    { rs: 5, suf: "7\u266D9", fam: "dominant", ext: "9", f: [N, 0, -1, 0, -1, N], tags: ["jazz", "bossa", "altered", "compact"], exp: [0, 1, 4, 10], n: { 1: "\u266D9" } },
    // ---------- root on the 4th string (D) ----------
    { rs: 4, suf: "", fam: "major", ext: "triad", f: [N, N, 0, 2, 3, 2], fg: [N, N, 1, 2, 4, 3], tags: ["rock", "pop", "compact"], exp: [0, 4, 7] },
    { rs: 4, suf: "m", fam: "minor", ext: "triad", f: [N, N, 0, 2, 3, 1], fg: [N, N, 1, 3, 4, 2], tags: ["rock", "pop", "compact"], exp: [0, 3, 7] },
    { rs: 4, suf: "7", fam: "dominant", ext: "7", f: [N, N, 0, 2, 1, 2], fg: [N, N, 1, 3, 2, 4], tags: ["blues", "funk", "rock", "compact"], exp: [0, 4, 7, 10] },
    { rs: 4, suf: "maj7", fam: "major", ext: "7", f: [N, N, 0, 2, 2, 2], fg: [N, N, 1, 2, 2, 2], tags: ["jazz", "bossa", "pop", "compact"], exp: [0, 4, 7, 11] },
    { rs: 4, suf: "m7", fam: "minor", ext: "7", f: [N, N, 0, 2, 1, 1], fg: [N, N, 1, 3, 2, 2], tags: ["soul", "funk", "jazz", "bossa", "compact"], exp: [0, 3, 7, 10] },
    { rs: 4, suf: "9", fam: "dominant", ext: "9", f: [N, N, 0, -1, 1, 0], tags: ["funk", "soul", "jazz", "compact"], exp: [0, 2, 4, 10], n: { 2: "9" } },
    { rs: 4, suf: "maj9", fam: "major", ext: "9", f: [N, N, 0, -1, 2, 0], tags: ["jazz", "bossa", "soul", "compact"], exp: [0, 2, 4, 11], n: { 2: "9" } },
    { rs: 4, suf: "m9", fam: "minor", ext: "9", f: [N, N, 0, -2, 1, 0], tags: ["soul", "jazz", "bossa", "compact"], exp: [0, 2, 3, 10], n: { 2: "9" } },
    { rs: 4, suf: "7sus4", fam: "sus", ext: "7", f: [N, N, 0, 2, 1, 3], tags: ["funk", "soul", "sus", "compact"], exp: [0, 5, 7, 10], n: { 5: "4" } },
    { rs: 4, suf: "aug", fam: "altered", ext: "triad", f: [N, N, 0, 3, 3, 2], tags: ["jazz", "altered", "compact"], exp: [0, 4, 8] },
    { rs: 4, suf: "dim7", fam: "altered", ext: "7", f: [N, N, 0, 1, 0, 1], tags: ["jazz", "bossa", "gospel", "altered", "compact"], exp: [0, 3, 6, 9], n: { 6: "\u266D5", 9: "\u266D\u266D7" } },
    { rs: 4, suf: "m7\u266D5", fam: "altered", ext: "7", f: [N, N, 0, 1, 1, 1], tags: ["jazz", "bossa", "compact"], exp: [0, 3, 6, 10], n: { 6: "\u266D5" } },
    { rs: 4, suf: "7\u266F9", fam: "dominant", ext: "9", f: [N, N, 0, -1, 1, 1], tags: ["funk", "rock", "altered", "compact"], exp: [0, 3, 4, 10], n: { 3: "\u266F9" } },
    // ---------- root on the 3rd string (G): small triads and shells up top ----------
    { rs: 3, suf: "", v: "triad", fam: "major", ext: "triad", f: [N, N, N, 0, 0, -2], tags: ["pop", "soul", "funk", "compact"], exp: [0, 4, 7], note: "Tight, high triad for funk and soul comping." },
    { rs: 3, suf: "m", v: "triad", fam: "minor", ext: "triad", f: [N, N, N, 0, -1, -2], tags: ["pop", "soul", "funk", "compact"], exp: [0, 3, 7] },
    { rs: 3, suf: "aug", v: "triad", fam: "altered", ext: "triad", f: [N, N, N, 0, 0, -1], tags: ["jazz", "altered", "compact"], exp: [0, 4, 8] },
    { rs: 3, suf: "dim", v: "triad", fam: "altered", ext: "triad", f: [N, N, N, 0, -1, -3], tags: ["jazz", "altered", "compact"], exp: [0, 3, 6], n: { 6: "\u266D5" } },
    { rs: 3, suf: "7", v: "shell", fam: "dominant", ext: "7", f: [N, N, N, 0, 0, 1], tags: ["jazz", "bossa", "funk", "shell", "compact"], exp: [0, 4, 10] },
    { rs: 3, suf: "maj7", v: "shell", fam: "major", ext: "7", f: [N, N, N, 0, 0, 2], tags: ["jazz", "bossa", "shell", "compact"], exp: [0, 4, 11] },
    { rs: 3, suf: "m7", v: "shell", fam: "minor", ext: "7", f: [N, N, N, 0, -1, 1], tags: ["jazz", "bossa", "soul", "shell", "compact"], exp: [0, 3, 10] },
    // ---------- more common funk / jazz / bossa voicings ----------
    { rs: 6, suf: "6", fam: "major", ext: "6", f: [0, 2, 2, 1, 2, 0], tags: ["jazz", "bossa", "pop", "barre"], exp: [0, 4, 7, 9], n: { 9: "6" } },
    { rs: 6, suf: "m6", fam: "minor", ext: "6", f: [0, 2, 2, 0, 2, 0], tags: ["bossa", "jazz", "barre"], exp: [0, 3, 7, 9], n: { 9: "6" }, note: "The bossa nova minor tonic." },
    { rs: 6, suf: "sus4", fam: "sus", ext: "triad", f: [0, 2, 2, 2, 0, 0], fg: [1, 2, 3, 4, 1, 1], tags: ["rock", "pop", "sus", "barre"], exp: [0, 5, 7], n: { 5: "4" } },
    { rs: 6, suf: "sus2", fam: "sus", ext: "triad", f: [0, 2, 4, 4, 0, 0], tags: ["rock", "pop", "sus", "barre"], exp: [0, 2, 7], n: { 2: "2" } },
    { rs: 6, suf: "m(maj7)", fam: "minor", ext: "7", f: [0, 2, 1, 0, 0, 0], fg: [1, 3, 2, 1, 1, 1], tags: ["jazz", "bossa", "barre"], exp: [0, 3, 7, 11], note: "Dark minor-major colour." },
    { rs: 6, suf: "maj7", v: "drop 3", fam: "major", ext: "7", f: [0, N, 1, 1, 0, N], fg: [1, N, 3, 4, 2, N], tags: ["jazz", "bossa", "compact"], exp: [0, 4, 7, 11] },
    { rs: 6, suf: "7", v: "drop 3", fam: "dominant", ext: "7", f: [0, N, 0, 1, 0, N], fg: [1, N, 2, 4, 3, N], tags: ["jazz", "bossa", "funk", "compact"], exp: [0, 4, 7, 10] },
    { rs: 6, suf: "m7", v: "drop 3", fam: "minor", ext: "7", f: [0, N, 0, 0, 0, N], fg: [1, N, 2, 3, 4, N], tags: ["jazz", "bossa", "soul", "compact"], exp: [0, 3, 7, 10] },
    { rs: 6, suf: "7\u266D9", fam: "dominant", ext: "9", f: [0, -1, 0, -2, N, N], tags: ["jazz", "bossa", "altered", "compact"], exp: [0, 1, 4, 10], n: { 1: "\u266D9" } },
    { rs: 5, suf: "6", fam: "major", ext: "6", f: [N, 0, 2, 2, 2, 2], fg: [N, 1, 3, 3, 3, 3], tags: ["jazz", "bossa", "pop", "barre"], exp: [0, 4, 7, 9], n: { 9: "6" } },
    { rs: 5, suf: "m6", fam: "minor", ext: "6", f: [N, 0, 2, 2, 1, 2], tags: ["bossa", "jazz", "barre"], exp: [0, 3, 7, 9], n: { 9: "6" } },
    { rs: 5, suf: "6/9", fam: "major", ext: "6", f: [N, 0, -1, -1, 0, 0], tags: ["jazz", "bossa", "soul", "compact"], exp: [0, 2, 4, 7, 9], n: { 2: "9", 9: "6" }, note: "Classic final chord in jazz and bossa." },
    { rs: 5, suf: "sus4", fam: "sus", ext: "triad", f: [N, 0, 2, 2, 3, 0], fg: [N, 1, 2, 3, 4, 1], tags: ["rock", "pop", "sus", "barre"], exp: [0, 5, 7], n: { 5: "4" } },
    { rs: 5, suf: "sus2", fam: "sus", ext: "triad", f: [N, 0, 2, 2, 0, 0], fg: [N, 1, 3, 4, 1, 1], tags: ["rock", "pop", "sus", "barre"], exp: [0, 2, 7], n: { 2: "2" } },
    { rs: 5, suf: "9sus4", fam: "sus", ext: "9", f: [N, 0, 0, 0, 0, N], fg: [N, 1, 1, 1, 1, N], tags: ["funk", "soul", "sus", "compact"], exp: [0, 2, 5, 10], n: { 2: "9", 5: "4" }, note: "The x-3-3-3-3-x funk shape." },
    { rs: 5, suf: "maj7\u266F11", fam: "major", ext: "7", f: [N, 0, -1, 1, N, -1], tags: ["jazz", "bossa", "compact"], exp: [0, 4, 6, 11], n: { 6: "\u266F11" }, note: "Lydian colour on a major chord." },
    { rs: 5, suf: "7\u266F11", fam: "dominant", ext: "7", f: [N, 0, -1, 0, N, -1], tags: ["jazz", "bossa", "compact"], exp: [0, 4, 6, 10], n: { 6: "\u266F11" } },
    { rs: 5, suf: "13\u266D9", fam: "dominant", ext: "13", f: [N, 0, -1, 0, -1, 2], tags: ["jazz", "bossa", "altered", "compact"], exp: [0, 1, 4, 9, 10], n: { 1: "\u266D9", 9: "13" } },
    { rs: 5, suf: "m(maj7)", fam: "minor", ext: "7", f: [N, 0, 2, 1, 1, N], tags: ["jazz", "bossa", "compact"], exp: [0, 3, 7, 11] },
    { rs: 5, suf: "maj7", v: "drop 3", fam: "major", ext: "7", f: [N, 0, 2, 1, 2, N], fg: [N, 1, 3, 2, 4, N], tags: ["jazz", "bossa", "compact"], exp: [0, 4, 7, 11] },
    { rs: 5, suf: "7", v: "drop 3", fam: "dominant", ext: "7", f: [N, 0, 2, 0, 2, N], fg: [N, 1, 3, 1, 4, N], tags: ["jazz", "bossa", "funk", "compact"], exp: [0, 4, 7, 10] },
    { rs: 5, suf: "m7", v: "drop 3", fam: "minor", ext: "7", f: [N, 0, 2, 0, 1, N], fg: [N, 1, 3, 1, 2, N], tags: ["jazz", "bossa", "soul", "compact"], exp: [0, 3, 7, 10] },
    { rs: 4, suf: "sus2", fam: "sus", ext: "triad", f: [N, N, 0, 2, 3, 0], fg: [N, N, 1, 2, 4, 1], tags: ["rock", "pop", "sus", "compact"], exp: [0, 2, 7], n: { 2: "2" } },
    { rs: 4, suf: "sus4", fam: "sus", ext: "triad", f: [N, N, 0, 2, 3, 3], fg: [N, N, 1, 2, 3, 4], tags: ["rock", "pop", "sus", "compact"], exp: [0, 5, 7], n: { 5: "4" } },
    { rs: 4, suf: "6", fam: "major", ext: "6", f: [N, N, 0, 2, 0, 2], tags: ["jazz", "bossa", "pop", "compact"], exp: [0, 4, 7, 9], n: { 9: "6" } },
    { rs: 4, suf: "m6", fam: "minor", ext: "6", f: [N, N, 0, 2, 0, 1], tags: ["bossa", "jazz", "compact"], exp: [0, 3, 7, 9], n: { 9: "6" } },
    { rs: 4, suf: "m11", fam: "minor", ext: "11", f: [N, N, 0, 0, 1, 1], tags: ["soul", "funk", "jazz", "compact"], exp: [0, 3, 5, 10], n: { 5: "11" } },
    { rs: 4, suf: "dim", fam: "altered", ext: "triad", f: [N, N, 0, 1, 3, 1], tags: ["jazz", "altered", "compact"], exp: [0, 3, 6], n: { 6: "\u266D5" } },
    // top four strings, root on the high e: the funk and soul stabs
    { rs: 1, suf: "", v: "triad", fam: "major", ext: "triad", f: [N, N, N, 1, 0, 0], tags: ["funk", "soul", "pop", "compact"], exp: [0, 4, 7] },
    { rs: 1, suf: "m", v: "triad", fam: "minor", ext: "triad", f: [N, N, N, 0, 0, 0], tags: ["funk", "soul", "pop", "compact"], exp: [0, 3, 7] },
    { rs: 1, suf: "7", v: "top 4", fam: "dominant", ext: "7", f: [N, N, 0, 1, 0, 0], tags: ["funk", "blues", "soul", "compact"], exp: [0, 4, 7, 10], note: "Tight top-string stab." },
    { rs: 1, suf: "m7", v: "top 4", fam: "minor", ext: "7", f: [N, N, 0, 0, 0, 0], tags: ["funk", "soul", "jazz", "compact"], exp: [0, 3, 7, 10], note: "Four-string barre, a funk staple." },
    { rs: 1, suf: "maj7", v: "top 4", fam: "major", ext: "7", f: [N, N, 1, 1, 0, 0], tags: ["soul", "jazz", "pop", "compact"], exp: [0, 4, 7, 11] },
    { rs: 1, suf: "m7\u266D5", v: "top 4", fam: "altered", ext: "7", f: [N, N, 0, 0, -1, 0], tags: ["jazz", "compact"], exp: [0, 3, 6, 10], n: { 6: "\u266D5" } },
    // power chords: root and 5th (plus the octave), no 3rd
    { rs: 6, suf: "5", fam: "power", ext: "triad", f: [0, 2, 2, N, N, N], fg: [1, 3, 4, N, N, N], tags: ["rock", "power", "compact"], exp: [0, 7], note: "Root, 5th and octave: the rock rhythm chord." },
    { rs: 5, suf: "5", fam: "power", ext: "triad", f: [N, 0, 2, 2, N, N], fg: [N, 1, 3, 4, N, N], tags: ["rock", "power", "compact"], exp: [0, 7] }
  ];

  // src/lib/chordKit/openShapes.ts
  var N2 = null;
  var OPEN_SHAPES = [
    // ---------- stage 1: the first eight chords ----------
    { rs: 6, suf: "m", fam: "minor", ext: "triad", at: 0, stage: 1, f: [0, 2, 2, 0, 0, 0], fg: [0, 2, 3, 0, 0, 0], tags: ["open", "pop", "rock"], exp: [0, 3, 7], note: "Usually the very first chord: two fingers." },
    { rs: 5, suf: "m", fam: "minor", ext: "triad", at: 0, stage: 1, f: [N2, 0, 2, 2, 1, 0], fg: [N2, 0, 2, 3, 1, 0], tags: ["open", "pop", "rock"], exp: [0, 3, 7] },
    { rs: 5, suf: "", fam: "major", ext: "triad", at: 3, stage: 1, f: [N2, 0, -1, -3, -2, -3], fg: [N2, 3, 2, 0, 1, 0], tags: ["open", "pop", "rock"], exp: [0, 4, 7] },
    { rs: 4, suf: "", fam: "major", ext: "triad", at: 0, stage: 1, f: [N2, N2, 0, 2, 3, 2], fg: [N2, N2, 0, 1, 3, 2], tags: ["open", "pop", "rock"], exp: [0, 4, 7] },
    { rs: 6, suf: "", fam: "major", ext: "triad", at: 3, stage: 1, f: [0, -1, -3, -3, -3, 0], fg: [2, 1, 0, 0, 0, 3], tags: ["open", "pop", "rock"], exp: [0, 4, 7] },
    { rs: 6, suf: "", fam: "major", ext: "triad", at: 0, stage: 1, f: [0, 2, 2, 1, 0, 0], fg: [0, 2, 3, 1, 0, 0], tags: ["open", "pop", "rock"], exp: [0, 4, 7] },
    { rs: 5, suf: "", fam: "major", ext: "triad", at: 0, stage: 1, f: [N2, 0, 2, 2, 2, 0], fg: [N2, 0, 1, 2, 3, 0], tags: ["open", "pop", "rock"], exp: [0, 4, 7] },
    { rs: 4, suf: "m", fam: "minor", ext: "triad", at: 0, stage: 1, f: [N2, N2, 0, 2, 3, 1], fg: [N2, N2, 0, 2, 3, 1], tags: ["open", "pop", "rock"], exp: [0, 3, 7] },
    // ---------- stage 2: more open chords ----------
    { rs: 4, suf: "maj7", fam: "major", ext: "7", at: 3, stage: 2, f: [N2, N2, 0, -1, -2, -3], fg: [N2, N2, 3, 2, 1, 0], tags: ["open", "pop"], exp: [0, 4, 7, 11], note: "The easy F: no barre needed." },
    { rs: 5, suf: "7", fam: "dominant", ext: "7", at: 2, stage: 2, f: [N2, 0, -1, 0, -2, 0], fg: [N2, 2, 1, 3, 0, 4], tags: ["open", "blues", "rock"], exp: [0, 4, 7, 10], note: "The V7 that pulls back to E minor." },
    { rs: 6, suf: "7", fam: "dominant", ext: "7", at: 0, stage: 2, f: [0, 2, 0, 1, 0, 0], fg: [0, 2, 0, 1, 0, 0], tags: ["open", "blues", "rock"], exp: [0, 4, 7, 10] },
    { rs: 5, suf: "7", fam: "dominant", ext: "7", at: 0, stage: 2, f: [N2, 0, 2, 0, 2, 0], fg: [N2, 0, 2, 0, 3, 0], tags: ["open", "blues", "rock"], exp: [0, 4, 7, 10] },
    { rs: 4, suf: "7", fam: "dominant", ext: "7", at: 0, stage: 2, f: [N2, N2, 0, 2, 1, 2], fg: [N2, N2, 0, 2, 1, 3], tags: ["open", "blues", "rock"], exp: [0, 4, 7, 10] },
    { rs: 5, suf: "7", fam: "dominant", ext: "7", at: 3, stage: 2, f: [N2, 0, -1, 0, -2, -3], fg: [N2, 3, 2, 4, 1, 0], tags: ["open", "blues"], exp: [0, 4, 10] },
    { rs: 6, suf: "7", fam: "dominant", ext: "7", at: 3, stage: 2, f: [0, -1, -3, -3, -3, -2], fg: [3, 2, 0, 0, 0, 1], tags: ["open", "blues"], exp: [0, 4, 7, 10] },
    { rs: 6, suf: "m7", fam: "minor", ext: "7", at: 0, stage: 2, f: [0, 2, 2, 0, 3, 0], fg: [0, 1, 2, 0, 3, 0], tags: ["open", "pop"], exp: [0, 3, 7, 10] },
    { rs: 5, suf: "m7", fam: "minor", ext: "7", at: 0, stage: 2, f: [N2, 0, 2, 0, 1, 0], fg: [N2, 0, 2, 0, 1, 0], tags: ["open", "pop"], exp: [0, 3, 7, 10] },
    { rs: 5, suf: "add9", fam: "major", ext: "9", at: 3, stage: 2, f: [N2, 0, -1, -3, 0, 0], fg: [N2, 2, 1, 0, 3, 4], tags: ["open", "pop"], exp: [0, 2, 4, 7], n: { 2: "9" } },
    { rs: 5, suf: "sus2", fam: "sus", ext: "triad", at: 0, stage: 2, f: [N2, 0, 2, 2, 0, 0], fg: [N2, 0, 1, 2, 0, 0], tags: ["open", "pop", "sus"], exp: [0, 2, 7], n: { 2: "2" } },
    { rs: 4, suf: "sus2", fam: "sus", ext: "triad", at: 0, stage: 2, f: [N2, N2, 0, 2, 3, 0], fg: [N2, N2, 0, 1, 3, 0], tags: ["open", "pop", "sus"], exp: [0, 2, 7], n: { 2: "2" } },
    { rs: 4, suf: "sus4", fam: "sus", ext: "triad", at: 0, stage: 2, f: [N2, N2, 0, 2, 3, 3], fg: [N2, N2, 0, 1, 3, 4], tags: ["open", "pop", "sus"], exp: [0, 5, 7], n: { 5: "4" } },
    { rs: 6, suf: "sus4", fam: "sus", ext: "triad", at: 0, stage: 2, f: [0, 2, 2, 2, 0, 0], fg: [0, 2, 3, 4, 0, 0], tags: ["open", "pop", "sus"], exp: [0, 5, 7], n: { 5: "4" } },
    // ---------- not in the course: open voicings that keep notes ringing between chords ----------
    { rs: 5, suf: "maj7", fam: "major", ext: "7", at: 3, f: [N2, 0, -1, -3, -3, -3], fg: [N2, 3, 2, 0, 0, 0], tags: ["open", "pop"], exp: [0, 4, 7, 11], note: "C with the top three strings left open." },
    { rs: 6, suf: "maj7", fam: "major", ext: "7", at: 3, f: [0, -1, -3, -3, -3, -1], fg: [3, 2, 0, 0, 0, 1], tags: ["open", "pop"], exp: [0, 4, 7, 11] },
    { rs: 5, suf: "maj7", fam: "major", ext: "7", at: 0, f: [N2, 0, 2, 1, 2, 0], fg: [N2, 0, 2, 1, 3, 0], tags: ["open", "pop"], exp: [0, 4, 7, 11] },
    { rs: 4, suf: "maj7", fam: "major", ext: "7", at: 0, f: [N2, N2, 0, 2, 2, 2], fg: [N2, N2, 0, 1, 1, 1], tags: ["open", "pop"], exp: [0, 4, 7, 11] },
    { rs: 4, suf: "m7", fam: "minor", ext: "7", at: 0, f: [N2, N2, 0, 2, 1, 1], fg: [N2, N2, 0, 2, 1, 1], tags: ["open", "pop"], exp: [0, 3, 7, 10] },
    { rs: 5, suf: "m7", fam: "minor", ext: "7", at: 2, f: [N2, 0, -2, 0, -2, 0], fg: [N2, 1, 0, 2, 0, 3], tags: ["open", "pop"], exp: [0, 3, 7, 10] },
    { rs: 6, suf: "m(add9)", fam: "minor", ext: "9", at: 0, f: [0, 2, 2, 0, 0, 2], fg: [0, 2, 3, 0, 0, 4], tags: ["open", "pop"], exp: [0, 2, 3, 7], n: { 2: "9" } }
  ];

  // src/lib/chordKit/shapeTools.ts
  function shapeDifficulty(sh) {
    const f = sh.f;
    const fretted = f.filter((v) => v !== null);
    const mn = Math.min(...fretted);
    const mx = Math.max(...fretted);
    const span = mx - mn;
    const atMin = f.filter((v) => v === mn).length;
    const barre = atMin >= 3 && span >= 1;
    const first = f.findIndex((v) => v !== null);
    const last = f.length - 1 - [...f].reverse().findIndex((v) => v !== null);
    const gap = f.slice(first, last + 1).some((v) => v === null);
    const score = span + (barre ? 1.5 : 0) + (gap ? 0.5 : 0) + (new Set(fretted).size >= 4 ? 0.5 : 0);
    return score <= 1.5 ? "easy" : score <= 3 ? "medium" : "hard";
  }
  function modesFitting(exp) {
    return MODE_LIST.filter((m) => exp.every((v) => m.rel.has(v))).map((m) => m.name);
  }
  var RICH_SHAPES = SHAPES.map((s2, id) => ({ ...s2, id, diff: shapeDifficulty(s2), fit: modesFitting(s2.exp) }));
  var OPEN_RICH = OPEN_SHAPES.map((s2, i) => ({ ...s2, id: 1e3 + i, diff: "easy", fit: modesFitting(s2.exp) }));
  var ALL_SHAPES = [...RICH_SHAPES, ...OPEN_RICH];
  var OPEN_PITCH = [0, 5, 10, 15, 19, 24];
  var OPEN_NOTE = [4, 9, 2, 7, 11, 4];
  var OPEN_MIDI = [40, 45, 50, 55, 59, 64];
  var ROOT_INDEX = { 6: 0, 5: 1, 4: 2, 3: 3, 1: 5 };
  function rootFretFor(sh, rootPc2) {
    if (sh.at !== void 0) return sh.at;
    const ri = ROOT_INDEX[sh.rs];
    let r = (rootPc2 - OPEN_NOTE[ri] + 12) % 12;
    const minOff = Math.min(...sh.f.filter((v) => v !== null));
    while (r + minOff < 1) r += 12;
    return r;
  }
  var openRootPc = (sh) => sh.at === void 0 ? null : (OPEN_NOTE[ROOT_INDEX[sh.rs]] + sh.at) % 12;
  var fitsRoot = (sh, rootPc2) => sh.at === void 0 || openRootPc(sh) === rootPc2;
  function shapeSemitones(sh) {
    const ri = ROOT_INDEX[sh.rs];
    return sh.f.map((v, i) => v === null ? null : ((OPEN_PITCH[i] + v - OPEN_PITCH[ri]) % 12 + 12) % 12);
  }
  function shapeFingers(sh, rootFret) {
    const fg = sh.fg;
    if (!fg) return null;
    const abs = sh.f.map((v) => v === null ? null : rootFret + v);
    const nut = sh.at === void 0 && abs.some((a, i) => a === 0 && fg[i] === 1);
    return fg.map((g, i) => {
      const a = abs[i];
      if (a === null || g === null) return null;
      if (a === 0) return 0;
      return nut ? g - 1 : g;
    });
  }

  // src/features/instruments/click/click.ts
  var BEAT_TONES = ["normal", "high", "bell", "silent"];
  var CLICK_SOUNDS = ["click", "wood", "hat"];
  var SUBDIVISIONS = [1, 2, 3, 4];
  var MIN_BAR_BEATS = 2;
  var MAX_BAR_BEATS = 7;
  var MAX_PLAY_BARS = 8;
  var MAX_REST_BARS = 4;
  var DEFAULT_CLICK_STYLE = { beats: ["high", "normal", "normal", "normal"], subdivision: 1, sound: "click", playBars: 3, restBars: 0 };
  var CLICK_MIN_BPM = 30;
  var CLICK_MAX_BPM = 260;
  var num = (v, lo, hi, fb) => typeof v === "number" && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fb;
  var oneOf = (all6, v, fb) => all6.includes(v) ? v : fb;
  function clampClickStyle(s2) {
    const d = DEFAULT_CLICK_STYLE;
    const ok = Array.isArray(s2?.beats) && s2.beats.length >= MIN_BAR_BEATS && s2.beats.length <= MAX_BAR_BEATS;
    return {
      beats: ok ? s2.beats.map((b) => oneOf(BEAT_TONES, b, "normal")) : [...d.beats],
      subdivision: oneOf(SUBDIVISIONS, s2?.subdivision, d.subdivision),
      sound: oneOf(CLICK_SOUNDS, s2?.sound, d.sound),
      playBars: Math.round(num(s2?.playBars, 1, MAX_PLAY_BARS, d.playBars)),
      restBars: Math.round(num(s2?.restBars, 0, MAX_REST_BARS, d.restBars))
    };
  }
  var resizeBeats = (beats, n) => Array.from({ length: n }, (_, i) => beats[i] ?? "normal");
  var nextTone = (t2) => BEAT_TONES[(BEAT_TONES.indexOf(t2) + 1) % BEAT_TONES.length];
  function clickOffsets(subdivision, swing = 0) {
    return Array.from({ length: subdivision }, (_, i) => i / subdivision + (subdivision !== 3 && i > 0 && i / subdivision === 0.5 ? swing / 6 : 0));
  }
  function restsAt(style, index7) {
    if (!style.restBars) return false;
    return beatOf(Math.floor(index7 / style.beats.length), style.playBars + style.restBars) >= style.playBars;
  }
  var toneAt = (style, index7) => restsAt(style, index7) ? "silent" : style.beats[beatOf(index7, style.beats.length)];
  var beatOf = (index7, beatsPerBar) => (index7 % beatsPerBar + beatsPerBar) % beatsPerBar;
  function tapTempo(taps) {
    const recent = [];
    for (let i = taps.length - 1; i >= 0; i--) {
      if (recent.length && recent[0] - taps[i] > 2) break;
      recent.unshift(taps[i]);
      if (recent.length === 5) break;
    }
    if (recent.length < 2) return null;
    const gap = (recent[recent.length - 1] - recent[0]) / (recent.length - 1);
    return Math.round(Math.min(CLICK_MAX_BPM, Math.max(CLICK_MIN_BPM, 60 / gap)));
  }
  function clickAt(ctx, out, t2, accent) {
    const osc = ctx.createOscillator();
    const env2 = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = accent ? 1760 : 1175;
    env2.gain.setValueAtTime(accent ? 0.5 : 0.3, t2);
    env2.gain.exponentialRampToValueAtTime(1e-3, t2 + 0.035);
    osc.connect(env2).connect(out);
    osc.start(t2);
    osc.stop(t2 + 0.045);
  }
  var noises = /* @__PURE__ */ new WeakMap();
  function noiseOf(ctx) {
    let buf = noises.get(ctx);
    if (!buf) {
      buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.1), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noises.set(ctx, buf);
    }
    return buf;
  }
  function ping(ctx, out, t2, type, hz, peak, decay) {
    const osc = ctx.createOscillator();
    const env2 = ctx.createGain();
    osc.type = type;
    osc.frequency.value = hz;
    env2.gain.setValueAtTime(peak, t2);
    env2.gain.exponentialRampToValueAtTime(1e-3, t2 + decay);
    osc.connect(env2).connect(out);
    osc.start(t2);
    osc.stop(t2 + decay + 0.01);
  }
  function toneClickAt(ctx, out, t2, tone2, sound) {
    if (tone2 === "bell") {
      ping(ctx, out, t2, "sine", 2093, 0.55, 0.4);
      ping(ctx, out, t2, "sine", 5650, 0.18, 0.18);
      return;
    }
    if (sound === "hat") {
      const src = ctx.createBufferSource();
      const hp = ctx.createBiquadFilter();
      const env2 = ctx.createGain();
      const decay = tone2 === "high" ? 0.09 : 0.04;
      src.buffer = noiseOf(ctx);
      hp.type = "highpass";
      hp.frequency.value = tone2 === "high" ? 5e3 : 8e3;
      env2.gain.setValueAtTime(tone2 === "high" ? 0.8 : tone2 === "normal" ? 0.5 : 0.2, t2);
      env2.gain.exponentialRampToValueAtTime(1e-3, t2 + decay);
      src.connect(hp).connect(env2).connect(out);
      src.start(t2, 0, decay);
      return;
    }
    if (sound === "wood") return ping(ctx, out, t2, "sine", tone2 === "high" ? 1250 : tone2 === "normal" ? 830 : 700, tone2 === "high" ? 1 : tone2 === "normal" ? 0.7 : 0.28, 0.06);
    if (tone2 === "between") return ping(ctx, out, t2, "square", 880, 0.1, 0.025);
    clickAt(ctx, out, t2, tone2 === "high");
  }

  // src/features/instruments/sequencer/pattern.ts
  var DRUM_PRESETS = [
    { id: "rock", name: "Rock", rows: ["X...x...X...x...", "....X.......X...", "................", "x.x.x.x.x.x.x.x.", "................", "................"] },
    { id: "four", name: "Four on the floor", rows: ["X...X...X...X...", "................", "....x.......x...", "..x...x...x...x.", "..x...x...x...x.", "................"] },
    { id: "hiphop", name: "Hip-hop", rows: ["X.....x...x.....", "....X.......X...", "................", "x.x.x.x.x.x.x.xx", "..............x.", "..............x."] },
    { id: "shuffle", name: "Eighth groove", rows: ["X..x..x...x.x...", "....X.......X...", "................", "xxxxxxxxxxxxxxxx", "................", "................"] },
    { id: "halftime", name: "Half-time", rows: ["X.........x.....", "........X.......", "................", "x.x.x.x.x.x.x.x.", "..............x.", "................"] },
    { id: "empty", name: "Empty", rows: ["................", "................", "................", "................", "................", "................"] }
  ];
  var REST = "............";
  var DRUM_PRESETS_3 = [
    { id: "waltz-3", name: "Waltz", rows: ["X...........", "....x...x...", REST, "x...x...x...", REST, REST] },
    { id: "rock-3", name: "Rock", rows: ["X.....x.....", "........X...", REST, "x.x.x.x.x.x.", REST, REST] },
    { id: "backbeat-3", name: "Snare on 2", rows: ["X.......x...", "....X.......", REST, "x.x.x.x.x.x.", REST, REST] },
    { id: "empty-3", name: "Empty", rows: [REST, REST, REST, REST, REST, REST] }
  ];
  var BASS_PRESETS_3 = [
    { id: "root-3", name: "Root pulse", rows: ["x.x.x.x.x.x.", REST, REST, REST, REST, REST, REST, REST] },
    { id: "waltz-3", name: "Root on 1", rows: ["X...........", REST, REST, REST, REST, REST, REST, REST] },
    { id: "walk-3", name: "Walk", rows: ["x...........", "....x.......", REST, "........x...", REST, REST, REST, REST] },
    { id: "empty-3", name: "Empty", rows: [REST, REST, REST, REST, REST, REST, REST, REST] }
  ];
  var BASS_PRESETS = [
    { id: "root", name: "Root pulse", rows: ["x.x.x.x.x.x.x.x.", "................", "................", "................", "................", "................", "................", "................"] },
    { id: "walk", name: "Walk", rows: ["x...............", "........x.......", "....x...........", "............x...", "................", "................", "................", "................"] },
    { id: "octave", name: "Octaves", rows: ["x...x...x...x...", "................", "................", "................", "................", "..x...x...x...x.", "................", "................"] },
    { id: "offbeat", name: "Offbeat", rows: ["..x...x...x...x.", "................", "................", "................", "................", "................", "................", "................"] },
    { id: "syncop", name: "Syncopated", rows: ["x..x....x.......", "................", "...........x....", "......x.........", "..............x.", "................", "................", "................"] },
    { id: "empty", name: "Empty", rows: ["................", "................", "................", "................", "................", "................", "................", "................"] }
  ];

  // src/features/instruments/sequencer/sequencer.ts
  var env = (ctx, out, t2, peak, decay) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(peak, t2);
    g.gain.exponentialRampToValueAtTime(5e-4, t2 + decay);
    g.connect(out);
    return g;
  };
  var noiseSrc = (ctx, buf, t2, dur) => {
    const s2 = ctx.createBufferSource();
    s2.buffer = buf;
    s2.start(t2, Math.random() * 0.2, dur);
    return s2;
  };
  var filt = (ctx, type, f, q = 0.7) => {
    const b = ctx.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    return b;
  };
  var tone = (ctx, type, f0, f1, t2, dur, to) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t2);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t2 + dur * 0.5);
    o.connect(to);
    o.start(t2);
    o.stop(t2 + dur + 0.02);
  };
  var DRUMS = {
    id: "drums",
    name: "Drum machine",
    lanes: [
      { id: "kick", label: "Kick" },
      { id: "snare", label: "Snare" },
      { id: "clap", label: "Clap" },
      { id: "hat", label: "Hat" },
      { id: "open", label: "Open hat" },
      { id: "tom", label: "Tom" }
    ],
    presets: DRUM_PRESETS,
    presets3: DRUM_PRESETS_3,
    trigger(ctx, out, lane, t2, v, noise) {
      switch (lane) {
        case 0: {
          tone(ctx, "sine", 160, 42, t2, 0.38, env(ctx, out, t2, 1 * v, 0.4));
          break;
        }
        case 1: {
          const g = env(ctx, out, t2, 0.7 * v, 0.2);
          const hp = filt(ctx, "highpass", 1200);
          noiseSrc(ctx, noise, t2, 0.25).connect(hp);
          hp.connect(g);
          tone(ctx, "triangle", 220, 160, t2, 0.12, env(ctx, out, t2, 0.5 * v, 0.12));
          break;
        }
        case 2: {
          for (const d of [0, 0.011, 0.024]) {
            const g = env(ctx, out, t2 + d, 0.5 * v, d === 0.024 ? 0.16 : 0.02);
            const bp = filt(ctx, "bandpass", 1500, 1.2);
            noiseSrc(ctx, noise, t2 + d, 0.2).connect(bp);
            bp.connect(g);
          }
          break;
        }
        case 3:
        case 4: {
          const g = env(ctx, out, t2, 0.35 * v, lane === 3 ? 0.05 : 0.28);
          const hp = filt(ctx, "highpass", 7e3);
          noiseSrc(ctx, noise, t2, 0.35).connect(hp);
          hp.connect(g);
          break;
        }
        default:
          tone(ctx, "sine", 210, 95, t2, 0.3, env(ctx, out, t2, 0.8 * v, 0.3));
      }
    }
  };
  var BASS_SEMIS = [0, 3, 5, 7, 10, 12, 15, 17];
  var BASS_DEGREE = { 0: 0, 3: 2, 5: 3, 7: 4, 10: 6 };
  var NOTE_NAMES = ["C", "C\u266F", "D", "E\u266D", "E", "F", "F\u266F", "G", "A\u266D", "A", "B\u266D", "B"];
  var DEFAULT_KEY = DEFAULT_KEY_PC;
  var bassRootMidi = (key) => {
    const k = (Math.round(key) % 12 + 12) % 12;
    return k >= 4 ? 24 + k : 36 + k;
  };
  var bassLanes = (key) => {
    const root = bassRootMidi(key);
    return BASS_SEMIS.map((s2, i) => ({ id: `n${i}`, label: NOTE_NAMES[(root + s2) % 12] + Math.floor((root + s2) / 12 - 1), degree: BASS_DEGREE[s2 % 12] })).reverse();
  };
  var BASS = {
    id: "bass",
    name: "Bass synth",
    lanes: bassLanes(DEFAULT_KEY),
    lanesIn: bassLanes,
    presets: BASS_PRESETS.map((p) => ({ ...p, rows: [...p.rows].reverse() })),
    presets3: BASS_PRESETS_3.map((p) => ({ ...p, rows: [...p.rows].reverse() })),
    trigger(ctx, out, lane, t2, v, _noise, key) {
      const semis = BASS_SEMIS[BASS_SEMIS.length - 1 - lane];
      const f = 440 * 2 ** ((bassRootMidi(key) + semis - 69) / 12);
      const lp = filt(ctx, "lowpass", 700, 4);
      lp.frequency.setValueAtTime(1400, t2);
      lp.frequency.exponentialRampToValueAtTime(260, t2 + 0.2);
      lp.connect(env(ctx, out, t2, 0.5 * v, 0.24));
      tone(ctx, "sawtooth", f, f, t2, 0.22, lp);
    }
  };

  // src/features/instruments/sequencer/grooves.ts
  var DRUM_LANE_IDS = ["kick", "snare", "clap", "hat", "open", "tom"];
  var hits = (spec) => spec.map(([at, len, note3, vel]) => ({ at, len, note: note3, ...vel !== void 0 && { vel } }));
  var GROOVES = [
    {
      id: "pop",
      name: "Pop",
      bpm: 100,
      swing: 0,
      drums: { kick: "x.......x.x.....", snare: "....X.......X...", hat: "x.x.x.x.x.x.x.x." },
      bass: hits([[0, 6, "R"], [6, 2, "R", 0.6], [8, 6, "R"], [14, 2, "5", 0.6]])
    },
    {
      id: "rock",
      name: "Rock",
      bpm: 112,
      swing: 0,
      drums: { kick: "x.....x.x.x.....", snare: "....X.......X...", hat: "x.x.x.x.x.x.x.x." },
      bass: hits([[0, 2, "R", 0.9], [2, 2, "R", 0.6], [4, 2, "R", 0.8], [6, 2, "R", 0.6], [8, 2, "R", 0.9], [10, 2, "R", 0.6], [12, 2, "R", 0.8], [14, 2, "R", 0.6]])
    },
    {
      id: "ballad",
      name: "Ballad",
      bpm: 72,
      swing: 0,
      drums: { kick: "x.......x.......", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.x." },
      bass: hits([[0, 8, "R"], [8, 8, "5", 0.7]])
    },
    {
      id: "swing",
      name: "Swing",
      bpm: 140,
      swing: 1,
      // the ride's "spang-a-lang" on the hat, a feathered kick, the hat's foot on 2 and 4 on the clap lane, softly
      drums: { hat: "X...x.x.X...x.x.", kick: "o...o...o...o...", clap: "....o.......o..." },
      bass: hits([[0, 4, "R"], [4, 4, "3", 0.7], [8, 4, "5", 0.75], [12, 4, "A", 0.7]])
    },
    {
      id: "shuffle",
      name: "Blues shuffle",
      bpm: 96,
      swing: 1,
      drums: { kick: "x.......x.......", snare: "....X.......X...", hat: "x.x.x.x.x.x.x.x." },
      // the boogie line: R 3 5 6 ♭7 6 5 3
      bass: hits([[0, 2, "R"], [2, 2, "3", 0.6], [4, 2, "5", 0.75], [6, 2, "6", 0.6], [8, 2, "b7", 0.75], [10, 2, "6", 0.6], [12, 2, "5", 0.75], [14, 2, "3", 0.6]])
    },
    {
      id: "bossa",
      name: "Bossa nova",
      bpm: 120,
      swing: 0,
      drums: { kick: "x..x....x..x....", clap: "x..x..x...x..x..", hat: "oooooooooooooooo" },
      bass: hits([[0, 6, "R"], [6, 2, "5", 0.6], [8, 6, "5", 0.75], [14, 2, "R", 0.6]])
    },
    {
      id: "funk",
      name: "Funk",
      bpm: 98,
      swing: 0,
      drums: { kick: "x.x....x..x.....", snare: "....X..o.o..X..o", hat: "xoxoxoxoxoxoxoxo" },
      bass: hits([[0, 2, "R"], [3, 1, "R", 0.6], [6, 1, "8", 0.7], [7, 1, "R", 0.6], [10, 2, "b7", 0.7], [12, 1, "R", 0.75], [14, 1, "5", 0.6], [15, 1, "8", 0.65]])
    },
    {
      id: "reggae",
      name: "Reggae",
      bpm: 76,
      swing: 0,
      // the one drop: kick and snare together on 3, nothing on 1
      drums: { kick: "........X.......", clap: "........x.......", hat: "x.x.x.x.x.x.x.x." },
      bass: hits([[0, 4, "R"], [6, 2, "R", 0.6], [8, 2, "5", 0.75], [10, 4, "8", 0.65]])
    }
  ];
  var GROOVES_3 = [
    {
      id: "waltz",
      name: "Waltz",
      bpm: 110,
      beatsPerBar: 3,
      swing: 0,
      drums: { kick: "X...........", snare: "....x...x...", hat: "x...x...x..." },
      bass: hits([[0, 8, "R"], [8, 4, "5", 0.6]])
    },
    {
      id: "jazz-waltz",
      name: "Jazz waltz",
      bpm: 140,
      beatsPerBar: 3,
      swing: 1,
      // the ride on the hat with its skip before 3, a feathered kick on 1, the hat's foot on 2 on the clap lane
      drums: { hat: "X...x.x.x...", kick: "o...........", clap: "....o......." },
      bass: hits([[0, 4, "R"], [4, 4, "3", 0.7], [8, 4, "5", 0.7]])
    },
    {
      id: "pop-3",
      name: "Pop",
      bpm: 96,
      beatsPerBar: 3,
      swing: 0,
      drums: { kick: "x.....x.....", snare: "........X...", hat: "x.x.x.x.x.x." },
      bass: hits([[0, 6, "R"], [6, 2, "R", 0.6], [8, 4, "5", 0.7]])
    },
    {
      id: "country-waltz",
      name: "Country waltz",
      bpm: 100,
      beatsPerBar: 3,
      swing: 0,
      drums: { kick: "X...........", snare: "....x...x.o.", hat: "x...x.x.x.x." },
      bass: hits([[0, 4, "R"], [8, 2, "5", 0.7], [10, 2, "7", 0.6]])
    },
    {
      id: "blues-3",
      name: "Blues shuffle",
      bpm: 90,
      beatsPerBar: 3,
      swing: 1,
      drums: { kick: "x.....x.....", snare: "....X...X...", hat: "x.x.x.x.x.x." },
      bass: hits([[0, 2, "R"], [2, 2, "R", 0.6], [4, 2, "5"], [6, 2, "5", 0.6], [8, 2, "b7"], [10, 2, "5", 0.6]])
    }
  ];
  var groovesIn = (beatsPerBar) => beatsPerBar === 3 ? GROOVES_3 : GROOVES;

  // src/features/instruments/jam/rig.ts
  var bandMeterFor = (beats) => beats === 3 || beats === 6 ? 3 : beats === 2 || beats === 4 ? 4 : null;

  // scripts/ug-theory/metro.ts
  var METRO_MIN_BPM = 40;
  var METRO_MAX_BPM = 220;
  var LOOKAHEAD = 0.12;
  var TICK_MS = 25;
  var HIT = { X: 1, x: 0.6, o: 0.3 };
  var unit = (v, fb) => typeof v === "number" && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fb;
  function barBeatsFor(top) {
    if (top >= MIN_BAR_BEATS && top <= MAX_BAR_BEATS) return top;
    return { 8: 4, 9: 3, 10: 5, 12: 6 }[top] ?? 4;
  }
  var Metro = class {
    constructor(prefs, save = () => {
    }) {
      this.prefs = prefs;
      this.save = save;
      this.tempo = 90;
      this.ctx = null;
      this.out = null;
      this.noise = null;
      this.timer = null;
      /** beat 1 of the grid, and the click due next: beat `next` from it (below 0 in the count-in), and which of its parts */
      this.anchor = 0;
      this.next = 0;
      this.part = 0;
      /** beats scheduled and not yet heard */
      this.lit = [];
      this.taps = [];
      this.clickGain = null;
      prefs.sound = prefs.sound === "drums" ? "drums" : "click";
      prefs.click = clampClickStyle(prefs.click);
      prefs.clickVol = unit(prefs.clickVol, 1);
      prefs.clickSwing = unit(prefs.clickSwing, 0);
      prefs.drumVol = unit(prefs.drumVol, 1);
      prefs.countIn = prefs.countIn === true;
    }
    get style() {
      return this.prefs.click;
    }
    get beats() {
      return this.style.beats.length;
    }
    get playing() {
      return this.timer !== null;
    }
    get bpm() {
      return this.tempo;
    }
    get period() {
      return 60 / this.tempo;
    }
    get barSeconds() {
      return this.beats * this.period;
    }
    /** The bar the drums are written in under this many beats; null in 5 and 7, where the click plays instead. */
    get drumMeter() {
      return bandMeterFor(this.beats);
    }
    get drumming() {
      return this.prefs.sound === "drums" && this.drumMeter !== null;
    }
    get three() {
      return this.drumMeter === 3;
    }
    get grooves() {
      return groovesIn(this.three ? 3 : 4);
    }
    get named() {
      const id = this.three ? this.prefs.groove3 : this.prefs.groove;
      return this.grooves.find((g) => g.id === id) ?? this.grooves[0];
    }
    get own() {
      return (this.three ? this.prefs.custom3 : this.prefs.custom) ?? null;
    }
    /** what the drums play: the player's own pattern, else the groove */
    get pattern() {
      return this.own ?? { drums: this.named.drums, swing: this.named.swing };
    }
    get swing() {
      return this.drumming ? unit(this.pattern.swing, 0) : this.prefs.clickSwing;
    }
    /** The count-in is one click a beat, whatever plays after it. */
    get counting() {
      return this.next < 0;
    }
    offsets() {
      return this.counting ? [0] : clickOffsets(this.drumming ? 4 : this.style.subdivision, this.swing);
    }
    setBpm(bpm) {
      const to = Math.round(Math.min(METRO_MAX_BPM, Math.max(METRO_MIN_BPM, bpm)));
      if (!Number.isFinite(to) || to === this.tempo) return;
      const due = this.anchor + this.next * this.period;
      this.tempo = to;
      this.anchor = due - this.next * this.period;
    }
    /** A press in time with the others sets the tempo. True once it has. */
    tap(now = performance.now() / 1e3) {
      this.taps = [...this.taps.filter((t2) => now - t2 < 10), now].slice(-5);
      const bpm = tapTempo(this.taps);
      if (bpm) this.setBpm(bpm);
      return bpm !== null;
    }
    /** Changes the settings. What's playing takes them from the next beat, which starts a new bar when the bar itself changed. */
    set(change) {
      const beats = this.beats, drumming = this.drumming, parts = this.offsets().length;
      Object.assign(this.prefs, change);
      this.prefs.click = clampClickStyle(this.prefs.click);
      this.save();
      if (!this.playing) return;
      const newBar = this.beats !== beats || this.drumming !== drumming;
      if ((newBar || this.offsets().length !== parts) && this.part > 0) {
        this.part = 0;
        this.next++;
      }
      if (newBar) {
        const due = this.anchor + this.next * this.period;
        if (this.counting && this.beats === beats) return;
        this.countFrom(due, this.counting);
      }
    }
    /** Puts beat 1 at context time `at`, or after a count-in that begins there. */
    countFrom(at, countIn) {
      const beats = countIn && this.prefs.countIn ? this.beats : 0;
      this.anchor = at + beats * this.period;
      this.next = 0 - beats;
    }
    setStyle(change) {
      this.set({ click: { ...this.style, ...change } });
    }
    setBeats(n) {
      if (n !== this.beats) this.setStyle({ beats: resizeBeats(this.style.beats, n) });
    }
    setGroove(id) {
      this.set(this.three ? { groove3: id, custom3: null } : { groove: id, custom: null });
    }
    /** Changes the pattern that plays, which makes it the player's own. */
    edit(change) {
      const p = { drums: { ...this.pattern.drums }, swing: this.pattern.swing };
      change(p);
      this.set(this.three ? { custom3: p } : { custom: p });
    }
    /** A step goes from off to on, to an accent, to off. */
    step(lane, k) {
      this.edit((p) => {
        const row = (p.drums[lane] ?? "").padEnd((this.drumMeter ?? 4) * 4, ".").split("");
        row[k] = row[k] === "x" || row[k] === "o" ? "X" : row[k] === "X" ? "." : "x";
        p.drums[lane] = row.join("");
      });
    }
    /** Starts at context time `at` or in a moment: on beat 1, or with the count-in when it's on. */
    start(ctx, out, at = ctx.currentTime + 0.05) {
      this.stop();
      if (this.ctx !== ctx) {
        this.ctx = ctx;
        this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const d = this.noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      this.out = out;
      this.part = 0;
      this.countFrom(at, true);
      this.timer = setInterval(() => this.schedule(), TICK_MS);
      this.schedule();
    }
    stop() {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      this.lit = [];
    }
    /** The first bar line at or after context time `t`. In the count-in, that's where the first bar starts. */
    nextBar(t2) {
      return this.anchor + Math.max(this.counting ? 0 : -Infinity, Math.ceil((t2 - this.anchor) / this.barSeconds - 1e-6)) * this.barSeconds;
    }
    /** The beat that began since the last call, as heard: its place in the bar, whether its bar is a silent one, and whether it's in the count-in. */
    heard() {
      if (!this.ctx) return null;
      const now = this.ctx.currentTime - (this.ctx.outputLatency || 0);
      let last = null;
      while (this.lit.length && this.lit[0].t <= now) last = this.lit.shift();
      return last;
    }
    schedule() {
      const ctx = this.ctx, out = this.out;
      for (; ; ) {
        const offsets = this.offsets();
        if (this.part >= offsets.length) {
          this.part = 0;
          this.next++;
        }
        const t2 = this.anchor + (this.next + offsets[this.part]) * this.period;
        if (t2 >= ctx.currentTime + LOOKAHEAD) return;
        const count = this.counting, beat = (this.next % this.beats + this.beats) % this.beats;
        const rest = !count && restsAt(this.style, this.next);
        if (this.part === 0) this.lit.push({ t: t2, beat, rest, count });
        if (t2 >= ctx.currentTime - 0.05) {
          if (count) {
            toneClickAt(ctx, this.clickOut(ctx, out), t2, beat ? "normal" : "high", !this.drumming && this.style.sound === "wood" ? "click" : "wood");
          } else if (this.drumming) {
            const at = this.next % this.drumMeter * 4 + this.part;
            const { drums } = this.pattern;
            if (!rest) DRUM_LANE_IDS.forEach((lane, i) => {
              const v = HIT[drums[lane]?.[at] ?? ""];
              if (v && this.prefs.drumVol) DRUMS.trigger(ctx, out, i, t2, v * this.prefs.drumVol, this.noise, 0);
            });
          } else {
            const tone2 = toneAt(this.style, this.next);
            if (tone2 !== "silent") toneClickAt(ctx, this.clickOut(ctx, out), t2, this.part ? "between" : tone2, this.style.sound);
          }
        }
        this.part++;
      }
    }
    clickOut(ctx, out) {
      if (this.clickGain?.context !== ctx) {
        this.clickGain = ctx.createGain();
        this.clickGain.connect(out);
      }
      this.clickGain.gain.value = this.drumming ? this.prefs.drumVol : this.prefs.clickVol;
      return this.clickGain;
    }
  };
  var FIRST = [["normal", "Off"], ["high", "High"], ["bell", "Bell"]];
  var NOTES = { 1: "Quarter notes", 2: "Eighth notes", 3: "Triplets", 4: "Sixteenth notes" };
  var SOUNDS = { click: "Click", wood: "Wood", hat: "Hi-hat" };
  var TONES = { normal: "normal click", high: "high click", bell: "bell", silent: "silent" };
  var LANES = ["Kick", "Snare", "Clap", "Hat", "Open hat", "Tom"];
  var bars = (n) => `${n} ${n === 1 ? "bar" : "bars"}`;
  function noteIcon(n) {
    const gap = 9, w = 10 + (n - 1) * gap, stem = (i) => 8 + i * gap;
    return `<svg aria-hidden="true" width="${w * 0.8}" height="19" viewBox="0 0 ${w} 24" fill="currentColor">${Array.from({ length: n }, (_, i) => `<ellipse cx="${stem(i) - 3}" cy="20" rx="3.4" ry="2.5" transform="rotate(-20 ${stem(i) - 3} 20)"/><rect x="${stem(i) - 0.9}" y="8" width="1.2" height="11.5"/>`).join("")}${n > 1 ? `<rect x="${stem(0) - 0.9}" y="7.5" width="${(n - 1) * gap + 1.2}" height="2.4"/>` : ""}${n === 4 ? `<rect x="${stem(0) - 0.9}" y="11.2" width="${(n - 1) * gap + 1.2}" height="2.4"/>` : ""}${n === 3 ? `<text x="${stem(1) - 0.3}" y="6" font-size="7.5" font-weight="600" text-anchor="middle">3</text>` : ""}</svg>`;
  }
  var METRO_CSS = `
  .mset, .mset .half { display: grid; gap: 10px; align-content: start; }
  .mset.two { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px; } /* half the height, where one column would scroll */
  .mset { font: 13px/1.4 system-ui, -apple-system, sans-serif; color: var(--soft); text-align: left; }
  .mset .r { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }
  .mset .l { flex: 0 0 76px; }
  .mset .n { flex: 1 0 100%; margin: 0; font-size: 12px; }
  .mset .b { display: inline-flex; align-items: center; justify-content: center; gap: 5px; box-sizing: border-box; min-width: 30px; width: auto; height: 30px; margin: 0; padding: 0 8px;
    border: 1px solid var(--btn-line); border-radius: 8px; background: var(--btn); color: var(--ink); font: 600 12px/1 system-ui, sans-serif; cursor: pointer; }
  .mset .b:hover { border-color: var(--soft); }
  .mset .b[aria-pressed="true"] { border-color: var(--sky); background: color-mix(in oklab, var(--sky) 20%, var(--btn)); }
  .mset .b:disabled { opacity: .45; cursor: default; }
  .mset .fill { flex: 1; }
  .mset.two .both { grid-column: 1 / -1; grid-template-columns: subgrid; }
  .mset .t { flex: 1; color: var(--ink); font-weight: 600; }
  .mset .both { display: grid; gap: 10px 24px; align-items: start; padding-top: 10px; border-top: 1px solid var(--line); }
  /* Metronome or Drums: what plays, and whose settings are below */
  .mset .seg { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 3px; padding: 3px; border: 1px solid var(--btn-line); border-radius: 10px; background: var(--bg); }
  .mset .seg .b { height: 32px; border-color: transparent; border-radius: 7px; background: none; color: var(--soft); font-size: 13px; }
  .mset .seg .b:hover { color: var(--ink); }
  .mset .seg .b[aria-pressed="true"] { border-color: var(--sky); background: color-mix(in oklab, var(--sky) 20%, var(--btn)); color: var(--ink); }
  .mset input[type="range"] { flex: 1; min-width: 90px; margin: 0; accent-color: var(--sky); }
  .mset input[type="range"]:disabled { opacity: .45; }
  .mset .v { width: 38px; text-align: right; font-variant-numeric: tabular-nums; }
  .mset .c { min-width: 42px; text-align: center; color: var(--ink); font-variant-numeric: tabular-nums; }
  .mset select { flex: 1; min-width: 0; height: 30px; border: 1px solid var(--btn-line); border-radius: 8px; background: var(--btn); color: var(--ink); font: 600 13px/1 system-ui, sans-serif; padding: 0 6px; }
  .mset .grid { display: grid; gap: 4px; }
  .mset .lane { display: flex; align-items: center; gap: 2px; }
  .mset .lane span { flex: 0 0 58px; font-size: 12px; }
  .mset .lane button { flex: 1 1 0; min-width: 0; width: auto; height: 22px; margin: 0; padding: 0; border: 1px solid var(--btn-line); border-radius: 3px; background: var(--bg); cursor: pointer; }
  .mset .lane button:nth-child(4n+2):not(:nth-child(2)) { margin-left: 4px; } /* a gap before each beat */
  .mset .lane button[data-v="x"] { background: var(--sky); border-color: var(--sky); }
  .mset .lane button[data-v="X"] { background: #fbbf24; border-color: #fbbf24; }
  .mset button:focus-visible, .mset select:focus-visible { outline: 2px solid var(--sky); outline-offset: 2px; }
  .mset .tone, .mdots i { display: inline-block; flex: none; box-sizing: border-box; width: 10px; height: 10px; border-radius: 50%; background: #38bdf8; }
  .mset .tone[data-t="high"], .mdots i[data-t="high"] { background: #fbbf24; }
  .mset .tone[data-t="bell"], .mdots i[data-t="bell"] { background: #a78bfa; }
  .mset .tone[data-t="silent"], .mdots i[data-t="silent"] { background: none; border: 1.5px solid var(--soft); }
  .mdots { display: inline-flex; align-items: center; gap: 6px; }
  .mdots i { opacity: .3; }
  .mdots i.on { opacity: 1; transform: scale(1.3); }
  .mdots.rest i { opacity: .15; }
  .mdots.count i.on { background: none; border: 2px solid var(--ink); }
  .mset .chk { display: inline-flex; align-items: center; gap: 6px; color: var(--ink); font-weight: 600; cursor: pointer; }
  .mset .chk input { margin: 0; accent-color: var(--sky); }
`;
  var metroDots = (m) => m.style.beats.map((t2, i) => `<i data-t="${m.drumming ? i ? "normal" : "high" : t2}"></i>`).join("");
  function lightDots(el, m) {
    const now = m.heard();
    if (!now || !el) return;
    el.classList.toggle("rest", now.rest);
    el.classList.toggle("count", now.count);
    el.querySelectorAll("i").forEach((d, i) => d.classList.toggle("on", !now.rest && i === now.beat));
  }
  function mountMetroPanel(el, m, { changed, noTab } = {}) {
    el.classList.add("mset");
    const row = (label, html2) => `<div class="r" role="group" aria-label="${label}"><span class="l">${label}</span>${html2}</div>`;
    const chip = (key, on, html2, title = "") => `<button type="button" class="b" data-m="${key}" aria-pressed="${on}"${title ? ` title="${title}" aria-label="${title}"` : ""}>${html2}</button>`;
    const slider = (key, label, v, off = false) => row(label, `<input type="range" data-m="${key}" min="0" max="1" step="0.01" value="${v}" aria-label="${label}"${off ? " disabled" : ""}><span class="v">${Math.round(v * 100)}%</span>`);
    const stepper = (key, label, value, less, more) => `<button type="button" class="b" data-m="${key}-" aria-label="${label}: fewer"${less ? "" : " disabled"}>\u2212</button><span class="c">${value}</span><button type="button" class="b" data-m="${key}+" aria-label="${label}: more"${more ? "" : " disabled"}>+</button>`;
    function html() {
      const s2 = m.style, p = m.prefs, drums = p.sound === "drums";
      const steps2 = (m.drumMeter ?? 4) * 4;
      const nextHalf = `</div><div class="half">`;
      return [
        `<div class="seg" role="group" aria-label="Play">${chip("play:click", !drums, "Metronome")}${chip("play:drums", drums, "Drums")}</div>`,
        `<div class="half">`,
        row("Tempo", `<button type="button" class="b fill" data-m="tap" title="Tap a few times in time to set the tempo">Tap tempo</button>`),
        row("Beats", Array.from({ length: MAX_BAR_BEATS - MIN_BAR_BEATS + 1 }, (_, i) => i + MIN_BAR_BEATS).map((n) => chip(`beats:${n}`, m.beats === n, String(n), `${n} beats in a bar`)).join("") + (drums && !m.drumming ? `<p class="n">Drums don't play in 5 or 7 beats, so you hear the click.</p>` : "")),
        ...m.drumming ? [
          row("Groove", `<select data-m="groove" aria-label="Groove">${m.grooves.map((g) => `<option value="${g.id}"${!m.own && g.id === m.named.id ? " selected" : ""}>${g.name}</option>`).join("")}${m.own ? `<option value="" selected disabled>Custom</option>` : ""}</select>`),
          slider("drumVol", "Volume", p.drumVol),
          slider("swing", "Swing", m.swing),
          nextHalf,
          `<div class="r"><span class="t">Pattern</span><button type="button" class="b" data-m="clear" aria-label="Clear pattern">Clear</button></div>`,
          `<div class="grid" role="group" aria-label="Drum pattern: press a step for on, again for an accent">${DRUM_LANE_IDS.map((lane, i) => `<div class="lane"><span>${LANES[i]}</span>${Array.from({ length: steps2 }, (_, k) => {
            const c = m.pattern.drums[lane]?.[k] ?? ".";
            const v = c === "X" ? "X" : HIT[c] ? "x" : "";
            return `<button type="button" data-m="step:${lane}:${k}" data-v="${v}" aria-label="${LANES[i]}, step ${k + 1}${v === "X" ? ", accent" : ""}" aria-pressed="${!!v}"></button>`;
          }).join("")}</div>`).join("")}</div>`
        ] : [
          row("First beat", FIRST.map(([t2, label]) => chip(`first:${t2}`, s2.beats[0] === t2, label)).join("")),
          row("Notes", SUBDIVISIONS.map((n) => chip(`notes:${n}`, s2.subdivision === n, noteIcon(n), NOTES[n])).join("")),
          nextHalf,
          row("Each beat", s2.beats.map((t2, i) => `<button type="button" class="b" data-m="beat:${i}" title="Beat ${i + 1}: ${TONES[t2]}. Press to change it." aria-label="Beat ${i + 1}: ${TONES[t2]}"><i class="tone" data-t="${t2}"></i>${i + 1}</button>`).join("") + `<p class="n">Press a beat to make it high, a bell, silent or normal.</p>`),
          row("Sound", CLICK_SOUNDS.map((x) => chip(`sound:${x}`, s2.sound === x, SOUNDS[x])).join("")),
          slider("clickVol", "Volume", p.clickVol),
          slider("swing", "Swing", m.swing, s2.subdivision % 2 === 1)
          // only eighths and sixteenths have an off-beat eighth to move
        ],
        `</div><div class="both"><div class="r"><label class="chk"><input type="checkbox" data-m="count"${p.countIn ? " checked" : ""}> Count-in</label><p class="n">You hear one bar of clicks before the ${m.drumming ? "drums start" : "first bar"}.</p></div><div class="half">`,
        row("Silent bars", stepper("rest", "Silent bars", s2.restBars ? bars(s2.restBars) : "Off", s2.restBars > 0, s2.restBars < MAX_REST_BARS) + (s2.restBars ? "" : `<p class="n">It goes silent and you keep the beat.</p>`)),
        s2.restBars ? row("After", stepper("heard", "Bars you hear", bars(s2.playBars), s2.playBars > 1, s2.playBars < MAX_PLAY_BARS)) : "",
        `</div></div>`
      ].join("");
    }
    function draw() {
      const root = el.getRootNode();
      const had = root.activeElement && el.contains(root.activeElement) ? root.activeElement.dataset.m : void 0;
      el.innerHTML = html();
      if (noTab) for (const x of el.querySelectorAll("button, input, select")) x.tabIndex = -1;
      if (had) el.querySelector(`[data-m="${had}"]`)?.focus({ preventScroll: true });
    }
    const redraw = () => {
      draw();
      changed?.();
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-m]");
      if (!b || b.disabled) return;
      const [key, a, k] = b.dataset.m.split(":");
      const s2 = m.style;
      if (key === "tap") {
        if (m.tap()) changed?.();
        return;
      }
      if (key === "play") m.set({ sound: a });
      else if (key === "beats") m.setBeats(Number(a));
      else if (key === "first") m.setStyle({ beats: [a, ...s2.beats.slice(1)] });
      else if (key === "beat") m.setStyle({ beats: s2.beats.map((t2, i) => i === Number(a) ? nextTone(t2) : t2) });
      else if (key === "notes") m.setStyle({ subdivision: Number(a) });
      else if (key === "sound") m.setStyle({ sound: a });
      else if (key === "step") m.step(a, Number(k));
      else if (key === "clear") m.edit((p) => {
        p.drums = {};
      });
      else if (key === "rest-" || key === "rest+") m.setStyle({ restBars: s2.restBars + (key === "rest+" ? 1 : -1) });
      else if (key === "heard-" || key === "heard+") m.setStyle({ playBars: s2.playBars + (key === "heard+" ? 1 : -1) });
      redraw();
    });
    el.addEventListener("input", (e) => {
      const i = e.target;
      if (i.type !== "range") return;
      const v = Number(i.value);
      if (i.dataset.m === "drumVol") m.set({ drumVol: v });
      else if (i.dataset.m === "clickVol") m.set({ clickVol: v });
      else if (m.drumming) m.edit((p) => {
        p.swing = v;
      });
      else m.set({ clickSwing: v });
      i.nextElementSibling.textContent = `${Math.round(v * 100)}%`;
    });
    el.addEventListener("change", (e) => {
      const i = e.target;
      if (i.dataset.m === "groove") m.setGroove(i.value);
      else if (i.dataset.m === "count") m.set({ countIn: i.checked });
      redraw();
    });
    draw();
    return draw;
  }

  // scripts/ug-theory/recorder.ts
  var MAX_TAKE_SECONDS = 300;
  var SILENCE = 1e-3;
  function mixGain(chunks) {
    const heard = /* @__PURE__ */ new Set();
    for (const { peaks } of chunks) peaks?.forEach((p, i) => {
      if (p >= SILENCE) heard.add(i);
    });
    return 1 / Math.max(1, heard.size);
  }
  var micAudio = (deviceId) => ({
    echoCancellation: false,
    noiseSuppression: false,
    autoGainControl: false,
    channelCount: { ideal: 32 },
    ...deviceId ? { deviceId: { exact: deviceId } } : {}
  });
  function cut(chunks, from, to) {
    const out = new Float32Array(Math.max(0, to - from));
    for (const { frame, data } of chunks) {
      const a = Math.max(from, frame), b = Math.min(to, frame + data.length);
      if (b > a) out.set(data.subarray(a - frame, b - frame), a - from);
    }
    return out;
  }
  var barsPlayed = (seconds, bar) => Math.max(1, Math.round(seconds / bar));
  var isSilent = (samples) => samples.every((v) => Math.abs(v) < SILENCE);
  function wavOf(samples, rate) {
    const buf = new ArrayBuffer(44 + samples.length * 2), v = new DataView(buf);
    const text = (at, s2) => [...s2].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
    text(0, "RIFF");
    v.setUint32(4, 36 + samples.length * 2, true);
    text(8, "WAVEfmt ");
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, rate, true);
    v.setUint32(28, rate * 2, true);
    v.setUint16(32, 2, true);
    v.setUint16(34, 16, true);
    text(36, "data");
    v.setUint32(40, samples.length * 2, true);
    samples.forEach((s2, i) => v.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, s2)) * 32767), true));
    return buf;
  }
  var WORKLET = `registerProcessor("attunr-recorder", class extends AudioWorkletProcessor {
  constructor() { super(); this.data = new Float32Array(1024); this.n = 0; this.at = 0; this.peaks = []; }
  process([chans]) {
    const len = chans.length ? chans[0].length : 128;
    if (!this.n) this.at = currentFrame;
    chans.forEach((c, i) => {
      let p = this.peaks[i] || 0;
      for (let k = 0; k < len; k++) { this.data[this.n + k] += c[k]; p = Math.max(p, Math.abs(c[k])); }
      this.peaks[i] = p;
    });
    this.n += len;
    if (this.n >= 1024) { this.port.postMessage({ frame: this.at, data: this.data, peaks: this.peaks }, [this.data.buffer]); this.data = new Float32Array(1024); this.n = 0; this.peaks = []; }
    return true;
  }
});`;
  var ready = /* @__PURE__ */ new WeakMap();
  function addWorklet(ctx) {
    let p = ready.get(ctx);
    if (!p) {
      const url = URL.createObjectURL(new Blob([WORKLET], { type: "text/javascript" }));
      p = ctx.audioWorklet.addModule(url).finally(() => URL.revokeObjectURL(url));
      p.catch(() => ready.delete(ctx));
      ready.set(ctx, p);
    }
    return p;
  }
  var Recorder = class {
    /** `grid` gives the metronome's bars while it plays. `changed` runs when the phase may have changed, `took` with each new take. */
    constructor(grid, changed, took) {
      this.grid = grid;
      this.changed = changed;
      this.took = took;
      this.attempt = 0;
      this.live = null;
      this.opening = false;
      this.chunks = [];
      this.made = 0;
    }
    get phase() {
      const l = this.live;
      if (!l) return this.opening ? "opening" : "idle";
      if (l.to !== Infinity) return "ending";
      return l.ctx.currentTime < l.from ? "waiting" : "recording";
    }
    /** how long it has recorded */
    get seconds() {
      return this.live ? Math.max(0, Math.min(this.live.ctx.currentTime, this.live.to) - this.live.from) : 0;
    }
    /**
     * Opens the microphone and records, from the next bar line while the metronome plays. `opened` runs once the microphone is on,
     * so a count-in started there isn't over before it. Throws what getUserMedia throws.
     */
    async start(ctx, deviceId, opened) {
      if (this.live || this.opening) return;
      const n = ++this.attempt;
      this.opening = true;
      this.changed();
      let stream = null;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: micAudio(deviceId) });
        await addWorklet(ctx);
        if (n !== this.attempt) return stream.getTracks().forEach((t2) => t2.stop());
        const source = ctx.createMediaStreamSource(stream);
        const node = new AudioWorkletNode(ctx, "attunr-recorder");
        const mute = ctx.createGain();
        mute.gain.value = 0;
        source.connect(node).connect(mute).connect(ctx.destination);
        const track = stream.getAudioTracks()[0];
        opened?.();
        const grid = this.grid();
        const soon = ctx.currentTime + 0.05;
        const from = grid ? grid.line + Math.max(0, Math.ceil((soon + 60 / grid.bpm - grid.line) / grid.bar)) * grid.bar : soon;
        const late = (ctx.outputLatency || 0) + (track.getSettings().latency || 0);
        this.chunks = [];
        this.live = { ctx, stream, nodes: [source, node, mute], from, to: Infinity, late, grid, bars: null };
        node.port.onmessage = (e) => this.hear(e.data);
        track.onended = () => this.finish();
        setTimeout(() => this.changed(), Math.max(0, from - ctx.currentTime) * 1e3 + 20);
      } catch (err) {
        stream?.getTracks().forEach((t2) => t2.stop());
        if (n === this.attempt) throw err;
      } finally {
        if (n === this.attempt) {
          this.opening = false;
          this.changed();
        }
      }
    }
    /** Ends the take: at once, or over the metronome at the nearest bar line. Before the take began, calls it off. */
    stop() {
      const l = this.live;
      if (!l) {
        if (this.opening) {
          this.attempt++;
          this.opening = false;
          this.changed();
        }
        return;
      }
      if (l.to !== Infinity) return;
      const now = l.ctx.currentTime;
      if (now <= l.from) return this.close();
      const bar = this.barNow();
      if (bar) {
        l.bars = barsPlayed(now - l.from, bar);
        l.to = l.from + l.bars * bar;
      } else l.to = now;
      this.changed();
    }
    /** A bar's length. Null without the metronome, or once it stopped or changed: then the take is as long as it was played. */
    barNow() {
      const was = this.live?.grid, g = was && this.grid();
      return g && g.bpm === was.bpm && g.beats === was.beats ? g.bar : null;
    }
    hear(c) {
      const l = this.live;
      if (!l) return;
      const rate = l.ctx.sampleRate, end = (c.frame + c.data.length) / rate - l.late;
      if (end < l.from) return;
      this.chunks.push(c);
      if (l.to === Infinity && end - l.from >= MAX_TAKE_SECONDS) {
        const bar = this.barNow();
        l.bars = bar && Math.floor(MAX_TAKE_SECONDS / bar);
        l.to = l.from + (bar ? l.bars * bar : MAX_TAKE_SECONDS);
      }
      if (end >= l.to) this.finish();
    }
    /** Makes the take from what was heard and turns the microphone off. */
    finish() {
      const l = this.live;
      if (!l) return;
      const rate = l.ctx.sampleRate, last = this.chunks.at(-1);
      const from = Math.round((l.from + l.late) * rate);
      const whole = l.to !== Infinity ? from + Math.round((l.to - l.from) * rate) : Infinity;
      const heard = last ? last.frame + last.data.length : from;
      const full = heard >= whole;
      const samples = cut(this.chunks, from, full ? whole : heard);
      const gain = mixGain(this.chunks);
      if (gain < 1) samples.forEach((v, i) => {
        samples[i] = v * gain;
      });
      const bars2 = full ? l.bars : null;
      this.close();
      if (!samples.length) return;
      this.took({ id: ++this.made, samples, rate, seconds: samples.length / rate, end: l.from + samples.length / rate, bars: bars2, bpm: bars2 ? l.grid.bpm : null, beats: bars2 ? l.grid.beats : null });
    }
    close() {
      const l = this.live;
      this.live = null;
      this.chunks = [];
      if (l) {
        l.stream.getTracks().forEach((t2) => {
          t2.onended = null;
          t2.stop();
        });
        l.nodes.forEach((n) => n.disconnect());
      }
      this.changed();
    }
  };

  // scripts/ug-theory/entry.ts
  var SITE = "https://attunr.app";
  var LETTER_PC2 = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  var ascii = (s2) => s2.replace(/♭/g, "b").replace(/♯/g, "#");
  var mod12 = (n) => (n % 12 + 12) % 12;
  var pretty = (s2) => s2.replace(/#/g, "\u266F").replace(/(?<=[A-G]b*)b|b(?=\d)/g, "\u266D");
  function notePc(s2) {
    const m = ascii(s2.trim()).match(/^([a-g])([#b]*)$/i);
    if (!m) return null;
    return mod12(LETTER_PC2[m[1].toLowerCase()] + [...m[2]].reduce((n, c) => n + (c === "#" ? 1 : -1), 0));
  }
  function parseChord(sym) {
    const [body, bass] = ascii(sym.trim()).split("/");
    const c = chord_default.get(body);
    if (c.empty || !c.tonic) return null;
    const root = notePc(c.tonic);
    if (root === null) return null;
    const names2 = [...c.notes];
    const bassPc = bass ? notePc(bass) : null;
    if (bass && bassPc !== null && !names2.some((n) => notePc(n) === bassPc)) names2.push(bass);
    const halfDim = c.type === "half-diminished";
    const minor = c.quality === "Minor" || halfDim;
    const dim = c.quality === "Diminished" && !halfDim;
    let suffix = body.slice(c.tonic.length);
    if (c.quality === "Minor") suffix = suffix.replace(/^(m(?!aj)|min|-)/, "");
    if (halfDim) suffix = "\xF87";
    if (dim) suffix = suffix.replace(/^(dim|°|o)/, "");
    return { sym, root, pcs: names2.map((n) => notePc(n)).filter((p) => p !== null), names: names2.map(pretty), minor, dim, suffix: pretty(suffix) };
  }
  var rootPc = (sym) => parseChord(sym)?.root ?? null;
  var SHARP_MINORS = /* @__PURE__ */ new Map([[1, { name: "C\u266F", letter: 0 }], [8, { name: "G\u266F", letter: 4 }]]);
  var sharpTonic = (k) => k.minor && !k.flat ? SHARP_MINORS.get(mod12(k.pc)) : void 0;
  var homeName = (k) => sharpTonic(k)?.name ?? keyName(k.pc);
  var KEY_SCALES = [
    { group: "Major and minor", scales: [{ id: "major", name: "Major" }, { id: "minor", name: "Minor" }] },
    ...[
      { group: "Modes", ids: ["dorian", "phrygian", "lydian", "mixolydian", "locrian"] },
      { group: "Other minor scales", ids: ["harmonic-minor", "melodic-minor", "hungarian-minor"] },
      // the ones with a plain major or minor chord on their home note, so a song can sit in them
      { group: "More scales", ids: ["phrygian-dominant", "lydian-dominant", "mixolydian-flat-6", "dorian-sharp-4", "double-harmonic-major"] }
    ].map(({ group, ids }) => ({ group, scales: ids.map((id) => ({ id, name: findModePage(id).name })) }))
  ];
  var MODES2 = new Map(
    KEY_SCALES.slice(1).flatMap((g) => g.scales.map(({ id }) => [id, findModePage(id)]))
  );
  var ctxOf = (k) => {
    const m = k.mode ? MODES2.get(k.mode) : void 0;
    const ctx = m ? makeKeyContext(k.pc, m.familyIndex, m.modeIndex) : makeKeyContext(k.pc, 0, k.minor ? 5 : 0);
    const sharp = sharpTonic(k);
    if (!sharp) return ctx;
    const names2 = spell(sharp.letter, mod12(k.pc), ctx.steps);
    return { ...ctx, names: names2, chords: ctx.chords.map((c, d) => ({ ...c, root: names2[d] })) };
  };
  var inName = (name) => name.replace(/^(Harmonic|Melodic|Double)/, (w) => w.toLowerCase());
  var keyLabel = (k) => `${homeName(k)} ${k.mode && MODES2.has(k.mode) ? inName(MODES2.get(k.mode).name) : k.minor ? "minor" : "major"}`;
  var keySteps = (k) => ctxOf(k).steps;
  var keyLabelOf = (k) => keyLabel(k);
  var SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  var FLAT_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
  var FLAT_MAJORS = /* @__PURE__ */ new Set([5, 10, 3, 8, 1, 6]);
  function usesFlats(key) {
    if (!key) return false;
    const m = key.mode ? MODES2.get(key.mode) : void 0;
    const family = m && FAMILIES[m.familyIndex];
    if (!m || !family || family.scales) return FLAT_MAJORS.has(mod12(key.pc + (key.minor ? 3 : 0)));
    const parent = key.pc - family.parent[m.modeIndex];
    return FLAT_MAJORS.has(mod12(parent + (family.id === "major" ? 0 : 3)));
  }
  function transposeChord(sym, semis, key) {
    if (!mod12(semis)) return sym;
    const names2 = usesFlats(key) ? FLAT_NAMES : SHARP_NAMES;
    const move = (note3) => {
      const pc = notePc(note3);
      return pc === null ? note3 : names2[mod12(pc + semis)];
    };
    const m = sym.match(/^([A-G][#b♯♭]?)(.*?)(?:\/([A-G][#b♯♭]?))?$/);
    if (!m) return sym;
    return move(m[1]) + m[2] + (m[3] ? "/" + move(m[3]) : "");
  }
  function noteName(midi, key) {
    return (usesFlats(key) ? FLAT_NAMES : SHARP_NAMES)[mod12(midi)];
  }
  function parseKey(s2) {
    const [, note3, scale] = ascii(String(s2 ?? "").trim()).match(/^([a-g][#b]?)\s+(\S+)$/i) ?? [];
    const mode = scale?.toLowerCase();
    if (mode && MODES2.has(mode)) {
      const pc2 = notePc(note3);
      return withFlat(note3, { pc: pc2, minor: ctxOf({ pc: pc2, minor: false, mode }).steps[2] === 3, mode });
    }
    const m = ascii(String(s2 ?? "").trim()).match(/^([a-g][#b]?)\s*(m|min|minor|maj|major)?$/i);
    if (!m) return null;
    const pc = notePc(m[1]);
    return pc === null ? null : withFlat(m[1], { pc, minor: !!m[2] && /^m(in(or)?)?$/i.test(m[2]) });
  }
  var withFlat = (note3, k) => k.minor && SHARP_MINORS.has(k.pc) && /b$/.test(note3) ? { ...k, flat: true } : k;
  function core(c) {
    const iv = c.pcs.map((p) => mod12(p - c.root));
    const third = iv.some((v) => v === 3 || v === 4);
    return c.pcs.filter((_, i) => [0, 3, 4, 6, 7, 8].includes(iv[i]) || !third && (iv[i] === 2 || iv[i] === 5));
  }
  function keyScore(k, chords2) {
    const ctx = ctxOf(k);
    const scale = new Set(ctx.steps.map((s2) => mod12(k.pc + s2)));
    const isTonic = (c) => !!c && c.root === k.pc && c.minor === k.minor && !c.dim;
    const isFifth = (c) => c.root === mod12(k.pc + 7) && !c.minor && !c.dim;
    let score = chords2.filter((c) => core(c).every((p) => scale.has(p))).length;
    score += chords2.filter((c) => isTonic(c)).length * 0.5;
    if (isTonic(chords2[0])) score += 2;
    if (isTonic(chords2[chords2.length - 1])) score += 2;
    for (let i = 1; i < chords2.length; i++) if (isTonic(chords2[i]) && isFifth(chords2[i - 1])) score += 1;
    return score;
  }
  function inScale(k, chords2) {
    const ctx = ctxOf(k);
    const scale = new Set(ctx.steps.map((s2) => mod12(k.pc + s2)));
    return chords2.filter((c) => core(c).every((p) => scale.has(p))).length;
  }
  function likelyKey(given, chords2) {
    const best = guessKey(chords2);
    if (!best || best.pc === given.pc && best.minor === given.minor) return null;
    const gain = inScale(best, chords2) - inScale(given, chords2);
    if (gain < Math.max(2, Math.ceil(chords2.length / 5))) return null;
    return keyScore(best, chords2) > keyScore(given, chords2) ? best : null;
  }
  function withFlat7(k, chords2) {
    if (k.minor || k.mode) return k;
    const mixolydian = { ...k, mode: "mixolydian" };
    const flat7 = chords2.some((c) => core(c).includes(mod12(k.pc + 10)) && inScale(mixolydian, [c]));
    return flat7 && inScale(mixolydian, chords2) >= inScale(k, chords2) ? mixolydian : k;
  }
  function rankKeys(chords2) {
    const all6 = [];
    for (let pc = 0; pc < 12; pc++) for (const minor of [false, true]) all6.push({ k: { pc, minor }, s: keyScore({ pc, minor }, chords2) });
    const [best, ...rest] = all6.sort((a, b) => b.s - a.s).map((x) => x.k);
    const home = withFlat7(best, chords2);
    return [home, ...home.mode ? [best] : [], ...rest.map((k) => withFlat7(k, chords2))];
  }
  function guessKey(chords2) {
    return chords2.length ? rankKeys(chords2)[0] : null;
  }
  var NUMERALS = ["I", "\u266DII", "II", "\u266DIII", "III", "IV", "\u266FIV", "V", "\u266DVI", "VI", "\u266DVII", "VII"];
  function ownDegree(step, ctx) {
    const d = ctx.steps.indexOf(step);
    if (d < 0) return null;
    const by = step - MAJOR[d];
    return (by < 0 ? "\u266D".repeat(-by) : "\u266F".repeat(by)) + (d + 1);
  }
  function chordInKey(c, k, ctx) {
    const own = ownDegree(mod12(c.root - k.pc), ctx);
    const num2 = own ? own.replace(/\d/, (d) => ["I", "II", "III", "IV", "V", "VI", "VII"][Number(d) - 1]) : NUMERALS[mod12(c.root - k.pc)];
    const roman = (c.minor || c.dim ? num2.toLowerCase() : num2) + (c.dim ? "\xB0" : "") + c.suffix;
    const scale = new Set(ctx.steps.map((s2) => mod12(k.pc + s2)));
    const major = makeKeyContext(k.pc, 0, 0);
    const notes = c.names.map((name, i) => {
      const d = ownDegree(mod12(c.pcs[i] - k.pc), ctx) ?? degreeLabel(c.pcs[i], major);
      return { name, degree: d === "R" ? "1" : d };
    });
    return { roman, notes, outside: c.names.filter((_, i) => !scale.has(c.pcs[i])) };
  }
  function numberChords(syms, key) {
    const ctx = ctxOf(key);
    const out = {};
    for (const sym of new Set(syms)) {
      const c = parseChord(sym);
      if (!c) continue;
      const r = chordInKey(c, key, ctx);
      out[sym] = { roman: r.roman, inKey: r.outside.length === 0, notes: r.notes, outside: r.outside };
    }
    return out;
  }
  var ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th"];
  var SUFFIX_LINES = {
    "7": (n) => `The 7 adds the ${n(10)} note.`,
    maj7: (n) => `The maj7 adds the ${n(11)} note.`,
    "6": (n) => `The 6 adds the ${n(9)} note.`,
    "9": (n) => `The 9 adds the ${n(10)} and ${n(2)} notes.`,
    add9: (n) => `The add9 adds the ${n(2)} note.`,
    add2: (n) => `The add2 adds the ${n(2)} note.`,
    sus4: (n) => `The ${n(5)} note replaces the 3rd, so the chord is neither major nor minor.`,
    sus2: (n) => `The ${n(2)} note replaces the 3rd, so the chord is neither major nor minor.`,
    sus: (n) => `The ${n(5)} note replaces the 3rd, so the chord is neither major nor minor.`,
    "7sus4": (n) => `The ${n(5)} note replaces the 3rd, so the chord is neither major nor minor. The 7 adds the ${n(10)} note.`,
    "5": () => "It's a power chord: only the root and the 5th, so it is neither major nor minor.",
    "\xB07": (n) => `The 7 adds the ${n(9)} note.`,
    "\xF87": (n) => `It's a diminished chord with the ${n(10)} note added.`
  };
  var ODD_NAME = /^(E♯|B♯|C♭|F♭)$|♯♯|♭♭/;
  function explainChord(sym, key) {
    const c = parseChord(sym);
    if (!c) return null;
    const ctx = ctxOf(key);
    const r = chordInKey(c, key, ctx);
    const label = keyLabel(key);
    const step = mod12(c.root - key.pc);
    const scale = ctx.steps;
    const at = scale.indexOf(step);
    const sus = /^(7?sus|5$)/.test(c.suffix);
    const noteAt = (semis) => {
      const name = c.names[c.pcs.findIndex((p) => mod12(p - c.root) === semis)];
      return name && ODD_NAME.test(name) ? `${name} (${keyName(notePc(name))})` : name;
    };
    const aug = !c.minor && !c.dim && !!noteAt(8) && !noteAt(7);
    const plain = !c.minor && !c.dim && !sus && !aug;
    const lines = [];
    const own = (d) => {
      const { tri, root } = ctx.chords[d];
      return tri === "other" ? null : (ODD_NAME.test(root) ? keyName(mod12(key.pc + scale[d])) : root) + TRIAD_SUFFIX[tri];
    };
    const home = own(0) ?? homeName(key);
    const target = scale.indexOf(mod12(step + 5));
    const leads = plain && step !== 7 && target >= 0 && ["maj", "min"].includes(ctx.chords[target].tri);
    const lead = target === 0 ? "" : `It can lead to the ${ORDINALS[target]} chord, ${target >= 0 ? own(target) : ""}.`;
    const parallels = [{ pc: key.pc, minor: key.minor }, { pc: key.pc, minor: !key.minor }].slice(key.mode ? 0 : 1);
    const from = parallels.find((k) => !chordInKey(c, k, ctxOf(k)).outside.length);
    const borrowed = from && `It's a chord of ${keyLabel(from)}${from.minor === key.minor ? "" : `, which sounds ${key.minor ? "brighter" : "darker"}`}.`;
    if (at >= 0) {
      const { tri } = ctx.chords[at];
      const have = c.dim || c.suffix === "\xF87" ? "dim" : c.minor ? "min" : "maj";
      const usual = !sus && !aug && tri !== "other" && tri !== have;
      if (usual) lines.push(`In ${label} the ${ORDINALS[at]} chord is normally ${c.names[0]}${TRIAD_SUFFIX[tri]}.`);
      else if (at === 0 && !sus && !aug) lines.push(`This is the 1st chord of ${label}, the home chord that songs in this key often end on.`);
      else lines.push(`This is the ${ORDINALS[at]} chord of ${label}.`);
      if (ctx.names[at] !== c.names[0]) lines.push(`The key's ${ORDINALS[at]} note is ${ctx.names[at]}, the same note as ${c.names[0]}.`);
      if (step === 7 && plain) lines.push(usual ? `Played major, it pulls harder back to the home chord, ${home}.` : `It pulls back to the home chord, ${home}.`);
      else if (usual) {
        if (borrowed) lines.push(borrowed);
        if (leads && lead) lines.push(lead);
      }
    } else {
      lines.push(`This chord is from outside ${label}.`);
      if (borrowed) lines.push(borrowed);
      if (leads && lead) lines.push(lead);
      if (step === 1 && plain) lines.push(`It can move down a half step to the home chord, ${home}.`);
      const [below, above] = [scale.indexOf(mod12(step - 1)), scale.indexOf(mod12(step + 1))];
      if (lines.length === 1 && below >= 0 && above >= 0 && own(below) && own(above))
        lines.push(`It can be a passing chord between ${own(below)} and ${own(above)}.`);
    }
    if (aug) lines.push(`Its 5th, ${noteAt(8)}, is a half step higher than in the major chord.`);
    const extra = SUFFIX_LINES[c.dim && c.suffix === "7" ? "\xB07" : c.suffix];
    if (extra) lines.push(extra(noteAt));
    const bass = sym.split("/")[1];
    if (bass) lines.push(`Play ${pretty(bass)} as the lowest note.`);
    return { roman: r.roman, inKey: r.outside.length === 0, lines, notes: r.notes, outside: r.outside };
  }
  function chordBoxes(sym) {
    const c = parseChord(sym.split("/")[0]);
    if (!c) return [];
    const bass = sym.includes("/") ? notePc(sym.split("/")[1]) : null;
    const want = new Set(c.pcs.map((p) => mod12(p - c.root)));
    const rank = { easy: 0, medium: 1, hard: 2 };
    const found = [];
    for (const sh of ALL_SHAPES) {
      if (!fitsRoot(sh, c.root)) continue;
      const have = new Set(shapeSemitones(sh).filter((v) => v !== null));
      if (have.size !== want.size || [...have].some((v) => !want.has(v))) continue;
      const rf = rootFretFor(sh, c.root);
      const frets = sh.f.map((v) => v === null ? null : rf + v);
      const unplayed = frets.filter((f) => f === null).length;
      const score = (sh.at !== void 0 ? 0 : 100) + rank[shapeDifficulty(sh)] * 10 + rf * 2 + unplayed * 6 + (sh.fg ? 0 : 30);
      const low = frets.findIndex((f) => f !== null);
      if (bass === null || mod12(OPEN_NOTE[low] + frets[low]) === bass) found.push({ box: { frets, fingers: shapeFingers(sh, rf) }, score });
      else for (const box of withBass(frets, bass, new Set(c.pcs))) found.push({ box, score: score + 20 });
    }
    const seen = /* @__PURE__ */ new Set();
    return found.sort((a, b) => a.score - b.score).map((x) => x.box).filter((b) => !seen.has(b.frets.join()) && !!seen.add(b.frets.join()));
  }
  function withBass(frets, bass, chord2) {
    const out = [];
    for (let s2 = 0; s2 < 3; s2++) {
      const first = mod12(bass - OPEN_NOTE[s2]);
      for (const f of [first, first + 12]) {
        const next = frets.map((v, i) => i < s2 ? null : i === s2 ? f : v);
        const pcs = new Set(next.flatMap((v, i) => v === null ? [] : [mod12(OPEN_NOTE[i] + v)]));
        if ([...chord2].some((p) => !pcs.has(p))) continue;
        if (next.some((v, i) => i > s2 && v !== null && OPEN_MIDI[i] + v <= OPEN_MIDI[s2] + f)) continue;
        const held = next.filter((v) => !!v);
        const low = Math.min(...held);
        if (held.length && Math.max(...held) - low > 3) continue;
        const barre = next.includes(0) ? 0 : held.filter((v) => v === low).length - 1;
        if (held.length - barre > 4) continue;
        out.push({ frets: next, fingers: null });
      }
    }
    return out;
  }
  var chordBox = (sym) => chordBoxes(sym)[0] ?? null;
  var modeTitle = (fi, k) => {
    const n = shortModeName(FAMILIES[fi].names[k]);
    return n === "Ionian" ? "major (Ionian)" : n === "Aeolian" ? "natural minor (Aeolian)" : inName(n);
  };
  function scalesFrom(key, chords2) {
    const { pc: tonic, mode } = key;
    const pcs = /* @__PURE__ */ new Map();
    chords2.forEach((c) => c.pcs.forEach((p, i) => pcs.has(p) || pcs.set(p, c.names[i])));
    return [...MODE_PAGES].sort((a, b) => Number(b.slug === mode) - Number(a.slug === mode)).map((m) => {
      const ctx = makeKeyContext(tonic, m.familyIndex, m.modeIndex);
      const scale = new Set(ctx.steps.map((s2) => mod12(tonic + s2)));
      return {
        name: `${homeName(key)} ${modeTitle(m.familyIndex, m.modeIndex)}`,
        href: SITE + scaleHref(m.slug, tonic),
        outside: [...pcs].filter(([p]) => !scale.has(p)).map(([, n]) => n)
      };
    }).sort((a, b) => a.outside.length - b.outside.length);
  }
  var STANDARD = [4, 9, 2, 7, 11, 4];
  function tuningShift(tuning) {
    const notes = String(tuning ?? "").trim().split(/\s+/).filter(Boolean);
    if (!notes.length) return 0;
    if (notes.length !== 6) return null;
    const pcs = notes.map(rootPc);
    if (pcs.some((p) => p === null)) return null;
    const moves = new Set(pcs.slice(1).map((p, i) => mod12(p - STANDARD[i + 1])));
    if (moves.size !== 1) return null;
    const m = [...moves][0];
    return m > 6 ? m - 12 : m;
  }
  function analyse(input) {
    const capo = Math.max(0, Math.round(input.capo ?? 0));
    const tune = tuningShift(input.tuning);
    const move = capo + (tune ?? 0);
    const parsed = input.chords.map((s2) => ({ s: s2, c: parseChord(s2) }));
    const chords2 = parsed.flatMap((p) => p.c ? [p.c] : []);
    const unread = [...new Set(parsed.filter((p) => !p.c).map((p) => p.s))];
    const ug = parseKey(input.tonality);
    let shapes = null;
    let keyFrom = "none";
    if (ug) {
      const under = { pc: mod12(ug.pc - move), minor: ug.minor };
      if (mod12(move) && chords2.length && keyScore(ug, chords2) > keyScore(under, chords2)) [shapes, keyFrom] = [ug, "ug-shapes"];
      else [shapes, keyFrom] = [under, "ug"];
    } else {
      shapes = guessKey(chords2);
      if (shapes) keyFrom = "guess";
    }
    const written = (re) => chords2.filter((c) => re.test(ascii(c.sym))).length;
    const [flats, sharps] = [written(/^[AD]b/), written(/^[GC]#/)];
    const flat = flats === sharps ? !!parseKey(input.tonality)?.flat : flats > sharps;
    const named = (k, asWritten = true) => {
      const { flat: _, ...plain } = k;
      const key = asWritten && flat && k.minor && SHARP_MINORS.has(mod12(k.pc)) ? { ...plain, flat } : plain;
      return { ...key, name: keyLabel(key) };
    };
    const auto = shapes && keyFrom !== "none" ? { ...named(shapes), from: keyFrom } : null;
    const candidates = chords2.length ? rankKeys(chords2).slice(0, 4).map((k) => named(k)) : [];
    const chosen = chords2.length ? parseKey(input.key) : null;
    if (chosen) [shapes, keyFrom] = [chosen, "user"];
    if (!shapes)
      return { shapes: null, sounding: null, tuningShift: tune, keyFrom, auto, candidates, likely: null, chords: [], unread, fits: [], closest: [], pentatonic: null };
    const likely = keyFrom === "ug" || keyFrom === "ug-shapes" ? likelyKey(shapes, chords2) : null;
    shapes = named(shapes);
    const ctx = ctxOf(shapes);
    const counts = /* @__PURE__ */ new Map();
    for (const c of chords2) counts.set(c.sym, (counts.get(c.sym) ?? 0) + 1);
    const firsts = [...new Map(chords2.map((c) => [c.sym, c])).values()];
    const all6 = scalesFrom(shapes, firsts);
    const fits = all6.filter((s2) => !s2.outside.length);
    const pent = shapes.minor ? "minor" : "major";
    const pentFits = (shapes.minor ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9]).every((s2) => ctx.steps.includes(s2));
    return {
      shapes: named(shapes),
      sounding: mod12(move) ? named({ ...shapes, pc: mod12(shapes.pc + move) }, false) : null,
      tuningShift: tune,
      keyFrom,
      auto,
      candidates,
      likely: likely && named(likely),
      chords: firsts.map((c) => ({ sym: c.sym, count: counts.get(c.sym) ?? 0, ...chordInKey(c, shapes, ctx) })),
      unread,
      fits,
      closest: fits.length ? [] : all6.slice(0, 2),
      pentatonic: pentFits ? { name: `${homeName(shapes)} ${pent} pentatonic`, href: SITE + scaleHref(`${pent}-pentatonic`, shapes.pc), outside: [] } : { name: keyLabel(shapes), href: SITE + scaleHref(shapes.mode, shapes.pc), outside: [] }
    };
  }
  function findShift(written, shown, prefer = 0) {
    const roots = (syms) => syms.map(rootPc).filter((p) => p !== null);
    const w = roots(written);
    const s2 = roots(shown);
    if (!s2.length) return prefer;
    const fits = (k) => {
      const moved = s2.map((p) => mod12(p - k));
      for (let i = 0; i + moved.length <= w.length; i++) if (moved.every((p, j) => w[i + j] === p)) return true;
      return false;
    };
    for (const k of [.../* @__PURE__ */ new Set([mod12(prefer), 0, ...Array.from({ length: 12 }, (_, i) => i)])]) if (fits(k)) return k;
    return null;
  }
  var STANDARDS = [
    { id: "guitar", midi: [40, 45, 50, 55, 59, 64] },
    { id: "guitar", midi: [35, 40, 45, 50, 55, 59, 64] },
    { id: "bass", midi: [28, 33, 38, 43] },
    { id: "bass", midi: [23, 28, 33, 38, 43] },
    { id: "ukulele", midi: [67, 60, 64, 69] }
  ];
  var moveFrom = (midi, pc) => (mod12(pc - midi) + 8) % 12 - 8;
  var stringOf = (midi) => ({ name: SHARP_NAMES[mod12(midi)], octave: Math.floor(midi / 12) - 1, midi });
  function songTuning(given, type = "") {
    const kind = /ukulele/i.test(type) ? "ukulele" : /bass/i.test(type) ? "bass" : "guitar";
    const value = String(given?.value ?? "").trim();
    const words = value ? value.split(/[\s,-]+/) : STANDARDS.find((x) => x.id === kind).midi.map((m) => SHARP_NAMES[mod12(m)]);
    const notes = words.map((w) => pretty(w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
    const pcs = words.map(notePc);
    const own = String(given?.name ?? "").trim();
    const spelled = (x) => ascii(x).toLowerCase().replace(/[^a-g#]/g, "");
    const fallback = own && spelled(own) !== spelled(value) && !/^custom$/i.test(own) ? own : "Custom tuning";
    const fits = STANDARDS.filter((x) => x.midi.length === words.length && (words.length !== 4 || kind === "guitar" || x.id === kind));
    if (!fits.length || pcs.some((p) => p === null)) return { name: fallback, notes, assumed: false, instrument: null, tuning: null, strings: [] };
    const far = (x) => x.midi.reduce((n, m, i) => n + Math.abs(moveFrom(m, pcs[i])), 0);
    const std = [...fits].sort((x, y) => far(x) - far(y))[0];
    const instrument = INSTRUMENTS.find((i) => i.id === std.id);
    const preset = instrument.tunings.find((t2) => t2.strings.length === pcs.length && t2.strings.every((x, i) => mod12(x.midi) === pcs[i]));
    const midi = std.midi.map((m, i) => preset?.strings[i].midi ?? m + moveFrom(m, pcs[i]));
    const plain = midi.every((m, i) => m === std.midi[i]);
    return {
      name: preset ? preset.name.replace(/ \(.*\)$/, "") : plain ? "Standard" : fallback,
      notes,
      assumed: !value,
      instrument: std.id,
      tuning: preset ?? { id: "song", name: fallback, strings: midi.map(stringOf) },
      strings: midi.map((m, i) => ({ number: midi.length - i, note: notes.split(" ")[i], standard: SHARP_NAMES[mod12(std.midi[i])], move: m - std.midi[i] }))
    };
  }
  function resolveChoice2(c) {
    const r = resolveChoice(c);
    return c.song ? { ...r, tuning: c.song } : r;
  }
  function readHz2(hz, c) {
    if (!c.song) return readHz(hz, c);
    const near = nearestString(hz, c.a4, c.song.strings);
    const s2 = c.song.strings[near.index];
    return { name: s2.name, octave: s2.octave, cents: near.cents, heard: hzToNote(hz, c.a4), string: near.index };
  }
  return __toCommonJS(entry_exports);
})();
