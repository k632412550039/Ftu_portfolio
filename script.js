/* ==========================================
   STUDIO GHIBLI PORTFOLIO INTERACTIVE SCRIPT
   For: Phạm Thanh Hà (Marketing Intern)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initAudioPlayer();
    generateFallingPetals();
    initSootSprites();
    initRailwayScrollTrain();
    initPostcardFlips();
    initBentoProgressObserver();
    initLetterAirplaneSubmit();
});

/* ==========================================
   1. COZY MUSIC PLAYER (VINTAGE RADIO)
   ========================================== */
function initAudioPlayer() {
    const radio = document.getElementById('vintage-radio');
    const playBtn = document.getElementById('radio-play-btn');
    const playIcon = document.getElementById('play-icon');
    const audio = document.getElementById('bg-music');
    const knob = document.getElementById('radio-knob');
    let isPlaying = false;

    // Set lower initial volume for pleasant background ambient
    audio.volume = 0.25;

    function togglePlayback() {
        if (isPlaying) {
            audio.pause();
            playIcon.className = 'fa-solid fa-play';
            radio.classList.remove('playing');
            knob.style.transform = 'rotate(0deg)';
            isPlaying = false;
        } else {
            // Audio play requires user interaction, which we have here
            audio.play().then(() => {
                playIcon.className = 'fa-solid fa-pause';
                radio.classList.add('playing');
                knob.style.transform = 'rotate(135deg)';
                isPlaying = true;
            }).catch(err => {
                console.log("Audio play blocked by browser policies: ", err);
            });
        }
    }

    // Toggle on play button click
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent duplicate trigger from radio body click
        togglePlayback();
    });

    // Toggle on radio body click
    radio.addEventListener('click', togglePlayback);
}

/* ==========================================
   2. GENERATING ORGANIC FALLING PETALS
   ========================================== */
function generateFallingPetals() {
    const container = document.getElementById('petals-container');
    const maxPetals = 22; // Keep it lightweight but lush

    for (let i = 0; i < maxPetals; i++) {
        createSinglePetal(container);
    }
}

function createSinglePetal(container) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    
    // Randomize initial positions and speed
    const startX = Math.random() * window.innerWidth;
    const size = Math.random() * 8 + 8; // 8px to 16px
    const duration = Math.random() * 10 + 8; // 8s to 18s
    const delay = Math.random() * -15; // Negative delay so they start floating immediately
    const leftOffset = Math.random() * 100 - 50;

    petal.style.left = `${startX}px`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;

    // Slight variance in hue for natural look
    const hueShift = Math.floor(Math.random() * 20) - 10; // -10 to +10
    petal.style.backgroundColor = `hsla(${350 + hueShift}, 100%, 88%, ${Math.random() * 0.3 + 0.55})`;

    container.appendChild(petal);

    // Re-spawn petal once its animation finishes
    petal.addEventListener('animationiteration', () => {
        petal.style.left = `${Math.random() * window.innerWidth}px`;
        petal.style.animationDuration = `${Math.random() * 10 + 8}s`;
        petal.style.width = `${Math.random() * 8 + 8}px`;
        petal.style.height = `${petal.style.width}`;
    });
}

/* ==========================================
   3. MOUSE-REACTIVE SOOT SPRITES (SUSUWATARI)
   ========================================== */
function initSootSprites() {
    const container = document.getElementById('soot-sprites-container');
    const sootCount = 6;
    const sprites = [];

    // Select different cozy sections to place soot sprites
    const sections = ['#hero', '#about', '#education', '#experience', '#skills', '#contact'];

    for (let i = 0; i < sootCount; i++) {
        const sprite = document.createElement('div');
        sprite.className = 'soot-sprite';
        sprite.innerHTML = `
            <div class="eye eye-left"><div class="pupil"></div></div>
            <div class="eye eye-right"><div class="pupil"></div></div>
        `;

        // Position soot sprites in various areas
        const targetSection = document.querySelector(sections[i % sections.length]);
        if (targetSection) {
            targetSection.appendChild(sprite);
            
            // Random position inside its section parent
            const randomX = Math.random() * 70 + 15; // 15% to 85%
            const randomY = Math.random() * 60 + 20; // 20% to 80%
            sprite.style.left = `${randomX}%`;
            sprite.style.top = `${randomY}%`;
            
            sprites.push(sprite);
        }
    }

    // Dynamic mouse-tracking eyes and shy scattering movement
    document.addEventListener('mousemove', (e) => {
        sprites.forEach(sprite => {
            const rect = sprite.getBoundingClientRect();
            const spriteX = rect.left + rect.width / 2;
            const spriteY = rect.top + rect.height / 2;
            
            // 1. Make pupils track the mouse pointer
            const pupils = sprite.querySelectorAll('.pupil');
            const angle = Math.atan2(e.clientY - spriteY, e.clientX - spriteX);
            const distance = Math.min(3, Math.hypot(e.clientX - spriteX, e.clientY - spriteY) / 40);
            
            pupils.forEach(pupil => {
                const pupilX = Math.cos(angle) * distance;
                const pupilY = Math.sin(angle) * distance;
                pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
            });

            // 2. Scatter away if cursor gets too close
            const dX = e.clientX - spriteX;
            const dY = e.clientY - spriteY;
            const mouseDist = Math.hypot(dX, dY);
            
            if (mouseDist < 90) {
                // Scared animation scatter
                sprite.classList.add('scared');
                
                // Teleport to a new random location within its parent section after disappearing
                setTimeout(() => {
                    sprite.classList.remove('scared');
                    sprite.style.left = `${Math.random() * 75 + 10}%`;
                    sprite.style.top = `${Math.random() * 70 + 15}%`;
                }, 800);
            }
        });
    });
}

/* ==========================================
   4. SCROLL-LINKED SPIRITED AWAY TRAIN TIMELINE
   ========================================== */
function initRailwayScrollTrain() {
    const railwayContainer = document.querySelector('.railway-timeline-container');
    const train = document.getElementById('railway-train');
    const stations = document.querySelectorAll('.station-node');
    
    if (!railwayContainer || !train) return;

    window.addEventListener('scroll', () => {
        const rect = railwayContainer.getBoundingClientRect();
        const containerHeight = rect.height;
        
        // Calculate vertical percentage scrolled inside the railway section container
        // Starts animating train when the container is in viewport
        const viewportHeight = window.innerHeight;
        const entryPoint = rect.top - viewportHeight / 2;
        
        if (entryPoint < 0 && rect.bottom > viewportHeight / 2) {
            const scrolledHeight = Math.abs(entryPoint);
            const percentage = Math.min(100, Math.max(0, (scrolledHeight / (containerHeight - 120)) * 100));
            
            // Move train smoothly
            train.style.top = `calc(${percentage}% - 15px)`;
            
            // Activate nodes depending on percentage
            stations.forEach((node, index) => {
                const nodePercent = (index / (stations.length - 1)) * 95;
                if (percentage >= nodePercent) {
                    node.classList.add('active');
                    node.classList.add('achieved');
                } else {
                    node.classList.remove('active');
                    // Leave the first node always highlighted as starting point
                    if (index > 0) {
                        node.classList.remove('achieved');
                    }
                }
            });
        }
    });

    // Support station node clicks to trigger smooth scrolling to them
    stations.forEach((node) => {
        node.querySelector('.station-dot').addEventListener('click', () => {
            node.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });
}

/* ==========================================
   5. INTERACTIVE VINTAGE POSTCARD FLIPS
   ========================================== */
function initPostcardFlips() {
    const postcards = document.querySelectorAll('.vintage-postcard');
    
    postcards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
}

/* ==========================================
   6. BENTO CABINET SKILLS OBSERVER
   ========================================== */
function initBentoProgressObserver() {
    const languageSection = document.querySelector('.card-languages');
    const englishBar = document.querySelector('.fill-english');
    const chineseBar = document.querySelector('.fill-chinese');
    
    if (!languageSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate progress fills to their respective percentage widths
                englishBar.style.width = '85%';
                chineseBar.style.width = '55%';
                // Stop observing once animation has run
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 }); // Trigger when 30% of card is in screen viewport

    observer.observe(languageSection);
}

/* ==========================================
   7. CONTACT SUBMIT / PAPER AIRPLANE FLIGHT
   ========================================== */
function initLetterAirplaneSubmit() {
    const form = document.getElementById('contact-form');
    const letter = form.closest('.contact-letter');
    const airplaneContainer = document.getElementById('airplane-container');
    const mailbox = document.querySelector('.cozy-mailbox');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Add folding class to form card (scales down and disappears)
        letter.classList.add('folding');
        
        // 2. Bring paper airplane container into visibility
        setTimeout(() => {
            airplaneContainer.classList.add('active');
            
            // 3. Initiate flight swoop animation
            setTimeout(() => {
                airplaneContainer.classList.add('flying');
                
                // 4. Raise mailbox flag as the letter "arrives"
                setTimeout(() => {
                    mailbox.classList.add('letter-arrived');
                    
                    // 5. Open victory modal card
                    setTimeout(() => {
                        successModal.classList.add('active');
                    }, 400);

                }, 1400); // Wait for flight path to reach right side

            }, 400);

        }, 800); // Wait for fold animation to collapse index card
    });

    // Close Modal actions
    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
        
        // Reset everything to base state
        setTimeout(() => {
            form.reset();
            letter.classList.remove('folding');
            airplaneContainer.className = 'airplane-animation-wrapper'; // resets all active/flying tags
            mailbox.classList.remove('letter-arrived');
        }, 300);
    });
}
