
// Testimonials Array Data Source
const TESTIMONIALS = [
  {
    text: "“¡El mejor cumpleaños! Los animadores súper dedicados y la decoración impecable. A los niños les encantó.”",
    author: "- Marcela Gutiérrez"
  },
  {
    text: "“Excelente servicio y puntualidad. Todo muy profesional y la estética realmente hermosa.”",
    author: "- Carlos Mendoza"
  },
  {
    text: "“La magia del show capturó a todos los pequeños por completo. El pastel de catering mágico estaba delicioso.”",
    author: "- Sofía Rojas"
  }
];

let currentTestimonialIndex = 0;

// Interactive Testimonials Carousel Controller
function updateTestimonial() {
  const textEl = document.getElementById('testimonial-text');
  const authorEl = document.getElementById('testimonial-author');
  const containerEl = document.getElementById('testimonial-container');
  const dots = document.querySelectorAll('.slider-dot');

  containerEl.style.opacity = '0';

  setTimeout(() => {
    textEl.innerText = TESTIMONIALS[currentTestimonialIndex].text;
    authorEl.innerText = TESTIMONIALS[currentTestimonialIndex].author;

    dots.forEach((dot, idx) => {
      if (idx === currentTestimonialIndex) {
        dot.classList.remove('bg-purple-200');
        dot.classList.add('bg-purple-500');
      } else {
        dot.classList.remove('bg-purple-500');
        dot.classList.add('bg-purple-200');
      }
    });

    containerEl.style.opacity = '1';
  }, 300);
}

function nextTestimonial() {
  currentTestimonialIndex = (currentTestimonialIndex + 1) % TESTIMONIALS.length;
  updateTestimonial();
}

function prevTestimonial() {
  currentTestimonialIndex = (currentTestimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
  updateTestimonial();
}

function goToTestimonial(idx) {
  currentTestimonialIndex = idx;
  updateTestimonial();
}


// Interactive Mini-YouTube Player Controller
const TUTORIALS = [
  {
    id: 0,
    title: "Cómo armar un arco de globos básico",
    duration: "4:32",
    desc: "Aprende el secreto de los profesionales para crear arcos de globos espectaculares con materiales accesibles.",
    emoji: "🎈"
  },
  {
    id: 1,
    title: "Tips de animación infantil en casa",
    duration: "5:15",
    desc: "Mantén a todos los niños sonriendo y participando activamente con dinámicas y juegos sencillos.",
    emoji: "✨"
  },
  {
    id: 2,
    title: "Decoración exprés con serpentinas",
    duration: "3:45",
    desc: "Transforma cualquier sala común en una explosión de color festivo en menos de 10 minutos.",
    emoji: "🎉"
  }
];

let selectedVideoIndex = 0;
let isPlaying = false;
let playInterval = null;
let playProgress = 0; // percentage representation (0 to 100)

const canvas = document.getElementById('video-canvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];

// Particles Animation logic for Simulated Interactive Videos
class Particle {
  constructor(emoji) {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 100;
    this.size = Math.random() * 20 + 15;
    this.speedY = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 1.5;
    this.emoji = emoji;
  }
  update() {
    this.y -= this.speedY;
    this.x += this.speedX;
    if (this.y < -50) {
      this.y = canvas.height + 50;
      this.x = Math.random() * canvas.width;
    }
  }
  draw() {
    ctx.font = `${this.size}px Arial`;
    ctx.fillText(this.emoji, this.x, this.y);
  }
}

function initParticles(emoji) {
  particlesArray = [];
  const particleCount = 20;
  for (let i = 0; i < particleCount; i++) {
    particlesArray.push(new Particle(emoji));
  }
}

function resizeCanvas() {
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
}

function animate() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (isPlaying) {
    particlesArray.forEach(p => {
      p.update();
      p.draw();
    });
  }
  requestAnimationFrame(animate);
}

window.addEventListener('resize', resizeCanvas);

function selectVideo(idx) {
  selectedVideoIndex = idx;
  const video = TUTORIALS[idx];

  // Highlight Playlist Buttons
  document.querySelectorAll('.playlist-btn').forEach((btn, i) => {
    if (i === idx) {
      btn.classList.remove('bg-white/50', 'border-transparent');
      btn.classList.add('bg-white', 'border-purple-200');
    } else {
      btn.classList.remove('bg-white', 'border-purple-200');
      btn.classList.add('bg-white/50', 'border-transparent');
    }
  });

  // Update Player Interface Text
  document.getElementById('player-active-title').innerText = video.title;
  document.getElementById('video-center-title').innerText = video.title;
  document.getElementById('player-active-desc').innerText = video.desc;
  document.getElementById('video-timer').innerText = `0:00 / ${video.duration}`;

  // Reset video metrics
  resetSimulatedVideo();
  initParticles(video.emoji);
}

function resetSimulatedVideo() {
  pauseSimulatedVideo();
  playProgress = 0;
  document.getElementById('video-progress').style.width = '0%';
}

function playSimulatedVideo() {
  isPlaying = true;
  document.getElementById('video-play-icon').innerText = 'pause';
  document.getElementById('video-overlay').classList.add('opacity-0');
  document.getElementById('video-center-title').classList.add('opacity-0');

  playInterval = setInterval(() => {
    if (playProgress < 100) {
      playProgress += 0.5;
      document.getElementById('video-progress').style.width = `${playProgress}%`;

      // Parse total seconds based on current video duration mapping
      const totalDurationStr = TUTORIALS[selectedVideoIndex].duration;
      const parts = totalDurationStr.split(':');
      const totalSeconds = parseInt(parts[0]) * 60 + parseInt(parts[1]);
      const currentSeconds = Math.floor((playProgress / 100) * totalSeconds);

      const min = Math.floor(currentSeconds / 60);
      const sec = String(currentSeconds % 60).padStart(2, '0');
      document.getElementById('video-timer').innerText = `${min}:${sec} / ${totalDurationStr}`;
    } else {
      pauseSimulatedVideo();
      resetSimulatedVideo();
    }
  }, 100);
}

function pauseSimulatedVideo() {
  isPlaying = false;
  clearInterval(playInterval);
  document.getElementById('video-play-icon').innerText = 'play_arrow';
  document.getElementById('video-overlay').classList.remove('opacity-0');
  document.getElementById('video-center-title').classList.remove('opacity-0');
}

document.getElementById('video-play-btn').addEventListener('click', () => {
  if (isPlaying) {
    pauseSimulatedVideo();
  } else {
    playSimulatedVideo();
  }
});

// Scrub control simulation
document.getElementById('video-scrub-bar').addEventListener('click', (e) => {
  const bar = e.currentTarget;
  const rect = bar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const percentage = (clickX / rect.width) * 100;
  playProgress = percentage;
  document.getElementById('video-progress').style.width = `${percentage}%`;
});


// Category Filter scroll logic
function scrollToAndFilter(category) {
  // Scroll directly to Events
  document.getElementById('eventos').scrollIntoView({ behavior: 'smooth' });

  // Apply graphical highlights to filtered cards
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    if (card.dataset.category === category) {
      card.classList.add('ring-4', 'ring-purple-400/50', 'scale-[1.02]');
    } else {
      card.classList.remove('ring-4', 'ring-purple-400/50', 'scale-[1.02]');
    }
  });

  // Automatically remove highlights after a delay
  setTimeout(() => {
    cards.forEach(card => card.classList.remove('ring-4', 'ring-purple-400/50', 'scale-[1.02]'));
  }, 3000);
}


// Modal booking dialog handling (Avoid annoying system prompts)
function openBookingModal(serviceName = '') {
  const modal = document.getElementById('booking-modal');
  const select = document.getElementById('modal-service-select');

  if (serviceName) {
    select.value = serviceName;
  } else {
    select.selectedIndex = 0;
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    document.getElementById('modal-card').classList.remove('scale-95');
    document.getElementById('modal-card').classList.add('scale-100');
  }, 10);
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  document.getElementById('modal-card').classList.remove('scale-100');
  document.getElementById('modal-card').classList.add('scale-95');
  setTimeout(() => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    // reset form UI
    document.getElementById('booking-form').classList.remove('hidden');
    document.getElementById('booking-success').classList.add('hidden');
    document.getElementById('booking-form').reset();
  }, 200);
}

function handleFormSubmit(e) {
  e.preventDefault();
  // Perform magical in-page success transition
  document.getElementById('booking-form').classList.add('hidden');
  document.getElementById('booking-success').classList.remove('hidden');
}


// Mobile menu toggle logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});


// Active Navigation Link Tracking with IntersectionObserver
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
  root: null,
  threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('nav-pill-active');
        } else {
          link.classList.remove('nav-pill-active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));


// Window Initialize
window.addEventListener('load', () => {
  resizeCanvas();
  selectVideo(0);
  animate();
});