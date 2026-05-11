// ============================================
// MAIN JAVASCRIPT - FULL STACK WEBSITE
// Digital Business Consultant
// ============================================

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
  whatsappNumber: '6285171690141',
  defaultLanguage: 'id',
  popupDelay: 10000, // Lead magnet popup delay (ms)
  cookieExpiry: 30, // Cookie expiry days
  animationDuration: 2000,
  testimonialInterval: 5000
};

// ============================================
// STATE MANAGEMENT
// ============================================
const state = {
  currentLang: localStorage.getItem('preferred-lang') || CONFIG.defaultLanguage,
  translations: { en: null, id: null },
  threeJS: { scene: null, camera: null, renderer: null, heroObject: null, particles: null },
  mouse: { x: 0, y: 0 },
  scrollProgress: 0,
  isLoaded: false,
  hasSubscribed: localStorage.getItem('hasSubscribed') || false,
  cookieConsent: localStorage.getItem('cookieConsent') || null
};

// ============================================
// TRANSLATIONS
// ============================================
async function loadTranslations() {
  state.translations.id = {
    "nav": {
      "home": "Beranda",
      "about": "Tentang",
      "services": "Layanan",
      "products": "Produk",
      "testimonials": "Testimoni",
      "faq": "FAQ",
      "contact": "Kontak"
    },
    "hero": {
      "badge": "Ahli Digital Business",
      "headline": "Tingkatkan Bisnis Anda dengan Sistem Digital yang Simple",
      "subheadline": "Membantu 50+ UMKM Bertransformasi dari Bingung Teknologi jadi Digital-Ready",
      "cta": "Konsultasi Gratis via WhatsApp",
      "ctaSecondary": "Lihat Layanan Saya"
    },
    "serviceSelector": {
      "choose": "Pilih Layanan...",
      "budget": "Budget"
    },
    "about": {
      "tag": "Tentang Saya",
      "title": "Membantu Bisnis Kecil Tumbuh di Era Digital",
      "description": "Saya percaya bahwa teknologi bukan hanya untuk perusahaan besar. Dengan pemahaman yang tepat, UMKM juga bisa memanfaatkan digital tools untuk meningkatkan omset dan efisiensi. Sejak 2020, saya telah membantu 50+ bisnis lokal untuk bertransformasi digital dengan cara yang simple dan sesuai budget.",
      "description2": "Misi saya adalah membantu pemilik bisnis kecil memahami dan menggunakan teknologi tanpa rasa takut, dengan solusi praktis yang sesuai dengan sumber daya mereka."
    },
    "painPoints": {
      "tag": "Masalah Umum",
      "title": "Apakah Anda Mengalami Ini?",
      "description": "Tantangan umum yang dihadapi UMKM di era digital yang bisa kami bantu selesaikan",
      "items": {
        "1": {
          "title": "Bisnis Stuck di Tempat",
          "description": "Usaha tidak berkembang selama berbulan-bulan bahkan bertahun-tahun"
        },
        "2": {
          "title": "Bingung Teknologi",
          "description": "Tidak tahu harus mulai dari mana atau tools mana yang tepat untuk bisnis"
        },
        "3": {
          "title": "Budget Marketing Terbatas",
          "description": "Ingin marketing tapi terkendala budget dan sumber daya yang minim"
        },
        "4": {
          "title": "Tidak Punya Waktu untuk Konten",
          "description": "Selalu sibuk, tidak sempat membuat konten yang konsisten"
        },
        "5": {
          "title": "Sulit Bersaing Online",
          "description": "Competitor semakin banyak yang online, kita semakin tertinggal"
        }
      }
    },
    "services": {
      "tag": "Layanan",
      "title": "Layanan Saya",
      "description": "Solusi digital yang disesuaikan untuk UMKM yang praktis dan berorientasi hasil",
      "items": {
        "1": {
          "title": "AI Marketing System",
          "description": "Membantu membuat konten, caption, promosi, dan workflow marketing lebih cepat menggunakan AI. Mudah dikembangkan menjadi e-book, prompt pack, dan template digital."
        },
        "2": {
          "title": "WhatsApp Selling System",
          "description": "Membantu meningkatkan closing lewat chat, broadcast, auto reply, follow up, dan katalog WA Business. Cocok karena WhatsApp adalah channel utama jualan banyak UMKM."
        },
        "3": {
          "title": "Iklan Digital UMKM",
          "description": "Membantu memahami cara beriklan lebih terarah di Google Ads, Meta Ads, retargeting tanpa membuang budget. Fokus pada iklan lokal yang tertarget."
        },
        "4": {
          "title": "Copywriting & Branding",
          "description": "Membantu menulis caption, deskripsi produk, headline, dan storytelling yang meyakinkan. Produk evergreen karena semua bisnis butuh kata-kata jualan."
        }
      }
    },
    "products": {
      "tag": "Produk Digital",
      "title": "Produk Digital",
      "description": "Produk yang dirancang untuk membantu UMKM mengembangkan bisnis secara mandiri",
      "items": {
        "1": {
          "title": "Template Konten Bisnis",
          "description": "Membantu pemilik bisnis membuat konten promosi tanpa harus desain dari nol. Produk cepat dibuat, mudah dijual, cocok untuk berbagai jenis usaha lokal.",
          "features": ["50+ Template", "Sosmed", "Caption"]
        },
        "2": {
          "title": "Paket Kuliner & F&B",
          "description": "Membantu warung, bisnis minuman, catering, dan penjual makanan tampil lebih profesional di media sosial dan marketplace. Nichenya luas dan kebutuhan konten terus berulang.",
          "features": ["Template Feed", "Desain Menu", "Grafis Promo"]
        },
        "3": {
          "title": "Fashion & Skincare Kit",
          "description": "Membantu online shop membuat tampilan brand lebih estetik, rapi, dan dipercaya pembeli. Cocok untuk produk visual.",
          "features": ["Template Feed", "Caption", "Preset Foto"]
        },
        "4": {
          "title": "Paket Premium/Masterpack",
          "description": "Produk lanjutan bernilai tinggi yang menggabungkan template, e-book, prompt AI, checklist, dan sistem lengkap dalam satu paket besar.",
          "features": ["Semua Template", "Prompt AI", "Bonus Konsultasi"]
        }
      }
    },
    "testimonials": {
      "tag": "Testimoni",
      "title": "Apa Kata Klien Saya",
      "description": "Hasil nyata dari bisnis yang telah saya bantu transformasikan"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Pertanyaan yang Sering Diajukan",
      "description": "Jawaban untuk pertanyaan umum dari UMKM tentang transformasi digital",
      "search": "Cari pertanyaan...",
      "items": {
        "1": {
          "question": "Apakah cocok untuk bisnis kecil?",
          "answer": "Tentu! Saya fokus membantu UMKM karena memahami tantangannya. Solusi dirancang agar praktis dan sesuai budget."
        },
        "2": {
          "question": "Berapa lama sampai dapat hasil?",
          "answer": "Tergantung kondisinya, tapi biasanya 1-3 bulan sudah ada improvement. Kita kerja step-by-step jadi bisa memantau progress."
        },
        "3": {
          "question": "Apakah butuh skill teknologi?",
          "answer": "Sama sekali tidak! Saya sediakan training yang easy dipahami, step-by-step. Tidak perlu keahlian teknis."
        },
        "4": {
          "question": "Apakah teknologi mahal?",
          "answer": "Tidak selalu. Saya bantu pilih tools yang sesuai budget - mulai dari yang gratis atau murah dulu."
        },
        "5": {
          "question": "Apakah harus online meeting?",
          "answer": "Bisa chat WhatsApp dulu untuk diskusi awal, baru lanjut ke meeting jika perlu."
        },
        "6": {
          "question": "Bagaimana kalau tidak punya waktu?",
          "answer": "Saya bantu setup yang simple, tidak perlu banyak waktu untuk maintenance. Sistem yang mudah di-maintain."
        }
      }
    },
    "cta": {
      "title": "Siap Tingkatkan Bisnis Anda?",
      "description": "Konsultasi pertama Gratis - Tidak ada kewajiban",
      "cta": "Chat via WhatsApp Sekarang",
      "note": "Biasanya balas dalam 1x24 jam"
    },
    "footer": {
      "brand": {
        "tagline": "Membantu UMKM tumbuh di era digital"
      },
      "links": {
        "title": "Layanan"
      },
      "products": {
        "title": "Produk"
      },
      "contact": {
        "title": "Kontak"
      },
      "social": {
        "title": "Ikuti Saya"
      },
      "copyright": "© 2026 Abymanyunwr. Semua hak dilindungi."
    },
    "booking": {
      "title": "Jadwalkan Konsultasi Sekarang",
      "description": "Pilih tanggal yang tersedia untuk konsultasi via WhatsApp. Gratis untuk sesi pertama!"
    }
  };

  state.translations.en = {
    "nav": {
      "home": "Home",
      "about": "About",
      "services": "Services",
      "products": "Products",
      "testimonials": "Testimonials",
      "faq": "FAQ",
      "contact": "Contact"
    },
    "hero": {
      "badge": "Digital Business Expert",
      "headline": "Boost Your Business with Simple Digital Systems",
      "subheadline": "Helping 50+ SMEs Transform from Tech-Confused to Digital-Ready",
      "cta": "Free Consultation via WhatsApp",
      "ctaSecondary": "View My Services"
    },
    "serviceSelector": {
      "choose": "Select Service...",
      "budget": "Budget Range"
    },
    "about": {
      "tag": "About Me",
      "title": "Helping Small Businesses Grow in the Digital Age",
      "description": "I believe technology isn't just for big companies. With the right understanding, SMEs can also leverage digital tools to increase revenue and efficiency. Since 2020, I've helped 50+ local businesses transform digitally in simple, budget-friendly ways.",
      "description2": "My mission is to help small business owners understand and use technology without fear, with practical solutions that match their resources."
    },
    "painPoints": {
      "tag": "Common Problems",
      "title": "Are You Experiencing This?",
      "description": "Common challenges faced by SMEs in the digital era that we can help solve",
      "items": {
        "1": {
          "title": "Stuck at Same Revenue",
          "description": "Business has been stagnant for months or even years without growth"
        },
        "2": {
          "title": "Confused About Technology",
          "description": "Don't know where to start or which tools are right for your business"
        },
        "3": {
          "title": "Limited Marketing Budget",
          "description": "Want to market but constrained by limited budget and resources"
        },
        "4": {
          "title": "No Time for Content",
          "description": "Always busy, can't find time to create consistent content"
        },
        "5": {
          "title": "Hard to Compete Online",
          "description": "Competitors are getting more customers while you're left behind"
        }
      }
    },
    "services": {
      "tag": "Services",
      "title": "My Services",
      "description": "Digital solutions tailored for SMEs that are practical and results-oriented",
      "items": {
        "1": {
          "title": "AI Marketing System",
          "description": "Create content, captions, promotions, and marketing workflows faster using AI. Easily developed into e-books, prompt packs, and digital templates."
        },
        "2": {
          "title": "WhatsApp Selling System",
          "description": "Increase closing rates through chat, broadcast, auto-reply, follow-up, and WA Business catalog. Perfect for SMEs where WhatsApp is the main sales channel."
        },
        "3": {
          "title": "Digital Ads for SMEs",
          "description": "Learn to advertise more effectively on Google Ads, Meta Ads, retargeting without wasting budget. Focus on targeted local advertising."
        },
        "4": {
          "title": "Copywriting & Branding",
          "description": "Write compelling captions, product descriptions, headlines, and storytelling. Evergreen product since every business needs sales copy."
        }
      }
    },
    "products": {
      "tag": "Digital Products",
      "title": "Digital Products",
      "description": "Products designed to help SMEs scale their business independently",
      "items": {
        "1": {
          "title": "Business Content Templates",
          "description": "Create promotional content without designing from scratch. Quick to produce, easy to sell, suitable for various local businesses.",
          "features": ["50+ Templates", "Social Media", "Captions"]
        },
        "2": {
          "title": "Culinary & F&B Package",
          "description": "Help food businesses look more professional on social media and marketplaces. Niche is wide and content needs are recurring.",
          "features": ["Feed Templates", "Menu Design", "Promo Graphics"]
        },
        "3": {
          "title": "Fashion & Skincare Kit",
          "description": "Help online shops look more aesthetic, organized, and trustworthy. Perfect for visual products.",
          "features": ["Feed Templates", "Captions", "Photo Presets"]
        },
        "4": {
          "title": "Premium Masterpack",
          "description": "High-value bundled product combining templates, e-books, AI prompts, checklists, and complete systems.",
          "features": ["All Templates", "AI Prompts", "Bonus Consultation"]
        }
      }
    },
    "testimonials": {
      "tag": "Testimonials",
      "title": "What My Clients Say",
      "description": "Real results from businesses I've helped transform"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Frequently Asked Questions",
      "description": "Answers to common questions from SMEs about digital transformation",
      "search": "Search questions...",
      "items": {
        "1": {
          "question": "Is this suitable for small businesses?",
          "answer": "Absolutely! I focus on helping SMEs because I understand their challenges. Solutions are designed to be practical and budget-friendly."
        },
        "2": {
          "question": "How long until I see results?",
          "answer": "It depends on your situation, but typically 1-3 months you can see improvements. We work step-by-step so you can track progress."
        },
        "3": {
          "question": "Do I need technical skills?",
          "answer": "Not at all! I provide easy-to-understand training, step-by-step guidance. No tech expertise needed."
        },
        "4": {
          "question": "Is the technology expensive?",
          "answer": "Not always. I help you choose tools that match your budget - starting from free or affordable options first."
        },
        "5": {
          "question": "Do we have to do online meetings?",
          "answer": "We can start with WhatsApp chat for initial discussion. If needed, we can proceed to video calls."
        },
        "6": {
          "question": "What if I'm too busy?",
          "answer": "I set up systems that are simple to maintain. You don't need to spend hours managing your digital presence."
        }
      }
    },
    "cta": {
      "title": "Ready to Boost Your Business?",
      "description": "First consultation is free - no obligations",
      "cta": "Chat on WhatsApp Now",
      "note": "Usually responds within 1x24 hours"
    },
    "footer": {
      "brand": {
        "tagline": "Helping SMEs grow in the digital era"
      },
      "links": {
        "title": "Services"
      },
      "products": {
        "title": "Products"
      },
      "contact": {
        "title": "Contact"
      },
      "social": {
        "title": "Follow Me"
      },
      "copyright": "© 2026 Abymanyunwr. All rights reserved."
    },
    "booking": {
      "title": "Schedule Consultation Now",
      "description": "Choose an available date for WhatsApp consultation. First session is free!"
    }
  };
}

function t(key) {
  const keys = key.split('.');
  let value = state.translations[state.currentLang];
  for (const k of keys) {
    value = value?.[k];
  }
  return value || key;
}

function updateContent() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated !== key) {
      el.textContent = translated;
    }
  });
}

function switchLanguage(lang) {
  if (!state.translations[lang]) return;
  
  state.currentLang = lang;
  localStorage.setItem('preferred-lang', lang);
  
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  
  updateContent();
  
  // Update document title
  document.title = lang === 'id' 
    ? 'Konsultan Digital Business & Technology' 
    : 'Digital Business & Technology Consultant';
}

// ============================================
// NAVIGATION
// ============================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        // Close mobile menu
        navLinks?.classList.remove('active');
      }
    });
  });
}

// ============================================
// THREE.JS 3D ROBOT SCENE
// ============================================
function initThreeJS() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const { Scene, PerspectiveCamera, WebGLRenderer, SphereGeometry, BoxGeometry, 
           CylinderGeometry, TorusGeometry, MeshStandardMaterial, PointLight, 
           AmbientLight, Group, BufferGeometry, Float32Array, PointsMaterial, 
           Points } = THREE;

  state.threeJS.scene = new Scene();
  
  state.threeJS.camera = new PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight, 
    0.1, 
    1000
  );
  state.threeJS.camera.position.z = 5;

  state.threeJS.renderer = new WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  state.threeJS.renderer.setSize(window.innerWidth, window.innerHeight);
  state.threeJS.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  createAbstractGeometry();
  createParticles();
  createLights();

  document.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onWindowResize);
  
  window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0) {
      state.scrollProgress = window.scrollY / maxScroll;
    }
  });

  animateThreeJS();
}

function createAbstractGeometry() {
  const heroGroup = new THREE.Group();

  // Core Crystal
  const coreGeometry = new THREE.IcosahedronGeometry(1.2, 0);
  const coreMaterial = new THREE.MeshStandardMaterial({
    color: 0x00D9FF,
    metalness: 0.9,
    roughness: 0.1,
    transparent: true,
    opacity: 0.8,
    wireframe: false
  });
  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  heroGroup.add(core);

  // Wireframe Outer Shell
  const shellGeometry = new THREE.IcosahedronGeometry(1.6, 1);
  const shellMaterial = new THREE.MeshStandardMaterial({
    color: 0x7B2CBF,
    wireframe: true,
    transparent: true,
    opacity: 0.3
  });
  const shell = new THREE.Mesh(shellGeometry, shellMaterial);
  heroGroup.add(shell);

  // Floating Rings
  const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xFF0055,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0xFF0055,
    emissiveIntensity: 0.2
  });

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.05, 16, 100), ringMaterial);
  ring1.rotation.x = Math.PI / 3;
  heroGroup.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.02, 16, 100), ringMaterial);
  ring2.rotation.y = Math.PI / 4;
  heroGroup.add(ring2);

  const isMobile = window.innerWidth < 768;
  heroGroup.position.set(isMobile ? 0 : 2, isMobile ? -0.5 : 0, 0);
  const scale = isMobile ? 0.75 : 1;
  heroGroup.scale.set(scale, scale, scale);
  
  state.threeJS.scene.add(heroGroup);
  state.threeJS.heroObject = heroGroup;
}

function createParticles() {
  const particleCount = 500;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20;
    positions[i + 1] = (Math.random() - 0.5) * 20;
    positions[i + 2] = (Math.random() - 0.5) * 20;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x00D9FF,
    size: 0.05,
    transparent: true,
    opacity: 0.6
  });

  state.threeJS.particles = new THREE.Points(geometry, material);
  state.threeJS.scene.add(state.threeJS.particles);
}

function createLights() {
  state.threeJS.scene.add(new THREE.AmbientLight(0xffffff, 0.4));

  const pointLight1 = new THREE.PointLight(0x00D9FF, 1, 10);
  pointLight1.position.set(5, 5, 5);
  state.threeJS.scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x7B2CBF, 0.8, 10);
  pointLight2.position.set(-5, -5, 5);
  state.threeJS.scene.add(pointLight2);
}

function onMouseMove(event) {
  state.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  state.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

function onWindowResize() {
  if (!state.threeJS.camera || !state.threeJS.renderer) return;
  
  state.threeJS.camera.aspect = window.innerWidth / window.innerHeight;
  state.threeJS.camera.updateProjectionMatrix();
  state.threeJS.renderer.setSize(window.innerWidth, window.innerHeight);

  // Dynamic positioning & base scaling of the 3D crystal on viewport change
  if (state.threeJS.heroObject) {
    const isMobile = window.innerWidth < 768;
    state.threeJS.heroObject.position.x = isMobile ? 0 : 2;
    state.threeJS.heroObject.position.y = isMobile ? -0.5 : 0;
    
    const baseScale = isMobile ? 0.7 : 1.0;
    const scrollScale = Math.max(0.1, baseScale - state.scrollProgress * 1.5);
    state.threeJS.heroObject.scale.set(scrollScale, scrollScale, scrollScale);
  }
}

function animateThreeJS() {
  if (!state.threeJS.renderer) return;

  requestAnimationFrame(animateThreeJS);

  if (state.threeJS.heroObject) {
    // Spin faster as user scrolls
    const speedMultiplier = 1 + state.scrollProgress * 8;
    state.threeJS.heroObject.rotation.y += 0.005 * speedMultiplier;
    state.threeJS.heroObject.rotation.x += 0.002 * speedMultiplier;
    
    // Rotate shell opposite
    state.threeJS.heroObject.children[1].rotation.y -= 0.008 * speedMultiplier;
    // Rotate ring 1 & 2
    state.threeJS.heroObject.children[2].rotation.x += 0.01 * speedMultiplier;
    state.threeJS.heroObject.children[3].rotation.y -= 0.01 * speedMultiplier;

    // Reposition: sink downward and scale down gracefully as scroll down
    const isMobile = window.innerWidth < 768;
    const baseScale = isMobile ? 0.7 : 1.0;
    const scale = Math.max(0.1, baseScale - state.scrollProgress * 1.5);
    state.threeJS.heroObject.scale.set(scale, scale, scale);
    
    // Smooth transition for position
    const targetY = (Math.sin(Date.now() * 0.001) * 0.2) - (state.scrollProgress * 4.5);
    state.threeJS.heroObject.position.y += (targetY - state.threeJS.heroObject.position.y) * 0.1;
    
    // Mouse interaction tilt
    state.threeJS.heroObject.rotation.x += (state.mouse.y * 0.3 - state.threeJS.heroObject.rotation.x) * 0.05;
    state.threeJS.heroObject.rotation.z += (state.mouse.x * 0.3 - state.threeJS.heroObject.rotation.z) * 0.05;
  }

  if (state.threeJS.particles) {
    state.threeJS.particles.rotation.y += 0.0005 * (1 + state.scrollProgress * 5);
  }

  state.threeJS.renderer.render(state.threeJS.scene, state.threeJS.camera);
}

// ============================================
// WHATSAPP INTEGRATION
// ============================================
function initWhatsApp() {
  document.querySelectorAll('.whatsapp-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Check if this is the search bar service CTA button
      if (btn.classList.contains('service-cta')) {
        const serviceSelector = document.getElementById('service-selector');
        const budgetSelector = document.getElementById('budget-selector');
        const service = serviceSelector ? serviceSelector.value : 'choose';
        const budget = budgetSelector ? budgetSelector.value : 'choose';
        
        showLeadCaptureModal(service, budget);
        return;
      }
      
      let message = btn.dataset.message || 'Halo, saya ingin konsultasi';
      
      // Add service details if available
      const serviceSelector = document.getElementById('service-selector');
      const budgetSelector = document.getElementById('budget-selector');
      
      if (serviceSelector?.value && serviceSelector.value !== 'choose') {
        message += `\n\nLayanan yang dipilih: ${serviceSelector.value}`;
      }
      
      if (budgetSelector?.value && budgetSelector.value !== 'choose') {
        message += `\nBudget: ${budgetSelector.value}`;
      }

      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    });
  });
}

function showLeadCaptureModal(service, budget) {
  const modal = document.createElement('div');
  modal.className = 'modal lead-capture-modal';
  modal.id = 'lead-capture-modal';
  
  modal.innerHTML = `
    <div class="modal-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); z-index: 9998;"></div>
    <div class="modal-content lead-capture-content" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: var(--dark-secondary, #0E131F); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 16px; padding: 32px; max-width: 450px; width: 90%; z-index: 9999; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
      <button class="modal-close" style="position: absolute; top: 20px; right: 20px; background: none; border: none; color: var(--text-secondary, #B8B8B8); font-size: 24px; cursor: pointer;">&times;</button>
      <h2 style="font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 24px; margin-bottom: 8px; color: var(--primary, #00D9FF);">Mulai Konsultasi</h2>
      <p style="color: var(--text-secondary, #B8B8B8); font-size: 14px; margin-bottom: 24px;">Silakan isi data kontak singkat untuk memulai chat WhatsApp langsung dengan Mas Aby.</p>
      
      <form id="ajax-lead-capture-form">
        <div class="form-group" style="margin-bottom: 16px;">
          <label style="display: block; color: var(--text-secondary, #B8B8B8); font-size: 12px; font-weight: 500; text-transform: uppercase; margin-bottom: 6px; text-align: left;">Nama Lengkap *</label>
          <input type="text" name="name" class="form-control" placeholder="Nama Anda" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 8px; padding: 12px; color: #FFFFFF;" required>
        </div>
        
        <div class="form-group" style="margin-bottom: 16px;">
          <label style="display: block; color: var(--text-secondary, #B8B8B8); font-size: 12px; font-weight: 500; text-transform: uppercase; margin-bottom: 6px; text-align: left;">Alamat Email *</label>
          <input type="email" name="email" class="form-control" placeholder="email@contoh.com" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 8px; padding: 12px; color: #FFFFFF;" required>
        </div>
        
        <div class="form-group" style="margin-bottom: 24px;">
          <label style="display: block; color: var(--text-secondary, #B8B8B8); font-size: 12px; font-weight: 500; text-transform: uppercase; margin-bottom: 6px; text-align: left;">Nomor WhatsApp *</label>
          <input type="tel" name="phone" class="form-control" placeholder="08XXXXXXXXXX" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 8px; padding: 12px; color: #FFFFFF;" required>
        </div>
        
        <div style="display: flex; gap: 12px; justify-content: flex-end;">
          <button type="button" class="btn btn-secondary modal-cancel-btn" style="padding: 12px 20px; border-radius: 8px; background: rgba(255,255,255,0.05); color: #FFFFFF; border: none; cursor: pointer;">Batal</button>
          <button type="submit" class="btn btn-primary" style="padding: 12px 24px; border-radius: 8px; background: linear-gradient(90deg, var(--primary, #00D9FF), var(--secondary, #7B2CBF)); border: none; color: #0E131F; font-weight: 600; cursor: pointer;"><i class="fab fa-whatsapp"></i> Chat WhatsApp</button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('active'), 10);
  
  const closeModal = () => {
    modal.querySelector('.modal-content').style.opacity = '0';
    modal.querySelector('.modal-overlay').style.opacity = '0';
    setTimeout(() => modal.remove(), 300);
  };
  
  modal.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
  modal.querySelector('.modal-cancel-btn').addEventListener('click', closeModal);
  
  modal.querySelector('#ajax-lead-capture-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = modal.querySelector('button[type="submit"]');
    let originalText = '';
    if (submitBtn && typeof UIEnhancements !== 'undefined') {
      originalText = UIEnhancements.showLoading(submitBtn);
    }
    
    const name = modal.querySelector('input[name="name"]').value;
    const email = modal.querySelector('input[name="email"]').value;
    const phone = modal.querySelector('input[name="phone"]').value;
    
    const leadData = {
      name,
      email,
      phone,
      service_interest: service !== 'choose' ? service : 'Umum / Belum Ditentukan',
      budget_range: budget !== 'choose' ? budget : null,
      message: `Melakukan pencarian layanan lewat website selector bar dengan ketertarikan: ${service} dan budget: ${budget}`,
      source: 'website'
    };
    
    try {
      if (typeof ApiService !== 'undefined') {
        await ApiService.submitLead(leadData);
      }
      
      if (typeof UIEnhancements !== 'undefined') {
        UIEnhancements.showToast('Data Anda tersimpan! Membuka WhatsApp...', 'success');
      }
      
      // Generate WhatsApp Message
      let waMessage = `Halo Mas Aby, saya ingin konsultasi.\n\n`;
      waMessage += `*Nama:* ${name}\n`;
      waMessage += `*Email:* ${email}\n`;
      waMessage += `*WhatsApp:* ${phone}\n`;
      if (service !== 'choose') {
        waMessage += `*Layanan yang dicari:* ${service}\n`;
      }
      if (budget !== 'choose') {
        waMessage += `*Budget:* ${budget}\n`;
      }
      
      const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, '_blank');
      
      closeModal();
    } catch (error) {
      if (submitBtn && typeof UIEnhancements !== 'undefined') {
        UIEnhancements.resetButton(submitBtn);
      }
      if (typeof UIEnhancements !== 'undefined') {
        UIEnhancements.showToast(error.message || 'Gagal menyimpan data.', 'error');
      } else {
        alert('Gagal: ' + error.message);
      }
    }
  });
}

// ============================================
// LEAD MAGNET POPUP
// ============================================
function initLeadMagnet() {
  if (state.hasSubscribed) return;
  
  setTimeout(() => {
    showLeadMagnetPopup();
  }, CONFIG.popupDelay);
}

function showLeadMagnetPopup() {
  const existingPopup = document.querySelector('.lead-magnet-popup');
  if (existingPopup) return;

  const popup = document.createElement('div');
  popup.className = 'lead-magnet-popup';
  popup.innerHTML = `
    <div class="popup-overlay"></div>
    <div class="popup-content">
      <button class="popup-close">&times;</button>
      <div class="popup-icon"><i class="fas fa-gift"></i></div>
      <h2>Free Guide: 7 Steps Transformasi Digital untuk UMKM</h2>
      <p>Dapatkan panduan lengkap untuk mengubah bisnis Anda di era digital</p>
      <form class="lead-form">
        <input type="email" placeholder="Masukkan email Anda" required>
        <button type="submit" class="btn btn-primary">Dapatkan Gratis Sekarang</button>
      </form>
      <p class="popup-note">Tidak ada spam. Kami menghargai privasi Anda.</p>
    </div>
  `;

  document.body.appendChild(popup);

  // Event listeners
  popup.querySelector('.popup-close').addEventListener('click', () => closePopup(popup));
  popup.querySelector('.popup-overlay').addEventListener('click', () => closePopup(popup));
  
  popup.querySelector('.lead-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    saveLead(email, popup);
  });
}

function closePopup(popup) {
  popup.classList.add('fade-out');
  setTimeout(() => popup.remove(), 300);
}

async function saveLead(email, popup) {
  const submitButton = popup.querySelector('button[type="submit"]');
  let originalText = '';
  if (submitButton && typeof UIEnhancements !== 'undefined') {
    originalText = UIEnhancements.showLoading(submitButton);
  }

  try {
    if (typeof ApiService !== 'undefined') {
      await ApiService.subscribe(email);
    }
    
    // Save to localStorage
    localStorage.setItem('hasSubscribed', 'true');
    state.hasSubscribed = true;

    // Show success message
    popup.querySelector('.popup-content').innerHTML = `
      <div class="popup-success">
        <div class="success-icon"><i class="fas fa-check-circle"></i></div>
        <h2>Terima Kasih!</h2>
        <p>Guide telah dikirim ke email Anda.</p>
        <button class="btn btn-primary" onclick="this.closest('.lead-magnet-popup').remove()">Tutup</button>
      </div>
    `;
  } catch (error) {
    if (submitButton && typeof UIEnhancements !== 'undefined') {
      UIEnhancements.resetButton(submitButton);
    }
    if (typeof UIEnhancements !== 'undefined') {
      UIEnhancements.showToast(error.message || 'Gagal berlangganan. Silakan coba lagi.', 'error');
    } else {
      alert('Gagal berlangganan. Silakan coba lagi.');
    }
  }
}

// ============================================
// SERVICE PACKAGE SELECTOR
// ============================================
function initServiceSelector() {
  const serviceSelector = document.getElementById('service-selector');
  const budgetSelector = document.getElementById('budget-selector');
  
  if (!serviceSelector || !budgetSelector) return;

  // Update WhatsApp message when selections change
  serviceSelector.addEventListener('change', updateServiceSelectorMessage);
  budgetSelector.addEventListener('change', updateServiceSelectorMessage);
}

function updateServiceSelectorMessage() {
  const service = document.getElementById('service-selector')?.value;
  const budget = document.getElementById('budget-selector')?.value;
  
  let message = 'Halo, saya ingin konsultasi tentang:';
  
  if (service && service !== 'choose') {
    message += `\n\nLayanan: ${service}`;
  }
  if (budget && budget !== 'choose') {
    message += `\nBudget: ${budget}`;
  }

  // Update all WhatsApp buttons with service selector
  document.querySelectorAll('.service-cta').forEach(btn => {
    btn.dataset.message = message;
  });
}

// ============================================
// ANIMATED STATISTICS COUNTER
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target);
  const duration = CONFIG.animationDuration;
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
    
    const current = Math.round(start + (target - start) * easeProgress);
    element.textContent = current + (element.dataset.suffix || '');

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ============================================
// FAQ SEARCH/FILTER
// ============================================
function initFAQSearch() {
  const searchInput = document.getElementById('faq-search');
  const faqItems = document.querySelectorAll('.faq-item');
  
  if (!searchInput || !faqItems.length) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
      const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
      const match = question.includes(query) || answer.includes(query);
      item.style.display = match ? 'block' : 'none';
    });
  });
}

// ============================================
// FAQ ACCORDION
// ============================================
function initFAQAccordion() {
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ============================================
// BOOKING CALENDAR
// ============================================
function initBookingCalendar() {
  const calendarContainer = document.getElementById('booking-calendar');
  if (!calendarContainer) return;

  const today = new Date();
  let currentMonth = today.getMonth();
  let currentYear = today.getFullYear();

  // Sync with global state so selectDate can access them
  state.currentMonth = currentMonth;
  state.currentYear = currentYear;

  function renderCalendar() {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const todayDate = today.getDate();

    let calendarHTML = `
      <div class="calendar-header">
        <button class="calendar-nav prev">&lt;</button>
        <h3>${new Date(currentYear, currentMonth).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</h3>
        <button class="calendar-nav next">&gt;</button>
      </div>
      <div class="calendar-grid">
        <div class="calendar-day-header">Min</div>
        <div class="calendar-day-header">Sen</div>
        <div class="calendar-day-header">Sel</div>
        <div class="calendar-day-header">Rab</div>
        <div class="calendar-day-header">Kam</div>
        <div class="calendar-day-header">Jum</div>
        <div class="calendar-day-header">Sab</div>
    `;

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      calendarHTML += '<div class="calendar-day empty"></div>';
    }

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
      const isPast = (currentYear < today.getFullYear()) || 
                     (currentYear === today.getFullYear() && currentMonth < today.getMonth()) ||
                     (currentYear === today.getFullYear() && currentMonth === today.getMonth() && day < todayDate);
      
      const isToday = day === todayDate && currentMonth === today.getMonth() && currentYear === today.getFullYear();
      
      calendarHTML += `
        <button class="calendar-day ${isPast ? 'disabled' : ''} ${isToday ? 'today' : ''}" 
                data-day="${day}" ${isPast ? 'disabled' : ''}>
          ${day}
        </button>
      `;
    }

    calendarHTML += '</div>';
    calendarContainer.innerHTML = calendarHTML;

    // Add click events
    calendarContainer.querySelectorAll('.calendar-day:not(.disabled):not(.empty)').forEach(day => {
      day.addEventListener('click', () => selectDate(day.dataset.day));
    });

    // Navigation
    calendarContainer.querySelector('.prev').addEventListener('click', () => {
      currentMonth--;
      if (currentMonth < 0) { currentMonth = 11; currentYear--; }
      state.currentMonth = currentMonth;
      state.currentYear = currentYear;
      renderCalendar();
    });

    calendarContainer.querySelector('.next').addEventListener('click', () => {
      currentMonth++;
      if (currentMonth > 11) { currentMonth = 0; currentYear++; }
      state.currentMonth = currentMonth;
      state.currentYear = currentYear;
      renderCalendar();
    });
  }

  renderCalendar();
}

function selectDate(day) {
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const selectedDate = `${day} ${monthNames[state.currentMonth]} ${state.currentYear}`;
  showBookingFormModal(selectedDate);
}

function showBookingFormModal(selectedDate) {
  const modal = document.createElement('div');
  modal.className = 'modal booking-form-modal';
  modal.id = 'booking-form-modal';
  
  modal.innerHTML = `
    <div class="modal-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); z-index: 9998;"></div>
    <div class="modal-content booking-form-content" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: var(--dark-secondary, #0E131F); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 16px; padding: 32px; max-width: 500px; width: 90%; z-index: 9999; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
      <button class="modal-close" style="position: absolute; top: 20px; right: 20px; background: none; border: none; color: var(--text-secondary, #B8B8B8); font-size: 24px; cursor: pointer;">&times;</button>
      <h2 style="font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 24px; margin-bottom: 8px; color: var(--primary, #00D9FF);">Konfirmasi Konsultasi</h2>
      <p style="color: var(--text-secondary, #B8B8B8); font-size: 14px; margin-bottom: 24px; text-align: left;">Jadwalkan sesi Anda untuk tanggal: <strong style="color: #FFFFFF;">${selectedDate}</strong></p>
      
      <form id="ajax-booking-form">
        <div class="form-group" style="margin-bottom: 16px;">
          <label style="display: block; color: var(--text-secondary, #B8B8B8); font-size: 12px; font-weight: 500; text-transform: uppercase; margin-bottom: 6px; text-align: left;">Nama Lengkap *</label>
          <input type="text" name="customer_name" class="form-control" placeholder="Nama Anda" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 8px; padding: 12px; color: #FFFFFF;" required>
        </div>
        
        <div class="form-group" style="margin-bottom: 16px;">
          <label style="display: block; color: var(--text-secondary, #B8B8B8); font-size: 12px; font-weight: 500; text-transform: uppercase; margin-bottom: 6px; text-align: left;">Alamat Email *</label>
          <input type="email" name="customer_email" class="form-control" placeholder="email@contoh.com" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 8px; padding: 12px; color: #FFFFFF;" required>
        </div>
        
        <div class="form-group" style="margin-bottom: 16px;">
          <label style="display: block; color: var(--text-secondary, #B8B8B8); font-size: 12px; font-weight: 500; text-transform: uppercase; margin-bottom: 6px; text-align: left;">Nomor WhatsApp *</label>
          <input type="tel" name="customer_phone" class="form-control" placeholder="08XXXXXXXXXX" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 8px; padding: 12px; color: #FFFFFF;" required>
        </div>

        <div class="form-group" style="margin-bottom: 24px;">
          <label style="display: block; color: var(--text-secondary, #B8B8B8); font-size: 12px; font-weight: 500; text-transform: uppercase; margin-bottom: 6px; text-align: left;">Catatan Tambahan (Opsional)</label>
          <textarea name="notes" class="form-control" rows="3" placeholder="Apa masalah utama bisnis Anda?" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color, rgba(255,255,255,0.08)); border-radius: 8px; padding: 12px; color: #FFFFFF; resize: none;"></textarea>
        </div>
        
        <div style="display: flex; gap: 12px; justify-content: flex-end;">
          <button type="button" class="btn btn-secondary modal-cancel-btn" style="padding: 12px 20px; border-radius: 8px; background: rgba(255,255,255,0.05); color: #FFFFFF; border: none; cursor: pointer;">Batal</button>
          <button type="submit" class="btn btn-primary" style="padding: 12px 24px; border-radius: 8px; background: linear-gradient(90deg, var(--primary, #00D9FF), var(--secondary, #7B2CBF)); border: none; color: #0E131F; font-weight: 600; cursor: pointer;"><i class="fab fa-whatsapp"></i> Amankan Jadwal</button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('active'), 10);
  
  const closeModal = () => {
    modal.querySelector('.modal-content').style.opacity = '0';
    modal.querySelector('.modal-overlay').style.opacity = '0';
    setTimeout(() => modal.remove(), 300);
  };
  
  modal.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
  modal.querySelector('.modal-cancel-btn').addEventListener('click', closeModal);
  
  modal.querySelector('#ajax-booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = modal.querySelector('button[type="submit"]');
    let originalText = '';
    if (submitBtn && typeof UIEnhancements !== 'undefined') {
      originalText = UIEnhancements.showLoading(submitBtn);
    }
    
    const customer_name = modal.querySelector('input[name="customer_name"]').value;
    const customer_email = modal.querySelector('input[name="customer_email"]').value;
    const customer_phone = modal.querySelector('input[name="customer_phone"]').value;
    const notes = modal.querySelector('textarea[name="notes"]').value;
    
    // Standardize booking_date to YYYY-MM-DD
    const parts = selectedDate.split(' ');
    const dayNum = String(parts[0]).padStart(2, '0');
    const monthStr = parts[1];
    const yearNum = parts[2] || new Date().getFullYear();
    
    const monthsMap = {
      'Januari': '01', 'Februari': '02', 'Maret': '03', 'April': '04', 'Mei': '05', 'Juni': '06',
      'Juli': '07', 'Agustus': '08', 'September': '09', 'Oktober': '10', 'November': '11', 'Desember': '12'
    };
    const monthNum = monthsMap[monthStr] || '05';
    const formattedDate = `${yearNum}-${monthNum}-${dayNum}`;
    
    const bookingData = {
      customer_name,
      customer_email,
      customer_phone,
      booking_date: formattedDate,
      booking_time: '10:00',
      service_type: 'consultation',
      notes: notes
    };
    
    try {
      if (typeof ApiService !== 'undefined') {
        await ApiService.createBooking(bookingData);
      }
      
      if (typeof UIEnhancements !== 'undefined') {
        UIEnhancements.showToast('Jadwal berhasil diamankan! Mengalihkan ke WhatsApp...', 'success');
      }
      
      // Open WhatsApp with detailed message
      let waMessage = `Halo Mas Aby, saya sudah mengajukan jadwal konsultasi lewat website.\n\n`;
      waMessage += `*Nama:* ${customer_name}\n`;
      waMessage += `*Email:* ${customer_email}\n`;
      waMessage += `*WhatsApp:* ${customer_phone}\n`;
      waMessage += `*Tanggal:* ${selectedDate}\n`;
      if (notes) {
        waMessage += `*Catatan Masalah:* ${notes}\n`;
      }
      
      const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, '_blank');
      
      closeModal();
    } catch (error) {
      if (submitBtn && typeof UIEnhancements !== 'undefined') {
        UIEnhancements.resetButton(submitBtn);
      }
      if (typeof UIEnhancements !== 'undefined') {
        UIEnhancements.showToast(error.message || 'Gagal menyimpan booking.', 'error');
      } else {
        alert('Gagal membuat booking: ' + error.message);
      }
    }
  });
}

// ============================================
// TESTIMONIAL CAROUSEL
// ============================================
function initTestimonialCarousel() {
  const container = document.querySelector('.testimonials-carousel');
  if (!container) return;

  const cards = container.querySelectorAll('.testimonial-card');
  if (cards.length <= 1) return;

  let currentIndex = 0;

  // Create navigation
  const nav = document.createElement('div');
  nav.className = 'carousel-nav';
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot';
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    nav.appendChild(dot);
  });
  container.appendChild(nav);

  function goToSlide(index) {
    currentIndex = index;
    cards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });
    nav.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  // Auto-play
  setInterval(() => {
    currentIndex = (currentIndex + 1) % cards.length;
    goToSlide(currentIndex);
  }, CONFIG.testimonialInterval);

  // Pause on hover
  container.addEventListener('mouseenter', () => container.dataset.paused = 'true');
  container.addEventListener('mouseleave', () => container.dataset.paused = 'false');
}

// ============================================
// BACK TO TOP BUTTON
// ============================================
function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================
// COOKIE CONSENT BANNER
// ============================================
function initCookieConsent() {
  if (state.cookieConsent) return;

  const banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.innerHTML = `
    <p>Kami menggunakan cookies untuk meningkatkan pengalaman Anda. 
       Dengan menggunakan website ini, Anda menyetujui penggunaan cookies kami.</p>
    <div class="cookie-buttons">
      <button class="btn btn-primary accept-cookies">Terima</button>
      <button class="btn btn-secondary decline-cookies">Tolak</button>
    </div>
  `;
  document.body.appendChild(banner);

  banner.querySelector('.accept-cookies').addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    banner.remove();
  });

  banner.querySelector('.decline-cookies').addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'declined');
    banner.remove();
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

// ============================================
// MODAL SYSTEM
// ============================================
function initModals() {
  document.querySelectorAll('.modal-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.dataset.modal;
      const modal = document.getElementById(modalId);
      modal?.classList.add('active');
    });
  });

  document.querySelectorAll('.modal-close, .modal-overlay').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      document.querySelectorAll('.modal.active').forEach(modal => {
        modal.classList.remove('active');
      });
    });
  });
}

// ============================================
// PRODUCT MODAL
// ============================================
function initProductModals() {
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const productId = card.dataset.product;
      showProductModal(productId);
    });
  });
}

function showProductModal(productId) {
  const modal = document.createElement('div');
  modal.className = 'modal product-modal';
  modal.id = 'product-detail-modal';
  
  const products = {
    '1': {
      title: 'Template Konten Bisnis',
      description: 'Buat konten promosi tanpa desain dari nol. Include 50+ template untuk berbagai platform.',
      features: ['50+ Template Sosmed', 'Caption Library', 'Content Calendar', 'Guidebook'],
      price: 'Rp 299.000'
    },
    '2': {
      title: 'Paket Kuliner & F&B',
      description: 'Tampil profesional di media sosial dan marketplace untuk bisnis makanan.',
      features: ['Feed Template', 'Menu Design', 'Promo Graphics', 'Photo Tips'],
      price: 'Rp 349.000'
    },
    '3': {
      title: 'Fashion & Skincare Kit',
      description: 'Tampilan estetik yang membuat online shop Anda terlihat terpercaya.',
      features: ['Feed Template', 'Caption Pack', 'Preset Foto', 'Branding Guide'],
      price: 'Rp 299.000'
    },
    '4': {
      title: 'Premium Masterpack',
      description: 'Paket lengkap menggabungkan semua produk dengan bonus khusus.',
      features: ['Semua Template', 'AI Prompt Collection', 'Complete Systems', 'Bonus Consultation'],
      price: 'Rp 799.000'
    }
  };

  const product = products[productId];
  if (!product) return;

  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <button class="modal-close">&times;</button>
      <h2>${product.title}</h2>
      <p class="price">${product.price}</p>
      <p class="description">${product.description}</p>
      <div class="features">
        <h4>Yang Didapatkan:</h4>
        <ul>
          ${product.features.map(f => `<li>✓ ${f}</li>`).join('')}
        </ul>
      </div>
      <button class="btn btn-primary whatsapp-btn" data-message="Saya tertarik dengan ${product.title}">
        <i class="fab fa-whatsapp"></i> Pesan via WhatsApp
      </button>
    </div>
  `;

  document.body.appendChild(modal);
  modal.classList.add('active');
  
  modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
  modal.querySelector('.modal-overlay').addEventListener('click', () => modal.remove());
  initWhatsApp(); // Bind the dynamic WhatsApp button immediately on modal spawn
}

// ============================================
// PAIN POINTS DETAILS (DYNAMIC SUB-PAGES)
// ============================================
function initPainPointsModals() {
  document.querySelectorAll('.pain-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const painId = card.dataset.pain;
      if (painId) showPainPointModal(painId);
    });
  });
}

function showPainPointModal(painId) {
  const modal = document.createElement('div');
  modal.className = 'modal pain-modal';
  modal.id = 'pain-detail-modal';

  const isIndo = state.currentLang === 'id';

  const painData = {
    '1': {
      title: isIndo ? 'Bisnis Stuck di Tempat' : 'Business Stuck in Place',
      subtitle: isIndo ? 'Usaha tidak berkembang selama berbulan-bulan bahkan bertahun-tahun' : 'Business has been stagnant for months or even years',
      icon: 'fa-chart-line',
      cause: isIndo 
        ? 'Sistem penjualan masih manual, tidak ada funneling otomatis, dan ketergantungan penuh pada kehadiran pemilik bisnis (owner-dependent).' 
        : 'Sales systems are still manual, there is no automatic funneling, and there is a total dependency on the business owner (owner-dependent).',
      symptoms: isIndo 
        ? ['Omset bulanan jalan di tempat / tidak ada kenaikan.', 'Sulit mendapatkan pelanggan baru yang konsisten.', 'Lelah bekerja keras 24/7 tapi hasil bisnis tetap sama saja.'] 
        : ['Monthly revenue is stagnant with no increase.', 'Hard to acquire new, consistent customers.', 'Exhausted working 24/7 but business results remain the same.'],
      solutions: isIndo 
        ? ['Audit Digital & Pemetaan Ulang Brand Positioning Anda.', 'Pembuatan Landing Page berkonversi tinggi yang bekerja otomatis 24 jam.', 'Sistem Follow-up & Penjualan otomatis via WhatsApp Automation.'] 
        : ['Digital Audit & Remapping of your Brand Positioning.', 'Creation of a high-converting Landing Page that works automatically 24/7.', 'Automated Sales & Follow-up systems via WhatsApp Automation.'],
      ctaMsg: isIndo 
        ? 'Halo Mas Aby, saya tertarik konsultasi solusi untuk bisnis saya yang stuck di tempat' 
        : 'Hello Mas Aby, I am interested in consulting on solutions for my business which is stuck in place'
    },
    '2': {
      title: isIndo ? 'Bingung Teknologi' : 'Confused About Technology',
      subtitle: isIndo ? 'Tidak tahu harus mulai dari mana atau tools mana yang tepat untuk bisnis' : 'Don\'t know where to start or which tools are right for your business',
      icon: 'fa-question-circle',
      cause: isIndo 
        ? 'Terlalu banyak informasi digital di internet, takut salah memilih sistem yang mahal, dan tidak adanya mentor pendamping.' 
        : 'Too much digital information on the internet, fear of choosing expensive systems, and the absence of a mentor.',
      symptoms: isIndo 
        ? ['Sudah mencoba banyak aplikasi tapi tidak ada yang menghasilkan.', 'Merasa gaptek dan tidak percaya diri bersaing di era digital.', 'Sering membeli tools mahal yang akhirnya terbengkalai begitu saja.'] 
        : ['Tried many applications but none deliver results.', 'Feeling tech-challenged and lacking confidence to compete digitally.', 'Frequently buying expensive tools that end up being abandoned.'],
      solutions: isIndo 
        ? ['Pendampingan intensif step-by-step khusus pemula (No-Code, No-Stress).', 'Kurasi & pemilihan tools gratis/murah yang paling cocok untuk bisnis Anda.', 'Penyusunan Standard Operating Procedure (SOP) digital praktis untuk tim Anda.'] 
        : ['Intensive step-by-step guidance tailored for beginners (No-Code, No-Stress).', 'Curation & selection of free/affordable tools best suited for your business.', 'Formulating practical digital SOPs for your team.'],
      ctaMsg: isIndo 
        ? 'Halo Mas Aby, saya butuh pendampingan karena bingung teknologi digital untuk bisnis' 
        : 'Hello Mas Aby, I need guidance because I am confused about digital technology for business'
    },
    '3': {
      title: isIndo ? 'Budget Marketing Terbatas' : 'Limited Marketing Budget',
      subtitle: isIndo ? 'Ingin marketing tapi terkendala budget dan sumber daya yang minim' : 'Want to market but constrained by limited budget and resources',
      icon: 'fa-wallet',
      cause: isIndo 
        ? 'Beriklan tanpa strategi penargetan spesifik dan mengabaikan aset organik gratisan yang bernilai tinggi.' 
        : 'Advertising without a specific targeting strategy and neglecting highly valuable, free organic assets.',
      symptoms: isIndo 
        ? ['Biaya iklan selalu bocor / boncos tanpa adanya penjualan masuk.', 'Takut mencoba marketing berbayar karena keterbatasan modal.', 'Mengandalkan promosi manual ke teman-teman terdekat saja.'] 
        : ['Ad spend leaks/fails without any incoming sales.', 'Fear of trying paid marketing due to limited capital.', 'Relying only on manual promotions to close friends.'],
      solutions: isIndo 
        ? ['Strategi Local SEO & Organik (TikTok/Reels) gratisan berkonversi tinggi.', 'Setup Iklan Berbayar Mikro-Targeting hemat biaya (mulai Rp15.000/hari).', 'Optimalisasi Database Pelanggan lama tanpa biaya sepeser pun via WA.'] 
        : ['High-converting, free Local SEO & Organic strategies (TikTok/Reels).', 'Setup cost-effective Micro-Targeted Paid Ads (starting from Rp15k/day).', 'Re-engaging old customer database at zero cost via WhatsApp.'],
      ctaMsg: isIndo 
        ? 'Halo Mas Aby, saya ingin tahu cara maksimalkan marketing dengan budget terbatas' 
        : 'Hello Mas Aby, I want to know how to maximize marketing with a limited budget'
    },
    '4': {
      title: isIndo ? 'Tidak Punya Waktu untuk Konten' : 'No Time for Content',
      subtitle: isIndo ? 'Selalu sibuk dengan operasional, tidak sempat membuat konten konsisten' : 'Always busy, can\'t find time to create consistent content',
      icon: 'fa-clock',
      cause: isIndo 
        ? 'Belum memiliki workflow produksi konten terstruktur dan memikirkan konten dari nol setiap hari.' 
        : 'Lacking a structured content production workflow and thinking about content from scratch every day.',
      symptoms: isIndo 
        ? ['Media sosial bisnis sepi, berdebu, dan tidak ada interaksi.', 'Membuat konten terasa seperti beban berat yang melelahkan.', 'Hanya memposting foto produkt tanpa adanya edukasi atau interaksi menarik.'] 
        : ['Business social media is quiet, dusty, with zero interaction.', 'Creating content feels like a heavy, exhausting burden.', 'Only posting product photos without education or engaging interaction.'],
      solutions: isIndo 
        ? ['Sistem AI Content Creation: Buat draf konten untuk 30 hari hanya dalam 1 jam.', 'Desain Template Canva Premium siap pakai (tinggal ganti teks & logo dalam 5 menit).', 'Metode Content Batching: Produksi konten massal sekali kerja untuk stok satu bulan.'] 
        : ['AI Content Creation system: Draft 30 days of content in just 1 hour.', 'Ready-to-use Canva Premium templates (change text & logo in 5 minutes).', 'Content Batching method: Bulk production of content in one session for a month\'s supply.'],
      ctaMsg: isIndo 
        ? 'Halo Mas Aby, saya mau dibikinkan sistem AI pembuatan konten otomatis dan hemat waktu' 
        : 'Hello Mas Aby, I want to build an AI content creation system to save time'
    },
    '5': {
      title: isIndo ? 'Sulit Bersaing Online' : 'Hard to Compete Online',
      subtitle: isIndo ? 'Competitor semakin banyak yang online, bisnis kita semakin tertinggal' : 'Competitors are getting more customers while you are left behind',
      icon: 'fa-store',
      cause: isIndo 
        ? 'Tidak adanya Unique Selling Proposition (USP) / pembeda unik yang membuat bisnis terlihat menonjol dibanding pesaing.' 
        : 'Lack of a Unique Selling Proposition (USP) / unique differentiator that makes your business stand out from competitors.',
      symptoms: isIndo 
        ? ['Terjebak dalam perang harga yang merusak margin keuntungan.', 'Calon pembeli selalu membanding-bandingkan Anda dengan lapak sebelah.', 'Pelanggan lama dengan mudah berpindah ke kompetitor yang lebih aktif.'] 
        : ['Trapped in price wars that destroy profit margins.', 'Leads always compare you to competitors.', 'Old customers easily shift to more active competitors.'],
      solutions: isIndo 
        ? ['Pemetaan Unique Selling Proposition (USP) khusus produk Anda.', 'Membangun Personal & Business Brand Authority agar terlihat ahli dan terpercaya.', 'Penyusunan Irresistible Offer (Penawaran yang mustahil ditolak oleh prospek).'] 
        : ['Mapping out a specific Unique Selling Proposition (USP) for your product.', 'Building Personal & Business Brand Authority to look expert and trusted.', 'Crafting an Irresistible Offer that prospects find impossible to refuse.'],
      ctaMsg: isIndo 
        ? 'Halo Mas Aby, bantu saya merancang penawaran bisnis agar menang persaingan online' 
        : 'Hello Mas Aby, help me design a business offer to win online competition'
    }
  };

  const data = painData[painId];
  if (!data) return;

  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content pain-modal-content">
      <button class="modal-close">&times;</button>
      
      <div class="pain-modal-header">
        <div class="pain-modal-icon-container">
          <i class="fas ${data.icon}"></i>
        </div>
        <h2>${data.title}</h2>
        <p class="subtitle">${data.subtitle}</p>
      </div>

      <div class="pain-modal-body">
        <div class="pain-info-section">
          <h3><i class="fas fa-exclamation-triangle"></i> ${isIndo ? 'Akar Masalah (Root Cause)' : 'Root Cause'}</h3>
          <p>${data.cause}</p>
        </div>

        <div class="pain-columns-grid">
          <div class="pain-column-card card-symptoms">
            <h4><i class="fas fa-user-injured"></i> ${isIndo ? 'Gejala yang Anda Rasakan:' : 'Symptoms You Experience:'}</h4>
            <ul>
              ${data.symptoms.map(s => `<li><i class="fas fa-times-circle"></i> <span>${s}</span></li>`).join('')}
            </ul>
          </div>

          <div class="pain-column-card card-solutions">
            <h4><i class="fas fa-magic"></i> ${isIndo ? 'Bagaimana Saya Membantu Anda:' : 'How I Help You:'}</h4>
            <ul>
              ${data.solutions.map(s => `<li><i class="fas fa-check-circle"></i> <span>${s}</span></li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <div class="pain-modal-footer">
        <button class="btn btn-primary whatsapp-btn" data-message="${data.ctaMsg}">
          <i class="fab fa-whatsapp"></i> ${isIndo ? 'Konsultasikan Masalah Ini (Gratis)' : 'Consult on This Issue (Free)'}
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.classList.add('active');

  modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
  modal.querySelector('.modal-overlay').addEventListener('click', () => modal.remove());
  modal.querySelector('.whatsapp-btn').addEventListener('click', () => {
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(data.ctaMsg)}`;
    window.open(url, '_blank');
  });
}

// ============================================
// INITIALIZATION
// ============================================
async function init() {
  try {
    // Load translations first
    await loadTranslations();
    
    // Initialize saved language
    const savedLang = localStorage.getItem('preferred-lang') || CONFIG.defaultLanguage;
    switchLanguage(savedLang);
    
    // Initialize all features
    initNavbar();
    initWhatsApp();
    initFAQAccordion();
    initFAQSearch();
    initServiceSelector();
    initCounters();
    initBookingCalendar();
    initTestimonialCarousel();
    initBackToTop();
    initCookieConsent();
    initScrollAnimations();
    initModals();
    initProductModals();
    initPainPointsModals();
    initLeadMagnet();
    
    // Initialize Three.js if canvas exists
    if (document.getElementById('hero-canvas') && typeof THREE !== 'undefined') {
      initThreeJS();
    }
    
    state.isLoaded = true;
    console.log('Website initialized successfully');
    
  } catch (error) {
    console.error('Initialization error:', error);
  }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for global access
window.switchLanguage = switchLanguage;
window.openWhatsApp = (msg) => {
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
};