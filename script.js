const API_URL = "https://script.google.com/macros/s/AKfycbzRiSw26NHqrrD2oxFERixTzKJVwubMl_knuTG3Ke7dZHWhOiQQqdG7MkCEUonQUHhwrw/exec";

function safeClass(el, action, cls) {
  if (!el) return;
  el.classList[action](cls);
}

window.EVENTS_DATA = [
  {
    id: "national-para-2025",
    eventCode: "NATIONAL-PARA-2025",
    title: "National Para Shooting Championship 2025",
    subtitle: "India’s premier para shooting competition",
    date: "15 – 20 August 2025",
    startDate: "2025-08-15",
    venue: "Dr. Karni Singh Shooting Range, Delhi",
    mainCategory: "Rifle",
    fee: 1500,
    description:
      "This championship brings together the top para shooters from across India to compete at the national level."
  },
  {
    id: "para-rifle-trials-rifle",
    eventCode: "NATIONAL-PARA-20e25-RIFLE",
    title: "Open Selection Trials - Rifle",
    subtitle: "Selection trials for international events",
    date: "05 September 2025",
    startDate: "2025-09-05",
    venue: "Bhopal Shooting Academy",
    mainCategory: "Rifle",
    fee: 1500,
    description:
      "Open trials to identify athletes for upcoming international para shooting competitions."
  },
  {
    id: "para-rifle-trials-shotgun",
    eventCode: "NATIONAL-PARA-2025-SHOTGUN",
    title: "Open Selection Trials - Shotgun",
    subtitle: "Selection trials for international events",
    date: "05 September 2025",
    startDate: "2025-09-05",
    venue: "Bhopal Shooting Academy",
    mainCategory: "Shotgun",
    fee: 1500,
    description:
      "Open trials to identify athletes for upcoming international para shooting competitions."
  }
];

window.NEWS_DATA = [
  {
    id: "world-cup-qualification",
    title: "Indian Para Shooters Qualify for World Cup",
    summary: "Five Indian para shooters have qualified for the upcoming Para Shooting World Cup.",
    date: "15 December 2024",
    publishDate: "2024-12-15",
    type: "article",
    content:
      "Five Indian para shooters secured qualification spots after stellar performances at the national trials.",
  },
  {
    id: "selection-policy-2025",
    title: "Selection Policy for 2025 Released",
    summary: "NRAI releases official selection policy for Para Shooting 2025 season.",
    date: "10 December 2024",
    publishDate: "2024-12-10",
    type: "pdf",
    pdf: "documents/selection-policy-2025.pdf",
  },
  {
    id: "training-centre-launch",
    title: "New Para Shooting Training Centre Launched",
    summary: "State-of-the-art para shooting training centre inaugurated in New Delhi.",
    date: "05 December 2024",
    publishDate: "2024-12-05",
    type: "article",
    content:
      "The new facility includes international-grade ranges, athlete housing, and recovery infrastructure.",
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');
  if (!mobileMenuBtn || !mobileMenu) return;
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    if (mobileMenu.classList.contains('active')) {
      menuIcon.style.display = 'none';
      closeIcon.style.display = 'block';
    } else {
      menuIcon.style.display = 'block';
      closeIcon.style.display = 'none';
    }
  });
});

document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    if (!mobileMenu || !menuIcon || !closeIcon) return;
    mobileMenu.classList.remove('active');
    menuIcon.style.display = 'block';
    closeIcon.style.display = 'none';
  });
});

const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.target) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .stat-item, .section-header, .about-image, .about-content, .achievement-card').forEach(el => {
  observer.observe(el);
});

window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.fade-in-left, .fade-in-right').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
});

document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
  observer.observe(el);
});

const animateCounter = (element, target, duration = 2000) => {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const valueElements = entry.target.querySelectorAll('.story-stat-value');
      valueElements.forEach(el => {
        const target = parseInt(el.textContent);
        if (!isNaN(target)) {
          animateCounter(el, target);
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.story-stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

const galleryData = [
  { id: 1, category: 'competitions', image: 'https://images.unsplash.com/photo-1716041040048-228dbae7b6ba?w=800', title: 'National Championship 2024', date: 'Dec 2024' },
  { id: 2, category: 'athletes', image: 'https://images.unsplash.com/photo-1544044407-9d2da66393f2?w=800', title: 'Para Athlete in Action', date: 'Nov 2024' },
  { id: 3, category: 'achievements', image: 'https://images.unsplash.com/photo-1754546995327-14ac5c848fb9?w=800', title: 'Paralympic Gold Medal', date: 'Oct 2024' },
  { id: 4, category: 'training', image: 'https://images.unsplash.com/photo-1761839256547-0a1cd11b6dfb?w=800', title: 'Training Session', date: 'Oct 2024' },
  { id: 5, category: 'competitions', image: 'https://images.unsplash.com/photo-1761144281580-e3b2c3b5ed32?w=800', title: 'Precision Shooting', date: 'Sep 2024' },
  { id: 6, category: 'events', image: 'https://images.unsplash.com/photo-1540317580384-e5d43616bbf5?w=800', title: 'Opening Ceremony', date: 'Sep 2024' },
  { id: 7, category: 'athletes', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800', title: 'Focused Competitor', date: 'Aug 2024' },
  { id: 8, category: 'training', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800', title: 'Range Practice', date: 'Aug 2024' },
  { id: 9, category: 'achievements', image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800', title: 'Victory Celebration', date: 'Jul 2024' },
  { id: 10, category: 'competitions', image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800', title: 'International Competition', date: 'Jul 2024' },
  { id: 11, category: 'events', image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800', title: 'Awards Ceremony', date: 'Jun 2024' },
  { id: 12, category: 'training', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', title: 'Coaching Session', date: 'Jun 2024' },
];

const galleryGrid = document.getElementById('gallery-grid');

if (document.getElementById('gallery-grid')) {
  populateGallery();
}

let currentImageIndex = 0;

function populateGallery() {
  galleryGrid.innerHTML = '';
  galleryData.forEach((item, index) => {
    const galleryItem = document.createElement('div');
    galleryItem.className = `gallery-item ${item.category}`;
    galleryItem.innerHTML = `
                    <img src="${item.image}" alt="${item.title}">
                    <div class="gallery-overlay">
                        <span class="gallery-category">${item.category}</span>
                        <div class="gallery-title">${item.title}</div>
                        <div class="gallery-date">${item.date}</div>
                    </div>
                `;
    galleryItem.addEventListener('click', () => openLightbox(index));
    galleryGrid.appendChild(galleryItem);
  });
  setTimeout(() => {
    document.querySelectorAll('.gallery-item').forEach((item, i) => {
      setTimeout(() => {
        item.classList.add('visible');
      }, i * 50);
    });
  }, 100);
}

const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
      if (filter === 'all' || item.classList.contains(filter)) {
        item.classList.remove('hidden');
        setTimeout(() => item.classList.add('visible'), 50);
      } else {
        item.classList.add('hidden');
        item.classList.remove('visible');
      }
    });
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxInfo = document.getElementById('lightbox-info');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

function openLightbox(index) {
  currentImageIndex = index;
  updateLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item = galleryData[currentImageIndex];
  lightboxImage.src = item.image;
  lightboxImage.alt = item.title;
  lightboxInfo.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.date} - ${item.category}</p>
            `;
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % galleryData.length;
  updateLightbox();
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
  updateLightbox();
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (!lightbox || !lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
});

const successMessage = document.getElementById('success-message');

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    successMessage.classList.add('show');
    contactForm.reset();
    setTimeout(() => {
      successMessage.classList.remove('show');
    }, 5000);
  });
}

function setupSearch(inputSelector, itemSelector) {
  const input = document.querySelector(inputSelector);
  if (!input) return;

  input.addEventListener("input", () => {
    const value = input.value.toLowerCase();
    document.querySelectorAll(itemSelector).forEach(item => {
      const text = item.innerText.toLowerCase();
      item.style.display = text.includes(value) ? "" : "none";
    });
  });
}

function getCart() {
  return JSON.parse(localStorage.getItem("psai_cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("psai_cart", JSON.stringify(cart));
}

function addToCart(eventId, eventTitle, category, fee, eventCode) {
  const cart = getCart();
  const exists = cart.some(item => item.eventId === eventId);
  if (exists) {
    alert("This event is already in your cart.");
    return;
  }
  cart.push({
    eventId,
    eventCode,
    eventTitle,
    mainCategory: category,
    fee
  });

  saveCart(cart);
  updateCartCount();
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  if (!countEl) return;
  countEl.textContent = getCart().length;
}

function renderCart() {
  const tbody = document.getElementById("cartTableBody");
  const totalEl = document.getElementById("cartTotal");
  if (!tbody || !totalEl) return;
  const cart = getCart();
  tbody.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.fee;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.eventTitle}</td>
      <td>${item.mainCategory}</td>
      <td>₹${item.fee}</td>
      <td>
        <button class="remove-btn" onclick="removeFromCart(${index})">×</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  totalEl.textContent = total;
}

document.addEventListener("DOMContentLoaded", () => {
  const catSelect = document.getElementById("mainCategory");
  if (catSelect) {
    catSelect.addEventListener("change", renderEventsByCategory);
  }
});

function renderEventsByCategory() {
  const selectedCat = document.getElementById("mainCategory").value;
  const container = document.getElementById("eventSelectList");
  container.innerHTML = "";

  if (!selectedCat) return;

  EVENTS_DATA
    .filter(ev => ev.mainCategory === selectedCat)
    .forEach(ev => {
      const label = document.createElement("label");
      label.className = "event-option";
      label.innerHTML = `
        <input type="checkbox"
          class="event-checkbox"
          data-id="${ev.id}"
          data-code="${ev.eventCode}"
          data-title="${ev.title}"
          data-category="${ev.mainCategory}"
          data-fee="${ev.fee}">
        <div class="event-option-content">
          <span class="event-title">${ev.title}</span>
          <span class="event-fee">₹${ev.fee}</span>
        </div>
      `;
      container.appendChild(label);
    });
}

document.addEventListener("change", function (e) {
  if (!e.target.classList.contains("event-checkbox")) return;
  let total = 0;
  document.querySelectorAll(".event-checkbox:checked").forEach(cb => {
    total += Number(cb.dataset.fee);
  });
  const totalEl = document.getElementById("totalAmount");
  if (totalEl) {
    totalEl.textContent = total;
  }
});

function addSelectedEventsToCart() {
  const checkboxes = document.querySelectorAll(
    "#eventSelectList input[type='checkbox']:checked"
  );
  if (checkboxes.length === 0) {
    alert("Please select at least one event.");
    return;
  }
  checkboxes.forEach(cb => {
    addToCart(
      cb.dataset.id,
      cb.dataset.title,
      cb.dataset.category,
      Number(cb.dataset.fee),
      cb.dataset.code
    );
  });
  alert("Events added to cart successfully.");
  window.location.href = "cart.html";
}