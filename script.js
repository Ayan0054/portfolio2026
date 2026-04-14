// ===== TYPED EFFECT =====
const phrases = [
  "Full-Stack Developer",
  "MEAN Stack Engineer",
  "AI & ML Enthusiast",
  "Cloud Architect",
  "Open Source Contributor",
  "Data Science Learner"
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 60 : 90);
}
type();

// ===== NAVBAR SCROLL + ACTIVE LINK =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  navbar.style.background = window.scrollY > 50
    ? 'rgba(10,10,15,0.97)'
    : 'rgba(10,10,15,0.85)';

  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', setActiveNav);
setActiveNav();

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== CERTIFICATIONS =====
const certs = [
  { name: "Appointment Letter – Shaikh Ayan Dilawar", file: "certification/Appointment Letter - Shaikh Ayan Dilawar.pdf", type: "pdf", label: "Letter" },
  { name: "Sigma 7.0 Certificate", file: "certification/certificate-sigma-70-683b0542b486128d080d455d (1).pdf", type: "pdf", label: "Course" },
  { name: "be10x Certificate", file: "certification/be10xCertificate (1).pdf", type: "pdf", label: "Course" },
  { name: "Certificate – Shaikh Ayan Dilawar", file: "certification/Certificate_Shaikh Ayan Dilawar.pdf", type: "pdf", label: "Certificate" },
  { name: "Certificates (186698)", file: "certification/Certificates-186698.pdf", type: "pdf", label: "Certificate" },
  { name: "Copyright Certificate", file: "certification/copyright certificate.pdf", type: "pdf", label: "Copyright" },
  { name: "Copyright Report", file: "certification/copyright_report.pdf", type: "pdf", label: "Copyright" },
  { name: "Course Attendance 2025", file: "certification/CourseAttendance20250719-27-4nrx8a.pdf", type: "pdf", label: "Attendance" },
  { name: "Deloitte Technology Job Simulation", file: "certification/Deloitte Technology Job Simulation.pdf", type: "pdf", label: "Simulation" },
  { name: "Certificate (LUEJSSEP)", file: "certification/LUEJSSEP124103.pdf", type: "pdf", label: "Certificate" },
  { name: "ProAzure Certificate 1", file: "certification/proazure1.pdf", type: "pdf", label: "Training" },
  { name: "ProAzure Certificate 2", file: "certification/proazure2.pdf", type: "pdf", label: "Training" },
  { name: "Certificate (27hNSE)", file: "certification/27hNSE.pdf", type: "pdf", label: "Certificate" },
  { name: "Certificate (Z2llIjH)", file: "certification/Z2llIjH.pdf", type: "pdf", label: "Certificate" },
  { name: "Certificate (ZVgvrQ)", file: "certification/ZVgvrQ.pdf", type: "pdf", label: "Certificate" },
  { name: "Google Cloud Arcade Certificate", file: "certification/1752037802885-certificate.png", type: "img", label: "Cloud" },
  { name: "MY Bharat Certificate", file: "certification/My_Bharat_Certificate.png", type: "img", label: "Recognition" },
  { name: "NASA Space Apps Certificate", file: "certification/nasaspaceapp.jpg", type: "img", label: "Hackathon" },
  { name: "NSPC Exam Certificate", file: "certification/nspc exam.jpg", type: "img", label: "Competition" },
  { name: "Gyanteerth Certificate", file: "certification/ayan gyantreth.jpg", type: "img", label: "Internship" },
  { name: "Certificate Page 1", file: "certification/certificate_page-0001.jpg", type: "img", label: "Certificate" },
  { name: "Certificate Page 2", file: "certification/certificate_page-0002.jpg", type: "img", label: "Certificate" },
  { name: "Certificate (2024)", file: "certification/certificate_20241442547091.jpg", type: "img", label: "Certificate" },
];

const iconMap = {
  "Cloud": "fa-cloud", "Copyright": "fa-copyright", "Hackathon": "fa-rocket",
  "Training": "fa-laptop-code", "Internship": "fa-briefcase", "Course": "fa-book",
  "Recognition": "fa-award", "Competition": "fa-trophy", "Simulation": "fa-flask",
  "Attendance": "fa-calendar-check", "Letter": "fa-envelope", "Certificate": "fa-certificate"
};

const certGrid = document.getElementById('cert-grid');
certs.forEach(cert => {
  const icon = iconMap[cert.label] || "fa-certificate";
  const card = document.createElement('div');
  card.className = 'cert-card';
  card.innerHTML = `
    <div class="cert-card-icon"><i class="fas ${icon}"></i></div>
    <span>${cert.name}</span>
    <span class="cert-type">${cert.label}</span>
  `;
  card.addEventListener('click', () => openModal(cert));
  certGrid.appendChild(card);
});

// ===== MODAL =====
const modal = document.getElementById('cert-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalIframe = document.getElementById('modal-iframe');
const modalImg = document.getElementById('modal-img');

function openModal(cert) {
  if (cert.type === 'pdf') {
    modalIframe.src = cert.file;
    modalIframe.style.display = 'block';
    modalImg.style.display = 'none';
  } else {
    modalImg.src = cert.file;
    modalImg.style.display = 'block';
    modalIframe.style.display = 'none';
    modalIframe.src = '';
  }
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  modalIframe.src = '';
  modalImg.src = '';
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .achievement-card, .skill-category, .timeline-card, .cert-card, .edu-item, .stat, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
