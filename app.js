// ============================================================
// PRACHI'S PINK WORLD FOR MAA & BABA — Interactive Script
// ============================================================

(function () {
  "use strict";

  // 1. Floating Pink Petals & Hearts Background
  const floatingBg = document.getElementById("floating-bg");
  const petalSymbols = ["🌸", "💗", "🩷", "🌷", "✨", "💕"];

  for (let i = 0; i < 20; i++) {
    const el = document.createElement("span");
    el.className = "petal";
    el.textContent = petalSymbols[i % petalSymbols.length];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.animationDuration = `${9 + Math.random() * 9}s`;
    el.style.animationDelay = `${-Math.random() * 12}s`;
    floatingBg.appendChild(el);
  }

  // Heart / Flower Burst Helper
  const burstLayer = document.getElementById("burst-layer");

  function spawnBurst(originX, originY, count = 18, emojis = ["💗", "💖", "💕", "🌸", "🩷"]) {
    for (let i = 0; i < count; i++) {
      const heart = document.createElement("span");
      heart.className = "burst-heart";
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 160;
      heart.style.left = `${originX}px`;
      heart.style.top = `${originY}px`;
      heart.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      heart.style.setProperty("--ty", `${Math.sin(angle) * dist - 60}px`);
      heart.style.setProperty("--rot", `${(Math.random() - 0.5) * 90}deg`);
      burstLayer.appendChild(heart);
      setTimeout(() => heart.remove(), 1550);
    }
  }

  function centerOfElement(el) {
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  // 2. Interactive Characters (Maa, Prachi, Baba)
  const charactersRow = document.getElementById("characters-row");
  const bubbleMaa = document.getElementById("bubble-maa");
  const bubblePrachi = document.getElementById("bubble-prachi");
  const bubbleBaba = document.getElementById("bubble-baba");
  const hugCountEl = document.getElementById("hug-count");

  const HUG_STORAGE_KEY = "prachi_hug_count_v1";
  let hugCount = parseInt(localStorage.getItem(HUG_STORAGE_KEY) || "0", 10);
  hugCountEl.textContent = String(hugCount);

  const characterLines = {
    maa: [
      "মাম্মি, আজকে রান্নাঘরে কম কাজ করে একটু বিশ্রাম নাও তো! 💕",
      "তোমার হাতের রান্না আর আদরের কোনো তুলনা হয় না, মাম্মি! 🌸",
      "Mummy, did you drink water and take your medicine? ❤️",
      "আমি সবসময় তোমার ছোট্ট মেয়ে হয়ে পাশে আছি, মাম্মি! 🤗",
    ],
    prachi: [
      "মাম্মি আর পাপা, তোমরা আমার পুরো পৃথিবী! Love you infinite! 💗",
      "নীল কুর্তায় তোমাদের প্রাচী পাঠাচ্ছে ১০০০টা পিঙ্ক হাগ! 💙🩷",
      "Stay healthy, stay smiling—কোনো চিন্তা করবে না একদম! ✨",
      "You've got everything, আর আমি সবসময় তোমাদের সাথে আছি! 🌸",
    ],
    baba: [
      "পাপা, তুমি আমার রিয়েল-লাইফ সুপারহিরো! Take care of yourself 🌟",
      "বেশি টেনশন একদম নয় পাপা, এখন শুধু ভালো থাকার সময়! 💗",
      "Paapa, চা খেয়েছো? আজকে একটু শান্তিতে হাঁটতে যেও কিন্তু! 🍵",
      "তোমার হাসিটাই আমার সবচেয়ে বড় সাহস, পাপা! ❤️",
    ],
  };

  const maaReplies = [
    "একদম ঠিক আছি মা, তুই ভালো থাকলেই আমি খুশি! 💕",
    "হ্যাঁ সোনা, জল আর ওষুধ দুটোই খেয়েছি! 🌸",
    "আমার লক্ষ্মী মেয়ে, সবসময় হাসিখুশি থাক! ❤️",
  ];

  const babaReplies = [
    "একদম চিন্তা করিস না মা, সব ঠিক আছে! 🌟",
    "হ্যাঁ, আজকে সময়মতো বিশ্রাম নেব প্রমিস! 🍵",
    "তুমি পাশে থাকলেই আমার সব পাওয়া হয়ে যায়! 💗",
  ];

  const charIndices = { maa: 0, prachi: 0, baba: 0 };

  function setBubble(bubbleEl, text) {
    bubbleEl.textContent = text;
    bubbleEl.classList.remove("pop");
    void bubbleEl.offsetWidth;
    bubbleEl.classList.add("pop");
  }

  function bounceCard(who) {
    const card = document.querySelector(`.character-card[data-who="${who}"]`);
    if (!card) return;
    card.classList.remove("happy-jump");
    void card.offsetWidth;
    card.classList.add("happy-jump");
    const c = centerOfElement(card);
    spawnBurst(c.x, c.y, 12);
  }

  document.querySelectorAll(".character-card").forEach((card) => {
    const activate = () => {
      const who = card.dataset.who;
      const lines = characterLines[who];
      const msg = lines[charIndices[who] % lines.length];
      charIndices[who] += 1;

      if (who === "maa") {
        setBubble(bubblePrachi, msg);
        setBubble(bubbleMaa, maaReplies[charIndices.maa % maaReplies.length]);
      } else if (who === "baba") {
        setBubble(bubblePrachi, msg);
        setBubble(bubbleBaba, babaReplies[charIndices.baba % babaReplies.length]);
      } else {
        setBubble(bubblePrachi, msg);
      }
      bounceCard(who);
    };

    card.addEventListener("click", activate);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  // Hug Button
  document.getElementById("btn-hug").addEventListener("click", (e) => {
    hugCount += 1;
    localStorage.setItem(HUG_STORAGE_KEY, String(hugCount));
    hugCountEl.textContent = String(hugCount);

    charactersRow.classList.add("hugging");
    setBubble(bubbleMaa, "আহা! আমার সোনা মেয়েটা! 🤗💕");
    setBubble(bubblePrachi, "জড়িয়ে ধরলাম! Big tight pink hug, Mummy & Paapa! 💗");
    setBubble(bubbleBaba, "সেরা আদর! Love you, Prachi! 🌸");

    const pos = centerOfElement(charactersRow);
    spawnBurst(pos.x, pos.y, 26, ["💗", "💖", "🤗", "💕", "🩷"]);
    spawnBurst(e.clientX || pos.x, e.clientY || pos.y, 10);

    setTimeout(() => {
      charactersRow.classList.remove("hugging");
    }, 1500);
  });

  // Ask Mummy Button
  document.getElementById("btn-ask-maa").addEventListener("click", () => {
    setBubble(bubblePrachi, "মাম্মি, আজকে জল, খাবার আর ওষুধ ঠিক করে খেয়েছো তো? 💐");
    setBubble(bubbleMaa, "হ্যাঁ সোনা! আর এখন একটু বিশ্রামও নিচ্ছি! 😊💗");
    bounceCard("maa");
  });

  // Ask Paapa Button
  document.getElementById("btn-ask-baba").addEventListener("click", () => {
    setBubble(bubblePrachi, "পাপা, আজকে বেশি চাপ নিও না তো! চা খেয়েছো? 🍵");
    setBubble(bubbleBaba, "একদম চাপ নেই মা, গরম চা আর তোমার কথা ভেবেই মন ভালো! 🌸");
    bounceCard("baba");
  });

  // Blessings Button
  document.getElementById("btn-bless").addEventListener("click", () => {
    setBubble(bubbleMaa, "সদা সুস্থ আর সুখী থাকিস মা! 🌺🙏");
    setBubble(bubblePrachi, "তোমাদের আশীর্বাদই আমার সবচেয়ে বড় শক্তি! 💕");
    setBubble(bubbleBaba, "অনেক বড় হও, সবসময় আনন্দে থাকো! ✨🙏");
    const pos = centerOfElement(charactersRow);
    spawnBurst(pos.x, pos.y - 30, 28, ["🌸", "🌺", "🌷", "✨", "💗"]);
  });

  // 3. Health & Care Daily Checklist
  const CARE_STORAGE_KEY = "prachi_care_tasks_v1";
  const checkboxes = Array.from(document.querySelectorAll('#checklist-items input[type="checkbox"]'));
  const scoreText = document.getElementById("care-score-text");
  const progressBar = document.getElementById("care-progress-bar");
  const progressTrack = document.querySelector(".progress-track");
  const celebrationEl = document.getElementById("care-celebration");

  let savedTasks = {};
  try {
    savedTasks = JSON.parse(localStorage.getItem(CARE_STORAGE_KEY) || "{}");
  } catch {
    savedTasks = {};
  }

  function updateCareProgress(triggerBurst) {
    let done = 0;
    checkboxes.forEach((cb) => {
      const parent = cb.closest(".care-item");
      if (cb.checked) {
        done += 1;
        parent.classList.add("checked");
      } else {
        parent.classList.remove("checked");
      }
      savedTasks[cb.dataset.task] = cb.checked;
    });

    localStorage.setItem(CARE_STORAGE_KEY, JSON.stringify(savedTasks));
    const total = checkboxes.length;
    const pct = Math.round((done / total) * 100);

    scoreText.textContent = `${done} / ${total} 💖`;
    progressBar.style.width = `${pct}%`;
    progressTrack.setAttribute("aria-valuenow", String(pct));

    if (done === total) {
      celebrationEl.textContent =
        "সাবাশ মাম্মি ও পাপা! 100% Care Complete — Prachi is super proud & happy! 🎉💗";
      if (triggerBurst) {
        const pos = centerOfElement(progressBar);
        spawnBurst(pos.x, pos.y, 28, ["💗", "🎉", "🌸", "💖", "🩺"]);
      }
    } else if (done >= 3) {
      celebrationEl.textContent = `দারুণ হচ্ছে! ${total - done}টা বাকি আছে—keep going Mummy & Paapa! 💕`;
    } else {
      celebrationEl.textContent = "প্রতিটি টিক দিলে প্রাচী অনেক খুশি হবে! 💕";
    }
  }

  checkboxes.forEach((cb) => {
    cb.checked = Boolean(savedTasks[cb.dataset.task]);
    cb.addEventListener("change", () => {
      if (cb.checked) {
        const pos = centerOfElement(cb.closest(".care-item"));
        spawnBurst(pos.x, pos.y, 8);
      }
      updateCareProgress(true);
    });
  });

  updateCareProgress(false);

  document.getElementById("reset-care").addEventListener("click", () => {
    checkboxes.forEach((cb) => {
      cb.checked = false;
    });
    updateCareProgress(false);
  });

  // 4. Cute Messages & Love Jar
  const cuteNotes = [
    "মাম্মি আর পাপা, আজকে একটু তাড়াতাড়ি বিশ্রাম নিও! Sending you 1,000 pink hugs! 🤗💗",
    "জানো তো? My favorite place in the whole world is sitting right between Mummy and Paapa. 💕",
    "মাম্মি, তোমার হাতের ভালোবাসা আর যত্ন পৃথিবীর কোনো কিছুর সাথে তুলনা হয় না! 🌸",
    "পাপা, তুমি আমার শান্ত, মিষ্টি সুপারহিরো। নিজের খেয়াল রেখো সবসময়! 🌟🩷",
    "শোনো দুজনে—আজকে একদম চিন্তা নয়! You've got everything, and I've got your back! 🛡️💖",
    "জল খেয়েছো? ওষুধ খেয়েছো? যদি না খেয়ে থাকো, এখনই খেয়ে নাও প্লিজ! 💧💊💗",
    "তোমাদের হাসিই আমার প্রতিদিনকার সবচেয়ে সুন্দর উপহার। Keep smiling always! 😊🌷",
    "Blue kurta girl Prachi loves her Mummy & Paapa more than all the stars in the sky! 💙💗",
  ];

  let noteIndex = 0;
  const jarVisual = document.getElementById("jar-btn");
  const drawnNoteText = document.getElementById("drawn-note-text");
  const nextNoteBtn = document.getElementById("next-note-btn");

  function pullCuteNote() {
    noteIndex = (noteIndex + 1) % cuteNotes.length;
    drawnNoteText.textContent = `"${cuteNotes[noteIndex]}"`;
    jarVisual.classList.remove("shake");
    void jarVisual.offsetWidth;
    jarVisual.classList.add("shake");
    const pos = centerOfElement(jarVisual);
    spawnBurst(pos.x, pos.y, 14, ["💌", "💗", "🌸", "💕"]);
  }

  jarVisual.addEventListener("click", pullCuteNote);
  jarVisual.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pullCuteNote();
    }
  });
  nextNoteBtn.addEventListener("click", pullCuteNote);

  // Maa & Baba Reply Notepad
  const REPLY_STORAGE_KEY = "prachi_parent_replies_v1";
  const replyForm = document.getElementById("reply-form");
  const replyInput = document.getElementById("reply-input");
  const replyList = document.getElementById("reply-list");

  let replies = [];
  try {
    replies = JSON.parse(localStorage.getItem(REPLY_STORAGE_KEY) || "[]");
  } catch {
    replies = [];
  }

  if (replies.length === 0) {
    replies = ["আমরাও তোমাকে অনেক ভালোবাসি মা প্রাচী! ❤️ — মাম্মি ও পাপা"];
  }

  function renderReplies() {
    replyList.innerHTML = "";
    replies.forEach((text, idx) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = `💗 ${text}`;
      const del = document.createElement("button");
      del.type = "button";
      del.className = "reply-del";
      del.setAttribute("aria-label", "Remove note");
      del.textContent = "✕";
      del.addEventListener("click", () => {
        replies.splice(idx, 1);
        localStorage.setItem(REPLY_STORAGE_KEY, JSON.stringify(replies));
        renderReplies();
      });
      li.appendChild(span);
      li.appendChild(del);
      replyList.appendChild(li);
    });
  }

  replyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = replyInput.value.trim();
    if (!val) return;
    replies.unshift(val);
    localStorage.setItem(REPLY_STORAGE_KEY, JSON.stringify(replies));
    replyInput.value = "";
    renderReplies();
    const pos = centerOfElement(replyForm);
    spawnBurst(pos.x, pos.y, 12);
  });

  renderReplies();

  // 5. Photo Memories Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".polaroid").forEach((card) => {
    card.addEventListener("click", () => {
      lightboxImg.src = card.dataset.img;
      lightboxCaption.textContent = card.dataset.caption;
      lightbox.hidden = false;
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // 6. Sealed Letter Toggle + 100 Pink Hearts Finale
  const openLetterBtn = document.getElementById("open-letter-btn");
  const letterPaper = document.getElementById("letter-paper");
  const sendKissesBtn = document.getElementById("send-kisses-btn");

  openLetterBtn.addEventListener("click", () => {
    const isHidden = letterPaper.hidden;
    letterPaper.hidden = !isHidden;
    openLetterBtn.setAttribute("aria-expanded", String(isHidden));
    openLetterBtn.querySelector(".seal-text").textContent = isHidden
      ? "Letter Opened 💌 (Tap to Close)"
      : "Click to Open Prachi's Letter • চিঠিটা খোলো";
    if (isHidden) {
      const pos = centerOfElement(openLetterBtn);
      spawnBurst(pos.x, pos.y, 20, ["💌", "💗", "🌸", "💖"]);
    }
  });

  sendKissesBtn.addEventListener("click", () => {
    const pos = centerOfElement(sendKissesBtn);
    spawnBurst(pos.x, pos.y, 38, ["💋", "💗", "💖", "💕", "🩷", "🌸"]);
    setTimeout(() => {
      spawnBurst(window.innerWidth * 0.3, window.innerHeight * 0.5, 22);
      spawnBurst(window.innerWidth * 0.7, window.innerHeight * 0.5, 22);
    }, 220);
  });

  // 7. Dedicated Pink Song Player (Synthesized Melodies + Custom MP3 + Synced Lyrics)
  const musicBtn = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const songPlayBtn = document.getElementById("song-play-btn");
  const vinylDisc = document.getElementById("vinyl-disc");
  const tonearm = document.getElementById("tonearm");
  const waveformBars = document.getElementById("waveform-bars");
  const songTitleEl = document.getElementById("song-title");
  const songSubtitleEl = document.getElementById("song-subtitle");
  const songProgressBar = document.getElementById("song-progress-bar");
  const songTimeCur = document.getElementById("song-time-cur");
  const songTimeTot = document.getElementById("song-time-tot");
  const songVolumeEl = document.getElementById("song-volume");
  const lyricsBox = document.getElementById("lyrics-box");
  const trackTabs = Array.from(document.querySelectorAll(".track-tab"));
  const customFileInput = document.getElementById("custom-song-file");
  const customSongName = document.getElementById("custom-song-name");

  const tracks = [
    {
      title: "মাম্মি ও পাপার হাসি (Prachi's Dedication)",
      subtitle: "Dedicated with endless love by Prachi • তোমাদের সুস্থতা ও আনন্দের জন্য 💗",
      stepMs: 500,
      lyrics: [
        "🎵 তোমরা আমার আকাশ, তোমরা আমার ভোরের আলো...",
        "You are my whole world, Mummy & Paapa, my safest home...",
        "শরীরের যত্ন নিও, একটু বেশি হেসো আজ...",
        "You've got everything, আর তোমাদের প্রাচী সবসময় পাশে আছে 💕",
      ],
      // 32-step soothing Raag-inspired pentatonic melody (Hz, 0 = rest)
      lead: [
        523.25, 659.25, 783.99, 783.99, 880.0, 783.99, 659.25, 0,
        587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 523.25, 0,
        659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 0,
        587.33, 659.25, 523.25, 440.0, 523.25, 523.25, 0, 0,
      ],
      chords: [
        [261.63, 329.63, 392.0], // C
        [220.0, 261.63, 329.63], // Am
        [174.61, 220.0, 261.63], // F
        [196.0, 246.94, 293.66], // G
      ],
    },
    {
      title: "মাম্মি ও পাপার মিষ্টি সুর (Forever Together)",
      subtitle: "A peaceful evening melody for Mummy & Paapa to relax & smile 🌸",
      stepMs: 550,
      lyrics: [
        "🌸 সারাজীবন ধরে তোমরা হাত ধরে হেঁটেছো পাশাপাশি...",
        "Now it's your time to rest, sip warm tea, and smile softly...",
        "কোনো চিন্তা নয়, সবকিছু আছে—ভালোবাসায় ভরা ঘর...",
        "Stay healthy & happy forever, আমার প্রিয় মাম্মি ও পাপা ❤️",
      ],
      lead: [
        440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 0,
        523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0,
        659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 0,
        440.0, 523.25, 587.33, 523.25, 440.0, 440.0, 0, 0,
      ],
      chords: [
        [174.61, 220.0, 261.63], // F
        [196.0, 246.94, 293.66], // G
        [164.81, 196.0, 246.94], // Em
        [220.0, 261.63, 329.63], // Am
      ],
    },
  ];

  let currentTrackIdx = 0;
  let audioCtx = null;
  let masterGain = null;
  let echoNode = null;
  let songTimer = null;
  let stepIdx = 0;
  let isPlaying = false;

  // Optional custom audio file element
  let customAudio = null;
  let customAudioUrl = null;
  let usingCustomAudio = false;

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
  }

  function ensureAudioGraph() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = (Number(songVolumeEl.value) / 100) * 0.45;
      masterGain.connect(audioCtx.destination);

      // Soft warm echo
      echoNode = audioCtx.createDelay(1.0);
      echoNode.delayTime.value = 0.28;
      const echoFeedback = audioCtx.createGain();
      echoFeedback.gain.value = 0.25;
      const echoFilter = audioCtx.createBiquadFilter();
      echoFilter.type = "lowpass";
      echoFilter.frequency.value = 1500;

      echoNode.connect(echoFilter);
      echoFilter.connect(echoFeedback);
      echoFeedback.connect(echoNode);
      echoFilter.connect(masterGain);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return true;
  }

  function playVoice(freq, durationSec, type, peakGain, useEcho) {
    if (!audioCtx || !masterGain || !freq) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(masterGain);
    if (useEcho && echoNode) gain.connect(echoNode);

    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  function renderLyrics(lines, activeIdx) {
    lyricsBox.innerHTML = "";
    lines.forEach((line, i) => {
      const p = document.createElement("p");
      p.className = i === activeIdx ? "lyric-line active" : "lyric-line";
      p.textContent = line;
      lyricsBox.appendChild(p);
    });
  }

  function setPlayingVisuals(active) {
    vinylDisc.classList.toggle("spinning", active);
    tonearm.classList.toggle("playing", active);
    waveformBars.classList.toggle("active", active);
    musicBtn.setAttribute("aria-pressed", String(active));
    musicLabel.textContent = active ? "Pause সুর" : "মিষ্টি সুর";
    songPlayBtn.textContent = active
      ? "⏸ Pause Tune • একটু থামাও"
      : "▶ Play Tribute Tune • সুর শোনো";
  }

  function updateSynthProgress() {
    const track = tracks[currentTrackIdx];
    const totalSteps = track.lead.length;
    const curStep = stepIdx % totalSteps;
    const totalSec = (totalSteps * track.stepMs) / 1000;
    const curSec = (curStep * track.stepMs) / 1000;
    songProgressBar.style.width = `${Math.round(((curStep + 1) / totalSteps) * 100)}%`;
    songTimeCur.textContent = formatSec(curSec);
    songTimeTot.textContent = formatSec(totalSec);

    const lyricIdx = Math.floor((curStep / totalSteps) * track.lyrics.length);
    const lines = lyricsBox.querySelectorAll(".lyric-line");
    lines.forEach((el, idx) => el.classList.toggle("active", idx === lyricIdx));
  }

  function playSynthTick() {
    const track = tracks[currentTrackIdx];
    const totalSteps = track.lead.length;
    const curStep = stepIdx % totalSteps;

    // Soft warm chord every 8 beats + gentle arp note every 2 beats
    const chord = track.chords[Math.floor(curStep / 8) % track.chords.length];
    if (curStep % 8 === 0) {
      chord.forEach((f) => playVoice(f, 3.6, "sine", 0.09, false));
    } else if (curStep % 2 === 0) {
      const arpNote = chord[(curStep / 2) % chord.length] * 2;
      playVoice(arpNote, 0.9, "triangle", 0.045, true);
    }

    // Main singing flute/piano lead
    const leadFreq = track.lead[curStep];
    if (leadFreq > 0) {
      playVoice(leadFreq, 0.85, "triangle", 0.14, true);
      playVoice(leadFreq * 2, 0.45, "sine", 0.025, true);
    }

    updateSynthProgress();
    stepIdx += 1;
  }

  function stopPlayback() {
    isPlaying = false;
    clearInterval(songTimer);
    songTimer = null;
    if (customAudio) {
      customAudio.pause();
    }
    setPlayingVisuals(false);
  }

  function startPlayback() {
    if (usingCustomAudio && customAudio) {
      customAudio.volume = Number(songVolumeEl.value) / 100;
      customAudio.play().catch(() => {});
      isPlaying = true;
      setPlayingVisuals(true);
      return;
    }

    if (!ensureAudioGraph()) return;
    clearInterval(songTimer);
    isPlaying = true;
    setPlayingVisuals(true);
    playSynthTick();
    songTimer = setInterval(playSynthTick, tracks[currentTrackIdx].stepMs);
  }

  function toggleSongPlayback(withBurst) {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
      if (withBurst) {
        const pos = centerOfElement(vinylDisc);
        spawnBurst(pos.x, pos.y, 16, ["🎶", "💗", "🌸", "💕"]);
      }
    }
  }

  function selectBuiltInTrack(idx) {
    usingCustomAudio = false;
    if (customAudio) {
      customAudio.pause();
    }
    currentTrackIdx = idx;
    stepIdx = 0;
    const track = tracks[idx];
    songTitleEl.textContent = track.title;
    songSubtitleEl.textContent = track.subtitle;
    renderLyrics(track.lyrics, 0);
    songProgressBar.style.width = "0%";
    songTimeCur.textContent = "0:00";
    songTimeTot.textContent = formatSec((track.lead.length * track.stepMs) / 1000);

    trackTabs.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (isPlaying) {
      startPlayback();
    }
  }

  trackTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectBuiltInTrack(Number(btn.dataset.track));
    });
  });

  songPlayBtn.addEventListener("click", () => toggleSongPlayback(true));
  musicBtn.addEventListener("click", () => toggleSongPlayback(false));

  songVolumeEl.addEventListener("input", () => {
    const vol = Number(songVolumeEl.value) / 100;
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(vol * 0.45, audioCtx.currentTime, 0.05);
    }
    if (customAudio) {
      customAudio.volume = vol;
    }
  });

  customFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    stopPlayback();
    if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
    customAudioUrl = URL.createObjectURL(file);
    customAudio = new Audio(customAudioUrl);
    customAudio.loop = true;
    usingCustomAudio = true;

    const cleanName = file.name.replace(/\.[^/.]+$/, "");
    customSongName.textContent = `Loaded: ${file.name}`;
    songTitleEl.textContent = `🎶 ${cleanName}`;
    songSubtitleEl.textContent = "Dedicated custom song playing for Mummy & Paapa 💕";
    renderLyrics(
      [
        `🎵 Now Playing: ${cleanName}`,
        "Sitting together & listening with love 💕",
        "মাম্মি ও পাপা, এই গানটা তোমাদের জন্য!",
        "Enjoy every beat & stay smiling always 🌸",
      ],
      0
    );

    customAudio.addEventListener("loadedmetadata", () => {
      songTimeTot.textContent = formatSec(customAudio.duration || 0);
    });
    customAudio.addEventListener("timeupdate", () => {
      if (!customAudio.duration) return;
      songTimeCur.textContent = formatSec(customAudio.currentTime);
      songProgressBar.style.width = `${Math.round((customAudio.currentTime / customAudio.duration) * 100)}%`;
    });

    startPlayback();
  });

  // Initialize Track 1 display
  selectBuiltInTrack(0);
})();
