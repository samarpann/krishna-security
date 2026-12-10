const SERVICE_DETAILS = {
  "security-guard": {
    title: "Security Guard Services",
    desc: "Trained, disciplined, and police-verified security guards providing 24/7 protection, gate access control, and routine patrolling tailored to your premises.",
    points: [
      "Day & night shift deployment for Residential Societies, Hospitals, Schools & Farm Houses",
      "Strict visitor logging, vehicle checking & gate pass management",
      "Basic fire-safety, emergency response & first-aid trained personnel",
      "Regular field supervisor audits and instant replacement support"
    ]
  },
  bouncer: {
    title: "Bouncer Security Services",
    desc: "Physically fit, courteous, and assertive bouncer security staff trained to handle crowd flow, entry screening, and VIP protection without disrupting guest experience.",
    points: [
      "Ideal for hotels, lounges, restaurants, clubs, and private high-profile venues",
      "Conflict de-escalation and disciplined crowd control expertise",
      "Sharp uniform / formal attire options matching venue standards",
      "Rapid deployment across Shahdara, Delhi NCR, Noida & Ghaziabad"
    ]
  },
  "private-security": {
    title: "Private Security Services",
    desc: "Discreet and dependable private security officers protecting private properties, farm houses, villas, and commercial assets with round-the-clock vigilance.",
    points: [
      "Customized perimeter guarding for Farm Houses & private estates",
      "Asset protection and confidential access screening for families & owners",
      "24/7 patrol logs and direct escalation to our central control desk",
      "Complete background and Aadhaar/police verification of every officer"
    ]
  },
  pso: {
    title: "Personal Security Officer (PSO)",
    desc: "Dedicated, alert Personal Security Officers (PSOs) offering close executive protection for business leaders, dignitaries, celebrities, and families.",
    points: [
      "Trained in close-protection protocols, route planning & threat assessment",
      "Available for full-time retainers, business travel, or special appearances",
      "Discreet, well-spoken professionals trained in defensive tactics",
      "Coordinated support for high-risk movements across Delhi NCR"
    ]
  },
  "event-security": {
    title: "Event Security Services",
    desc: "Comprehensive event security planning and on-ground deployment for corporate conferences, exhibitions, weddings, fairs, and live shows.",
    points: [
      "Entry gate frisking, pass verification & baggage screening",
      "Stage, VIP zone, and parking perimeter management",
      "Emergency evacuation planning and crowd-flow coordination",
      "Scalable teams from 5 guards to 100+ personnel on short notice"
    ]
  },
  "office-security": {
    title: "Office Security Services",
    desc: "Professional corporate front-desk and premise security designed to safeguard employees, sensitive business data, and office infrastructure.",
    points: [
      "Reception access control, ID badge checks & courier/vendor screening",
      "CCTV control room monitoring and after-hours lock-up patrols",
      "Zero disruption to daily workplace hospitality and operations",
      "Detailed daily incident & shift handover reporting"
    ]
  },
  housekeeping: {
    title: "Housekeeping Services",
    desc: "Trained facility management and housekeeping teams keeping hospitals, schools, corporate offices, and residential complexes spotless and hygienic.",
    points: [
      "Daily sanitization, floor care, washroom hygiene & common-area upkeep",
      "Hospital-grade and school-safe cleaning checklists & supervision",
      "Uniformed, verified housekeeping attendants and supervisors",
      "Bundled Security + Housekeeping packages for single-vendor convenience"
    ]
  },
  detective: {
    title: "Detective Services",
    desc: "Confidential investigative and verification services conducted by experienced specialists to uncover facts with complete discretion and accuracy.",
    points: [
      "Pre-employment & tenant background verification",
      "Corporate fraud, asset & due-diligence investigations",
      "Discreet surveillance and fact-finding reporting",
      "Personal and matrimonial verification handled with strict privacy"
    ]
  }
};

let activeServiceTitle = "Security Guard Services";

// Scroll Progress Bar + Active Nav Link
const scrollProgress = document.getElementById("scrollProgress");
const navLinks = document.querySelectorAll(".nav-links .nav-link");
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  if (scrollProgress) scrollProgress.style.width = `${pct}%`;

  let currentId = "home";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 160;
    if (scrollTop >= top) {
      currentId = sec.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === `#${currentId}`) {
      link.classList.add("active");
    } else if (href && href.startsWith("#")) {
      link.classList.remove("active");
    }
  });
});

// Hero Auto-Slider
const heroSlides = document.querySelectorAll("#heroSlides .hero-slide");
const heroDots = document.querySelectorAll("#heroIndicators .hero-dot");
let currentSlide = 0;
let heroTimer = null;

function setHeroSlide(idx) {
  heroSlides.forEach((s, i) => s.classList.toggle("active", i === idx));
  heroDots.forEach((d, i) => d.classList.toggle("active", i === idx));
  currentSlide = idx;
}

function startHeroAutoplay() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    setHeroSlide((currentSlide + 1) % heroSlides.length);
  }, 4500);
}

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const idx = Number(dot.dataset.slide);
    setHeroSlide(idx);
    startHeroAutoplay();
  });
});

if (heroSlides.length > 0) {
  startHeroAutoplay();
}

// Scroll Reveal Animations (IntersectionObserver + early viewport trigger)
const revealEls = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale");

function revealVisibleNow() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  revealEls.forEach((el) => {
    if (el.classList.contains("is-visible")) return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= vh + 60) {
      const delay = Math.min(Number(el.dataset.delay || 0), 120);
      setTimeout(() => el.classList.add("is-visible"), delay);
    }
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Math.min(Number(entry.target.dataset.delay || 0), 120);
        setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
);

revealEls.forEach((el) => revealObserver.observe(el));
window.addEventListener("scroll", revealVisibleNow, { passive: true });
window.addEventListener("load", revealVisibleNow);
revealVisibleNow();

// Animated CountUp Stats in Snapshot Section
const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || "";
          const duration = 1400;
          const startTime = performance.now();

          function tick(now) {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(eased * target);
            el.textContent = `${value}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
          }

          requestAnimationFrame(tick);
        });
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);

const statsCard = document.querySelector(".exp-stats-card");
if (statsCard) statsObserver.observe(statsCard);

// Testimonials Carousel
const testimonialCards = document.querySelectorAll("#testimonialsGrid .testimonial-card");
const testimonialDots = document.querySelectorAll("#testimonialDots .t-dot");
let activeGroup = 0;

function showTestimonialGroup(groupIdx) {
  testimonialCards.forEach((card) => {
    card.classList.toggle("active", Number(card.dataset.group) === groupIdx);
  });
  testimonialDots.forEach((dot) => {
    dot.classList.toggle("active", Number(dot.dataset.group) === groupIdx);
  });
  activeGroup = groupIdx;
}

testimonialDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showTestimonialGroup(Number(dot.dataset.group));
  });
});

setInterval(() => {
  showTestimonialGroup((activeGroup + 1) % 2);
}, 5500);

// Mobile Menu Toggle & Tap-to-Expand Services Submenu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinksEl = document.getElementById("navLinks");
const servicesNavTrigger = document.getElementById("servicesNavTrigger");
const dropdownParent = document.querySelector(".nav-dropdown-parent");

if (mobileMenuBtn && navLinksEl) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinksEl.classList.toggle("open");
    mobileMenuBtn.classList.toggle("active", isOpen);
  });

  if (servicesNavTrigger && dropdownParent) {
    servicesNavTrigger.addEventListener("click", (e) => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        dropdownParent.classList.toggle("open");
      }
    });
  }

  navLinksEl.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      if (window.innerWidth <= 960 && a === servicesNavTrigger) {
        return;
      }
      if (a.dataset.service) {
        openServiceModal(a.dataset.service);
      }
      navLinksEl.classList.remove("open");
      mobileMenuBtn.classList.remove("active");
    });
  });
}

// Modals
function openServiceModal(key) {
  const data = SERVICE_DETAILS[key];
  if (!data) return;
  activeServiceTitle = data.title;
  document.getElementById("serviceModalTitle").textContent = data.title;
  document.getElementById("serviceModalDesc").textContent = data.desc;

  const list = document.getElementById("serviceModalPoints");
  list.innerHTML = "";
  data.points.forEach((pt) => {
    const li = document.createElement("li");
    li.textContent = pt;
    list.appendChild(li);
  });

  document.getElementById("serviceModal").classList.add("open");
}

function openQuoteModal(preselectedService) {
  const select = document.getElementById("mService");
  if (preselectedService && select) {
    select.value = preselectedService;
  }
  document.getElementById("quoteModal").classList.add("open");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("open");
}

document.getElementById("serviceModalQuoteBtn").addEventListener("click", () => {
  closeModal("serviceModal");
  openQuoteModal(activeServiceTitle);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("serviceModal");
    closeModal("quoteModal");
  }
});

// Toast & Form Submission
function showToast(msg) {
  const toast = document.getElementById("toastBanner");
  const msgEl = document.getElementById("toastMessage");
  msgEl.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}

const inlineForm = document.getElementById("inlineQuoteForm");
if (inlineForm) {
  inlineForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const service = document.getElementById("cService").value;
    showToast(`Thank you, ${name}! Your enquiry for ${service} has been received.`);
    inlineForm.reset();
  });
}

const modalForm = document.getElementById("modalQuoteForm");
if (modalForm) {
  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("mName").value.trim();
    const service = document.getElementById("mService").value;
    closeModal("quoteModal");
    showToast(`Thank you, ${name}! Our team will call you regarding ${service}.`);
    modalForm.reset();
  });
}
