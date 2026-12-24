function showMoreNavitationControls() {
	document.getElementById('bMore').style.display = 'none';
	document.getElementById('bLess').style.display = 'flex';
	document.getElementById('dMoreNavigationControls').style.display = 'flex';
}

function showFewerNavitationControls() {
	document.getElementById('bLess').style.display = 'none';
	document.getElementById('bMore').style.display = 'flex';
	document.getElementById('dMoreNavigationControls').style.display = 'none';
}

// Show the speed in every speed readout (there are two copies of the speed controls, see below)
function showSpeed(rate) {
	const text = Math.round(rate * 100) + "%";
	document.querySelectorAll(".speedValue").forEach(function (el) { el.textContent = text; });
}

// Two copies of the speed controls exist in the HTML:
//   #speedRowSmall  at the bottom of the page          -> used on small screens (phones)
//   #speedUnitLarge right after the volume buttons     -> used on large screens (desktop)
// The one that is not needed is hidden with a style command. The limit is the same
// 600px as in the stylesheet; the layout also follows a change (rotating the phone, resizing the window).
const SMALL_SCREEN = window.matchMedia("(max-width: 600px)");

function applySpeedLayout() {
	const small = SMALL_SCREEN.matches;
	document.getElementById("speedRowSmall").style.display = small ? "" : "none";
	document.getElementById("speedUnitLarge").style.display = small ? "none" : "";
}
if (SMALL_SCREEN.addEventListener) SMALL_SCREEN.addEventListener("change", applySpeedLayout);
else SMALL_SCREEN.addListener(applySpeedLayout);   // older browsers

function changePlaybackSpeed(change) {

    const player = document.getElementById("mediaPlayer");

    // Change speed relative to current speed
    // player.playbackRate *= (1 + change);
    player.playbackRate += change;

    // Set minimum and maximum speeds
    // player.playbackRate = Math.max(0.25,
    player.playbackRate = Math.max(0.20,
        Math.min(2.0, player.playbackRate));

    // Display current speed as a percentage
    showSpeed(player.playbackRate);

}

// Keyboard shortcuts
//   Down / Up                 volume - / +  (10 percentage points)
//   Ctrl+Down / Ctrl+Up       speed - / +  (-10% / +10%)
//   Left / Right              back / forward   1 s
//   Shift+Left / Shift+Right  back / forward  10 s
//   Ctrl+Left / Ctrl+Right    back / forward   1 m
//   Ctrl+Shift+Left / Right   back / forward  10 m
document.addEventListener("keydown", function(event) {

    // do not take over the keys while the user is typing in a text box (min, sec)
    const t = event.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    if (event.altKey || event.metaKey) return;

    // Left / Right: move through the medium; the modifier keys choose the size of the step
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const seconds = event.ctrlKey ? (event.shiftKey ? 600 : 60)
                                      : (event.shiftKey ? 10 : 1);
        advance((event.key === "ArrowLeft" ? -1 : 1) * seconds);
        return;
    }

    if (event.ctrlKey) {
        // Ctrl+1 ... Ctrl+9 do nothing in the player, but the browser would use them to
        // switch tabs: preventDefault() stops that (the browser may still refuse in some cases).
        if (event.key >= "1" && event.key <= "9") { event.preventDefault(); return; }

        const changes = { "ArrowDown": -0.10, "ArrowUp": 0.10 };
        if (event.key in changes) {
            event.preventDefault();
            changePlaybackSpeed(changes[event.key]);
        }
    } else if (event.key === "ArrowDown") {
        event.preventDefault();
        changeVolume(-1, 0.10);
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        changeVolume(1, 0.10);
    }
});


function openS() {
	// window.open("https://en.wikipedia.org/wiki/Jan_Pieterszoon_Sweelinck", '_blank');
	window.open("https://www.britannica.com/biography/Jan-Pieterszoon-Sweelinck", '_blank');
}

function showAbout() {
	document.getElementById("aboutTitle").innerText = "Sweelinck audio player";
}

function hideAbout() {
	document.getElementById("aboutTitle").innerText = "Let's continue.";
}

function loadAudio(file) {
	const player = document.getElementById("mediaPlayer");
	if (player._objectURL) {          // free a previously loaded local file
		URL.revokeObjectURL(player._objectURL);
		player._objectURL = null;
	}
	prepareRestore(file);
	player.src = file;
	prepareVolumeForSource();
	player.pause();
	player.playbackRate = 1;
	showSpeed(1);

	// update current audio label
	document.getElementById("currentAudio").innerText = file;
	updateMediaMetadata(file.split("/").pop());
}

function resetToStart() {
	document.getElementById("mediaPlayer").currentTime = 0;
}

function setCurrentTime() {
	const seconds = document.getElementById("seconds");
	const minutes = document.getElementById("minutes");

	const intervalSeconds = isNumeric(seconds.value) ? parseInt(seconds.value) : 0;
	const intervalMinutes = isNumeric(minutes.value) ? 60 * parseInt(minutes.value) : 0;

	document.getElementById("mediaPlayer").currentTime = intervalMinutes + intervalSeconds;
}

function advance(pInterval) {
	const player = document.getElementById("mediaPlayer");
	player.currentTime = player.currentTime + pInterval;
}

function isNumeric(n) {
	return !isNaN(parseFloat(n)) && isFinite(n);
}

function advanceNumber(pDirection) {
	const seconds = document.getElementById("seconds");
	const minutes = document.getElementById("minutes");

	const intervalSeconds = isNumeric(seconds.value) ? pDirection * parseInt(seconds.value) : 0;
	const intervalMinutes = isNumeric(minutes.value) ? pDirection * 60 * parseInt(minutes.value) : 0;

	const player = document.getElementById("mediaPlayer");
	player.currentTime = player.currentTime + intervalMinutes + intervalSeconds;
}

function playMedium() {
	// the buttons follow the player's real state (updatePlayPauseButtons), not the click
	document.getElementById("mediaPlayer").play().catch(updatePlayPauseButtons);   // refused or failed: show the real state
}

function pauseMedium() {
	document.getElementById("mediaPlayer").pause();
}

// The one place that decides which button is shown: Pause while playing, otherwise Play.
// Called on every player event that can change the state, so the buttons always match the
// player, however playback was started or stopped (buttons, the player's own controls,
// lock screen, end of the file, a source that is reloaded, a refused play()).
function updatePlayPauseButtons() {
	const playing = !mediaPlayer.paused && !mediaPlayer.ended;
	const bPlay = document.getElementById("bPlay");
	const bPause = document.getElementById("bPause");
	bPlay.style.display  = playing ? "none" : "flex";
	bPause.style.display = playing ? "flex" : "none";
	bPlay.disabled = false;     // only one button is visible, so none is ever greyed out
	bPause.disabled = false;
}

// (Shortcut-label show/hide is now done in CSS with :hover on desktop only.)

function loadLocalAudio(input) {
	const file = input.files[0];
	if (!file) return;
	loadFile(file, true);     // true: remember it for the next start
}

// Load a File object into the player (also used for the remembered file at start-up)
function loadFile(file, remember) {
	const url = URL.createObjectURL(file);
	const player = document.getElementById("mediaPlayer");

	// Revoke any previous object URL to free memory
	if (player._objectURL) {
		URL.revokeObjectURL(player._objectURL);
	}

	player._objectURL = url;
	prepareRestore(file.name + "|" + file.size);
	player.src = url;
	prepareVolumeForSource();
	player.load();

	// update current audio label
	document.getElementById("currentAudio").innerText = file.name;
	updateMediaMetadata(file.name);

	player.playbackRate = 1;
	showSpeed(1);

	if (remember) saveLastAudio(file);
}

function hideHeaderSection() {
	document.getElementById('headerSection').style.display = 'none';
	document.getElementById('concise').style.display = 'none';
	// document.getElementById('verbose').style.display = 'inline-block';
	document.getElementById('verbose').style.display = 'flex';

}

function showHeaderSection() {
	document.getElementById('headerSection').style.display = 'block';
	// document.getElementById('concise').style.display = 'inline-block';
	document.getElementById('concise').style.display = 'flex';
	document.getElementById('verbose').style.display = 'none';
}

// Show the volume as a percentage (also follows changes made by the browser or OS)
function updateVolumeDisplay() {
	document.getElementById("currentVolume").textContent =
		Math.round(document.getElementById("mediaPlayer").volume * 100) + "%";
}

// Size of one step of the - and + buttons (0.05 = 5 percentage points)
const VOLUME_STEP = 0.05;
// const VOLUME_STEP = 0.02;

// pChange: only its sign (direction) is used. pStep: optional size of the step
// (the buttons use VOLUME_STEP; the Left/Right arrow keys use 0.10).
function changeVolume(pChange, pStep) {
	const mediaPlayer = document.getElementById('mediaPlayer');
	const step = pStep || VOLUME_STEP;
	const next = mediaPlayer.volume + Math.sign(pChange) * step;
	mediaPlayer.volume = Math.min(1.0, Math.max(0.0, Math.round(next * 100) / 100));   // rounded: no 0.30000000000000004
}


// ---- Start-up: reload the most recently loaded sound file ----
// A local file cannot be re-opened from its path in a browser, so a copy is kept
// in IndexedDB (private to this app, on this device).
const DEFAULT_AUDIO = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
const DB_NAME = "S-audio-player";
const STORE_NAME = "lastAudio";
let startupRestore = false;   // true while the remembered file is being loaded

function openDb() {
	return new Promise(function (resolve, reject) {
		if (!window.indexedDB) { reject(new Error("IndexedDB unavailable")); return; }
		const request = indexedDB.open(DB_NAME, 1);
		request.onupgradeneeded = function () { request.result.createObjectStore(STORE_NAME); };
		request.onsuccess = function () { resolve(request.result); };
		request.onerror = function () { reject(request.error); };
	});
}

function withStore(mode, action) {
	return openDb().then(function (db) {
		return new Promise(function (resolve, reject) {
			const tx = db.transaction(STORE_NAME, mode);
			const request = action(tx.objectStore(STORE_NAME));
			tx.oncomplete = function () { db.close(); resolve(request.result); };
			tx.onerror = tx.onabort = function () { db.close(); reject(tx.error); };
		});
	});
}

function saveLastAudio(file) {
	withStore("readwrite", function (store) {
		return store.put({ name: file.name, size: file.size, blob: file }, "last");
	}).then(function () {
		// ask the browser not to evict it (it may ignore this)
		if (navigator.storage && navigator.storage.persist) {
			navigator.storage.persist().catch(function () {});
		}
	}).catch(function () {
		clearLastAudio();   // could not store (e.g. too big): do not leave an older file behind
	});
}

function clearLastAudio() {
	withStore("readwrite", function (store) { return store.delete("last"); }).catch(function () {});
}

function startApp() {
	applySpeedLayout();
	updatePlayPauseButtons();

	withStore("readonly", function (store) { return store.get("last"); })
		.then(function (record) {
			if (record && record.blob && record.blob.size > 0) {
				startupRestore = true;
				loadFile(new File([record.blob], record.name, { type: record.blob.type }), false);
			} else {
				loadAudio(DEFAULT_AUDIO);
			}
		})
		.catch(function () { loadAudio(DEFAULT_AUDIO); });
}


// ---- Remembered playback position ----
let pendingKey = null;   // key of the medium being loaded
let currentKey = null;   // key of the medium whose position is being saved
let lastSaveTime = 0;

function savePosition() {
	if (!currentKey) return;
	const player = document.getElementById("mediaPlayer");
	try {
		localStorage.setItem("pos:" + currentKey, player.currentTime);
	} catch (e) { /* storage unavailable: ignore */ }
}

function prepareRestore(key) {
	savePosition();        // save the old medium's position first
	currentKey = null;     // pause saving until the new medium has loaded
	pendingKey = key;
}

const mediaPlayer = document.getElementById("mediaPlayer");





function pad(n) { return String(n).padStart(2, "0"); }

function updateTimeDisplay() {
	const total = Math.floor(mediaPlayer.currentTime || 0);
	const hours = Math.floor(total / 3600);
	const minutes = Math.floor((total % 3600) / 60);
	const seconds = total % 60;
	document.getElementById("currentTime").textContent =
		pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
}

["timeupdate", "seeked", "loadedmetadata", "emptied"].forEach(function (name) {
	mediaPlayer.addEventListener(name, updateTimeDisplay);
});
updateTimeDisplay();   // shows 00:00:00 at start





mediaPlayer.addEventListener("loadedmetadata", function () {
	if (!pendingKey) return;
	let saved = 0;
	try {
		saved = parseFloat(localStorage.getItem("pos:" + pendingKey));
	} catch (e) {}
	// Restore only if valid and not within 5 s of the end
	if (isFinite(saved) && saved > 0 && saved < mediaPlayer.duration - 5) {
		mediaPlayer.currentTime = saved;
	}
	currentKey = pendingKey;
	pendingKey = null;
});

// If the remembered file cannot be played, forget it and use the standard sound file
mediaPlayer.addEventListener("loadedmetadata", function () { startupRestore = false; });
mediaPlayer.addEventListener("error", function () {
	if (!startupRestore) return;
	startupRestore = false;
	clearLastAudio();
	loadAudio(DEFAULT_AUDIO);
});

// Save about every 2 seconds while playing, and on pause
mediaPlayer.addEventListener("timeupdate", function () {
	const now = Date.now();
	if (now - lastSaveTime > 2000) {
		lastSaveTime = now;
		savePosition();
	}
});
mediaPlayer.addEventListener("pause", savePosition);

// Keep the Play/Pause buttons in step with the player (also for the player's own
// controls, the lock screen and Media Session)
["play", "playing", "pause", "ended", "emptied", "loadstart", "abort", "error"].forEach(function (name) {
	mediaPlayer.addEventListener(name, updatePlayPauseButtons);
});

// Finished: forget the position so it starts from 0 next time
mediaPlayer.addEventListener("ended", function () {
	if (!currentKey) return;
	try { localStorage.removeItem("pos:" + currentKey); } catch (e) {}
});

// Save when the tab is closed or reloaded, and when it goes to the background
// (mobile browsers often kill background tabs without firing pagehide)
window.addEventListener("pagehide", savePosition);
document.addEventListener("visibilitychange", function () {
	if (document.visibilityState === "hidden") savePosition();
});


// ---- Mobile support ----

// iOS ignores audio.volume (read-only, always 1): hide the volume buttons there.
let volumeIsSettable = true;
(function hideVolumeOnIOS() {
	const old = mediaPlayer.volume;
	mediaPlayer.volume = 0.5;
	if (mediaPlayer.volume !== 0.5) {
		const group = document.getElementById("volumeGroup");
		if (group) group.style.display = "none";
		volumeIsSettable = false;
	}
	mediaPlayer.volume = old;
})();

// ---- Fixed volume boost (Web Audio) ----
// The audio is routed through a fixed gain (BOOST_GAIN) and a limiter, so the volume
// buttons (0-100%) cover up to BOOST_GAIN times the normal maximum. 
// The page starts at DEFAULT_BOOST_VOLUME (0.3 × 2 = 60% of the old maximum).
// The user cannot change
// the boost, and it exists only while the page is open (the device volume is never touched).
// Skipped for audio from another website (no CORS: Web Audio would make it silent),
// when Web Audio is missing, and on iOS (volume cannot be set there).
const BOOST_GAIN = 2;
const DEFAULT_BOOST_VOLUME = 0.3;
let audioCtx = null;
let boostBuilt = false;
let userChangedVolume = false;
let expectedVolume = null;   // the volume this script set; used to tell it from user changes

function sourceCanBeBoosted() {
	if (!(window.AudioContext || window.webkitAudioContext)) return false;
	if (!volumeIsSettable) return false;
	try {
		const url = new URL(mediaPlayer.src, location.href);
		return url.protocol === "blob:" || url.origin === location.origin;
	} catch (e) { return false; }
}

// Called whenever a new source is set: the volume starts at DEFAULT_BOOST_VOLUME (30%) for
// every source, on every device. (A source from another website cannot be boosted, so it
// sounds quieter at the same percentage; the volume buttons can raise it.)
// Once the boost is built, or the user has changed the volume, the volume is left alone.
// iOS ignores the volume setting, so nothing is done there.
function prepareVolumeForSource() {
	if (boostBuilt || userChangedVolume || !volumeIsSettable) return;
	const target = DEFAULT_BOOST_VOLUME;
	if (Math.abs(mediaPlayer.volume - target) > 0.001) {
		expectedVolume = target;
		mediaPlayer.volume = target;
		updateVolumeDisplay();   // the volumechange event can be dropped by the load that follows
	}
}

function buildBoost() {
	if (boostBuilt || !sourceCanBeBoosted()) return;
	try {
		const Ctx = window.AudioContext || window.webkitAudioContext;
		audioCtx = new Ctx();
		const source = audioCtx.createMediaElementSource(mediaPlayer);
		const gain = audioCtx.createGain();
		gain.gain.value = BOOST_GAIN;
		const limiter = audioCtx.createDynamicsCompressor();   // tames peaks, less clipping
		limiter.threshold.value = -3;
		limiter.knee.value = 0;
		limiter.ratio.value = 20;
		limiter.attack.value = 0.003;
		limiter.release.value = 0.25;
		source.connect(gain);
		gain.connect(limiter);
		limiter.connect(audioCtx.destination);
		boostBuilt = true;
	} catch (e) { audioCtx = null; }
}

// Built at the first Play (a user action, which browsers require for Web Audio)
mediaPlayer.addEventListener("play", function () {
	buildBoost();
	if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(function () {});
});

// volumechange events are delivered a little later than the change itself, so the ones
// caused by the start-up check above must not count as the user changing the volume.
let volumeEventsArmed = false;
setTimeout(function () { volumeEventsArmed = true; }, 300);

mediaPlayer.addEventListener("volumechange", function () {
	if (expectedVolume !== null && Math.abs(mediaPlayer.volume - expectedVolume) < 0.001) {
		expectedVolume = null;
	} else if (volumeEventsArmed) {
		userChangedVolume = true;
	}
});

mediaPlayer.addEventListener("volumechange", updateVolumeDisplay);
updateVolumeDisplay();

// Keep pitch natural at non-1x speeds (older Safari needs the prefixed property)
mediaPlayer.preservesPitch = true;
mediaPlayer.webkitPreservesPitch = true;

// Media Session: lock-screen / notification controls (Android Chrome, Safari 15+)
function updateMediaMetadata(title) {
	if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
	navigator.mediaSession.metadata = new MediaMetadata({
		title: title,
		artist: "Sweelinck audio player"
	});
}

if ("mediaSession" in navigator) {
	const handlers = {
		play:         () => playMedium(),
		pause:        () => pauseMedium(),
		seekbackward: (d) => advance(-((d && d.seekOffset) || 10)),
		seekforward:  (d) => advance((d && d.seekOffset) || 10),
		seekto:       (d) => { if (d && d.seekTime != null) mediaPlayer.currentTime = d.seekTime; }
	};
	for (const action in handlers) {
		try { navigator.mediaSession.setActionHandler(action, handlers[action]); } catch (e) {}
	}
}


// ---- Offline support (service worker; requires HTTPS) ----
if ("serviceWorker" in navigator) {
	window.addEventListener("load", function () {
		navigator.serviceWorker.register("sw.js").catch(function () { /* ignore */ });
	});
}
