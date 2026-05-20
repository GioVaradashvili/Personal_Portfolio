function switchView(viewId, event) {
    if (event) event.preventDefault();
    
    const overlay = document.getElementById('bat-overlay');
    const targetView = document.getElementById(viewId);
    
    if (!targetView || targetView.classList.contains('active-view')) return;

    if (overlay) {
        overlay.classList.add('active');
    }

    setTimeout(() => {
        document.querySelectorAll('.app-view').forEach(view => view.classList.remove('active-view'));
        
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        
        targetView.classList.add('active-view');
        
        if (event && event.target) {
            event.target.classList.add('active');
        } else {
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                if (item.getAttribute('onclick') && item.getAttribute('onclick').includes(`'${viewId}'`)) {
                    item.classList.add('active');
                }
            });
        }
    }, 450); 

    setTimeout(() => {
        if (overlay) {
            overlay.classList.remove('active');
        }
    }, 900);
}

document.addEventListener("DOMContentLoaded", () => {
    
    const projectsContainer = document.getElementById('bat-projects-container');
    if (projectsContainer) {

        const techNames = [
            "3-column-preview-card-component-main", "age-calculator-app-main", "bento-grid-main", 
            "blog-preview-card-main", "calculator-app-main", "chat-app-css-illustration-master", 
            "clipboard-landing-page-master", "conference-ticket-generator-main", "contact-form-main", 
            "digitalbank-landing-page-master", "four-card-feature-section-master", "fylo-data-storage-component-master",
            "huddle-landing-page-with-single-introductory-section-master", "interactive-card-details-form-main",
            "mortgage-repayment-calculator-main", "nft-preview-card-component-main", "order-summary-component-main",
            "product-preview-card-component-main", "profile-card-component-main", "qr-code-component-main",
            "recipe-page-main", "results-summary-component-main", "social-links-profile-main",
            "social-proof-section-master", "stats-preview-card-component-main", "testimonials-grid-section-main"
        ];

        for (let i = 1; i <= 26; i++) {
            const formattedIndex = i < 10 ? '0' + i : i;

            const name = techNames[i - 1] || `TACTICAL_MODULE_${formattedIndex}`;
           
            const randomProgress = Math.floor(Math.random() * 48) + 50; 

            const projectHTML = `
                <div class="hologram-card">
                    <div class="tech-corner-tl"></div><div class="tech-corner-br"></div>
                    <div class="panel-id">BAT_GEAR_${formattedIndex}</div>
                    <h3>${name}</h3>
                    <p class="muted-text">If you interested this all project go my GitHub: Frontend-Mentor Repositories.</p>
                    <div class="loading-bar">
                        <div class="loading-bar-fill" style="width: ${randomProgress}%;"></div>
                    </div>
                </div>
            `;
            projectsContainer.innerHTML += projectHTML;
        }
    }

const galleryContainer = document.getElementById('bat-gallery-container');

if (galleryContainer) {
    const certificates = [
        { file: "Angular.jpg", title: "ANGULAR_CORE" },
        { file: "Data Literacy With AI.jpg", title: "DATA_LITERACY_AI" },
        { file: "GOA Game Development.png", title: "GOA_GAME_DEV" },
        { file: "GOA Web Development.png", title: "GOA_WEB_DEV" },
        { file: "icroducton to JavaScript.jpg", title: "INTRO_JAVASCRIPT" },
        { file: "incroduction to C.jpg", title: "INTRO_C_PROG" },
        { file: "incroduction to LLMs.jpg", title: "INTRO_LLM_TECH" },
        { file: "inctroduction to SQL.jpg", title: "INTRO_SQL_DATABASE" },
        { file: "Introduction ro Java.jpg", title: "INTRO_JAVA_CORE" },
        { file: "introduction to CSS.jpg", title: "INTRO_CSS_STYLING" },
        { file: "introduction to HTML.jpg", title: "INTRO_HTML_MARKUP" },
        { file: "introduction to Python.png", title: "INTRO_PYTHON_BASE" },
        { file: "Prompt Engineering.jpg", title: "PROMPT_ENGINEERING" },
        { file: "Python Developer.jpg", title: "PYTHON_DEVELOPER" },
        { file: "Python intermediate.jpg", title: "PYTHON_INTERMEDIATE" },
        { file: "Research with AI.jpg", title: "RESEARCH_WITH_AI" },
        { file: "SEO with AI.jpg", title: "SEO_OPTIMIZATION_AI" },
        { file: "Social Media Marketing with AI.jpg", title: "SMM_MARKETING_AI" },
        { file: "SQL Intermediate.jpg", title: "SQL_INTERMEDIATE" },
        { file: "Tech for Everyone.jpg", title: "TECH_FOR_EVERYONE" },
        { file: "Visualidze Your Data.jpg", title: "DATA_VISUALIZATION" },
        { file: "Web Development.jpg", title: "WEB_DEVELOPMENT_MAIN" },
        { file: "Write with AI.jpg", title: "CREATIVE_WRITING_AI" }
    ];

    galleryContainer.innerHTML = '';

    certificates.forEach((cert, index) => {
        const formattedIndex = (index + 1) < 10 ? '0' : '';
        const displayIndex = `${formattedIndex}${index + 1}`;

        
        const imagePath = `Collection_of_certificates-main/${cert.file}`;

        const itemHTML = `
            <div class="gallery-item" style="cursor: pointer;" onclick="window.open('${imagePath}', '_blank')">
                <div class="tech-corner-tl"></div><div class="tech-corner-br"></div>
                
                <div class="gallery-image-box" style="width: 100%; height: 140px; overflow: hidden; border: 1px solid rgba(255, 188, 0, 0.1); background: #0c0d10; position: relative;">
                    <img src="${imagePath}" 
                         alt="${cert.title}" 
                         onerror="this.onerror=null; this.src='https://placehold.co/300x200/121316/ffbc00?text=${cert.title}';"
                         style="width: 100%; height: 100%; object-fit: cover; opacity: 0.65; transition: all 0.3s ease; display: block;">
                </div>
                
                <div class="gallery-caption" style="font-size: 0.8rem; margin-top: 0.6rem; letter-spacing: 1px; text-align: center;">
                    <span class="gold-text">SECURE_FILE_${displayIndex}</span><br>
                    <span style="opacity: 0.7; font-size: 0.75rem;">// ${cert.title}</span>
                </div>
            </div>
        `;
        
        galleryContainer.innerHTML += itemHTML;
    });
}


    const form = document.getElementById('signal-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message sent!');
            form.reset();
        });
    }
});

const logScreen = document.getElementById('log-screen');
const batLogs = [
    "Scanning Gotham sectors 4-A and 9-C...",
    "Analyzing Arkham Asylum mainframe...",
    "Oracle sync: Encryption keys rotated.",
    "Batmobile diagnostic: Thrusters optimal.",
    "Crime monitor: No active breaches detected.",
    "Wayne Enterprises stock update: Stable.",
    "Intercepting GCPD radio frequencies...",
    "Brampton chemical plant tracking: Active.",
    "Thermal sensors online: Checking Iceberg Lounge.",
    "Joker calling card detected in Sector 7.",
    "Alfred Protocol: Batcave power grids stable.",
    "Satellite uplink established with Watchtower.",
    "Analyzing unidentified neurotoxin data...",
    "Batwing refueling sequence: Completed.",
    "Motion alert: Activity near Crime Alley.",
    "Updating Rogue Gallery psychological profiles...",
    "Sonar sweep deployed in Gotham underground sewers.",
    "GCPD Bat-Signal request: Pending response...",
    "Nightwing encrypted comms link: Online.",
    "Kryptonite containment cell vault: Secure."
];
if (logScreen) {
    setInterval(() => {
        const randomLog = batLogs[Math.floor(Math.random() * batLogs.length)];
        logScreen.innerHTML += `> ${randomLog}<br>`;
        logScreen.scrollTop = logScreen.scrollHeight;
    }, 3000);
}

const canvas = document.getElementById('gotham-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    const rainDrops = [];
    const dropCount = 100;

    for (let i = 0; i < dropCount; i++) {
        rainDrops.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            length: Math.random() * 20 + 10,
            speed: Math.random() * 15 + 10
        });
    }

    function drawRain() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(255, 188, 0, 0.15)';
        ctx.lineWidth = 1;

        rainDrops.forEach(drop => {
            ctx.beginPath();
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x, drop.y + drop.length);
            ctx.stroke();

            drop.y += drop.speed;
            if (drop.y > canvas.height) {
                drop.y = -drop.length;
                drop.x = Math.random() * canvas.width;
            }
        });
        requestAnimationFrame(drawRain);
    }
    drawRain();
}

const letters = "01_//[]{}#@XBAT";
document.querySelectorAll(".glitch-title").forEach(title => {
    const originalText = title.innerText;
    title.addEventListener('mouseover', () => {
        let iteration = 0;
        clearInterval(title.interval);
        title.interval = setInterval(() => {
            title.innerText = originalText.split("").map((letter, index) => {
                if(index < iteration) return originalText[index];
                return letters[Math.floor(Math.random() * letters.length)];
            }).join("");
            if(iteration >= originalText.length) clearInterval(title.interval);
            iteration += 1 / 3;
        }, 20);
    });
});