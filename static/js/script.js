const CX = 160, CY = 160;

  function buildGearTeeth(group, cx, cy, radius, count, fill) {
    for (let i = 0; i < count; i++) {
      const a1 = (i * 360/count - 90) * Math.PI / 180;
      const a2 = ((i + 0.38) * 360/count - 90) * Math.PI / 180;
      const pts = [
        cx + radius*Math.cos(a1), cy + radius*Math.sin(a1),
        cx + (radius+8)*Math.cos(a1), cy + (radius+8)*Math.sin(a1),
        cx + (radius+8)*Math.cos(a2), cy + (radius+8)*Math.sin(a2),
        cx + radius*Math.cos(a2), cy + radius*Math.sin(a2)
      ];
      const tooth = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      tooth.setAttribute('points', pts.map((v, index) => index % 2 === 0 ? v.toFixed(2) : `${v.toFixed(2)},`).join(' ').replace(/,\s/g, ' ').replace(/,$/, ''));
      tooth.setAttribute('fill', fill);
      tooth.setAttribute('stroke', 'rgba(74,56,36,0.18)');
      tooth.setAttribute('stroke-width', '0.5');
      group.appendChild(tooth);
    }
  }

  document.querySelectorAll('.gear-teeth').forEach(group => {
    buildGearTeeth(
      group,
      Number(group.dataset.cx),
      Number(group.dataset.cy),
      Number(group.dataset.r),
      Number(group.dataset.count),
      group.dataset.fill
    );
  });

  // Dial markers
  const tickGroup = document.getElementById('minute-ticks');
  tickGroup.innerHTML = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * Math.PI / 180;
    const isQuarter = i % 15 === 0;
    const isFiveMinute = i % 5 === 0;
    const r1 = 131;
    const r2 = isQuarter ? 113 : isFiveMinute ? 119 : 124;
    const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    ln.setAttribute('x1', (CX + r1 * Math.cos(a)).toFixed(2));
    ln.setAttribute('y1', (CY + r1 * Math.sin(a)).toFixed(2));
    ln.setAttribute('x2', (CX + r2 * Math.cos(a)).toFixed(2));
    ln.setAttribute('y2', (CY + r2 * Math.sin(a)).toFixed(2));
    ln.setAttribute('stroke', isQuarter ? 'rgba(238,238,230,0.82)' : isFiveMinute ? 'rgba(214,211,202,0.68)' : 'rgba(184,181,172,0.42)');
    ln.setAttribute('stroke-width', isQuarter ? '1.55' : isFiveMinute ? '1.05' : '0.55');
    ln.setAttribute('stroke-linecap', 'butt');
    tickGroup.appendChild(ln);
  }

  // Barrel teeth
  const barrelTeeth = document.getElementById('barrelTeeth');
  const bCX = 97, bCY = 223, bR = 33, bN = 26;
  for (let i = 0; i < bN; i++) {
    const a1 = (i * 360/bN - 90) * Math.PI / 180;
    const a2 = ((i + 0.42) * 360/bN - 90) * Math.PI / 180;
    const pts = [
      bCX + bR*Math.cos(a1), bCY + bR*Math.sin(a1),
      bCX + (bR+5.5)*Math.cos(a1), bCY + (bR+5.5)*Math.sin(a1),
      bCX + (bR+5.5)*Math.cos(a2), bCY + (bR+5.5)*Math.sin(a2),
      bCX + bR*Math.cos(a2), bCY + bR*Math.sin(a2)
    ];
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', pts.map((v,i)=>i%2===0?v.toFixed(2):v.toFixed(2)+',').join(' ').replace(/,\s/g,' ').replace(/,$/,''));
    poly.setAttribute('fill', 'rgba(200,169,110,0.24)');
    poly.setAttribute('stroke', 'rgba(200,169,110,0.14)');
    poly.setAttribute('stroke-width', '0.4');
    barrelTeeth.appendChild(poly);
  }

  // Escape wheel teeth
  const escTeeth = document.getElementById('escTeeth');
  const eCX = 220, eCY = 185, eR = 22, eN = 15;
  for (let i = 0; i < eN; i++) {
    const a  = (i * 360/eN - 90) * Math.PI / 180;
    const an = ((i + 0.32) * 360/eN - 90) * Math.PI / 180;
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', `${eCX+eR*Math.cos(a)},${eCY+eR*Math.sin(a)} ${eCX+(eR+6)*Math.cos(a)},${eCY+(eR+6)*Math.sin(a)} ${eCX+(eR+6)*Math.cos(an)},${eCY+(eR+6)*Math.sin(an)}`);
    poly.setAttribute('fill', 'rgba(200,169,110,0.32)');
    poly.setAttribute('stroke', 'rgba(200,169,110,0.18)');
    poly.setAttribute('stroke-width', '0.4');
    escTeeth.appendChild(poly);
  }

  // Gear animation
  const barrel    = document.getElementById('barrelGroup');
  const gear1     = document.getElementById('gear1Group');
  const gear2     = document.getElementById('gear2Group');
  const escape    = document.getElementById('escapeGroup');
  const rotor     = document.getElementById('rotorGroup');
  const balance   = document.getElementById('balanceGroup');
  const pallet    = document.getElementById('palletGroup');

  let tick = 0, balDir = 1, balAng = 0;

  function animateMovement() {
    tick += 0.20;
    barrel.style.transform  = `rotate(${tick * 0.35}deg)`;
    gear1.style.transform   = `rotate(${-tick * 1.75}deg)`;
    gear2.style.transform   = `rotate(${-tick * 2.3}deg)`;
    escape.style.transform  = `rotate(${tick * 0.95}deg)`;
    rotor.style.transform   = `rotate(${tick * 0.14}deg)`;

    balAng += balDir * 1.9;
    if (Math.abs(balAng) > 145) balDir *= -1;
    balance.style.transform = `rotate(${balAng}deg)`;
    pallet.style.transform  = `rotate(${balAng * 0.11}deg)`;
    requestAnimationFrame(animateMovement);
  }
  animateMovement();

  // Real-time clock
  const hourHand   = document.getElementById('hour-hand');
  const minuteHand = document.getElementById('minute-hand');
  const secondHand = document.getElementById('second-hand');
  const timezoneButtons = document.querySelectorAll('.timezone-btn');
  const activeZoneLabel = document.getElementById('active-zone-label');
  let activeTimezone = 'Asia/Kolkata';

  timezoneButtons.forEach(button => {
    button.addEventListener('click', () => {
      activeTimezone = button.dataset.timezone;
      activeZoneLabel.textContent = button.dataset.label;
      timezoneButtons.forEach(btn => btn.classList.toggle('is-active', btn === button));
    });
  });

  function getTimezoneParts(timezone) {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false
    });
    return formatter.formatToParts(new Date()).reduce((parts, part) => {
      if (part.type !== 'literal') parts[part.type] = Number(part.value);
      return parts;
    }, {});
  }

  function updateClock() {
    const parts = getTimezoneParts(activeTimezone);
    const s   = parts.second + new Date().getMilliseconds() / 1000;
    const m   = parts.minute + s / 60;
    const h   = (parts.hour % 12) + m / 60;
    secondHand.style.transform = `rotate(${s * 6}deg)`;
    minuteHand.style.transform = `rotate(${m * 6}deg)`;
    hourHand.style.transform   = `rotate(${h * 30}deg)`;
    requestAnimationFrame(updateClock);
  }
  updateClock();

  // 3D tilt on hover
  const wc = document.getElementById('watchContainer');
  wc.addEventListener('mousemove', e => {
    const r = wc.getBoundingClientRect();
    const x = (e.clientX - r.left  - r.width/2)  / r.width;
    const y = (e.clientY - r.top   - r.height/2) / r.height;
    wc.style.transform  = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) scale(1.03)`;
    wc.style.transition = 'transform 0.08s ease';
  });
  wc.addEventListener('mouseleave', () => {
    wc.style.transform  = 'perspective(900px) rotateY(0) rotateX(0) scale(1)';
    wc.style.transition = 'transform 0.7s cubic-bezier(0.4,0,0.2,1)';
  });

  // ─── Voice / AI ───────────────────────────────────────────────────────────

  const voiceGlyph = document.querySelector('.voice-glyph');
  const voiceBars  = Array.from(document.querySelectorAll('.voice-bar'));

  let isListening      = false;
  let audioContext     = null;
  let analyser         = null;
  let microphoneStream = null;
  let microphoneSource = null;
  let frequencyData    = null;
  let animationFrame   = null;

  // ── Speech Recognition setup ──────────────────────────────────────────────
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang            = 'en-US';
  recognition.continuous      = false;
  recognition.interimResults  = false;


recognition.onresult = async (event) => {

    try {

        // STOP LISTENING IMMEDIATELY
        recognition.stop();

        const transcript =
            event.results[0][0].transcript;

        console.log("USER:", transcript);

        // SHOW USER TEXT
        showAIResponse("Listening completed...");

        // SEND TO AI
        const response = await fetch('/chat', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                message: transcript
            })

        });

        const data = await response.json();

        console.log("AI:", data.response);

        // SHOW AI RESPONSE
        showAIResponse(data.response);

        // CLEAN RESPONSE FOR VOICE
        const cleanText = data.response
            .replace(/[#*`>-]/g, '')
            .replace(/\n/g, ' ')
            .substring(0, 300);

        // WAIT BEFORE SPEAKING
        setTimeout(() => {

            window.speechSynthesis.cancel();

            const speech =
                new SpeechSynthesisUtterance(cleanText);

            const voices =
                speechSynthesis.getVoices();

            speech.voice =
                voices.find(v =>
                    v.name.includes('Microsoft Guy')
                ) || voices[0];

            speech.rate = 0.95;
            speech.pitch = 1;
            speech.volume = 1;

            speechSynthesis.speak(speech);

        }, 500);

    } catch (error) {

        console.error(error);

    }

};



  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    stopListening();
  };

  recognition.onend = () => {
    // If still in "listening" state when recognition ends naturally, stop cleanly
    if (isListening) stopListening();
  };

  // ── Listening state helpers ───────────────────────────────────────────────
  function setListeningState(nextState) {
    isListening = nextState;
    voiceGlyph.classList.toggle('is-listening', isListening);
    voiceGlyph.setAttribute('aria-pressed', String(isListening));
    voiceGlyph.setAttribute('aria-label', isListening ? 'Stop listening' : 'Start listening');
  }

  function resetVoiceGlyph() {
    voiceBars.forEach((bar, index) => {
      const idleScale = [0.46, 0.62, 0.78, 1, 0.78, 0.62, 0.46][index] || 0.68;
      bar.style.transform = `scaleY(${idleScale})`;
      bar.style.opacity   = '';
      bar.style.background = '';
    });
  }

  // ── Frequency visualiser ──────────────────────────────────────────────────
  function getBandAverage(data, startRatio, endRatio) {
    const start = Math.floor(data.length * startRatio);
    const end   = Math.max(start + 1, Math.floor(data.length * endRatio));
    let total   = 0;
    for (let i = start; i < end; i++) total += data[i];
    return total / (end - start) / 255;
  }

  function animateVoiceGlyph() {
    if (!isListening || !analyser || !frequencyData) return;

    analyser.getByteFrequencyData(frequencyData);
    const bands = [
      getBandAverage(frequencyData, 0.02, 0.08),
      getBandAverage(frequencyData, 0.08, 0.16),
      getBandAverage(frequencyData, 0.16, 0.30),
      getBandAverage(frequencyData, 0.30, 0.52),
      getBandAverage(frequencyData, 0.52, 0.72)
    ];
    const energy       = bands.reduce((t, b) => t + b, 0) / bands.length;
    const dominantBand = bands.indexOf(Math.max(...bands));

    voiceBars.forEach((bar, index) => {
      const bandIndex    = Math.min(bands.length - 1, Math.abs(index - 3));
      const voiceLevel   = Math.max(0, bands[bandIndex] - 0.035);
      const centerWeight = 1 - Math.abs(index - 3) * 0.10;
      const dominantBoost = bandIndex === dominantBand ? 0.24 : 0;
      const scale        = Math.min(1.72, 0.36 + voiceLevel * 1.82 * centerWeight + energy * 0.42 + dominantBoost);
      const orangeMix    = Math.min(0.9, voiceLevel + (bandIndex === dominantBand ? 0.22 : 0));

      bar.style.transform  = `scaleY(${scale})`;
      bar.style.opacity    = `${0.54 + Math.min(0.44, voiceLevel * 1.5 + energy * 0.32)}`;
      bar.style.background = `linear-gradient(180deg,
        rgba(${17 + orangeMix * 221}, ${17 + orangeMix * 95}, ${22 + orangeMix * 46}, 0.98),
        rgba(${37 - orangeMix * 8}, ${35 - orangeMix * 6}, ${138 + orangeMix * 30}, 0.88)
      )`;
    });

    animationFrame = requestAnimationFrame(animateVoiceGlyph);
  }

  // ── Start / Stop listening ────────────────────────────────────────────────
  async function startListening() {
    setListeningState(true);

    try {
      microphoneStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      audioContext  = new (window.AudioContext || window.webkitAudioContext)();
      analyser      = audioContext.createAnalyser();
      analyser.fftSize                = 1024;
      analyser.smoothingTimeConstant  = 0.72;
      frequencyData   = new Uint8Array(analyser.frequencyBinCount);
      microphoneSource = audioContext.createMediaStreamSource(microphoneStream);
      microphoneSource.connect(analyser);
      resetVoiceGlyph();
      animateVoiceGlyph();

      // ✅ FIX: start speech recognition here, inside the async try block
      recognition.start();

    } catch (error) {
      console.error('Microphone error:', error);
      setListeningState(false);
      resetVoiceGlyph();
    }
  }

  function stopListening() {
    setListeningState(false);

    // Stop speech recognition safely
    try { recognition.stop(); } catch (_) {}

    if (animationFrame)    cancelAnimationFrame(animationFrame);
    animationFrame = null;

    if (microphoneSource)  microphoneSource.disconnect();
    microphoneSource = null;

    if (microphoneStream)  microphoneStream.getTracks().forEach(t => t.stop());
    microphoneStream = null;

    if (audioContext)      audioContext.close();
    audioContext  = null;
    analyser      = null;
    frequencyData = null;

    resetVoiceGlyph();
  }

  resetVoiceGlyph();

  // ✅ FIX: Single unified click listener — no more duplicate
  voiceGlyph.addEventListener('click', () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  });

  // ── AI communication ──────────────────────────────────────────────────────
  async function sendMessageToAI(message) {
    try {
      const response = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });

      const data = await response.json();

      if (data.error) {
        console.error('AI error:', data.error);
        return;
      }

      console.log('AI:', data.response);
      showAIResponse(data.response);
      
      setTimeout(() => {

          speakResponse(data.response);

      }, 300);



    } catch (error) {
      console.error('Fetch error:', error);
    }
  }


function speakResponse(text) {

    // Stop previous speech
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    // Load voices
    const voices = window.speechSynthesis.getVoices();

    // Best modern neural voices
    const fridayVoice =

        voices.find(v => v.name.includes('Microsoft Aria')) ||

        voices.find(v => v.name.includes('Microsoft Jenny')) ||

        voices.find(v => v.name.includes('Google UK English Female')) ||

        voices.find(v => v.name.includes('Samantha')) ||

        voices[0];

    speech.voice = fridayVoice;

    // Smooth assistant tone
    speech.lang = 'en-US';

    // More natural pacing
    speech.rate = 0.92;

    // Softer feminine tone
    speech.pitch = 1.08;

    // Clear audio
    speech.volume = 1;

    console.log("FRIDAY Voice:", fridayVoice.name);

    // Speaking animation
    document.body.classList.add('ai-speaking');

    speech.onend = () => {

        document.body.classList.remove('ai-speaking');

    };

    // Slight delay makes speech smoother
    setTimeout(() => {

        window.speechSynthesis.speak(speech);

    }, 120);
}





  // ── Quick test helper (call testAI() from browser console) ───────────────

async function testAI() {

    try {

        const response = await fetch('/chat', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                message: 'Hello Stark AI'
            })
        });

        const data = await response.json();

        console.log("AI:", data);

        // Show response on website
        showAIResponse(data.response);

        // Speak response
        // speakResponse(data.response);
        
        recognition.stop();

        setTimeout(() => {

            speakResponse(data.response);

        }, 300);



    } catch (error) {

        console.error(error);

        showAIResponse("System error occurred.");

        speakResponse("System error occurred.");
    }
}




function stopSpeaking(){

    window.speechSynthesis.cancel();

    console.log("AI speech stopped");

}


function showAIResponse(text){

    const responseBox =
        document.getElementById('ai-response-text');

    responseBox.innerHTML = '';

    let index = 0;

    const typing = setInterval(() => {

        responseBox.innerHTML += text.charAt(index);

        index++;

        if(index >= text.length){

            clearInterval(typing);

        }

    }, 18);

}
const themeToggle =
    document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

});

