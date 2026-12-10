import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Plus, d as Download, f as Dices, g as Cat, h as ChevronLeft, i as Undo2, l as Play, m as ChevronRight, n as VolumeX, o as Trash2, p as Copy, r as Volume2, s as Repeat, t as Zap, u as Pause } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-r58S4tI6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TRACK_IDS = [
	"kick",
	"bass",
	"chord",
	"lead",
	"hat",
	"clap"
];
var SHARP_NAMES = [
	"C",
	"C#",
	"D",
	"D#",
	"E",
	"F",
	"F#",
	"G",
	"G#",
	"A",
	"A#",
	"B"
];
var FLAT_NAMES = [
	"C",
	"Db",
	"D",
	"Eb",
	"E",
	"F",
	"Gb",
	"G",
	"Ab",
	"A",
	"Bb",
	"B"
];
var SCALE_ORDER = [
	"major",
	"minor",
	"harmonic",
	"dorian",
	"phrygian",
	"mixolydian",
	"phrygdom"
];
var SCALES = {
	major: {
		name: "Mayor",
		intervals: [
			0,
			2,
			4,
			5,
			7,
			9,
			11
		]
	},
	minor: {
		name: "Menor natural",
		intervals: [
			0,
			2,
			3,
			5,
			7,
			8,
			10
		]
	},
	harmonic: {
		name: "Menor armónica",
		intervals: [
			0,
			2,
			3,
			5,
			7,
			8,
			11
		]
	},
	dorian: {
		name: "Dórica",
		intervals: [
			0,
			2,
			3,
			5,
			7,
			9,
			10
		]
	},
	phrygian: {
		name: "Frigia",
		intervals: [
			0,
			1,
			3,
			5,
			7,
			8,
			10
		]
	},
	mixolydian: {
		name: "Mixolidia",
		intervals: [
			0,
			2,
			4,
			5,
			7,
			9,
			10
		]
	},
	phrygdom: {
		name: "Frigia dominante",
		intervals: [
			0,
			1,
			4,
			5,
			7,
			8,
			10
		]
	}
};
var QUALITY_ORDER = [
	"maj",
	"min",
	"5",
	"sus2",
	"sus4",
	"7",
	"m7",
	"maj7",
	"dim",
	"aug"
];
var QUALITY_INTERVALS = {
	maj: [
		0,
		4,
		7
	],
	min: [
		0,
		3,
		7
	],
	dim: [
		0,
		3,
		6
	],
	aug: [
		0,
		4,
		8
	],
	sus2: [
		0,
		2,
		7
	],
	sus4: [
		0,
		5,
		7
	],
	"5": [
		0,
		7,
		12
	],
	"7": [
		0,
		4,
		7,
		10
	],
	maj7: [
		0,
		4,
		7,
		11
	],
	m7: [
		0,
		3,
		7,
		10
	]
};
var QUALITY_LABEL = {
	maj: "maj",
	min: "min",
	dim: "dim",
	aug: "aug",
	sus2: "sus2",
	sus4: "sus4",
	"5": "5",
	"7": "7",
	maj7: "maj7",
	m7: "m7"
};
var FLAT_MAJOR_ROOTS = /* @__PURE__ */ new Set([
	1,
	3,
	5,
	6,
	8,
	10
]);
function prefersFlats(root, scale) {
	const r = (root % 12 + 12) % 12;
	if (scale === "phrygian" || scale === "phrygdom") return true;
	if (scale === "major" || scale === "mixolydian") return FLAT_MAJOR_ROOTS.has(r);
	const relativeMajor = (r + 3) % 12;
	return FLAT_MAJOR_ROOTS.has(relativeMajor);
}
function spell(pc, flats) {
	const i = (pc % 12 + 12) % 12;
	return (flats ? FLAT_NAMES : SHARP_NAMES)[i];
}
function keyName(root, scale) {
	return spell(root, prefersFlats(root, scale));
}
function midiToFreq(midi) {
	return 440 * 2 ** ((midi - 69) / 12);
}
function midiFromPc(pc, octave) {
	return (octave + 1) * 12 + (pc % 12 + 12) % 12;
}
function noteLabel(midi, flats) {
	const pc = (midi % 12 + 12) % 12;
	const oct = Math.floor(midi / 12) - 1;
	return spell(pc, flats) + String(oct);
}
function chordSymbol(root, quality, flats) {
	const n = spell(root, flats);
	switch (quality) {
		case "maj": return n;
		case "min": return `${n}m`;
		case "dim": return `${n}dim`;
		case "aug": return `${n}aug`;
		case "sus2": return `${n}sus2`;
		case "sus4": return `${n}sus4`;
		case "5": return `${n}5`;
		case "7": return `${n}7`;
		case "maj7": return `${n}maj7`;
		case "m7": return `${n}m7`;
	}
}
function diatonicQuality(root, scale, degree) {
	const pcs = SCALES[scale].intervals;
	const r = pcs[degree % 7];
	const third = pcs[(degree + 2) % 7];
	const fifth = pcs[(degree + 4) % 7];
	const d3 = (third - r + 12) % 12;
	const d5 = (fifth - r + 12) % 12;
	if (d3 === 4 && d5 === 7) return "maj";
	if (d3 === 3 && d5 === 7) return "min";
	if (d3 === 3 && d5 === 6) return "dim";
	if (d3 === 4 && d5 === 8) return "aug";
	return d3 === 3 ? "min" : "maj";
}
function degreeRoot(keyRoot, scale, degree) {
	return (keyRoot + SCALES[scale].intervals[degree % 7]) % 12;
}
var ROMAN = [
	"I",
	"II",
	"III",
	"IV",
	"V",
	"VI",
	"VII"
];
function romanNumeral(degree, quality) {
	const base = ROMAN[degree % 7];
	if (quality === "min" || quality === "m7" || quality === "dim") {
		const lower = base.toLowerCase();
		if (quality === "dim") return `${lower}°`;
		if (quality === "m7") return `${lower}7`;
		return lower;
	}
	if (quality === "aug") return `${base}+`;
	if (quality === "7") return `${base}7`;
	if (quality === "maj7") return `${base}Δ`;
	if (quality === "sus2") return `${base}sus2`;
	if (quality === "sus4") return `${base}sus4`;
	if (quality === "5") return `${base}5`;
	return base;
}
function chordNotes(rootPc, quality, octave, inversion) {
	const notes = QUALITY_INTERVALS[quality].map((i) => midiFromPc(rootPc, octave) + i);
	const inv = Math.max(0, Math.min(inversion, notes.length - 1));
	for (let i = 0; i < inv; i += 1) {
		const n = notes.shift();
		if (n !== void 0) notes.push(n + 12);
	}
	return notes;
}
function formatPosition(index) {
	if (index < 0) return "1.1.1";
	const six = index % 4;
	const beat = Math.floor(index / 4);
	return `${Math.floor(beat / 4) + 1}.${beat % 4 + 1}.${six + 1}`;
}
function uid() {
	if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
	return Math.random().toString(36).slice(2, 10);
}
function defaultLead() {
	const d = (degree, octave = 0) => ({
		degree,
		octave
	});
	return [
		d(0),
		null,
		d(2),
		null,
		d(3),
		null,
		d(4),
		d(2),
		d(0),
		null,
		d(0, 1),
		null,
		d(4),
		null,
		d(3),
		d(2)
	];
}
function track(pattern, volume, cutoff, drive, decay, voice = "supersaw") {
	return {
		pattern,
		volume,
		mute: false,
		cutoff,
		drive,
		decay,
		voice
	};
}
function hardstyleTracks() {
	return {
		kick: track("four", .96, .72, .82, .62, "punch"),
		bass: track("reverse", .74, .48, .86, .3, "supersaw"),
		chord: track("offbeat", .52, .64, .55, .48, "supersaw"),
		lead: track("stab", .44, .74, .62, .36, "screech"),
		hat: track("eighth", .32, .78, .16, .28),
		clap: track("back", .46, .55, .28, .36)
	};
}
function songTracks() {
	return {
		kick: track("half", .66, .4, .22, .45, "punch"),
		bass: track("sustain", .62, .28, .12, .5, "supersaw"),
		chord: track("strum", .7, .48, .08, .72, "supersaw"),
		lead: track("arp", .42, .58, .05, .55, "pluck"),
		hat: track("eighth", .22, .6, .02, .3),
		clap: track("off", .4, .5, .1, .4)
	};
}
function makeStep(degree, root, scale, beats = 4, quality) {
	const resolvedQuality = quality ?? (degree === null ? "maj" : diatonicQuality(root, scale, degree));
	return {
		id: uid(),
		degree,
		root: degree === null ? root : degreeRoot(root, scale, degree),
		quality: resolvedQuality,
		beats,
		inversion: 0,
		octave: 4,
		lockQuality: Boolean(quality)
	};
}
function factoryProject() {
	const root = 5;
	const scale = "minor";
	return {
		id: "reverse-fm",
		name: "Reverse en Fm",
		bpm: 150,
		root,
		scale,
		loop: true,
		master: .74,
		room: .58,
		grit: .7,
		bassOctave: 2,
		steps: [
			0,
			5,
			6,
			0
		].map((degree) => makeStep(degree, root, scale, 4)),
		tracks: hardstyleTracks(),
		lead: defaultLead(),
		soloStepId: null
	};
}
function blankProject() {
	const root = 0;
	const scale = "major";
	return {
		id: uid(),
		name: "Idea nueva",
		bpm: 100,
		root,
		scale,
		loop: true,
		master: .82,
		room: .12,
		grit: .1,
		bassOctave: 2,
		steps: [
			0,
			4,
			5,
			3
		].map((degree) => makeStep(degree, root, scale, 4)),
		tracks: songTracks(),
		lead: defaultLead().map((step, i) => i % 4 === 0 ? step : null),
		soloStepId: null
	};
}
function normalizeProject(input) {
	const base = factoryProject();
	if (!input) return base;
	const tracks = { ...base.tracks };
	for (const id of TRACK_IDS) tracks[id] = sanitizeTrack(id, {
		...base.tracks[id],
		...input.tracks?.[id]
	});
	const steps = input.steps?.length ? input.steps.map((s) => ({ ...s })) : base.steps;
	const lead = input.lead?.length === 16 ? input.lead.slice() : base.lead;
	return {
		...base,
		...input,
		id: input.id || base.id,
		name: input.name || base.name,
		bpm: clampBpm(input.bpm ?? base.bpm),
		root: ((input.root ?? base.root) % 12 + 12) % 12,
		scale: input.scale ?? base.scale,
		loop: input.loop ?? true,
		master: clamp01$1(input.master ?? base.master),
		room: clamp01$1(input.room ?? base.room),
		grit: clamp01$1(input.grit ?? base.grit),
		bassOctave: input.bassOctave === 1 ? 1 : input.bassOctave === 3 ? 3 : 2,
		steps,
		tracks,
		lead,
		soloStepId: input.soloStepId && steps.some((s) => s.id === input.soloStepId) ? input.soloStepId : null
	};
}
function clamp01$1(n) {
	if (Number.isNaN(n)) return .8;
	return Math.min(1, Math.max(0, n));
}
var KICK_VOICES = [
	"punch",
	"tail",
	"metal"
];
var BASS_VOICES = [
	"supersaw",
	"rumble",
	"acid"
];
var TONE_VOICES = [
	"supersaw",
	"screech",
	"pluck",
	"industrial",
	"acid",
	"fm"
];
function sanitizeTrack(id, trackState) {
	return {
		...trackState,
		voice: validVoice(id, trackState.voice)
	};
}
function validVoice(id, voice) {
	if (id === "kick") return KICK_VOICES.includes(voice) ? voice : "punch";
	if (id === "bass") return BASS_VOICES.includes(voice) ? voice : "supersaw";
	if (id === "hat" || id === "clap") return voice;
	return TONE_VOICES.includes(voice) ? voice : "supersaw";
}
function clampBpm(n) {
	if (!Number.isFinite(n)) return 150;
	return Math.min(200, Math.max(70, Math.round(n)));
}
function activeSteps(project) {
	if (project.soloStepId) {
		const solo = project.steps.find((s) => s.id === project.soloStepId);
		if (solo) return [solo];
	}
	return project.steps.length ? project.steps : factoryProject().steps;
}
function totalBeats(steps) {
	return steps.reduce((sum, step) => sum + step.beats, 0) || 4;
}
function loopSixteenths(project) {
	return Math.max(1, Math.round(totalBeats(activeSteps(project)) * 4));
}
function resolveStep(step, project) {
	if (step.degree === null) return {
		root: (step.root % 12 + 12) % 12,
		quality: step.quality,
		degree: null
	};
	const degree = (step.degree % 7 + 7) % 7;
	return {
		degree,
		root: degreeRoot(project.root, project.scale, degree),
		quality: step.lockQuality ? step.quality : diatonicQuality(project.root, project.scale, degree)
	};
}
function stepAtSixteenth(project, index16) {
	const steps = activeSteps(project);
	const loop16 = Math.max(1, Math.round(totalBeats(steps) * 4));
	let i = (index16 % loop16 + loop16) % loop16;
	let acc = 0;
	for (let s = 0; s < steps.length; s += 1) {
		const len = Math.max(1, Math.round(steps[s].beats * 4));
		if (i < acc + len) return {
			step: steps[s],
			index: s,
			local16: i - acc
		};
		acc += len;
	}
	return {
		step: steps[0],
		index: 0,
		local16: 0
	};
}
function arpIndex(step, count, mode) {
	if (count <= 1) return 0;
	if (mode === "up") return step % count;
	if (mode === "down") return count - 1 - step % count;
	const cycle = count * 2 - 2;
	const p = (step % cycle + cycle) % cycle;
	return p < count ? p : cycle - p;
}
function hitsForSlice(project, index16) {
	const steps = activeSteps(project);
	const loop16 = Math.max(1, Math.round(totalBeats(steps) * 4));
	const i = (index16 % loop16 + loop16) % loop16;
	let acc = 0;
	let step = steps[0];
	let local16 = i;
	for (const candidate of steps) {
		const len = Math.max(1, Math.round(candidate.beats * 4));
		if (i < acc + len) {
			step = candidate;
			local16 = i - acc;
			break;
		}
		acc += len;
	}
	const resolved = resolveStep(step, project);
	const notes = chordNotes(resolved.root, resolved.quality, step.octave, step.inversion);
	const pos = i % 4;
	const beatIndex = Math.floor(i / 4);
	const hits = [];
	const { tracks } = project;
	if (!tracks.kick.mute && tracks.kick.pattern !== "off") {
		const inBar = i % 16;
		const pattern = tracks.kick.pattern;
		if (pattern === "drop") {
			const phraseLen = loop16 >= 32 ? 32 : 16;
			const phrase = i % phraseLen;
			const gapAt = phraseLen - 4;
			if (phrase === gapAt) hits.push(hit("kick", 34, 0, .95, 1, 0));
			else if (pos === 0 && phrase < gapAt) {
				const heavy = phrase === 0;
				hits.push(hit("kick", heavy ? 35 : 36, 0, heavy ? .9 : .45, 1, 0));
			}
		} else if (pattern === "stutter") {
			if (pos === 0) hits.push(hit("kick", 36, 0, .32, 1, 0));
			if (pos === 3) hits.push(hit("kick", 37, 0, .1, .62, 0));
		} else if (pattern === "four" && pos === 0 || pattern === "half" && pos === 0 && beatIndex % 2 === 0 || pattern === "offbeat" && pos === 2 || pattern === "break" && (inBar === 0 || inBar === 6 || inBar === 8 || inBar === 14)) hits.push(hit("kick", 36, 0, .5, 1, 0));
	}
	if (!tracks.bass.mute && tracks.bass.pattern !== "off") {
		const bassMidi = midiFromPc(resolved.root, project.bassOctave);
		const pattern = tracks.bass.pattern;
		if (pattern === "reverse" && pos === 2) hits.push(hit("bass", bassMidi, 0, .42, 1, 12));
		if (pattern === "offbeat" && pos === 2) hits.push(hit("bass", bassMidi, 0, .4, .95, 0));
		if (pattern === "rolling") hits.push(hit("bass", bassMidi, 0, .2, pos === 0 ? 1 : .62, 0));
		if (pattern === "sustain" && local16 === 0) hits.push(hit("bass", bassMidi, 0, Math.max(.5, step.beats * .92), .9, 0));
		if (pattern === "octave" && (pos === 0 || pos === 2)) hits.push(hit("bass", bassMidi + (pos === 2 ? 12 : 0), 0, .42, .9, 0));
		if (pattern === "rumble") hits.push(hit("bass", bassMidi, 0, .16, pos === 0 ? 1 : .7, 0));
		if (pattern === "acid" && (pos === 0 || pos === 2 || pos === 3)) {
			const glide = pos === 3 ? -12 : pos === 2 ? 7 : 0;
			hits.push(hit("bass", bassMidi, 0, .22, pos === 0 ? 1 : .78, glide));
		}
	}
	if (!tracks.chord.mute && tracks.chord.pattern !== "off" && notes.length) {
		const pattern = tracks.chord.pattern;
		if (pattern === "block" && local16 === 0) notes.forEach((midi, n) => hits.push(hit("chord", midi, 0, step.beats * .92, .82 - n * .06, 0)));
		if (pattern === "stab" && pos === 0) notes.forEach((midi) => hits.push(hit("chord", midi, 0, .32, .9, 0)));
		if (pattern === "offbeat" && pos === 2) notes.forEach((midi) => hits.push(hit("chord", midi, 0, .4, .88, 0)));
		if (pattern === "strum" && pos === 0) notes.forEach((midi, n) => hits.push(hit("chord", midi, n * .045, .7, .86 - n * .05, 0)));
		if (pattern === "arpup" || pattern === "arpdown" || pattern === "arpud") {
			const mode = pattern === "arpup" ? "up" : pattern === "arpdown" ? "down" : "ud";
			const midi = notes[arpIndex(local16, notes.length, mode)];
			hits.push(hit("chord", midi, 0, .22, pos === 0 ? .95 : .75, 0));
		}
		if (pattern === "gate") notes.forEach((midi) => hits.push(hit("chord", midi, 0, .16, pos === 0 ? .95 : .58, 0)));
	}
	if (!tracks.lead.mute && tracks.lead.pattern !== "off") {
		const pattern = tracks.lead.pattern;
		if (pattern === "seq") {
			const cell = project.lead[i % 16];
			if (cell) {
				const midi = midiFromPc(degreeRoot(project.root, project.scale, cell.degree % 7), 5 + cell.octave);
				hits.push(hit("lead", midi, 0, .9, .9, 0));
			}
		}
		if ((pattern === "arp" || pattern === "stab") && notes.length && (pattern === "stab" ? pos === 2 : pos === 0 || pos === 2)) {
			if (pattern === "stab") hits.push(hit("lead", notes[0] + 12, 0, .38, .92, tracks.lead.voice === "screech" ? 2 : 0));
			else {
				const midi = notes[arpIndex(Math.floor(i / 2), notes.length, "up")];
				hits.push(hit("lead", midi, 0, .42, .85, 0));
			}
		}
	}
	if (!tracks.hat.mute && tracks.hat.pattern !== "off") {
		const pattern = tracks.hat.pattern;
		if (pattern === "eighth" && (pos === 0 || pos === 2)) hits.push(hit("hat", 42, 0, .2, pos === 0 ? .7 : .48, 0));
		if (pattern === "sixteenth") hits.push(hit("hat", 42, 0, .12, pos === 0 ? .75 : .38, 0));
		if (pattern === "offbeat" && pos === 2) hits.push(hit("hat", 46, 0, .25, .7, 0));
		if (pattern === "roll") {
			const accent = pos === 0 ? .82 : pos === 2 ? .58 : .34;
			hits.push(hit("hat", pos === 2 ? 46 : 42, 0, .1, accent, 0));
		}
	}
	if (!tracks.clap.mute && tracks.clap.pattern !== "off") {
		const pattern = tracks.clap.pattern;
		if (pattern === "back" && pos === 0 && beatIndex % 2 === 1) hits.push(hit("clap", 39, 0, .3, .95, 0));
		if (pattern === "push" && (pos === 0 && beatIndex % 2 === 1 || pos === 2)) hits.push(hit("clap", 39, 0, .22, pos === 0 ? .95 : .42, 0));
	}
	return hits;
}
function hit(track, midi, offsetBeats, durBeats, velocity, glideSemis) {
	return {
		track,
		midi,
		offsetBeats,
		durBeats,
		velocity,
		glideSemis
	};
}
function audioBufferToWav(buffer) {
	const channels = buffer.numberOfChannels;
	const sampleRate = buffer.sampleRate;
	const samples = buffer.length;
	const blockAlign = channels * 2;
	const dataSize = samples * blockAlign;
	const ab = new ArrayBuffer(44 + dataSize);
	const view = new DataView(ab);
	writeString(view, 0, "RIFF");
	view.setUint32(4, 36 + dataSize, true);
	writeString(view, 8, "WAVE");
	writeString(view, 12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, channels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * blockAlign, true);
	view.setUint16(32, blockAlign, true);
	view.setUint16(34, 16, true);
	writeString(view, 36, "data");
	view.setUint32(40, dataSize, true);
	const channelsData = Array.from({ length: channels }, (_, c) => buffer.getChannelData(c));
	let offset = 44;
	for (let i = 0; i < samples; i += 1) for (let c = 0; c < channels; c += 1) {
		const s = Math.max(-1, Math.min(1, channelsData[c][i] ?? 0));
		view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
		offset += 2;
	}
	return new Blob([ab], { type: "audio/wav" });
}
function writeString(view, offset, text) {
	for (let i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i));
}
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function safeName(name) {
	return name.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "meow-daw";
}
var noiseCache = /* @__PURE__ */ new WeakMap();
var plateCache = /* @__PURE__ */ new WeakMap();
var readProject = () => {
	throw new Error("Meow DAW aún no está listo");
};
var live = null;
var playing = false;
var timer = 0;
var nextIndex = 0;
var playOriginTime = 0;
var playOriginIndex = 0;
var clockBpm = 150;
var endAbs = Infinity;
var mixStamp = "";
function bindProject(fn) {
	readProject = fn;
}
function getAnalyser() {
	return live?.analyser ?? null;
}
function isPlaying() {
	return playing;
}
function getPlayIndex() {
	if (!playing || !live || !(live.ctx instanceof AudioContext)) return -1;
	const project = readProject();
	syncClock(project.bpm);
	const abs = absoluteIndex();
	if (!project.loop && abs >= endAbs) return -1;
	const loop16 = loopSixteenths(project);
	return (Math.floor(abs) % loop16 + loop16) % loop16;
}
async function togglePlayback() {
	if (playing) stopPlayback();
	else await startPlayback();
}
async function startPlayback() {
	const graph = ensureLive();
	const ctx = graph.ctx;
	if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
	const project = readProject();
	stopSources(graph);
	graph.duck.gain.cancelScheduledValues(0);
	graph.duck.gain.setValueAtTime(1, ctx.currentTime);
	clockBpm = project.bpm;
	playOriginTime = ctx.currentTime + .06;
	playOriginIndex = 0;
	nextIndex = 0;
	endAbs = project.loop ? Infinity : loopSixteenths(project);
	playing = true;
	mixStamp = "";
	window.clearInterval(timer);
	timer = window.setInterval(tick, 25);
	tick();
}
function stopPlayback() {
	playing = false;
	window.clearInterval(timer);
	if (!live) return;
	stopSources(live);
	const now = live.ctx.currentTime;
	live.duck.gain.cancelScheduledValues(now);
	live.duck.gain.setValueAtTime(1, now);
}
async function previewChord(midis) {
	const graph = ensureLive();
	const ctx = graph.ctx;
	if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
	const project = readProject();
	applyMix(graph, project);
	const t = ctx.currentTime + .02;
	const track = project.tracks.chord;
	midis.forEach((midi) => {
		triggerTonal(graph, t, midi, .45, .8, 0, {
			...track,
			decay: .55
		}, "chord", project.room);
	});
}
async function playRiser() {
	const graph = ensureLive();
	const ctx = graph.ctx;
	if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
	const project = readProject();
	applyMix(graph, project);
	triggerRiser(graph, ctx.currentTime + .02, 2.2, project.room);
}
async function playDrop() {
	const graph = ensureLive();
	const ctx = graph.ctx;
	if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
	const project = readProject();
	applyMix(graph, project);
	const t = ctx.currentTime + .02;
	const room = Math.max(project.room, .72);
	triggerKick(graph, t, {
		...project.tracks.kick,
		voice: "tail",
		decay: Math.max(project.tracks.kick.decay, .82),
		drive: Math.max(project.tracks.kick.drive, .86),
		cutoff: Math.max(project.tracks.kick.cutoff, .7)
	}, 35, room);
	triggerImpact(graph, t, room);
	sidechain(graph, t, Math.max(project.grit, .7));
	const step = project.steps[0];
	if (!step) return;
	const resolved = resolveStep(step, project);
	const notes = chordNotes(resolved.root, resolved.quality, step.octave, step.inversion);
	const chord = {
		...project.tracks.chord,
		voice: "industrial",
		drive: Math.max(project.tracks.chord.drive, .72),
		cutoff: Math.max(project.tracks.chord.cutoff, .66),
		decay: .42
	};
	notes.forEach((midi) => triggerTonal(graph, t, midi + 12, .32, .78, 0, chord, "chord", room));
}
async function renderWav(project, loops) {
	const total16 = loopSixteenths(project) * Math.max(1, loops);
	const sp16 = 60 / project.bpm / 4;
	const duration = total16 * sp16 + 1.4;
	const ctx = new OfflineAudioContext(2, Math.ceil(44100 * duration), 44100);
	const graph = createGraph(ctx);
	applyMix(graph, project);
	const start = .05;
	let lastDuck = -1;
	for (let i = 0; i < total16; i += 1) {
		const time = start + i * sp16;
		const hits = hitsForSlice(project, i);
		for (const h of hits) fire(graph, project, h, time + h.offsetBeats * (60 / project.bpm));
		if (hits.some((h) => h.track === "kick" && h.midi !== 34 && h.midi !== 37) && time > lastDuck) {
			sidechain(graph, time, project.grit);
			lastDuck = time + .12;
		}
	}
	return audioBufferToWav(await ctx.startRendering());
}
function ensureLive() {
	if (!live) live = createGraph(new AudioContext());
	return live;
}
function tick() {
	if (!playing || !live || !(live.ctx instanceof AudioContext)) return;
	const project = readProject();
	const ctx = live.ctx;
	syncClock(project.bpm);
	applyMix(live, project);
	const sp16 = 60 / clockBpm / 4;
	const now = ctx.currentTime;
	const absNow = absoluteIndex();
	if (!project.loop && absNow >= endAbs) {
		stopPlayback();
		return;
	}
	const horizon = absNow + .22 / sp16;
	let guard = 0;
	while (nextIndex < horizon && guard < 64) {
		guard += 1;
		if (!project.loop && nextIndex >= endAbs) break;
		const time = playOriginTime + (nextIndex - playOriginIndex) * sp16;
		if (time >= now - .03) {
			const hits = hitsForSlice(project, nextIndex);
			for (const h of hits) fire(live, project, h, time + h.offsetBeats * (60 / clockBpm));
			if (hits.some((h) => h.track === "kick" && h.midi !== 34 && h.midi !== 37)) sidechain(live, time, project.grit);
		}
		nextIndex += 1;
	}
}
function syncClock(bpm) {
	if (!live || bpm === clockBpm) return;
	const ctx = live.ctx;
	playOriginIndex = absoluteIndex();
	playOriginTime = ctx.currentTime;
	clockBpm = bpm;
}
function absoluteIndex() {
	if (!live) return 0;
	const sp16 = 60 / clockBpm / 4;
	return playOriginIndex + (live.ctx.currentTime - playOriginTime) / sp16;
}
function applyMix(graph, project) {
	const offline = graph.ctx instanceof OfflineAudioContext;
	const room = clamp01(project.room);
	const grit = clamp01(project.grit);
	if (!offline) {
		const stamp = `${project.master}|${room.toFixed(3)}|${grit.toFixed(3)}|${TRACK_IDS.map((id) => {
			const t = project.tracks[id];
			return `${t.mute ? 0 : t.volume.toFixed(3)}`;
		}).join(",")}`;
		if (stamp === mixStamp && graph === live) return;
		if (graph === live) mixStamp = stamp;
	}
	const now = graph.ctx.currentTime;
	const wet = .06 + room * .7;
	const pre = 1 + grit * 1.05;
	const thresh = -11 - grit * 8;
	const ratio = 3.2 + grit * 5;
	if (offline) {
		graph.master.gain.value = project.master;
		graph.reverbGain.gain.value = wet;
		graph.drive.gain.value = pre;
		graph.comp.threshold.value = thresh;
		graph.comp.ratio.value = ratio;
		for (const id of TRACK_IDS) {
			const t = project.tracks[id];
			graph.tracks[id].gain.value = t.mute ? 0 : t.volume;
		}
		return;
	}
	graph.master.gain.setTargetAtTime(project.master, now, .015);
	graph.reverbGain.gain.setTargetAtTime(wet, now, .02);
	graph.drive.gain.setTargetAtTime(pre, now, .02);
	graph.comp.threshold.setTargetAtTime(thresh, now, .03);
	graph.comp.ratio.setTargetAtTime(ratio, now, .03);
	for (const id of TRACK_IDS) {
		const t = project.tracks[id];
		graph.tracks[id].gain.setTargetAtTime(t.mute ? 0 : t.volume, now, .015);
	}
}
function fire(graph, project, h, time) {
	const when = graph.ctx instanceof AudioContext ? Math.max(time, graph.ctx.currentTime + .001) : time;
	const spb = 60 / (graph === live ? clockBpm : project.bpm);
	const dur = Math.max(.05, h.durBeats * spb);
	const track = project.tracks[h.track];
	const room = clamp01(project.room);
	if (h.track === "kick") {
		if (h.midi === 34) triggerSwell(graph, when, dur, room);
		else triggerKick(graph, when, track, h.midi, room);
	} else if (h.track === "hat") triggerHat(graph, when, h.midi === 46, h.velocity, track);
	else if (h.track === "clap") triggerClap(graph, when, h.velocity, track, room);
	else if (h.track === "bass") {
		if (track.voice === "rumble") triggerRumble(graph, when, h.midi, dur, h.velocity, track, room);
		else if (track.voice === "acid") triggerAcidBass(graph, when, h.midi, dur, h.velocity, h.glideSemis, track);
		else triggerBass(graph, when, h.midi, dur, h.velocity, h.glideSemis, track);
	} else triggerTonal(graph, when, h.midi, dur, h.velocity, h.glideSemis, track, h.track === "lead" ? "lead" : "chord", room);
}
function createGraph(ctx) {
	const master = ctx.createGain();
	master.gain.value = .74;
	const drive = ctx.createGain();
	drive.gain.value = 1.8;
	const grit = ctx.createWaveShaper();
	grit.curve = softClip(1.55);
	grit.oversample = "2x";
	const comp = ctx.createDynamicsCompressor();
	comp.threshold.value = -18;
	comp.knee.value = 7;
	comp.ratio.value = 6;
	comp.attack.value = .0025;
	comp.release.value = .11;
	const clip = ctx.createWaveShaper();
	clip.curve = softClip(1.7);
	clip.oversample = "2x";
	const analyser = ctx.createAnalyser();
	analyser.fftSize = 256;
	analyser.smoothingTimeConstant = .72;
	const duck = ctx.createGain();
	duck.gain.value = 1;
	master.connect(drive);
	drive.connect(grit);
	grit.connect(comp);
	comp.connect(clip);
	clip.connect(analyser);
	analyser.connect(ctx.destination);
	duck.connect(master);
	const reverbIn = ctx.createGain();
	reverbIn.gain.value = 1;
	const reverb = ctx.createConvolver();
	reverb.buffer = plateImpulse(ctx);
	const reverbGain = ctx.createGain();
	reverbGain.gain.value = .45;
	reverbIn.connect(reverb);
	reverb.connect(reverbGain);
	reverbGain.connect(master);
	const tracks = {};
	for (const id of TRACK_IDS) {
		const gain = ctx.createGain();
		gain.gain.value = .8;
		if (id === "kick" || id === "hat" || id === "clap") gain.connect(master);
		else gain.connect(duck);
		tracks[id] = gain;
	}
	return {
		ctx,
		master,
		duck,
		drive,
		comp,
		analyser,
		reverbIn,
		reverbGain,
		tracks,
		curves: /* @__PURE__ */ new Map(),
		sources: []
	};
}
function triggerKick(graph, time, track, midi, room) {
	const { ctx } = graph;
	const dest = graph.tracks.kick;
	const flavor = kickFlavor(track.voice, midi);
	const heavy = midi === 35 || flavor === "tail";
	const metal = flavor === "metal";
	const decay = metal ? .07 + track.decay * .11 : heavy ? .3 + track.decay * .48 : .15 + track.decay * .3;
	const punchHz = metal ? 230 + track.cutoff * 90 : 155 + track.cutoff * 130;
	const bodyHz = metal ? 58 : Math.max(34, 40 + track.decay * 8);
	const osc = ctx.createOscillator();
	osc.type = "sine";
	const hit = metal ? .026 : .048;
	osc.frequency.setValueAtTime(punchHz, time);
	osc.frequency.exponentialRampToValueAtTime(Math.max(42, bodyHz * (metal ? 1.05 : 1.28)), time + hit);
	if (!metal && decay > hit + .05) osc.frequency.exponentialRampToValueAtTime(bodyHz, time + Math.min(decay * .8, hit + .22));
	const drive = shaper(graph, metal ? .72 + track.drive * .28 : .48 + track.drive * .5);
	const gain = ctx.createGain();
	adsr(gain.gain, time, decay, metal ? .58 : heavy ? .76 : .82);
	osc.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	osc.start(time);
	osc.stop(time + decay + .06);
	const hp = ctx.createBiquadFilter();
	hp.type = "highpass";
	hp.frequency.value = metal ? 420 : 170;
	const send = ctx.createGain();
	const sendPeak = (metal ? .24 : heavy ? .7 : .22) * (.3 + room * .95);
	adsr(send.gain, time, Math.min(.55, decay + (heavy ? .18 : .04)), sendPeak);
	drive.connect(hp);
	hp.connect(send);
	send.connect(graph.reverbIn);
	const nodes = [
		osc,
		drive,
		gain,
		hp,
		send
	];
	if (!metal) {
		const sub = ctx.createOscillator();
		sub.type = "sine";
		sub.frequency.setValueAtTime(bodyHz, time);
		const subGain = ctx.createGain();
		adsr(subGain.gain, time, decay, heavy ? .34 : .4);
		sub.connect(subGain);
		subGain.connect(dest);
		sub.start(time);
		sub.stop(time + decay + .06);
		nodes.push(sub, subGain);
	}
	const clickLen = metal ? .014 + track.cutoff * .01 : .008 + track.cutoff * .01;
	const src = ctx.createBufferSource();
	src.buffer = noise(ctx);
	const clickHp = ctx.createBiquadFilter();
	clickHp.type = "highpass";
	clickHp.frequency.value = metal ? 2200 : 1500;
	const click = ctx.createGain();
	adsr(click.gain, time, clickLen, metal ? .42 : .2 + track.cutoff * .28);
	src.connect(clickHp);
	clickHp.connect(click);
	click.connect(dest);
	src.start(time);
	src.stop(time + clickLen + .02);
	nodes.push(src, clickHp, click);
	if (heavy || metal) {
		const grit = ctx.createBufferSource();
		grit.buffer = noise(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.value = metal ? 1400 : 860;
		bp.Q.value = metal ? 3.2 : 1.4;
		const gritGain = ctx.createGain();
		adsr(gritGain.gain, time, metal ? .08 : .16 + room * .22, (metal ? .16 : .22) * (.4 + room));
		grit.connect(bp);
		bp.connect(gritGain);
		gritGain.connect(graph.reverbIn);
		grit.start(time);
		grit.stop(time + .4);
		nodes.push(grit, bp, gritGain);
	}
	arm(graph, osc, nodes);
}
function triggerBass(graph, time, midi, dur, vel, glide, track) {
	const { ctx } = graph;
	const dest = graph.tracks.bass;
	const glideT = .035 + track.decay * .15;
	const cutoff = 160 + track.cutoff * 1800;
	const mix = ctx.createGain();
	const oscs = [];
	for (const cents of [
		-7,
		0,
		8
	]) {
		const osc = ctx.createOscillator();
		osc.type = "sawtooth";
		osc.detune.setValueAtTime(cents, time);
		glideFreq(osc.frequency, time, midi + glide, midi, glide === 0 ? 0 : glideT);
		osc.connect(mix);
		osc.start(time);
		osc.stop(time + dur + .06);
		oscs.push(osc);
	}
	const filter = ctx.createBiquadFilter();
	filter.type = "lowpass";
	filter.Q.value = 5 + track.drive * 6;
	const hp = ctx.createBiquadFilter();
	hp.type = "highpass";
	hp.frequency.value = 55;
	const drive = shaper(graph, .4 + track.drive * .6);
	const gain = ctx.createGain();
	envFreq(filter.frequency, time, Math.min(dur, glideT + .08), cutoff * 1.7, Math.max(90, cutoff * .4));
	adsr(gain.gain, time, dur, .42 * vel);
	mix.connect(filter);
	filter.connect(drive);
	drive.connect(hp);
	hp.connect(gain);
	gain.connect(dest);
	const sub = ctx.createOscillator();
	sub.type = "sine";
	glideFreq(sub.frequency, time, midi + Math.round(glide * .4) - 12, midi - 12, glide === 0 ? 0 : glideT);
	const subGain = ctx.createGain();
	adsr(subGain.gain, time, dur, .32 * vel);
	sub.connect(subGain);
	subGain.connect(dest);
	sub.start(time);
	sub.stop(time + dur + .06);
	arm(graph, oscs[0], [
		...oscs,
		mix,
		filter,
		drive,
		hp,
		gain,
		sub,
		subGain
	]);
}
function triggerRumble(graph, time, midi, dur, vel, track, room) {
	const { ctx } = graph;
	const dest = graph.tracks.bass;
	const amp = Math.max(.045, Math.min(dur, .12));
	const sub = ctx.createOscillator();
	sub.type = "sine";
	sub.frequency.setValueAtTime(Math.max(28, midiToFreq(midi - 12)), time);
	const subGain = ctx.createGain();
	adsr(subGain.gain, time, amp, .34 * vel);
	sub.connect(subGain);
	subGain.connect(dest);
	sub.start(time);
	sub.stop(time + amp + .04);
	const saw = ctx.createOscillator();
	saw.type = "sawtooth";
	saw.frequency.setValueAtTime(Math.max(30, midiToFreq(midi)), time);
	const lp = ctx.createBiquadFilter();
	lp.type = "lowpass";
	lp.frequency.value = 90 + track.cutoff * 520;
	lp.Q.value = .7;
	const drive = shaper(graph, .62 + track.drive * .38);
	const gain = ctx.createGain();
	adsr(gain.gain, time, amp, .28 * vel);
	saw.connect(lp);
	lp.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	saw.start(time);
	saw.stop(time + amp + .04);
	const send = ctx.createGain();
	adsr(send.gain, time, amp + .05, .05 * room * vel);
	drive.connect(send);
	send.connect(graph.reverbIn);
	arm(graph, sub, [
		sub,
		subGain,
		saw,
		lp,
		drive,
		gain,
		send
	]);
}
function triggerAcidBass(graph, time, midi, dur, vel, glide, track) {
	const { ctx } = graph;
	const dest = graph.tracks.bass;
	const amp = Math.max(.06, dur);
	const osc = ctx.createOscillator();
	osc.type = track.drive > .55 ? "square" : "sawtooth";
	const glideT = glide === 0 ? 0 : .04 + track.decay * .08;
	glideFreq(osc.frequency, time, midi + glide, midi, glideT);
	const lp = ctx.createBiquadFilter();
	lp.type = "lowpass";
	lp.Q.value = 7 + track.cutoff * 8;
	const startF = 900 + track.cutoff * 3400;
	const endF = 140 + track.decay * 220;
	envFreq(lp.frequency, time, amp, startF, endF);
	const drive = shaper(graph, .35 + track.drive * .55);
	const gain = ctx.createGain();
	adsr(gain.gain, time, amp, .3 * vel);
	osc.connect(lp);
	lp.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	osc.start(time);
	osc.stop(time + amp + .05);
	arm(graph, osc, [
		osc,
		lp,
		drive,
		gain
	]);
}
function triggerTonal(graph, time, midi, dur, vel, glide, track, kind, room) {
	const voice = tonalVoice(track.voice);
	const ampLen = Math.max(.05, dur * (.28 + track.decay * .72));
	if (voice === "screech") {
		triggerScreech(graph, time, midi, ampLen, vel, glide, track, kind, room);
		return;
	}
	if (voice === "industrial") {
		triggerIndustrial(graph, time, midi, ampLen, vel, glide, track, kind, room);
		return;
	}
	if (voice === "acid") {
		triggerAcidTone(graph, time, midi, ampLen, vel, glide, track, kind);
		return;
	}
	if (voice === "fm") {
		triggerFm(graph, time, midi, ampLen, vel, glide, track, kind, room);
		return;
	}
	const { ctx } = graph;
	const dest = graph.tracks[kind];
	const pluck = voice === "pluck";
	const detunes = pluck ? [0, -8] : [
		-16,
		-6,
		6,
		15
	];
	const mix = ctx.createGain();
	const oscs = [];
	detunes.forEach((cents, index) => {
		const osc = ctx.createOscillator();
		osc.type = pluck && index === 0 ? "square" : "sawtooth";
		osc.detune.setValueAtTime(cents, time);
		glideFreq(osc.frequency, time, midi + glide, midi, glide === 0 ? 0 : .08);
		osc.connect(mix);
		osc.start(time);
		osc.stop(time + ampLen + .05);
		oscs.push(osc);
	});
	const hp = ctx.createBiquadFilter();
	hp.type = "highpass";
	hp.frequency.value = pluck ? 280 : 180;
	const lp = ctx.createBiquadFilter();
	lp.type = "lowpass";
	lp.Q.value = pluck ? 7 : .8;
	const cutoff = (pluck ? 500 : 380) + track.cutoff * (pluck ? 3200 : 4200);
	envFreq(lp.frequency, time, ampLen, cutoff, pluck ? Math.max(240, cutoff * .22) : Math.max(280, cutoff * .45));
	const drive = shaper(graph, (pluck ? .05 : .12) + track.drive * (pluck ? .25 : .55));
	const gain = ctx.createGain();
	const peak = (pluck ? .28 : kind === "chord" ? .15 : .2) * vel;
	adsr(gain.gain, time, ampLen, peak);
	mix.connect(hp);
	hp.connect(lp);
	lp.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	const send = ctx.createGain();
	adsr(send.gain, time, ampLen, (pluck ? .04 : .1) * room * vel);
	drive.connect(send);
	send.connect(graph.reverbIn);
	arm(graph, oscs[0], [
		...oscs,
		mix,
		hp,
		lp,
		drive,
		gain,
		send
	]);
}
function triggerScreech(graph, time, midi, dur, vel, glide, track, kind, room) {
	const { ctx } = graph;
	const dest = graph.tracks[kind];
	const oscs = [];
	const mix = ctx.createGain();
	["sawtooth", "square"].forEach((type, index) => {
		const osc = ctx.createOscillator();
		osc.type = type;
		osc.detune.setValueAtTime(index === 0 ? -6 : 9, time);
		glideFreq(osc.frequency, time, midi + glide, midi, .07 + track.decay * .05);
		osc.connect(mix);
		osc.start(time);
		osc.stop(time + dur + .05);
		oscs.push(osc);
	});
	const bp = ctx.createBiquadFilter();
	bp.type = "bandpass";
	bp.Q.value = 7 + track.cutoff * 5;
	const startF = 280 + track.cutoff * 500;
	const peakF = 1100 + track.cutoff * 2800;
	envFreq(bp.frequency, time, dur, startF, peakF);
	const drive = shaper(graph, .55 + track.drive * .45);
	const gain = ctx.createGain();
	adsr(gain.gain, time, dur, .24 * vel);
	mix.connect(bp);
	bp.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	const send = ctx.createGain();
	adsr(send.gain, time, dur, .16 * room * vel);
	drive.connect(send);
	send.connect(graph.reverbIn);
	arm(graph, oscs[0], [
		...oscs,
		mix,
		bp,
		drive,
		gain,
		send
	]);
}
function triggerIndustrial(graph, time, midi, dur, vel, glide, track, kind, room) {
	const { ctx } = graph;
	const dest = graph.tracks[kind];
	const carrier = ctx.createOscillator();
	carrier.type = "sawtooth";
	const glideSec = glide === 0 ? 0 : .05;
	glideFreq(carrier.frequency, time, midi + glide, midi, glideSec);
	const ratio = 1.99 + track.cutoff * 1.35;
	const mod = ctx.createOscillator();
	mod.type = "sine";
	const from = Math.max(1, midiToFreq(midi + glide) * ratio);
	const to = Math.max(1, midiToFreq(midi) * ratio);
	mod.frequency.setValueAtTime(from, time);
	if (Math.abs(from - to) > 1) mod.frequency.exponentialRampToValueAtTime(to, time + Math.max(.02, glideSec));
	const modDepth = ctx.createGain();
	const depth = 30 + track.drive * 260;
	modDepth.gain.setValueAtTime(depth, time);
	modDepth.gain.exponentialRampToValueAtTime(Math.max(8, depth * .22), time + dur);
	mod.connect(modDepth);
	modDepth.connect(carrier.frequency);
	const bp = ctx.createBiquadFilter();
	bp.type = "bandpass";
	bp.Q.value = 4 + track.cutoff * 4;
	envFreq(bp.frequency, time, dur, 420 + track.cutoff * 400, 1400 + track.cutoff * 2200);
	const drive = shaper(graph, .7 + track.drive * .3);
	const gain = ctx.createGain();
	adsr(gain.gain, time, dur, (kind === "chord" ? .11 : .16) * vel);
	carrier.connect(bp);
	bp.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	const src = ctx.createBufferSource();
	src.buffer = noise(ctx);
	const noiseBp = ctx.createBiquadFilter();
	noiseBp.type = "bandpass";
	noiseBp.frequency.value = 900 + track.cutoff * 1600;
	noiseBp.Q.value = 2.5;
	const noiseGain = ctx.createGain();
	adsr(noiseGain.gain, time, Math.min(dur, .12), .08 * vel);
	src.connect(noiseBp);
	noiseBp.connect(noiseGain);
	noiseGain.connect(drive);
	const send = ctx.createGain();
	adsr(send.gain, time, dur + .05, .2 * room * vel);
	drive.connect(send);
	send.connect(graph.reverbIn);
	carrier.start(time);
	mod.start(time);
	src.start(time);
	const end = time + dur + .05;
	carrier.stop(end);
	mod.stop(end);
	src.stop(end);
	arm(graph, carrier, [
		carrier,
		mod,
		modDepth,
		bp,
		drive,
		gain,
		src,
		noiseBp,
		noiseGain,
		send
	]);
}
function triggerAcidTone(graph, time, midi, dur, vel, glide, track, kind) {
	const { ctx } = graph;
	const dest = graph.tracks[kind];
	const osc = ctx.createOscillator();
	osc.type = "sawtooth";
	glideFreq(osc.frequency, time, midi + glide, midi, glide === 0 ? 0 : .05);
	const lp = ctx.createBiquadFilter();
	lp.type = "lowpass";
	lp.Q.value = 8 + track.cutoff * 7;
	envFreq(lp.frequency, time, dur, 700 + track.cutoff * 3600, 180 + track.decay * 260);
	const drive = shaper(graph, .4 + track.drive * .5);
	const gain = ctx.createGain();
	adsr(gain.gain, time, dur, (kind === "chord" ? .1 : .16) * vel);
	osc.connect(lp);
	lp.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	osc.start(time);
	osc.stop(time + dur + .04);
	arm(graph, osc, [
		osc,
		lp,
		drive,
		gain
	]);
}
function triggerFm(graph, time, midi, dur, vel, glide, track, kind, room) {
	const { ctx } = graph;
	const dest = graph.tracks[kind];
	const carrier = ctx.createOscillator();
	carrier.type = "sine";
	const glideSec = glide === 0 ? 0 : .06;
	glideFreq(carrier.frequency, time, midi + glide, midi, glideSec);
	const mod = ctx.createOscillator();
	mod.type = "sine";
	const ratio = track.cutoff > .55 ? 3.01 : 1.5;
	const from = Math.max(1, midiToFreq(midi + glide) * ratio);
	const to = Math.max(1, midiToFreq(midi) * ratio);
	mod.frequency.setValueAtTime(from, time);
	if (Math.abs(from - to) > 1) mod.frequency.exponentialRampToValueAtTime(to, time + Math.max(.02, glideSec));
	const depthNode = ctx.createGain();
	const depth = 80 + track.drive * 520;
	depthNode.gain.setValueAtTime(depth, time);
	depthNode.gain.exponentialRampToValueAtTime(20, time + dur);
	mod.connect(depthNode);
	depthNode.connect(carrier.frequency);
	const bp = ctx.createBiquadFilter();
	bp.type = "bandpass";
	bp.Q.value = 3.5;
	bp.frequency.value = 900 + track.cutoff * 1800;
	const drive = shaper(graph, .45 + track.drive * .5);
	const gain = ctx.createGain();
	adsr(gain.gain, time, dur, (kind === "chord" ? .12 : .18) * vel);
	carrier.connect(bp);
	bp.connect(drive);
	drive.connect(gain);
	gain.connect(dest);
	const send = ctx.createGain();
	adsr(send.gain, time, dur, .14 * room * vel);
	drive.connect(send);
	send.connect(graph.reverbIn);
	carrier.start(time);
	mod.start(time);
	const end = time + dur + .04;
	carrier.stop(end);
	mod.stop(end);
	arm(graph, carrier, [
		carrier,
		mod,
		depthNode,
		bp,
		drive,
		gain,
		send
	]);
}
function triggerHat(graph, time, open, vel, track) {
	const { ctx } = graph;
	const src = ctx.createBufferSource();
	src.buffer = noise(ctx);
	const hp = ctx.createBiquadFilter();
	hp.type = "highpass";
	hp.frequency.value = 5e3 + track.cutoff * 4e3;
	const bp = ctx.createBiquadFilter();
	bp.type = "bandpass";
	bp.frequency.value = 8e3;
	bp.Q.value = .6;
	const gain = ctx.createGain();
	const dur = open ? .09 + track.decay * .16 : .02 + track.decay * .045;
	adsr(gain.gain, time, dur, (open ? .28 : .2) * vel);
	src.connect(hp);
	hp.connect(bp);
	bp.connect(gain);
	gain.connect(graph.tracks.hat);
	src.start(time);
	src.stop(time + dur + .02);
	arm(graph, src, [
		src,
		hp,
		bp,
		gain
	]);
}
function triggerClap(graph, time, vel, track, room) {
	const { ctx } = graph;
	const bursts = [
		0,
		.011,
		.022
	];
	const nodes = [];
	let first = null;
	const dur = .1 + track.decay * .12;
	for (const offset of bursts) {
		const src = ctx.createBufferSource();
		src.buffer = noise(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.value = 1e3 + track.cutoff * 1400;
		bp.Q.value = .9;
		const gain = ctx.createGain();
		adsr(gain.gain, time + offset, offset === bursts[2] ? dur : .028, .32 * vel);
		src.connect(bp);
		bp.connect(gain);
		gain.connect(graph.tracks.clap);
		if (offset === bursts[2]) {
			const send = ctx.createGain();
			adsr(send.gain, time + offset, dur, .22 * room * vel);
			bp.connect(send);
			send.connect(graph.reverbIn);
			nodes.push(send);
		}
		src.start(time + offset);
		src.stop(time + offset + dur + .02);
		if (!first) first = src;
		nodes.push(src, bp, gain);
	}
	if (first) arm(graph, first, nodes);
}
function triggerRiser(graph, time, dur, room) {
	const { ctx } = graph;
	const osc = ctx.createOscillator();
	osc.type = "sawtooth";
	osc.frequency.setValueAtTime(90, time);
	osc.frequency.exponentialRampToValueAtTime(1400, time + dur);
	const src = ctx.createBufferSource();
	src.buffer = noise(ctx);
	const bp = ctx.createBiquadFilter();
	bp.type = "bandpass";
	bp.Q.value = 5;
	bp.frequency.setValueAtTime(180, time);
	bp.frequency.exponentialRampToValueAtTime(5200, time + dur);
	const drive = shaper(graph, .82);
	const gain = ctx.createGain();
	gain.gain.setValueAtTime(0, time);
	gain.gain.linearRampToValueAtTime(.2, time + dur * .88);
	gain.gain.linearRampToValueAtTime(0, time + dur);
	const send = ctx.createGain();
	send.gain.value = .4 + room * .55;
	osc.connect(drive);
	src.connect(bp);
	bp.connect(drive);
	drive.connect(gain);
	gain.connect(graph.master);
	gain.connect(send);
	send.connect(graph.reverbIn);
	osc.start(time);
	src.start(time);
	const end = time + dur + .02;
	osc.stop(end);
	src.stop(end);
	arm(graph, osc, [
		osc,
		src,
		bp,
		drive,
		gain,
		send
	]);
}
function triggerSwell(graph, time, dur, room) {
	const { ctx } = graph;
	const src = ctx.createBufferSource();
	src.buffer = noise(ctx);
	const bp = ctx.createBiquadFilter();
	bp.type = "bandpass";
	bp.Q.value = 2.6;
	const span = Math.max(.14, dur);
	bp.frequency.setValueAtTime(260, time);
	bp.frequency.exponentialRampToValueAtTime(3800, time + span);
	const drive = shaper(graph, .7);
	const gain = ctx.createGain();
	gain.gain.setValueAtTime(.001, time);
	gain.gain.exponentialRampToValueAtTime(.14 + room * .14, time + span * .9);
	gain.gain.linearRampToValueAtTime(1e-4, time + span);
	const wet = ctx.createGain();
	wet.gain.value = .9;
	const dry = ctx.createGain();
	dry.gain.value = .18;
	src.connect(bp);
	bp.connect(drive);
	drive.connect(gain);
	gain.connect(wet);
	wet.connect(graph.reverbIn);
	gain.connect(dry);
	dry.connect(graph.tracks.kick);
	src.start(time);
	src.stop(time + span + .03);
	arm(graph, src, [
		src,
		bp,
		drive,
		gain,
		wet,
		dry
	]);
}
function triggerImpact(graph, time, room) {
	const { ctx } = graph;
	const src = ctx.createBufferSource();
	src.buffer = noise(ctx);
	const bp = ctx.createBiquadFilter();
	bp.type = "bandpass";
	bp.Q.value = 1.2;
	bp.frequency.setValueAtTime(1600, time);
	bp.frequency.exponentialRampToValueAtTime(180, time + .22);
	const drive = shaper(graph, .75);
	const gain = ctx.createGain();
	adsr(gain.gain, time, .2, .16 + room * .08);
	src.connect(bp);
	bp.connect(drive);
	drive.connect(gain);
	gain.connect(graph.tracks.kick);
	const send = ctx.createGain();
	adsr(send.gain, time, .45, .35 + room * .3);
	drive.connect(send);
	send.connect(graph.reverbIn);
	const sub = ctx.createOscillator();
	sub.type = "sine";
	sub.frequency.setValueAtTime(92, time);
	sub.frequency.exponentialRampToValueAtTime(36, time + .16);
	const subGain = ctx.createGain();
	adsr(subGain.gain, time, .22, .4);
	sub.connect(subGain);
	subGain.connect(graph.tracks.kick);
	src.start(time);
	sub.start(time);
	src.stop(time + .28);
	sub.stop(time + .26);
	arm(graph, src, [
		src,
		bp,
		drive,
		gain,
		send,
		sub,
		subGain
	]);
}
function glideFreq(param, time, fromMidi, toMidi, glideSec) {
	const from = Math.max(1, midiToFreq(fromMidi));
	const to = Math.max(1, midiToFreq(toMidi));
	param.setValueAtTime(from, time);
	if (glideSec > .004 && Math.abs(from - to) > .5) param.exponentialRampToValueAtTime(to, time + glideSec);
}
function envFreq(param, time, dur, from, to) {
	const start = Math.max(30, from);
	const endF = Math.max(30, to);
	const a = Math.min(.08, Math.max(.008, dur * .28));
	const end = time + Math.max(dur, a + .02);
	param.setValueAtTime(start, time);
	param.exponentialRampToValueAtTime(endF, end);
}
function adsr(param, time, dur, peak) {
	const d = Math.max(.03, dur);
	const attack = Math.min(.012, d * .18);
	const release = Math.min(.05, d * .32);
	const sustain = Math.max(time + attack + .004, time + d - release);
	const end = Math.max(sustain + .004, time + d);
	const level = Math.max(0, peak);
	param.setValueAtTime(0, time);
	param.linearRampToValueAtTime(level, time + attack);
	param.linearRampToValueAtTime(level, sustain);
	param.linearRampToValueAtTime(0, end);
}
function shaper(graph, amount) {
	const ws = graph.ctx.createWaveShaper();
	const q = Math.max(0, Math.min(8, Math.round(amount * 8)));
	let curve = graph.curves.get(q);
	if (!curve) {
		curve = distortionCurve(q / 8);
		graph.curves.set(q, curve);
	}
	ws.curve = curve;
	ws.oversample = "2x";
	return ws;
}
function distortionCurve(amount) {
	const n = 512;
	const curve = new Float32Array(n);
	const k = 2 + amount * 60;
	for (let i = 0; i < n; i += 1) {
		const x = i / 511 * 2 - 1;
		curve[i] = (1 + k) * x / (1 + k * Math.abs(x));
	}
	return curve;
}
function softClip(amount = 1.35) {
	const n = 1024;
	const curve = new Float32Array(n);
	for (let i = 0; i < n; i += 1) {
		const x = i / 1023 * 2 - 1;
		curve[i] = Math.tanh(x * amount);
	}
	return curve;
}
function plateImpulse(ctx) {
	const cached = plateCache.get(ctx);
	if (cached) return cached;
	const rate = ctx.sampleRate;
	const len = Math.floor(rate * 1.15);
	const buffer = ctx.createBuffer(2, len, rate);
	const early = [
		.007,
		.013,
		.019,
		.029,
		.041,
		.057
	];
	for (let ch = 0; ch < 2; ch += 1) {
		const data = buffer.getChannelData(ch);
		for (let e = 0; e < early.length; e += 1) {
			const i = Math.floor(early[e] * rate) + ch * 11;
			if (i < len) data[i] += (ch === 0 ? .55 : -.48) * (.45 + e * .06);
		}
		let low = 0;
		for (let i = 0; i < len; i += 1) {
			const t = i / rate;
			const env = Math.exp(-3.1 * t) * (1 - Math.exp(-90 * t));
			const n = Math.random() * 2 - 1;
			const coeff = Math.max(.05, .55 * Math.exp(-1.6 * t));
			low += (n - low) * coeff;
			const flutter = Math.sin(2 * Math.PI * (210 + ch * 37) * t) * Math.exp(-8 * t) * .18;
			data[i] += (low + flutter) * env * .62;
		}
		let peak = 1e-4;
		for (let i = 0; i < len; i += 1) peak = Math.max(peak, Math.abs(data[i]));
		const gain = .85 / peak;
		for (let i = 0; i < len; i += 1) data[i] *= gain;
	}
	plateCache.set(ctx, buffer);
	return buffer;
}
function sidechain(graph, time, grit) {
	const amount = clamp01(grit);
	const depth = Math.max(.05, .2 - amount * .14);
	const recover = Math.max(.045, .105 - amount * .04);
	const ctx = graph.ctx;
	const duckAt = ctx instanceof AudioContext ? Math.max(time, ctx.currentTime) : time;
	try {
		graph.duck.gain.setValueAtTime(depth, duckAt);
		graph.duck.gain.linearRampToValueAtTime(1, duckAt + recover);
	} catch {
		const now = ctx.currentTime;
		graph.duck.gain.cancelScheduledValues(now);
		graph.duck.gain.setValueAtTime(1, now);
	}
}
function kickFlavor(voice, midi) {
	if (midi === 37 || voice === "metal") return "metal";
	if (voice === "tail") return "tail";
	return "punch";
}
function tonalVoice(voice) {
	if (voice === "screech" || voice === "pluck" || voice === "industrial" || voice === "acid" || voice === "fm") return voice;
	return "supersaw";
}
function clamp01(n) {
	if (!Number.isFinite(n)) return 0;
	return Math.min(1, Math.max(0, n));
}
function noise(ctx) {
	let buffer = noiseCache.get(ctx);
	if (!buffer) {
		buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate), ctx.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
		noiseCache.set(ctx, buffer);
	}
	return buffer;
}
function arm(graph, source, nodes) {
	graph.sources.push(source);
	source.onended = () => {
		const index = graph.sources.indexOf(source);
		if (index >= 0) graph.sources.splice(index, 1);
		for (const node of nodes) try {
			node.disconnect();
		} catch {}
	};
}
function stopSources(graph) {
	const when = graph.ctx.currentTime;
	for (const source of graph.sources.splice(0)) try {
		source.stop(when + .01);
	} catch {}
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var PPQ = 480;
var TRACK_CHANNEL = {
	kick: 9,
	hat: 9,
	clap: 9,
	chord: 0,
	bass: 1,
	lead: 2
};
var TRACK_NAME = {
	kick: "Kick",
	bass: "Reverse bass",
	chord: "Acordes",
	lead: "Lead",
	hat: "Hats",
	clap: "Clap"
};
function vlq(value) {
	let v = Math.max(0, Math.floor(value));
	const bytes = [v & 127];
	v >>= 7;
	while (v > 0) {
		bytes.push(v & 127 | 128);
		v >>= 7;
	}
	return bytes.reverse();
}
function textMeta(type, text) {
	const safe = text.replace(/[^\x20-\x7e]/g, " ").slice(0, 64);
	const data = Array.from(safe).map((ch) => ch.charCodeAt(0));
	return [
		255,
		type,
		data.length,
		...data
	];
}
function tempoBytes(bpm) {
	const us = Math.max(1, Math.round(6e7 / bpm));
	return [
		255,
		81,
		3,
		us >> 16 & 255,
		us >> 8 & 255,
		us & 255
	];
}
function trackChunk(events) {
	const sorted = events.slice().sort((a, b) => a.tick - b.tick);
	const body = [];
	let last = 0;
	for (const event of sorted) {
		body.push(...vlq(event.tick - last), ...event.data);
		last = event.tick;
	}
	body.push(...vlq(0), 255, 47, 0);
	const out = new Uint8Array(8 + body.length);
	out.set([
		77,
		84,
		114,
		107
	], 0);
	new DataView(out.buffer).setUint32(4, body.length);
	out.set(body, 8);
	return out;
}
function notesToEvents(notes, channel) {
	return notes.slice().sort((a, b) => a.tick - b.tick || Number(a.on) - Number(b.on)).map((ev) => ({
		tick: ev.tick,
		data: [
			ev.on ? 144 | channel : 128 | channel,
			ev.note & 127,
			ev.on ? ev.vel & 127 : 0
		]
	}));
}
function buildMidi(project) {
	const loop16 = loopSixteenths(project);
	const buckets = /* @__PURE__ */ new Map();
	for (const id of [
		"chord",
		"bass",
		"lead",
		"kick",
		"hat",
		"clap"
	]) buckets.set(id, []);
	for (let i = 0; i < loop16; i += 1) {
		const hits = hitsForSlice(project, i);
		for (const h of hits) pushHit(buckets.get(h.track), i, h);
	}
	const header = /* @__PURE__ */ new Uint8Array(14);
	const view = new DataView(header.buffer);
	header.set([
		77,
		84,
		104,
		100
	], 0);
	view.setUint32(4, 6);
	view.setUint16(8, 1);
	view.setUint16(10, 1 + buckets.size);
	view.setUint16(12, PPQ);
	const chunks = [header, trackChunk([
		{
			tick: 0,
			data: tempoBytes(project.bpm)
		},
		{
			tick: 0,
			data: textMeta(3, project.name.slice(0, 48) || "Meow DAW")
		},
		{
			tick: Math.round(totalBeats(activeSteps(project)) * PPQ),
			data: textMeta(1, "loop")
		}
	])];
	for (const [id, notes] of buckets) {
		const events = [{
			tick: 0,
			data: textMeta(3, TRACK_NAME[id])
		}, ...notesToEvents(notes, TRACK_CHANNEL[id])];
		chunks.push(trackChunk(events));
	}
	const size = chunks.reduce((sum, c) => sum + c.length, 0);
	const out = new Uint8Array(size);
	let offset = 0;
	for (const chunk of chunks) {
		out.set(chunk, offset);
		offset += chunk.length;
	}
	return out;
}
function pushHit(bucket, index16, h) {
	const start = Math.round(index16 * (PPQ / 4) + h.offsetBeats * PPQ);
	const end = start + Math.max(30, Math.round(h.durBeats * PPQ));
	const note = Math.max(0, Math.min(127, Math.round(h.midi)));
	const vel = Math.max(1, Math.min(127, Math.round(h.velocity * 110)));
	bucket.push({
		tick: start,
		on: true,
		note,
		vel
	});
	bucket.push({
		tick: end,
		on: false,
		note,
		vel: 0
	});
}
function midiBlob(project) {
	const bytes = buildMidi(project);
	const copy = new ArrayBuffer(bytes.byteLength);
	new Uint8Array(copy).set(bytes);
	return new Blob([copy], { type: "audio/midi" });
}
var SONG = {
	kick: "half",
	bass: "sustain",
	chord: "strum",
	lead: "arp",
	hat: "eighth",
	clap: "off"
};
var HS = {
	kick: "four",
	bass: "reverse",
	chord: "offbeat",
	lead: "seq",
	hat: "eighth",
	clap: "back"
};
var GROUP_MIX = {
	cancion: {
		room: .12,
		grit: .1
	},
	hardstyle: {
		room: .52,
		grit: .66
	},
	techno: {
		room: .3,
		grit: .84
	}
};
var PRESETS = [
	{
		id: "axis",
		group: "cancion",
		name: "I–V–vi–IV",
		blurb: "El eje. Estribillos que siempre cierran.",
		scale: "major",
		bpm: 98,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 4,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 3,
				beats: 4
			}
		],
		patterns: SONG,
		leadVoice: "pluck"
	},
	{
		id: "sensitive",
		group: "cancion",
		name: "vi–IV–I–V",
		blurb: "Empieza en el relativo. Más íntima.",
		scale: "major",
		bpm: 92,
		steps: [
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 3,
				beats: 4
			},
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 4,
				beats: 4
			}
		],
		patterns: SONG,
		leadVoice: "pluck"
	},
	{
		id: "fifties",
		group: "cancion",
		name: "I–vi–IV–V",
		blurb: "Cadencia clásica de canción.",
		scale: "major",
		bpm: 104,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 3,
				beats: 4
			},
			{
				degree: 4,
				beats: 4
			}
		],
		patterns: {
			...SONG,
			chord: "stab"
		},
		leadVoice: "pluck"
	},
	{
		id: "twofive",
		group: "cancion",
		name: "ii–V–I",
		blurb: "Resolución corta para un puente.",
		scale: "major",
		bpm: 110,
		steps: [
			{
				degree: 1,
				beats: 4
			},
			{
				degree: 4,
				beats: 4
			},
			{
				degree: 0,
				beats: 8
			}
		],
		patterns: {
			...SONG,
			chord: "block",
			kick: "off"
		},
		leadVoice: "pluck"
	},
	{
		id: "andalus",
		group: "cancion",
		name: "i–VII–VI–V",
		blurb: "Andaluza. El V queda mayor.",
		scale: "minor",
		bpm: 96,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 6,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 4,
				beats: 4,
				quality: "maj"
			}
		],
		patterns: {
			...SONG,
			chord: "strum"
		},
		leadVoice: "pluck"
	},
	{
		id: "canon",
		group: "cancion",
		name: "Canon",
		blurb: "Ocho acordes, dos tiempos cada uno.",
		scale: "major",
		bpm: 86,
		steps: [
			{
				degree: 0,
				beats: 2
			},
			{
				degree: 4,
				beats: 2
			},
			{
				degree: 5,
				beats: 2
			},
			{
				degree: 2,
				beats: 2
			},
			{
				degree: 3,
				beats: 2
			},
			{
				degree: 0,
				beats: 2
			},
			{
				degree: 3,
				beats: 2
			},
			{
				degree: 4,
				beats: 2
			}
		],
		patterns: {
			...SONG,
			kick: "off",
			chord: "block"
		},
		leadVoice: "supersaw"
	},
	{
		id: "hs-loop",
		group: "hardstyle",
		name: "i–VI–VII–i",
		blurb: "Loop eufórico. Reverse en el contratiempo.",
		scale: "minor",
		bpm: 150,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 6,
				beats: 4
			},
			{
				degree: 0,
				beats: 4
			}
		],
		patterns: HS,
		leadVoice: "supersaw"
	},
	{
		id: "hs-epic",
		group: "hardstyle",
		name: "i–v–VI–VII",
		blurb: "Sube de tensión y no resuelve del todo.",
		scale: "minor",
		bpm: 150,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 4,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 6,
				beats: 4
			}
		],
		patterns: {
			...HS,
			lead: "stab"
		},
		leadVoice: "screech"
	},
	{
		id: "hs-power",
		group: "hardstyle",
		name: "Quintas i–VII–VI",
		blurb: "Power chords. Deja hueco al kick.",
		scale: "minor",
		bpm: 155,
		steps: [
			{
				degree: 0,
				beats: 4,
				quality: "5"
			},
			{
				degree: 6,
				beats: 4,
				quality: "5"
			},
			{
				degree: 5,
				beats: 4,
				quality: "5"
			},
			{
				degree: 6,
				beats: 2,
				quality: "5"
			},
			{
				degree: 0,
				beats: 2,
				quality: "5"
			}
		],
		patterns: {
			...HS,
			chord: "stab",
			lead: "stab"
		},
		leadVoice: "screech"
	},
	{
		id: "hs-dom",
		group: "hardstyle",
		name: "i–VI–III–VII",
		blurb: "Colores mayores dentro del menor.",
		scale: "minor",
		bpm: 148,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 2,
				beats: 4
			},
			{
				degree: 6,
				beats: 4
			}
		],
		patterns: {
			...HS,
			chord: "gate"
		},
		leadVoice: "supersaw"
	},
	{
		id: "hs-dark",
		group: "hardstyle",
		name: "i–bII–bVI–bVII",
		blurb: "Frigia. Rawstyle, más oscuro.",
		scale: "phrygian",
		bpm: 158,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 1,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 6,
				beats: 4
			}
		],
		patterns: {
			...HS,
			hat: "sixteenth",
			lead: "stab"
		},
		leadVoice: "screech"
	},
	{
		id: "hs-drive",
		group: "hardstyle",
		name: "i–iv–VI–V",
		blurb: "El V mayor empuja el drop.",
		scale: "harmonic",
		bpm: 150,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 3,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 4,
				beats: 4
			}
		],
		patterns: {
			...HS,
			bass: "octave"
		},
		leadVoice: "screech"
	},
	{
		id: "hs-drop",
		group: "hardstyle",
		name: "Drop con sala",
		blurb: "Hueco, swell y kick con cola. El golpe entra en el uno.",
		scale: "minor",
		bpm: 150,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 6,
				beats: 4
			},
			{
				degree: 0,
				beats: 4
			}
		],
		patterns: {
			...HS,
			kick: "drop",
			chord: "offbeat",
			lead: "stab"
		},
		leadVoice: "screech",
		voices: {
			kick: "tail",
			chord: "supersaw",
			bass: "supersaw"
		},
		room: .78,
		grit: .74
	},
	{
		id: "hs-tail",
		group: "hardstyle",
		name: "Kick largo",
		blurb: "4/4 con reverberación sucia en cada bombo.",
		scale: "harmonic",
		bpm: 152,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			},
			{
				degree: 3,
				beats: 4
			},
			{
				degree: 6,
				beats: 4
			}
		],
		patterns: {
			...HS,
			kick: "four",
			lead: "stab",
			hat: "offbeat"
		},
		leadVoice: "screech",
		voices: { kick: "tail" },
		room: .86,
		grit: .68
	},
	{
		id: "ht-rumble",
		group: "techno",
		name: "Rumble industrial",
		blurb: "Kick metálico, bajo en 16avos y stabs de chapa.",
		scale: "phrygian",
		bpm: 146,
		steps: [{
			degree: 0,
			beats: 8
		}, {
			degree: 1,
			beats: 8
		}],
		patterns: {
			kick: "four",
			bass: "rumble",
			chord: "offbeat",
			lead: "stab",
			hat: "roll",
			clap: "push"
		},
		voices: {
			kick: "metal",
			bass: "rumble",
			chord: "industrial",
			lead: "industrial"
		},
		room: .36,
		grit: .9
	},
	{
		id: "ht-acid",
		group: "techno",
		name: "Ácido de nave",
		blurb: "Línea resonante, FM arriba y hats en roll.",
		scale: "minor",
		bpm: 142,
		steps: [
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 0,
				beats: 4
			},
			{
				degree: 3,
				beats: 4
			},
			{
				degree: 5,
				beats: 4
			}
		],
		patterns: {
			kick: "stutter",
			bass: "acid",
			chord: "stab",
			lead: "seq",
			hat: "roll",
			clap: "off"
		},
		voices: {
			kick: "metal",
			bass: "acid",
			chord: "acid",
			lead: "fm"
		},
		room: .28,
		grit: .82
	},
	{
		id: "ht-warehouse",
		group: "techno",
		name: "Warehouse",
		blurb: "Hard techno seco. Distorsión al límite, poca sala.",
		scale: "minor",
		bpm: 150,
		steps: [
			{
				degree: 0,
				beats: 4,
				quality: "5"
			},
			{
				degree: 1,
				beats: 4,
				quality: "5"
			},
			{
				degree: 0,
				beats: 4,
				quality: "5"
			},
			{
				degree: 6,
				beats: 4,
				quality: "5"
			}
		],
		patterns: {
			kick: "stutter",
			bass: "rumble",
			chord: "gate",
			lead: "stab",
			hat: "sixteenth",
			clap: "push"
		},
		voices: {
			kick: "metal",
			bass: "rumble",
			chord: "industrial",
			lead: "fm"
		},
		room: .16,
		grit: .94
	}
];
function applyPreset(project, preset) {
	const steps = preset.steps.map((s) => {
		return {
			...makeStep(s.degree, project.root, preset.scale, s.beats, s.quality),
			inversion: s.inversion ?? 0,
			octave: s.octave ?? 4
		};
	});
	const tracks = { ...project.tracks };
	for (const id of Object.keys(tracks)) {
		const pattern = preset.patterns?.[id];
		tracks[id] = { ...tracks[id] };
		if (pattern) tracks[id] = {
			...tracks[id],
			pattern
		};
	}
	if (preset.voices) for (const id of Object.keys(preset.voices)) {
		const voice = preset.voices[id];
		if (voice) tracks[id] = {
			...tracks[id],
			voice
		};
	}
	if (preset.leadVoice) tracks.lead = {
		...tracks.lead,
		voice: preset.leadVoice
	};
	const mix = GROUP_MIX[preset.group];
	return {
		...project,
		scale: preset.scale,
		bpm: preset.bpm ?? project.bpm,
		steps,
		tracks,
		soloStepId: null,
		room: preset.room ?? mix.room,
		grit: preset.grit ?? mix.grit
	};
}
function surpriseSteps(project, count = 4) {
	const length = Math.min(8, Math.max(4, count));
	const degrees = [0];
	const safe = [
		0,
		2,
		3,
		4,
		5,
		6
	].filter((d) => diatonicQuality(project.root, project.scale, d) !== "dim");
	const pool = safe.length ? safe : [
		0,
		3,
		4,
		5
	];
	for (let i = 1; i < length - 1; i += 1) {
		const options = pool.filter((d) => d !== degrees[i - 1]);
		degrees.push(options[Math.floor(Math.random() * options.length)] ?? 0);
	}
	const endings = [
		0,
		4,
		5
	].filter((d) => pool.includes(d) && d !== degrees[degrees.length - 1]);
	const endPool = endings.length ? endings : [0];
	degrees.push(endPool[Math.floor(Math.random() * endPool.length)] ?? 0);
	return degrees.map((degree) => makeStep(degree, project.root, project.scale, 4));
}
var memoryStorage = {
	getItem: () => null,
	setItem: () => void 0,
	removeItem: () => void 0
};
function replaceAt(projects, next) {
	return projects.map((project) => project.id === next.id ? next : project);
}
var useDaw = create()(persist((set, get) => {
	const seed = factoryProject();
	const write = (next, history) => {
		const current = normalizeProject(get().projects.find((p) => p.id === get().activeId) ?? next);
		set({
			projects: replaceAt(get().projects, next),
			activeId: next.id,
			past: history ? [...get().past, current].slice(-30) : get().past,
			selectedStepId: next.steps.some((s) => s.id === get().selectedStepId) ? get().selectedStepId : next.steps[0]?.id ?? null
		});
	};
	return {
		projects: [seed],
		activeId: seed.id,
		selectedStepId: seed.steps[0]?.id ?? null,
		panel: "edit",
		past: [],
		current: () => normalizeProject(get().projects.find((p) => p.id === get().activeId) ?? get().projects[0]),
		commit: (mut) => write(mut(get().current()), true),
		patch: (mut) => write(mut(get().current()), false),
		undo: () => {
			const past = get().past;
			const prev = past[past.length - 1];
			if (!prev) return;
			set({
				projects: replaceAt(get().projects, prev),
				activeId: prev.id,
				past: past.slice(0, -1),
				selectedStepId: prev.steps.some((s) => s.id === get().selectedStepId) ? get().selectedStepId : prev.steps[0]?.id ?? null
			});
		},
		selectStep: (id) => set({ selectedStepId: id }),
		setPanel: (panel) => set({ panel }),
		setBpm: (bpm) => get().patch((p) => ({
			...p,
			bpm: clampBpm(bpm)
		})),
		setLoop: (loop) => get().patch((p) => ({
			...p,
			loop
		})),
		setKey: (root) => get().commit((p) => ({
			...p,
			root: (root % 12 + 12) % 12
		})),
		setScale: (scale) => get().commit((p) => ({
			...p,
			scale
		})),
		setMaster: (master) => get().patch((p) => ({
			...p,
			master
		})),
		setRoom: (room) => get().patch((p) => ({
			...p,
			room: Math.min(1, Math.max(0, room))
		})),
		setGrit: (grit) => get().patch((p) => ({
			...p,
			grit: Math.min(1, Math.max(0, grit))
		})),
		setBassOctave: (octave) => get().commit((p) => ({
			...p,
			bassOctave: octave
		})),
		setTrack: (id, partial) => get().patch((p) => ({
			...p,
			tracks: {
				...p.tracks,
				[id]: {
					...p.tracks[id],
					...partial
				}
			}
		})),
		setDegree: (id, degree) => get().commit((p) => ({
			...p,
			steps: p.steps.map((step) => step.id === id ? {
				...step,
				degree,
				root: degreeRoot(p.root, p.scale, degree),
				quality: diatonicQuality(p.root, p.scale, degree),
				lockQuality: false
			} : step)
		})),
		setQuality: (id, quality) => get().commit((p) => ({
			...p,
			steps: p.steps.map((step) => step.id === id ? {
				...step,
				quality,
				lockQuality: true
			} : step)
		})),
		setBeats: (id, beats) => get().commit((p) => ({
			...p,
			steps: p.steps.map((step) => step.id === id ? {
				...step,
				beats
			} : step)
		})),
		setInversion: (id, inversion) => get().commit((p) => ({
			...p,
			steps: p.steps.map((step) => step.id === id ? {
				...step,
				inversion
			} : step)
		})),
		setOctave: (id, octave) => get().commit((p) => ({
			...p,
			steps: p.steps.map((step) => step.id === id ? {
				...step,
				octave
			} : step)
		})),
		setChromatic: (id, root) => get().commit((p) => ({
			...p,
			steps: p.steps.map((step) => step.id === id ? {
				...step,
				degree: null,
				root: (root % 12 + 12) % 12,
				lockQuality: true
			} : step)
		})),
		moveStep: (id, dir) => get().commit((p) => {
			const steps = p.steps.slice();
			const index = steps.findIndex((s) => s.id === id);
			const next = index + dir;
			if (index < 0 || next < 0 || next >= steps.length) return p;
			const [item] = steps.splice(index, 1);
			steps.splice(next, 0, item);
			return {
				...p,
				steps
			};
		}),
		duplicateStep: (id) => get().commit((p) => {
			const index = p.steps.findIndex((s) => s.id === id);
			if (index < 0) return p;
			const steps = p.steps.slice();
			steps.splice(index + 1, 0, {
				...steps[index],
				id: uid()
			});
			return {
				...p,
				steps
			};
		}),
		deleteStep: (id) => get().commit((p) => {
			if (p.steps.length < 2) return p;
			return {
				...p,
				steps: p.steps.filter((s) => s.id !== id),
				soloStepId: p.soloStepId === id ? null : p.soloStepId
			};
		}),
		addStep: () => get().commit((p) => ({
			...p,
			steps: [...p.steps, makeStep(0, p.root, p.scale, 4)]
		})),
		soloStep: (id) => get().commit((p) => ({
			...p,
			soloStepId: p.soloStepId === id ? null : id
		})),
		paintLead: (index, step) => get().commit((p) => {
			const lead = p.lead.slice();
			lead[index] = step;
			return {
				...p,
				lead
			};
		}),
		clearLead: () => get().commit((p) => ({
			...p,
			lead: Array.from({ length: 16 }, () => null)
		})),
		loadHook: () => get().commit((p) => ({
			...p,
			lead: factoryProject().lead
		})),
		applyPresetId: (id) => {
			const preset = PRESETS.find((item) => item.id === id);
			if (!preset) return;
			get().commit((p) => applyPreset(p, preset));
		},
		surprise: () => get().commit((p) => ({
			...p,
			steps: surpriseSteps(p, p.steps.length),
			soloStepId: null
		})),
		rename: (name) => get().patch((p) => ({
			...p,
			name: name.slice(0, 48)
		})),
		newProject: () => {
			const project = blankProject();
			set({
				projects: [...get().projects, project],
				activeId: project.id,
				selectedStepId: project.steps[0]?.id ?? null,
				past: []
			});
		},
		duplicateProject: () => {
			const copy = {
				...get().current(),
				id: uid(),
				name: `${get().current().name} copia`
			};
			set({
				projects: [...get().projects, copy],
				activeId: copy.id,
				selectedStepId: copy.steps[0]?.id ?? null,
				past: []
			});
		},
		deleteProject: () => {
			const { projects, activeId } = get();
			if (projects.length < 2) return;
			const next = projects.filter((p) => p.id !== activeId);
			set({
				projects: next,
				activeId: next[0].id,
				selectedStepId: next[0].steps[0]?.id ?? null,
				past: []
			});
		},
		switchProject: (id) => {
			const project = get().projects.find((p) => p.id === id);
			if (!project) return;
			set({
				activeId: id,
				selectedStepId: project.steps[0]?.id ?? null,
				past: []
			});
		}
	};
}, {
	name: "meow-daw-v1",
	skipHydration: true,
	storage: createJSONStorage(() => typeof window === "undefined" ? memoryStorage : localStorage),
	partialize: (state) => ({
		projects: state.projects,
		activeId: state.activeId,
		selectedStepId: state.selectedStepId,
		panel: state.panel
	}),
	merge: (persisted, current) => {
		const saved = persisted;
		const projects = (saved.projects?.length ? saved.projects : current.projects).map((p) => normalizeProject(p));
		const activeId = projects.some((p) => p.id === saved.activeId) ? saved.activeId : projects[0].id;
		const active = projects.find((p) => p.id === activeId) ?? projects[0];
		const selected = active.steps.some((s) => s.id === saved.selectedStepId) ? saved.selectedStepId : active.steps[0]?.id ?? null;
		return {
			...current,
			projects,
			activeId,
			selectedStepId: selected,
			panel: saved.panel ?? current.panel
		};
	}
}));
var TRACK_META = {
	kick: {
		label: "Bombo",
		hint: "Hardstyle con pitch, drop con cola en la sala, o industrial corto.",
		knobs: [
			{
				key: "drive",
				label: "Distorsión"
			},
			{
				key: "decay",
				label: "Cola"
			},
			{
				key: "cutoff",
				label: "Punch"
			}
		]
	},
	bass: {
		label: "Bajo",
		hint: "Reverse que cae, rumble en 16avos o línea ácida.",
		knobs: [
			{
				key: "drive",
				label: "Distorsión"
			},
			{
				key: "cutoff",
				label: "Corte"
			},
			{
				key: "decay",
				label: "Glide"
			}
		]
	},
	chord: {
		label: "Acordes",
		hint: "Supersaw, stab industrial, ácido o screech. El offbeat deja el uno al kick.",
		knobs: [
			{
				key: "drive",
				label: "Drive"
			},
			{
				key: "cutoff",
				label: "Corte"
			},
			{
				key: "decay",
				label: "Decay"
			}
		]
	},
	lead: {
		label: "Lead",
		hint: "Supersaw, screech, industrial, ácido o FM. La secuencia sigue la escala.",
		knobs: [
			{
				key: "drive",
				label: "Drive"
			},
			{
				key: "cutoff",
				label: "Corte"
			},
			{
				key: "decay",
				label: "Decay"
			}
		]
	},
	hat: {
		label: "Hi-hat",
		hint: "Ruido corto, arriba del bombo.",
		knobs: [
			{
				key: "cutoff",
				label: "Brillo"
			},
			{
				key: "decay",
				label: "Largo"
			},
			{
				key: "drive",
				label: "Aire"
			}
		]
	},
	clap: {
		label: "Clap",
		hint: "Palmada en el 2 y el 4.",
		knobs: [
			{
				key: "cutoff",
				label: "Tono"
			},
			{
				key: "decay",
				label: "Cola"
			},
			{
				key: "drive",
				label: "Cuerpo"
			}
		]
	}
};
var PATTERN_OPTIONS = {
	kick: [
		{
			id: "four",
			label: "4/4"
		},
		{
			id: "drop",
			label: "Drop"
		},
		{
			id: "stutter",
			label: "Stutter"
		},
		{
			id: "half",
			label: "Medio"
		},
		{
			id: "break",
			label: "Break"
		},
		{
			id: "offbeat",
			label: "&"
		},
		{
			id: "off",
			label: "Off"
		}
	],
	bass: [
		{
			id: "reverse",
			label: "Reverse"
		},
		{
			id: "rumble",
			label: "Rumble"
		},
		{
			id: "acid",
			label: "Ácido"
		},
		{
			id: "offbeat",
			label: "Offbeat"
		},
		{
			id: "rolling",
			label: "Roll"
		},
		{
			id: "sustain",
			label: "Sostenido"
		},
		{
			id: "octave",
			label: "Octavas"
		},
		{
			id: "off",
			label: "Off"
		}
	],
	chord: [
		{
			id: "block",
			label: "Bloque"
		},
		{
			id: "stab",
			label: "Stab"
		},
		{
			id: "offbeat",
			label: "Offbeat"
		},
		{
			id: "strum",
			label: "Rasgueo"
		},
		{
			id: "arpup",
			label: "Arp ↑"
		},
		{
			id: "arpdown",
			label: "Arp ↓"
		},
		{
			id: "arpud",
			label: "Arp ↕"
		},
		{
			id: "gate",
			label: "Gate"
		},
		{
			id: "off",
			label: "Off"
		}
	],
	lead: [
		{
			id: "seq",
			label: "Secuencia"
		},
		{
			id: "arp",
			label: "Arpegio"
		},
		{
			id: "stab",
			label: "Stab"
		},
		{
			id: "off",
			label: "Off"
		}
	],
	hat: [
		{
			id: "eighth",
			label: "8vos"
		},
		{
			id: "sixteenth",
			label: "16vos"
		},
		{
			id: "roll",
			label: "Roll"
		},
		{
			id: "offbeat",
			label: "&"
		},
		{
			id: "off",
			label: "Off"
		}
	],
	clap: [
		{
			id: "back",
			label: "2 y 4"
		},
		{
			id: "push",
			label: "Industrial"
		},
		{
			id: "off",
			label: "Off"
		}
	]
};
var VOICE_OPTIONS = {
	kick: [
		{
			id: "punch",
			label: "Hardstyle"
		},
		{
			id: "tail",
			label: "Drop + sala"
		},
		{
			id: "metal",
			label: "Industrial"
		}
	],
	bass: [
		{
			id: "supersaw",
			label: "Reverse"
		},
		{
			id: "rumble",
			label: "Rumble"
		},
		{
			id: "acid",
			label: "Ácido"
		}
	],
	chord: [
		{
			id: "supersaw",
			label: "Supersaw"
		},
		{
			id: "industrial",
			label: "Industrial"
		},
		{
			id: "acid",
			label: "Ácido"
		},
		{
			id: "screech",
			label: "Screech"
		},
		{
			id: "fm",
			label: "FM"
		}
	],
	lead: [
		{
			id: "supersaw",
			label: "Supersaw"
		},
		{
			id: "screech",
			label: "Screech"
		},
		{
			id: "industrial",
			label: "Industrial"
		},
		{
			id: "acid",
			label: "Ácido"
		},
		{
			id: "fm",
			label: "FM"
		},
		{
			id: "pluck",
			label: "Pluck"
		}
	],
	hat: [],
	clap: []
};
function useProject() {
	return normalizeProject(useDaw((s) => s.projects.find((p) => p.id === s.activeId) ?? s.projects[0]));
}
function usePlayIndex() {
	const [index, setIndex] = (0, import_react.useState)(-1);
	(0, import_react.useEffect)(() => {
		let frame = 0;
		let last = -2;
		const loop = () => {
			const next = getPlayIndex();
			if (next !== last) {
				last = next;
				setIndex(next);
			}
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(frame);
	}, []);
	return index;
}
function Panel({ title, action, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl border border-line bg-surface p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-mono text-xs uppercase tracking-widest text-muted",
				children: title
			}), action]
		}), children]
	});
}
function Choice({ active, onClick, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		"aria-pressed": active,
		className: cn("min-h-11 rounded-lg border px-3 text-sm font-semibold", active ? "border-transparent bg-primary text-ink" : "border-line bg-raised text-fg", className),
		children
	});
}
function Slider({ label, value, min, max, step, display, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mb-1 flex items-center justify-between gap-3 text-xs text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-fg tabular-nums",
				children: display
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "daw-range",
			type: "range",
			min,
			max,
			step,
			value,
			"aria-valuetext": display,
			onChange: (event) => onChange(Number(event.target.value))
		})]
	});
}
var BARS = 36;
function Visualizer() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const root = ref.current;
		if (!root) return;
		const bars = Array.from(root.querySelectorAll("[data-bar]"));
		const data = /* @__PURE__ */ new Uint8Array(128);
		let frame = 0;
		const draw = () => {
			frame = requestAnimationFrame(draw);
			const analyser = getAnalyser();
			if (analyser) analyser.getByteFrequencyData(data.subarray(0, Math.min(data.length, analyser.frequencyBinCount)));
			for (let i = 0; i < bars.length; i += 1) {
				const idx = Math.min(data.length - 1, Math.floor(i / bars.length * data.length * .72));
				const v = analyser ? (data[idx] ?? 0) / 255 : .12 + i % 6 * .03;
				bars[i].style.transform = `scaleY(${Math.max(.08, v)})`;
			}
		};
		frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "flex h-24 items-end gap-1 overflow-hidden rounded-xl border border-line bg-ink px-3 py-3 lg:h-32",
		"aria-hidden": "true",
		children: Array.from({ length: BARS }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"data-bar": true,
			className: "h-full min-w-0 flex-1 origin-bottom rounded-sm bg-primary"
		}, i))
	});
}
var BEATS = [
	1,
	2,
	3,
	4,
	8
];
var WIDTH = {
	1: "w-16",
	2: "w-28",
	3: "w-36",
	4: "w-44",
	8: "w-64"
};
function Studio() {
	const project = useProject();
	const panel = useDaw((s) => s.panel);
	const setPanel = useDaw((s) => s.setPanel);
	const playIndex = usePlayIndex();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 pt-4 pb-36",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { project }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Visualizer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NowPlaying, {
				project,
				playIndex
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChordStrip, {
				project,
				playIndex
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				children: [
					["edit", "Acorde"],
					["patterns", "Patrones"],
					["lead", "Lead"],
					["mix", "Mezcla"],
					["export", "Exportar"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					active: panel === id,
					onClick: () => setPanel(id),
					className: "shrink-0",
					children: label
				}, id))
			}),
			panel === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, { project }),
			panel === "patterns" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Patterns, { project }),
			panel === "lead" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadPanel, {
				project,
				playIndex
			}),
			panel === "mix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mixer, { project }),
			panel === "export" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportPanel, { project })
		]
	});
}
function Header({ project }) {
	const projects = useDaw((s) => s.projects);
	const rename = useDaw((s) => s.rename);
	const switchProject = useDaw((s) => s.switchProject);
	const newProject = useDaw((s) => s.newProject);
	const duplicateProject = useDaw((s) => s.duplicateProject);
	const deleteProject = useDaw((s) => s.deleteProject);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-11 items-center justify-center rounded-xl bg-primary text-ink",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cat, {
						className: "size-6",
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xl leading-none font-extrabold tracking-tight",
					children: ["MEOW ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-sm font-medium text-honey",
						children: "DAW"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Kicks, drops y hard techno"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Nombre del proyecto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: project.name,
						onChange: (event) => rename(event.target.value),
						className: "min-h-11 w-full rounded-lg border border-line bg-surface px-3 text-base font-semibold",
						maxLength: 48
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Proyectos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: project.id,
						onChange: (event) => switchProject(event.target.value),
						className: "min-h-11 w-full rounded-lg border border-line bg-raised px-3 font-mono text-sm sm:max-w-56",
						children: projects.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item.id,
							children: item.name
						}, item.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						onClick: newProject,
						children: "Nuevo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						onClick: duplicateProject,
						children: "Duplicar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						onClick: deleteProject,
						className: projects.length < 2 ? "opacity-40" : void 0,
						children: "Borrar"
					})
				]
			})
		]
	});
}
function NowPlaying({ project, playIndex }) {
	const flats = prefersFlats(project.root, project.scale);
	const located = playIndex >= 0 ? stepAtSixteenth(project, playIndex) : null;
	const selectedId = useDaw((s) => s.selectedStepId);
	const selected = project.steps.find((s) => s.id === selectedId) ?? project.steps[0];
	const resolved = resolveStep(located?.step ?? selected, project);
	const symbol = chordSymbol(resolved.root, resolved.quality, flats);
	const roman = resolved.degree === null ? "crom" : romanNumeral(resolved.degree, resolved.quality);
	const sentence = activeSteps(project).map((item) => {
		const chord = resolveStep(item, project);
		return chord.degree === null ? chordSymbol(chord.root, chord.quality, flats) : romanNumeral(chord.degree, chord.quality);
	}).join("  ·  ");
	const beats = totalBeats(activeSteps(project));
	const bars = beats / 4;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex items-end justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted",
					children: [
						playIndex >= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "live-dot size-2 rounded-full bg-primary",
							"aria-hidden": "true"
						}),
						playIndex >= 0 ? "Sonando" : "Listo",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums text-honey",
							children: formatPosition(Math.max(0, playIndex))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-5xl leading-none font-extrabold tracking-tight sm:text-6xl",
					children: symbol
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 truncate font-mono text-sm text-honey",
					children: roman
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 truncate text-sm text-muted",
					children: sentence
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shrink-0 text-right",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-sm text-fg",
				children: [
					keyName(project.root, project.scale),
					" ",
					SCALES[project.scale].name
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-xs text-muted tabular-nums",
				children: [
					beats,
					" tiempos",
					Number.isInteger(bars) ? ` · ${bars} compases` : ""
				]
			})]
		})]
	});
}
function ChordStrip({ project, playIndex }) {
	const selectedId = useDaw((s) => s.selectedStepId);
	const selectStep = useDaw((s) => s.selectStep);
	const addStep = useDaw((s) => s.addStep);
	const flats = prefersFlats(project.root, project.scale);
	const playingId = playIndex >= 0 ? stepAtSixteenth(project, playIndex).step.id : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-2 overflow-x-auto pb-1",
		children: [project.steps.map((step, index) => {
			const resolved = resolveStep(step, project);
			const playing = step.id === playingId;
			const selected = step.id === selectedId;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => selectStep(step.id),
				className: cn("flex h-28 shrink-0 flex-col items-start justify-between rounded-xl border p-3 text-left", WIDTH[step.beats] ?? "w-40", playing ? "border-transparent bg-primary text-ink" : selected ? "border-honey bg-raised text-fg" : "border-line bg-surface text-fg"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: cn("font-mono text-xs", playing ? "text-ink" : "text-muted"),
						children: [
							String(index + 1).padStart(2, "0"),
							" · ",
							step.beats,
							"t"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-2xl leading-none font-extrabold",
						children: chordSymbol(resolved.root, resolved.quality, flats)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("font-mono text-xs", playing ? "text-ink" : "text-honey"),
						children: resolved.degree === null ? "crom" : romanNumeral(resolved.degree, resolved.quality)
					})
				]
			}, step.id);
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: addStep,
			className: "flex h-28 w-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-line bg-surface text-primary",
			"aria-label": "Añadir acorde",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-6" })
		})]
	});
}
function Editor({ project }) {
	const selectedId = useDaw((s) => s.selectedStepId);
	const step = project.steps.find((s) => s.id === selectedId) ?? project.steps[0];
	const flats = prefersFlats(project.root, project.scale);
	const resolved = resolveStep(step, project);
	const notes = chordNotes(resolved.root, resolved.quality, step.octave, step.inversion);
	const setDegree = useDaw((s) => s.setDegree);
	const setQuality = useDaw((s) => s.setQuality);
	const setBeats = useDaw((s) => s.setBeats);
	const setInversion = useDaw((s) => s.setInversion);
	const setOctave = useDaw((s) => s.setOctave);
	const setChromatic = useDaw((s) => s.setChromatic);
	const setKey = useDaw((s) => s.setKey);
	const setScale = useDaw((s) => s.setScale);
	const moveStep = useDaw((s) => s.moveStep);
	const duplicateStep = useDaw((s) => s.duplicateStep);
	const deleteStep = useDaw((s) => s.deleteStep);
	const soloStep = useDaw((s) => s.soloStep);
	const surprise = useDaw((s) => s.surprise);
	const applyPresetId = useDaw((s) => s.applyPresetId);
	const solo = project.soloStepId === step.id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Tonalidad",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: surprise,
					className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, {
						className: "size-4",
						"aria-hidden": "true"
					}), "Sorpréndeme"]
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-6 gap-1",
					children: Array.from({ length: 12 }, (_, pc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						active: project.root === pc,
						onClick: () => setKey(pc),
						className: "px-0",
						children: keyName(pc, project.scale)
					}, pc))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-1",
					children: SCALE_ORDER.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						active: project.scale === id,
						onClick: () => setScale(id),
						children: SCALES[id].name
					}, id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: `Editar ${chordSymbol(resolved.root, resolved.quality, flats)}`,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void previewChord(notes),
					className: "min-h-11 rounded-lg bg-primary px-3 text-sm font-semibold text-ink",
					children: "Oír acorde"
				}),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-xs text-muted",
						children: "Grado en la escala. Si lo cambias, la calidad vuelve a ser diatónica."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-7 gap-1",
						children: Array.from({ length: 7 }, (_, degree) => {
							const quality = step.degree === degree ? resolved.quality : diatonicQuality(project.root, project.scale, degree);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								active: step.degree === degree,
								onClick: () => setDegree(step.id, degree),
								className: "px-0 text-xs",
								children: romanNumeral(degree, quality)
							}, degree);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 mb-2 text-xs text-muted",
						children: "Calidad"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1",
						children: QUALITY_ORDER.map((quality) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							active: resolved.quality === quality,
							onClick: () => setQuality(step.id, quality),
							children: QUALITY_LABEL[quality]
						}, quality))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 mb-2 text-xs text-muted",
						children: "Fundamental cromática"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-6 gap-1",
						children: Array.from({ length: 12 }, (_, pc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							active: resolved.root === pc,
							onClick: () => setChromatic(step.id, pc),
							className: "px-0 font-mono text-xs",
							children: spell(pc, flats)
						}, pc))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Tiempos",
								children: BEATS.map((beats) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									active: step.beats === beats,
									onClick: () => setBeats(step.id, beats),
									children: beats
								}, beats))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Inversión",
								children: [
									0,
									1,
									2
								].map((inversion) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									active: step.inversion === inversion,
									onClick: () => setInversion(step.id, inversion),
									children: inversion
								}, inversion))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Octava",
								children: [
									3,
									4,
									5
								].map((octave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									active: step.octave === octave,
									onClick: () => setOctave(step.id, octave),
									children: octave
								}, octave))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: "Mover a la izquierda",
								onClick: () => moveStep(step.id, -1),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: "Mover a la derecha",
								onClick: () => moveStep(step.id, 1),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: "Duplicar acorde",
								onClick: () => duplicateStep(step.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: "Borrar acorde",
								onClick: () => deleteStep(step.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								active: solo,
								onClick: () => soloStep(step.id),
								children: solo ? "Quitar solo" : "Solo este acorde"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-mono text-sm text-honey",
						children: notes.map((midi) => noteLabel(midi, flats)).join("   ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, {
						notes,
						flats,
						rootPc: resolved.root
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Presets",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PresetGroup, {
						title: "Canción",
						group: "cancion",
						onPick: applyPresetId
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PresetGroup, {
						title: "Hardstyle",
						group: "hardstyle",
						onPick: applyPresetId
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PresetGroup, {
						title: "Hard techno",
						group: "techno",
						onPick: applyPresetId
					})
				]
			})
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-2 text-xs text-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-1",
		children
	})] });
}
function IconButton({ label, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		className: "inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised text-fg",
		children
	});
}
function PresetGroup({ title, group, onPick }) {
	const items = PRESETS.filter((preset) => preset.group === group);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 last:mb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-xs text-muted",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-2",
			children: items.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onPick(preset.id),
				className: "min-h-11 rounded-lg border border-line bg-raised px-3 py-2 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-semibold",
					children: preset.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-xs text-muted",
					children: preset.blurb
				})]
			}, preset.id))
		})]
	});
}
function Keyboard({ notes, flats, rootPc }) {
	const start = (0, import_react.useMemo)(() => {
		const low = notes.length ? Math.min(...notes) : 60;
		return midiFromPc(0, Math.max(3, Math.min(5, Math.floor(low / 12) - 1)));
	}, [notes]);
	const chord = new Set(notes);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 grid grid-cols-6 gap-1",
		children: Array.from({ length: 24 }, (_, i) => {
			const midi = start + i;
			const black = [
				1,
				3,
				6,
				8,
				10
			].includes(midi % 12);
			const on = chord.has(midi);
			const isRoot = on && midi % 12 === rootPc;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void previewChord([midi]),
				className: cn("min-h-11 rounded-lg border font-mono text-xs", isRoot ? "border-transparent bg-honey text-ink" : on ? "border-transparent bg-primary text-ink" : black ? "border-line bg-ink text-muted" : "border-line bg-fg text-ink"),
				children: noteLabel(midi, flats)
			}, midi);
		})
	});
}
function Patterns({ project }) {
	const setTrack = useDaw((s) => s.setTrack);
	const setBassOctave = useDaw((s) => s.setBassOctave);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col gap-3",
		children: TRACK_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: TRACK_META[id].label,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm text-muted",
					children: TRACK_META[id].hint
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1",
					children: PATTERN_OPTIONS[id].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						active: project.tracks[id].pattern === option.id,
						onClick: () => setTrack(id, { pattern: option.id }),
						children: option.label
					}, option.id))
				}),
				VOICE_OPTIONS[id].length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-xs text-muted",
						children: "Sintetizador"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1",
						children: VOICE_OPTIONS[id].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							active: project.tracks[id].voice === option.id,
							onClick: () => setTrack(id, { voice: option.id }),
							children: option.label
						}, option.id))
					})]
				}),
				id === "bass" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-xs text-muted",
						children: "Octava del bajo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1",
						children: [
							1,
							2,
							3
						].map((octave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							active: project.bassOctave === octave,
							onClick: () => setBassOctave(octave),
							children: octave
						}, octave))
					})]
				})
			]
		}, id))
	});
}
function LeadPanel({ project, playIndex }) {
	const [brush, setBrush] = (0, import_react.useState)(0);
	const [octave, setOctave] = (0, import_react.useState)(0);
	const paintLead = useDaw((s) => s.paintLead);
	const clearLead = useDaw((s) => s.clearLead);
	const loadHook = useDaw((s) => s.loadHook);
	const setTrack = useDaw((s) => s.setTrack);
	const flats = prefersFlats(project.root, project.scale);
	const current = playIndex >= 0 ? playIndex % 16 : -1;
	const voice = project.tracks.lead.voice;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Secuencia del lead",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
				onClick: loadHook,
				children: "Hook"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
				onClick: clearLead,
				children: "Limpiar"
			})]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm text-muted",
				children: "Elige un grado y pinta los 16 pasos de un compás. Se repite sobre toda la progresión y sigue la tonalidad."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap gap-1",
				children: VOICE_OPTIONS.lead.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					active: voice === option.id,
					onClick: () => setTrack("lead", { voice: option.id }),
					children: option.label
				}, option.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs text-muted",
				children: "Pincel"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 grid grid-cols-7 gap-1",
				children: Array.from({ length: 7 }, (_, degree) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					active: brush === degree,
					onClick: () => setBrush(degree),
					className: "px-0 font-mono text-xs",
					children: spell((project.root + SCALES[project.scale].intervals[degree]) % 12, flats)
				}, degree))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex gap-1",
				children: [
					-1,
					0,
					1
				].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					active: octave === value,
					onClick: () => setOctave(value),
					children: value === 0 ? "8va" : value > 0 ? "+8va" : "−8va"
				}, value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: project.lead.map((cell, index) => {
					const same = cell?.degree === brush && cell.octave === octave;
					const label = cell ? spell((project.root + SCALES[project.scale].intervals[cell.degree % 7]) % 12, flats) + (cell.octave > 0 ? "+" : cell.octave < 0 ? "−" : "") : "·";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => paintLead(index, same ? null : {
							degree: brush,
							octave
						}),
						className: cn("min-h-14 rounded-lg border font-mono text-sm font-semibold", cell ? "border-transparent bg-primary text-ink" : "border-line bg-raised text-muted", current === index && "border-honey"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs opacity-70",
							children: index + 1
						}), label]
					}, index);
				})
			})
		]
	});
}
function Mixer({ project }) {
	const [focus, setFocus] = (0, import_react.useState)("bass");
	const setTrack = useDaw((s) => s.setTrack);
	const setMaster = useDaw((s) => s.setMaster);
	const setRoom = useDaw((s) => s.setRoom);
	const setGrit = useDaw((s) => s.setGrit);
	const track = project.tracks[focus];
	const meta = TRACK_META[focus];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Mezcla",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Master",
				min: 0,
				max: 1,
				step: .01,
				value: project.master,
				display: `${Math.round(project.master * 100)}%`,
				onChange: setMaster
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Sala",
				min: 0,
				max: 1,
				step: .01,
				value: project.room,
				display: `${Math.round(project.room * 100)}`,
				onChange: setRoom
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Agresividad",
				min: 0,
				max: 1,
				step: .01,
				value: project.grit,
				display: `${Math.round(project.grit * 100)}`,
				onChange: setGrit
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-1 text-sm text-muted",
				children: "La sala alarga kicks y drops. La agresividad aprieta el sidechain y la distorsión de la mezcla."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 grid grid-cols-2 gap-2",
				children: TRACK_IDS.map((id) => {
					const item = project.tracks[id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("flex items-center justify-between rounded-lg border pr-1 pl-3", id === focus ? "border-honey bg-raised" : "border-line bg-ink"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setFocus(id),
							className: "min-h-14 flex-1 py-2 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-semibold",
								children: TRACK_META[id].label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-muted tabular-nums",
								children: Math.round(item.volume * 100)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": item.mute ? `Activar ${TRACK_META[id].label}` : `Silenciar ${TRACK_META[id].label}`,
							"aria-pressed": item.mute,
							onClick: () => setTrack(id, { mute: !item.mute }),
							className: cn("inline-flex size-11 items-center justify-center rounded-lg border", item.mute ? "border-transparent bg-danger text-ink" : "border-line bg-surface text-fg"),
							children: item.mute ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" })
						})]
					}, id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-1 text-sm font-semibold",
						children: meta.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm text-muted",
						children: meta.hint
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Volumen",
						min: 0,
						max: 1,
						step: .01,
						value: track.volume,
						display: `${Math.round(track.volume * 100)}%`,
						onChange: (volume) => setTrack(focus, { volume })
					}),
					meta.knobs.map((knob) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: knob.label,
						min: 0,
						max: 1,
						step: .01,
						value: track[knob.key],
						display: `${Math.round(track[knob.key] * 100)}`,
						onChange: (value) => setTrack(focus, { [knob.key]: value })
					}, knob.key))
				]
			})
		]
	});
}
function ExportPanel({ project }) {
	const [loops, setLoops] = (0, import_react.useState)(4);
	const [status, setStatus] = (0, import_react.useState)("WAV es el sonido del estudio. MIDI es la progresión para otro DAW.");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const flats = prefersFlats(project.root, project.scale);
	const steps = activeSteps(project);
	const romans = steps.map((step) => {
		const chord = resolveStep(step, project);
		return chord.degree === null ? chordSymbol(chord.root, chord.quality, flats) : romanNumeral(chord.degree, chord.quality);
	}).join(" – ");
	const symbols = steps.map((step) => {
		const chord = resolveStep(step, project);
		return chordSymbol(chord.root, chord.quality, flats);
	}).join(" | ");
	const beats = totalBeats(steps);
	const bars = beats / 4;
	const chart = `${keyName(project.root, project.scale)} ${SCALES[project.scale].name} · ${project.bpm} BPM\n${romans}\n${symbols}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Exportar",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-sm text-muted",
				children: [
					Number.isInteger(bars) ? bars : bars.toFixed(2),
					" compases por vuelta, ",
					beats,
					" tiempos. El WAV incluye el kick, la sala, los drops y los sintes que estás oyendo."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap gap-1",
				children: [
					1,
					2,
					4,
					8
				].map((count) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Choice, {
					active: loops === count,
					onClick: () => setLoops(count),
					children: [
						count,
						" ",
						count === 1 ? "vuelta" : "vueltas"
					]
				}, count))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						onClick: () => {
							const bytes = midiBlob(project);
							if (bytes.size < 40) {
								setStatus("El MIDI salió vacío.");
								return;
							}
							downloadBlob(bytes, `${safeName(project.name)}.mid`);
							setStatus("MIDI descargado.");
						},
						className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm font-semibold disabled:opacity-40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "MIDI"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						onClick: () => {
							setBusy(true);
							setStatus("Renderizando WAV…");
							renderWav(project, loops).then((blob) => {
								downloadBlob(blob, `${safeName(project.name)}.wav`);
								setStatus("WAV descargado.");
							}).catch((error) => {
								setStatus(error instanceof Error ? error.message : "No se pudo renderizar.");
							}).finally(() => setBusy(false));
						},
						className: "inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-ink disabled:opacity-40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), busy ? "Render…" : "WAV"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							navigator.clipboard?.writeText(chart).then(() => setStatus("Carta copiada."), () => setStatus("Selecciona la carta y cópiala a mano."));
						},
						className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), "Copiar carta"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-3 overflow-x-auto rounded-lg border border-line bg-ink p-3 font-mono text-sm leading-relaxed text-fg",
				children: chart
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: status
			})
		]
	});
}
function TransportBar() {
	const project = useProject();
	const playIndex = usePlayIndex();
	const setBpm = useDaw((s) => s.setBpm);
	const setLoop = useDaw((s) => s.setLoop);
	const undo = useDaw((s) => s.undo);
	const taps = (0, import_react.useRef)([]);
	const playing = playIndex >= 0 || isPlaying();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-x-0 bottom-0 z-30 px-3 pb-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-5xl flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": playing ? "Detener" : "Reproducir",
					onClick: () => void togglePlayback(),
					className: "inline-flex size-14 items-center justify-center rounded-full bg-primary text-ink",
					children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": project.loop,
					"aria-label": project.loop ? "Desactivar bucle" : "Activar bucle",
					onClick: () => setLoop(!project.loop),
					className: cn("inline-flex size-11 items-center justify-center rounded-lg border", project.loop ? "border-transparent bg-honey text-ink" : "border-line bg-raised text-fg"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Disparar drop",
					onClick: () => void playDrop(),
					className: "inline-flex h-11 items-center rounded-lg border border-line bg-raised px-3 font-mono text-xs font-semibold tracking-wide text-honey",
					children: "Drop"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Disparar riser",
					onClick: () => void playRiser(),
					className: "inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised text-honey",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-lg leading-none font-semibold tabular-nums",
								children: project.bpm
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-muted tabular-nums",
								children: formatPosition(playIndex)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Bajar tempo",
							onClick: () => setBpm(project.bpm - 1),
							className: "inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised font-mono text-lg",
							children: "−"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Subir tempo",
							onClick: () => setBpm(project.bpm + 1),
							className: "inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised font-mono text-lg",
							children: "+"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								const now = performance.now();
								const recent = taps.current.filter((tap) => now - tap < 2200);
								recent.push(now);
								taps.current = recent;
								if (recent.length < 3) return;
								const gaps = [];
								for (let i = 1; i < recent.length; i += 1) gaps.push(recent[i] - recent[i - 1]);
								const avg = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
								setBpm(Math.round(6e4 / avg));
							},
							className: "inline-flex min-h-11 items-center rounded-lg border border-line bg-raised px-3 font-mono text-xs font-semibold",
							children: "TAP"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: undo,
					"aria-label": "Deshacer",
					className: "inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised text-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-4" })
				})
			]
		})
	});
}
function DawApp() {
	(0, import_react.useEffect)(() => {
		bindProject(() => useDaw.getState().current());
		useDaw.persist.rehydrate();
		const onKey = (event) => {
			const target = event.target;
			const tag = target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return;
			if (event.code === "Space") {
				event.preventDefault();
				togglePlayback();
			}
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
				event.preventDefault();
				useDaw.getState().undo();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-dvh bg-ink text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransportBar, {})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DawApp, {});
}
//#endregion
export { Home as component };
