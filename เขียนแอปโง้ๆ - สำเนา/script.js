class BirthdayApp {
    constructor() {
        this.balloonColors = ['balloon-red', 'balloon-blue', 'balloon-yellow', 'balloon-green', 'balloon-purple', 'balloon-pink', 'balloon-orange', 'balloon-cyan'];
        this.confettiColors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff69b4', '#ffa500'];

        this.setupPhotoChange();
        this.createFallingLettersPage1();
    }

    // ✅ ตัวอักษรตก หน้าแรก
    createFallingLettersPage1() {
        const container = document.querySelector('.falling-letters');
        if (!container) return;

        container.innerHTML = "";

        const letters = 'HAPPY BIRTHDAY 🎉'.split('');

        for (let i = 0; i < 20; i++) {
            const letter = document.createElement('div');
            letter.className = 'falling-letter';
            letter.textContent = letters[Math.floor(Math.random() * letters.length)];
            letter.style.left = Math.random() * 100 + '%';
            letter.style.animationDuration = (3 + Math.random() * 2) + 's';
            container.appendChild(letter);
        }
    }

    // ✅ ตัวอักษรตก หน้า 2 (ของที่คุณขาด!)
    createFallingLettersPage2() {
        const container = document.querySelector('.falling-letters-page2');
        if (!container) return;

        container.innerHTML = "";

        const letters = 'HAPPY BIRTHDAY 🎂🎉'.split('');

        for (let i = 0; i < 30; i++) {
            const letter = document.createElement('div');
            letter.className = 'falling-letter-page2';
            letter.textContent = letters[Math.floor(Math.random() * letters.length)];
            letter.style.left = Math.random() * 100 + '%';
            letter.style.animationDuration = (4 + Math.random() * 2) + 's';
            container.appendChild(letter);
        }
    }

    setupPhotoChange() {
        const photoElement = document.getElementById('page1-photo');
        if (!photoElement) return;

        photoElement.addEventListener('click', () => {
            const url = prompt('ใส่ URL รูป:');
            if (url) photoElement.src = url;
        });
    }

    // 🎈 ลูกโป่ง
    createBalloons() {
        const container = document.getElementById('balloons-container');
        if (!container) return;

        container.innerHTML = '';

        for (let i = 0; i < 20; i++) {
            const balloon = document.createElement('div');
            const color = this.balloonColors[Math.floor(Math.random() * this.balloonColors.length)];

            balloon.className = `balloon ${color}`;
            balloon.style.left = Math.random() * 100 + '%';
            balloon.style.animationDuration = (5 + Math.random()) + 's';

            container.appendChild(balloon);
            setTimeout(() => balloon.classList.add('animate'), 3000);
        }
    }

    // 🎉 พรุ (confetti) — แก้แล้ว
    createConfetti() {
        const container = document.getElementById('confetti-container');
        if (!container) return;

        container.innerHTML = '';

        for (let i = 0; i < 150; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = Math.random() * 100 + '%';
            c.style.backgroundColor = this.confettiColors[Math.floor(Math.random() * this.confettiColors.length)];

            container.appendChild(c);

            setTimeout(() => c.classList.add('animate'), 2000);
        }
    }

    startCountdown() {
        let count = 5;
        const el = document.getElementById('countdown');

        const interval = setInterval(() => {
            if (count > 0) {
                el.innerHTML = `<div class="countdown-number">${count}</div>`;
                count--;
            } else {
                clearInterval(interval);
                el.style.display = 'none';
            }
        }, 1000);
    }

    playBirthdayMusic() {
        const audio = document.getElementById('birthday-song');
        if (!audio) return;

        audio.volume = 0.3;
        audio.play().catch(() => {});
    }
}

let app = new BirthdayApp();


// ===================== 📸 อัปโหลดรูป + เก็บ =====================
let sharedImages = {};

function loadPhoto(input, imgId, iconId) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function (e) {
            const base64 = e.target.result;

            document.getElementById(imgId).src = base64;
            document.getElementById(imgId).style.display = "block";

            const icon = document.getElementById(iconId);
            if (icon) icon.style.display = "none";

            sharedImages[imgId] = base64;
        };

        reader.readAsDataURL(input.files[0]);
    }
}


// ===================== 🔗 แชร์ =====================
function generateShareLink() {
    const data = encodeURIComponent(JSON.stringify(sharedImages));
    const url = window.location.origin + window.location.pathname + "?data=" + data;

    navigator.clipboard.writeText(url);
    alert("คัดลอกลิงก์แล้ว! 🔥");
}


// ===================== 📥 โหลดจากลิงก์ =====================
function loadFromURL() {
    const params = new URLSearchParams(window.location.search);
    const data = params.get("data");

    if (!data) return;

    const images = JSON.parse(decodeURIComponent(data));

    Object.keys(images).forEach(id => {
        const img = document.getElementById(id);
        if (img) {
            img.src = images[id];
            img.style.display = "block";
        }

        const icon = document.getElementById(id.replace("-img", "-icon"));
        if (icon) icon.style.display = "none";
    });
}


// ===================== 📄 เปลี่ยนหน้า =====================
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    const target = document.getElementById(pageId);
    if (!target) return;

    target.classList.add('active');

    if (pageId === 'page2') {
        setTimeout(() => {
            app.startCountdown();
            app.createBalloons();
            app.createConfetti();        // ✅ พรุ
            app.createFallingLettersPage2(); // ✅ ตัวอักษรตก
            app.playBirthdayMusic();
        }, 100);
    }
}

function goToPage1() { showPage('page1'); }
function showConfirmNo() { showPage('page1b'); }
function goToPage2() { showPage('page2'); }
function goToPage3() { showPage('page3'); }
function goToPage4() { showPage('page4'); }

function exitApp() {
    alert('ขอบคุณครับ 😊');
    goToPage1();
}

function finishBirthday() {
    alert('สุขสันต์วันเกิด 🎉');
    goToPage1();
}


// ===================== 🚀 โหลดตอนเปิด =====================
window.addEventListener("load", () => {
    loadFromURL();
});