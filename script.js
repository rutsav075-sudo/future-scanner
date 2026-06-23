// Tab Switching
function switchTab(tabId) {
    // Update buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Update content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabId}-tab`).classList.add('active');

    // Handle Camera Start/Stop based on tab
    if (tabId === 'face') {
        startCamera();
    } else {
        stopCamera();
    }
}

// ================= DESTINY CHECKER ================= //
const loadingMessages = [
    "Summoning the Gods...",
    "Calculating dark secrets...",
    "Scanning browser history... jk 😂",
    "Measuring single-ness level...",
    "Searching for brain cells... Error 404"
];

function revealTruth() {
    const name = document.getElementById('userName').value.trim();
    const month = document.getElementById('birthMonth').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;

    if (!name || !month) {
        alert("Bhai pura form toh bhar de! (Fill all details)");
        return;
    }

    // Hide input form, show loader
    document.getElementById('input-card').classList.add('hidden');
    document.getElementById('loading-area').classList.remove('hidden');

    let msgIndex = 0;
    const loadingText = document.getElementById('loading-text');
    
    const interval = setInterval(() => {
        msgIndex = (msgIndex + 1) % loadingMessages.length;
        loadingText.innerText = loadingMessages[msgIndex];
    }, 800);

    setTimeout(() => {
        clearInterval(interval);
        document.getElementById('loading-area').classList.add('hidden');
        showResult(name, gender);
    }, 3500);
}

function showResult(name, gender) {
    const resultArea = document.getElementById('result-area');
    const resultImage = document.getElementById('result-image');
    const resultDesc = document.getElementById('result-desc');
    const resultTitle = document.getElementById('result-title');

    resultArea.classList.remove('hidden');

    let lowerName = name.toLowerCase();

    if (lowerName === 'utsav') {
        resultTitle.innerText = "Chad Confirmed! 👑";
        resultImage.src = "akshay.jpg"; 
        resultDesc.innerText = "Welcome Boss! You are basically the Akshay Kumar of this group. Pure Legend! 🫡";
    } else {
        if (gender === 'boy') {
            resultTitle.innerText = "Oh Bhai... Kya Socha Tha? 🤣";
            resultImage.src = "gorilla_finger.jpg";
            resultDesc.innerText = `Sorry ${name}, but your face matches this majestic creature! Single raho, khush raho! 🐒`;
        } else {
            resultTitle.innerText = "Papa ki Pari spotted! 🧚‍♀️";
            resultImage.src = "makeup_gorilla.jpg";
            resultDesc.innerText = `Hey ${name}, looking gorgeous today! Beauty parlor ka naya package lagta hai! 💅🦍`;
        }
    }
}

function resetDestiny() {
    document.getElementById('result-area').classList.add('hidden');
    document.getElementById('input-card').classList.remove('hidden');
    document.getElementById('userName').value = '';
    document.getElementById('birthMonth').selectedIndex = 0;
}

// ================= REAL FACE SCANNER ================= //
let streamRef = null;

async function startCamera() {
    const video = document.getElementById('webcam');
    const overlay = document.getElementById('camera-overlay');
    const scanBtn = document.getElementById('scan-btn');

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        streamRef = stream;
        
        video.onloadedmetadata = () => {
            overlay.classList.add('hidden');
            scanBtn.disabled = false;
        };
    } catch (err) {
        console.error("Camera error:", err);
        overlay.innerHTML = "<span style='color:red;'>Camera Access Denied! Please allow permissions.</span>";
    }
}

function stopCamera() {
    if (streamRef) {
        streamRef.getTracks().forEach(track => track.stop());
        streamRef = null;
    }
    const video = document.getElementById('webcam');
    video.srcObject = null;
    document.getElementById('camera-overlay').classList.remove('hidden');
    document.getElementById('scan-btn').disabled = true;
}

function takeSnapshot() {
    const video = document.getElementById('webcam');
    const canvas = document.getElementById('snapshot');
    const context = canvas.getContext('2d');
    const laser = document.getElementById('scan-laser');
    const btn = document.getElementById('scan-btn');

    // Draw video frame to canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    // Mirror the drawing to match CSS mirror
    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Hide video, show frozen canvas
    video.classList.add('hidden');
    canvas.classList.remove('hidden');
    
    // UI Updates
    btn.innerText = "Analysing Bone Structure...";
    btn.disabled = true;
    laser.classList.remove('hidden');

    // Stop real camera stream in background
    if(streamRef) {
        streamRef.getTracks().forEach(track => track.stop());
    }

    // Fake scan sequence
    setTimeout(() => btn.innerText = "Searching for beauty quotient...", 1500);
    setTimeout(() => {
        btn.innerText = "WARNING: Ugly levels exceeding limits!";
        btn.style.background = "linear-gradient(45deg, #ff0000, #990000)";
    }, 3000);

    // CRASH!
    setTimeout(() => {
        document.querySelector('#face-tab .drop-card').classList.add('hidden');
        document.getElementById('face-error').classList.remove('hidden');
        laser.classList.add('hidden');
    }, 4500);
}

function resetCamera() {
    // Reset UI
    document.getElementById('face-error').classList.add('hidden');
    document.querySelector('#face-tab .drop-card').classList.remove('hidden');
    document.getElementById('webcam').classList.remove('hidden');
    document.getElementById('snapshot').classList.add('hidden');
    
    const btn = document.getElementById('scan-btn');
    btn.innerText = "Take Picture & Analyse";
    btn.disabled = true;
    btn.style.background = ""; // Reset inline color

    startCamera();
}
