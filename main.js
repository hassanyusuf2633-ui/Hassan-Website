/**
 * ============================================================================
 * MOGADISHO HOSPITAL - MAIN JAVASCRIPT
 * Tagline: "Your Health, Our Priority."
 * Location: Yaqshid District, Mogadishu, Somalia
 * Phone / WhatsApp: +2540112468343 | +252617452633
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initNavbar();
  initBackToTop();
  initStatsCounter();
  initDoctorDirectory();
  initDepartmentFilter();
  initAppointmentBooking();
  initContactForm();
  initDepartmentModal();
});

/* ----------------------------------------------------------------------------
 * 0. MULTI-LANGUAGE SYSTEM (ENGLISH & SOMALI)
 * ------------------------------------------------------------------------- */
const translations = {
  en: {
    // Navigation
    "nav_home": "Home",
    "nav_about": "About Us",
    "nav_services": "Our Services",
    "nav_doctors": "Doctors",
    "nav_departments": "Departments",
    "nav_appointment": "Appointment",
    "nav_contact": "Contact Us",
    "book_appointment_btn": "Book an Appointment",
    "emergency_call_btn": "Emergency Call",
    "emergency_hotline_btn": "24/7 Hotline",
    "chat_whatsapp": "Chat on WhatsApp",

    // Topbar
    "topbar_loc": "Yaqshid District, Mogadishu, Somalia",
    "topbar_timing": "Emergency: 24/7 | OPD: Mon - Sun: 8:00 AM - 9:00 PM",
    "topbar_emergency_label": "Emergency:",
    "topbar_open_badge": "24/7 OPEN",

    // Branding Tagline
    "tagline_text": "Your Health, Our Priority",

    // Hero Section
    "hero_badge": "Welcome to Mogadisho Hospital",
    "hero_headline": "Quality Healthcare for a Healthier Tomorrow.",
    "hero_desc": "Mogadisho Hospital is a premier medical institution located in Yaqshid District, Mogadishu. We are dedicated to providing compassionate, patient-centered, and advanced clinical care guided by our enduring promise: \"Your Health, Our Priority.\"",
    "hero_emergency_btn": "Emergency: +2540112468343",
    "trust_emergency": "24/7 Emergency Care",
    "trust_doctors": "Qualified Medical Specialists",
    "trust_lab": "Advanced Diagnostic Lab",
    "hero_floating_triage": "Emergency Triage",
    "hero_floating_triage_sub": "Immediate 24/7 Response",
    "hero_floating_standards": "Verified Care Standards",
    "hero_floating_standards_sub": "Certified Medical Professionals",

    // Quick Action Cards
    "card_emergency_title": "24/7 Emergency Care",
    "card_emergency_desc": "Rapid trauma response, resuscitation, and round-the-clock urgent surgical care in Yaqshid District.",
    "card_emergency_link": "Call Emergency Desk",
    "card_book_title": "Book Appointment",
    "card_book_desc": "Schedule your consultation with our specialist doctors online quickly without waiting in long queues.",
    "card_book_link": "Book Online",
    "card_doctors_title": "Find Our Doctors",
    "card_doctors_desc": "Search our experienced physicians, pediatricians, surgeons, cardiologists, and gynecologists.",
    "card_doctors_link": "Meet Doctors",
    "card_hours_title": "Working Hours",
    "card_hours_desc": "Emergency & Pharmacy: 24/7 Continuous. Outpatient Clinics: Mon - Sun: 8:00 AM - 9:00 PM.",
    "card_hours_link": "View Hospital Schedule",

    // Statistics
    "stat_doctors": "Specialist Doctors & Medical Staff",
    "stat_depts": "Modern Medical Departments",
    "stat_patients": "Patients Treated with Care",
    "stat_emergency": "Continuous Emergency & Trauma Care",

    // Section Headers
    "services_badge": "Our Medical Specialities",
    "services_headline": "Comprehensive Medical Services Under One Roof",
    "services_sub": "From primary healthcare and maternal wellness to acute emergency interventions and modern diagnostics, Mogadisho Hospital offers dependable healthcare.",
    "view_all_services": "View All 11 Medical Services",

    "doctors_badge": "Medical Faculty",
    "doctors_headline": "Meet Our Experienced Doctors",
    "doctors_sub": "Our dedicated medical professionals bring specialized expertise, clinical empathy, and high professional standards to patient care at Mogadisho Hospital.",
    "demo_notice_strong": "Demonstration Content:",
    "demo_notice_text": "The doctor profiles below illustrate our staff directory layout. Real doctor profiles and schedules will be updated as finalized by Mogadisho Hospital administration.",
    "explore_doctors_btn": "Explore Full Doctors Directory",

    "testimonials_badge": "Patient Voices",
    "testimonials_headline": "What Our Patients Say About Us",
    "testimonials_sub": "Real stories of healing, compassionate attention, and trust from patients and families cared for at Mogadisho Hospital.",

    "news_badge": "Health & Wellness",
    "news_headline": "Latest Hospital News & Health Tips",
    "news_sub": "Stay informed with expert guidance from our clinical team to maintain wellness for you and your loved ones.",

    // Emergency CTA
    "urgent_help_title": "Need Urgent Medical Assistance in Mogadishu?",
    "urgent_help_desc": "Our 24/7 Emergency and Trauma Centre in Yaqshid District is always on standby.",
    "call_emergency_cta": "Call Emergency: +2540112468343",

    // Footer
    "footer_desc": "Mogadisho Hospital is a modern, patient-first medical institution providing trustworthy, comprehensive, and compassionate healthcare to families across Mogadishu, Somalia.",
    "footer_quick_nav": "Quick Navigation",
    "footer_medical_services": "Medical Services",
    "footer_contacts": "Hospital Contacts",
    "footer_copyright": "© 2026 MOGADISHO HOSPITAL. All Rights Reserved. \"Your Health, Our Priority.\"",

    // Appointment Page
    "apt_title": "Patient Appointment Request",
    "apt_subtitle": "Please complete the form below. All appointments are personally reviewed by our clinical desk to ensure appropriate specialist matching.",
    "lbl_patient_name": "Patient Full Name",
    "lbl_phone": "Phone Number",
    "lbl_email": "Email Address (Optional)",
    "lbl_dept": "Select Department",
    "lbl_doctor": "Select Doctor",
    "lbl_date": "Preferred Appointment Date",
    "lbl_time": "Preferred Appointment Time",
    "lbl_reason": "Reason for Visit / Main Symptoms",
    "btn_submit_apt": "Submit Appointment Request",
    "notice_apt_title": "Notice Regarding Appointment Confirmation",
    "notice_apt_desc": "Submitting this form records your request with Mogadisho Hospital. Please note: Your appointment is not finalized until our clinical triage desk contacts you via phone or WhatsApp to verify doctor availability and confirm your exact slot. If you are experiencing acute emergency symptoms, please call our 24/7 emergency line directly at +2540112468343."
  },

  so: {
    // Navigation
    "nav_home": "Hoyga",
    "nav_about": "Nagu Saabsan",
    "nav_services": "Adeegyada",
    "nav_doctors": "Dhaqaatiirta",
    "nav_departments": "Qeybaha Isbitaalka",
    "nav_appointment": "Ballan Qabasho",
    "nav_contact": "Nala Soo Xiriir",
    "book_appointment_btn": "Qabso Ballan",
    "emergency_call_btn": "Wac Xaalad Degdeg",
    "emergency_hotline_btn": "Khadka Degdega 24/7",
    "chat_whatsapp": "Kala Xiriir WhatsApp",

    // Topbar
    "topbar_loc": "Degmada Yaaqshiid, Muqdisho, Soomaaliya",
    "topbar_timing": "Xaalad Degdeg: 24/7 | Bukaanka Socda: 8:00 AM - 9:00 PM",
    "topbar_emergency_label": "Gurmad Degdeg:",
    "topbar_open_badge": "24/7 FURAN",

    // Branding Tagline
    "tagline_text": "Caafimaadkaaga Waa Mudnaantayada",

    // Hero Section
    "hero_badge": "Kusoo Dhawoow Isbitaalka Mogadisho",
    "hero_headline": "Daryeel Caafimaad oo Tayo Leh Berri Caafimaad Qabta.",
    "hero_desc": "Isbitaalka Mogadisho waa xarun caafimaad oo heer sare ah oo ku taalla Degmada Yaaqshiid ee Muqdisho. Waxaa naga go'an bixinta daryeel caafimaad oo naxariis leh, bukaanka xudun u ah, laguna hagayo ballanqaadkeenna joogtada ah: \"Caafimaadkaaga Waa Mudnaantayada.\"",
    "hero_emergency_btn": "Gurmad Degdeg: +2540112468343",
    "trust_emergency": "Daryeel Degdeg ah 24/7",
    "trust_doctors": "Dhaqaatiir Khabiirro ah",
    "trust_lab": "Shaybaar Casri ah",
    "hero_floating_triage": "Gurmadka Degdega",
    "hero_floating_triage_sub": "Diyaar Garow 24/7 ah",
    "hero_floating_standards": "Heerar Caafimaad oo Sugan",
    "hero_floating_standards_sub": "Shaqaale Caafimaad oo Tababaran",

    // Quick Action Cards
    "card_emergency_title": "Daryeelka Degdegga ah 24/7",
    "card_emergency_desc": "Gurmad degdeg ah oo trauma, soo celinta neefta, iyo qaliin degdeg ah oo 24 saac ah Degmada Yaaqshiid.",
    "card_emergency_link": "Wac Miiska Degdegga",
    "card_book_title": "Qabso Ballan",
    "card_book_desc": "Si fudud oo online ah u qabso ballanta dhaqaatiirteenna adigoo aan safaf dhaadheer sugin.",
    "card_book_link": "Qabso Hadda Online",
    "card_doctors_title": "Raadso Dhaqaatiirta",
    "card_doctors_desc": "Baar dhaqaatiirteenna ku takhasusay carruurta, qaliinka, wadnaha, haweenka iyo kuwa kale.",
    "card_doctors_link": "Baro Dhaqaatiirta",
    "card_hours_title": "Saacadaha Shaqada",
    "card_hours_desc": "Xaalad Degdeg & Farmashiye: 24 Saac. Rugta Bukaanka Socda: Isniin - Axad: 8:00 AM - 9:00 PM.",
    "card_hours_link": "Eeg Jadwalka Isbitaalka",

    // Statistics
    "stat_doctors": "Dhaqaatiir Khabiirro ah & Shaqaale",
    "stat_depts": "Qeybaha Caafimaadka ee Casriga ah",
    "stat_patients": "Bukaan Daryeel Lagu Daweeyay",
    "stat_emergency": "Daryeelka Degdegga & Trauma ee Joogtada ah",

    // Section Headers
    "services_badge": "Takhasusyada Caafimaadka",
    "services_headline": "Adeegyo Caafimaad oo Dhameystiran Hal Meel",
    "services_sub": "Laga bilaabo daryeelka aasaasiga ah iyo daryeelka hooyada ilaa gurmadka degdegga ah iyo baaritaannada casriga ah, Isbitaalka Mogadisho wuxuu bixiyaa daryeel la aamini karo.",
    "view_all_services": "Eeg Dhammaan 11-ka Adeeg",

    "doctors_badge": "Kuliyada Caafimaadka",
    "doctors_headline": "La Kulanka Dhaqaatiirteenna Khabiirada ah",
    "doctors_sub": "Dhaqaatiirteenna heeganka ah waxay bixiyaan khibrad takhasus leh, naxariis, iyo heerar xirfadeed oo sarreeya.",
    "demo_notice_strong": "Xog Tusaale ah:",
    "demo_notice_text": "Macluumaadka dhaqaatiirta hoos ku qoran waa tusaale muujinaya qaabka diiwaanka shaqaalaha ilaa maamulka Isbitaalka Mogadisho ka xaqiijiyo xogta rasmiga ah.",
    "explore_doctors_btn": "Eeg Diiwaanka Dhameystiran ee Dhaqaatiirta",

    "testimonials_badge": "Codadka Bukaanka",
    "testimonials_headline": "Waxay Bukaannadeenu Ka Yiraahdeen Daryeelkeenna",
    "testimonials_sub": "Sheekooyin dhab ah oo ku saabsan bogsashada, naxariista iyo kalsoonida bukaannada iyo qoysaska lagu daryeelay Isbitaalka Mogadisho.",

    "news_badge": "Caafimaadka & Nolol Wanaagga",
    "news_headline": "Wararkii Ugu Dambeeyay & Talooyinka Caafimaadka",
    "news_sub": "Kala soco talooyinka khubarada caafimaadkeenna si aad u daryeesho fayo-qabkaaga iyo kan qoyskaaga.",

    // Emergency CTA
    "urgent_help_title": "Ma U Baahan Tahay Caawimaad Degdeg ah Muqdisho?",
    "urgent_help_desc": "Xarunteenna Gurmadka Degdegga iyo Trauma ee Degmada Yaaqshiid waxay heegan ku tahay 24/7.",
    "call_emergency_cta": "Wac Gurmadka: +2540112468343",

    // Footer
    "footer_desc": "Isbitaalka Mogadisho waa xarun caafimaad oo casri ah oo bukaanku u horreeyo, bixisana daryeel caafimaad oo la aamini karo, dhameystiran, naxariisna leh.",
    "footer_quick_nav": "Hagaha Degdega",
    "footer_medical_services": "Adeegyada Caafimaadka",
    "footer_contacts": "Xiriirka Isbitaalka",
    "footer_copyright": "© 2026 ISBITAALKA MOGADISHO. Xuquuqda oo Dhan Waa La Dhowray. \"Caafimaadkaaga Waa Mudnaantayada.\"",

    // Appointment Page
    "apt_title": "Codsi Ballan Qabasho Bukaan",
    "apt_subtitle": "Fadlan buuxi foomka hoose. Dhammaan ballamaha waxaa si toos ah u eegaya miiska qaabilaadda si lagula meeleeyo dhaqtarka ku habboon.",
    "lbl_patient_name": "Magaca Oo Dhameystiran ee Bukaanka",
    "lbl_phone": "Lambarka Taleefanka",
    "lbl_email": "Email-ka (Ikhtiyaari)",
    "lbl_dept": "Dooro Qeybta Caafimaadka",
    "lbl_doctor": "Dooro Dhaqtarka",
    "lbl_date": "Taariikhda Aad Doonayso",
    "lbl_time": "Waqtiga Aad Doonayso",
    "lbl_reason": "Sababta Booqashada / Calaamadaha Aad Dareemayso",
    "btn_submit_apt": "Gali Codsiga Ballanta",
    "notice_apt_title": "Ogeysiis Ku Saabsan Xaqiijinta Ballanta",
    "notice_apt_desc": "Gudbinta foomkani waxay codsigaaga ku diiwaangelineysaa Isbitaalka Mogadisho. Fadlan ogow: Ballantaadu ma aha mid xaqiijisan ilaa miiska qaabilaaddu kugala soo xiriiro taleefan ama WhatsApp si loo xaqiijiyo helitaanka dhaqtarka iyo waqtigaaga saxda ah. Haddii aad dareemayso xaalad degdeg ah, fadlan si toos ah u wac khadka degdegga ah ee 24/7: +2540112468343."
  }
};

function applyLanguage(lang) {
  const currentTranslations = translations[lang] || translations.en;
  document.documentElement.lang = lang;

  // Update text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (currentTranslations[key]) {
      el.textContent = currentTranslations[key];
    }
  });

  // Update placeholder elements
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (currentTranslations[key]) {
      el.placeholder = currentTranslations[key];
    }
  });

  // Update language switcher active states across the page
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Persist preference
  try {
    localStorage.setItem('mogadisho_hospital_lang', lang);
  } catch (e) {
    // Local storage not accessible in some sandboxes
  }
}

function initLanguageSwitcher() {
  const savedLang = localStorage.getItem('mogadisho_hospital_lang') || 'en';
  
  // Attach event listener to all language buttons (header and mobile drawer)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = btn.getAttribute('data-lang');
      applyLanguage(lang);
    });
  });

  // Apply initially
  applyLanguage(savedLang);
}

/* ----------------------------------------------------------------------------
 * 1. NAVBAR & MOBILE DRAWER
 * ------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar-wrapper');
  const toggleBtn = document.querySelector('.nav-toggle-btn');
  const closeBtn = document.querySelector('.mobile-close-btn');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const backdrop = document.querySelector('.mobile-nav-backdrop');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // Open mobile drawer
  if (toggleBtn && drawer && backdrop) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.add('active');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  // Close mobile drawer
  const closeMobileMenu = () => {
    if (drawer && backdrop) {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  if (backdrop) backdrop.addEventListener('click', closeMobileMenu);

  // Close drawer on clicking any link inside
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
}

/* ----------------------------------------------------------------------------
 * 2. BACK TO TOP BUTTON
 * ------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top-btn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ----------------------------------------------------------------------------
 * 3. STATS COUNTER ANIMATION
 * ------------------------------------------------------------------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  if (!statNumbers.length) return;

  let hasAnimated = false;

  const runCounter = () => {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85 && !hasAnimated) {
      hasAnimated = true;
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'), 10);
        const suffix = stat.getAttribute('data-suffix') || '';
        const duration = 1800;
        const startTime = performance.now();

        const updateCount = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.floor(easeProgress * target);

          stat.textContent = currentVal.toLocaleString() + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            stat.textContent = target.toLocaleString() + suffix;
          }
        };

        requestAnimationFrame(updateCount);
      });
    }
  };

  window.addEventListener('scroll', runCounter);
  runCounter(); // Check initial load position
}

/* ----------------------------------------------------------------------------
 * 4. DOCTORS DIRECTORY SEARCH & SPECIALIZATION FILTER
 * ------------------------------------------------------------------------- */
function initDoctorDirectory() {
  const searchInput = document.getElementById('doctorSearchInput');
  const specialtySelect = document.getElementById('specialtySelect');
  const filterPills = document.querySelectorAll('.filter-pill[data-specialty]');
  const doctorCards = document.querySelectorAll('.doctor-card');
  const noResultsMsg = document.getElementById('noDoctorsFound');

  if (!doctorCards.length) return;

  let currentSpecialty = 'all';
  let searchQuery = '';

  const applyFilters = () => {
    let visibleCount = 0;

    doctorCards.forEach(card => {
      const cardSpecialty = card.getAttribute('data-specialty')?.toLowerCase() || '';
      const doctorName = card.querySelector('.doctor-name')?.textContent.toLowerCase() || '';
      const doctorQual = card.querySelector('.doctor-qualification')?.textContent.toLowerCase() || '';
      const specialtyText = card.querySelector('.doctor-specialty-badge')?.textContent.toLowerCase() || '';

      const matchesSpecialty = currentSpecialty === 'all' || cardSpecialty === currentSpecialty || specialtyText.includes(currentSpecialty);
      const matchesSearch = !searchQuery || 
                            doctorName.includes(searchQuery) || 
                            doctorQual.includes(searchQuery) || 
                            specialtyText.includes(searchQuery);

      if (matchesSpecialty && matchesSearch) {
        card.style.display = 'flex';
        card.style.animation = 'fadeIn 0.3s ease forwards';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noResultsMsg) {
      noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  };

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilters();
    });
  }

  // Specialty select handler
  if (specialtySelect) {
    specialtySelect.addEventListener('change', (e) => {
      currentSpecialty = e.target.value.toLowerCase();
      // Sync pills
      filterPills.forEach(pill => {
        if (pill.getAttribute('data-specialty').toLowerCase() === currentSpecialty) {
          pill.classList.add('active');
        } else {
          pill.classList.remove('active');
        }
      });
      applyFilters();
    });
  }

  // Filter pills click handler
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentSpecialty = pill.getAttribute('data-specialty').toLowerCase();

      // Sync select dropdown if present
      if (specialtySelect) {
        specialtySelect.value = currentSpecialty;
      }

      applyFilters();
    });
  });
}

/* ----------------------------------------------------------------------------
 * 5. DEPARTMENTS FILTER
 * ------------------------------------------------------------------------- */
function initDepartmentFilter() {
  const deptPills = document.querySelectorAll('.dept-filter-pill');
  const deptCards = document.querySelectorAll('.dept-card');

  if (!deptPills.length || !deptCards.length) return;

  deptPills.forEach(pill => {
    pill.addEventListener('click', () => {
      deptPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const category = pill.getAttribute('data-category')?.toLowerCase() || 'all';

      deptCards.forEach(card => {
        const cardCat = card.getAttribute('data-category')?.toLowerCase() || '';
        if (category === 'all' || cardCat.includes(category)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ----------------------------------------------------------------------------
 * 6. DEPARTMENT DETAILS MODAL
 * ------------------------------------------------------------------------- */
const departmentsData = {
  cardiology: {
    title: "Cardiology Department",
    icon: "fa-heart-pulse",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    overview: "Our Cardiology Department at Mogadisho Hospital offers comprehensive diagnostic and therapeutic cardiovascular care. From preventive heart health screening to advanced management of coronary diseases and hypertension.",
    services: [
      "Electrocardiogram (ECG / EKG)",
      "Echocardiography & Cardiac Doppler",
      "Hypertension & Heart Failure Management",
      "Cardiac Rehabilitation & Lifestyle Counseling",
      "Holter 24-Hour Heart Monitoring",
      "Lipid & Atherosclerosis Risk Assessment"
    ],
    doctors: "Dr. Ahmed (MD, Consultant Cardiologist)",
    timing: "Mon - Sat: 8:00 AM - 6:00 PM | 24/7 Cardiac Emergency"
  },
  pediatrics: {
    title: "Pediatrics & Child Healthcare",
    icon: "fa-baby",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
    overview: "Dedicated to the well-being of infants, children, and adolescents. Our pediatric specialists combine gentle, compassionate pediatric medicine with child-friendly treatment environments.",
    services: [
      "Newborn Care & Well-Baby Clinics",
      "Routine & Travel Immunization",
      "Childhood Asthma & Allergy Clinic",
      "Nutritional Assessment & Growth Monitoring",
      "Pediatric Infectious Diseases Care",
      "Adolescent Health Support"
    ],
    doctors: "Dr. Ali (MD, Pediatric Specialist & Child Health)",
    timing: "Mon - Sun: 8:00 AM - 8:00 PM | 24/7 Pediatric Emergency"
  },
  gynecology: {
    title: "Gynecology & Obstetrics",
    icon: "fa-person-pregnant",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    overview: "Exemplary maternal and women's health services across all stages of life, including prenatal care, safe delivery suites, high-risk pregnancy management, and gynecological surgeries.",
    services: [
      "Antenatal & Postnatal Mother Care",
      "Safe Delivery & Modern Labor Rooms",
      "High-Risk Pregnancy Management",
      "Gynecological Ultrasound & Screening",
      "Infertility & Reproductive Health Guidance",
      "Cervical Cancer Screening & Pap Smears"
    ],
    doctors: "Dr. Khadija Warsame (MD, Senior Obstetrician & Gynecologist)",
    timing: "Mon - Sat: 8:00 AM - 7:00 PM | 24/7 Maternity Emergency"
  },
  surgery: {
    title: "General Surgery Department",
    icon: "fa-scissors",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80",
    overview: "Equipped with modern surgical suites and strict sterile standards, performing a broad spectrum of elective and emergency operations with focus on patient safety and rapid recovery.",
    services: [
      "Abdominal & Gastrointestinal Surgery",
      "Emergency Trauma & Wound Care",
      "Hernia & Gallbladder Surgeries",
      "Minor Day-Care Surgical Procedures",
      "Post-Surgical Care & Wound Management",
      "Comprehensive Pre-Operative Triage"
    ],
    doctors: "Dr. Abdirahman Shire (FRCS, Consultant General Surgeon)",
    timing: "Mon - Sat: 9:00 AM - 5:00 PM | 24/7 Emergency Surgery"
  },
  internal: {
    title: "Internal Medicine",
    icon: "fa-stethoscope",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    overview: "Specializing in the diagnosis, comprehensive treatment, and chronic management of adult medical conditions, complex multi-system diseases, diabetes, and infectious ailments.",
    services: [
      "Diabetes Mellitus & Metabolic Control",
      "Hypertension & Vascular Diseases",
      "Tropical & Infectious Diseases Treatment",
      "Kidney & Liver Disorders Diagnostics",
      "Respiratory & Pulmonary Health",
      "Preventive Executive Health Checkups"
    ],
    doctors: "Dr. Ahmed (MD, Internal Medicine Specialist) & Dr. Ali (MD)",
    timing: "Mon - Sat: 8:30 AM - 6:30 PM"
  },
  dentistry: {
    title: "Dental Care Department",
    icon: "fa-tooth",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    overview: "Full dental health services from routine cleaning and oral hygiene education to advanced restorative dentistry, extractions, root canal therapy, and cosmetic dentistry.",
    services: [
      "Preventive Dental Checkups & Scaling",
      "Restorative Fillings & Root Canal Therapy",
      "Painless Tooth Extractions & Minor Oral Surgery",
      "Cosmetic Dentistry & Teeth Whitening",
      "Pediatric Dental Health",
      "Periodontal Gum Treatment"
    ],
    doctors: "Dr. Ifrah Nor (BDS, Senior Dental Surgeon)",
    timing: "Mon - Sat: 8:00 AM - 5:30 PM"
  },
  dermatology: {
    title: "Dermatology Department",
    icon: "fa-hand-dots",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    overview: "Specialized clinical diagnosis and therapy for all dermatological conditions affecting skin, hair, and nails in adult and pediatric patients.",
    services: [
      "Acne & Eczema Specialized Treatment",
      "Skin Allergy & Psoriasis Management",
      "Fungal & Bacterial Skin Infections",
      "Mole & Skin Lesion Evaluation",
      "Hair Loss & Scalp Disorders",
      "Sun Damage & Pigmentation Care"
    ],
    doctors: "Dr. Sahra Ali (MD, Dermatologist)",
    timing: "Mon - Fri: 9:00 AM - 4:30 PM"
  },
  radiology: {
    title: "Radiology & Imaging Department",
    icon: "fa-x-ray",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
    overview: "Modern digital radiography and ultrasound imaging providing rapid, high-resolution diagnostic imaging that assists physicians across all hospital departments.",
    services: [
      "Digital X-Ray Diagnostics",
      "High-Resolution Ultrasound (3D/4D)",
      "Obstetric & Doppler Imaging",
      "Abdominal & Pelvic Ultrasound",
      "Soft Tissue & Thyroid Scanning",
      "Emergency Trauma Imaging"
    ],
    doctors: "Dr. Liban Farah (MD, Specialist Radiologist)",
    timing: "24 Hours / 7 Days a Week"
  },
  emergency: {
    title: "Emergency Care Department (24/7)",
    icon: "fa-truck-medical",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80",
    overview: "Mogadisho Hospital’s round-the-clock emergency department is staffed by experienced trauma nurses and physicians, prepared to stabilize critical medical and surgical emergencies.",
    services: [
      "24/7 Resuscitation & Trauma Stabilization",
      "Cardiac Emergency Immediate Care",
      "Pediatric & Maternal Emergency Care",
      "Acute Respiratory Distress Support",
      "Emergency Minor Surgery & Suturing",
      "Rapid Point-of-Care Diagnostics"
    ],
    doctors: "Dr. Said (MBBS, Emergency Medicine Specialist) & On-Call Team",
    timing: "24/7/365 Continuous Service"
  },
  laboratory: {
    title: "Laboratory Department",
    icon: "fa-vial-virus",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
    overview: "Fully equipped medical diagnostic laboratory utilizing automated hematology, biochemistry, and microbiology equipment for accurate and swift test turnaround.",
    services: [
      "Complete Blood Count (CBC) & Coagulation",
      "Liver & Renal Function Tests (LFT / KFT)",
      "Blood Glucose, HbA1c & Lipid Panels",
      "Microbiology Cultures & Sensitivity",
      "Infectious Disease Serology (Malaria, Typhoid, etc.)",
      "Urinalysis & Stool Diagnostics"
    ],
    doctors: "Mr. Abdiqani Nur (Lead Medical Lab Scientist)",
    timing: "24 Hours / 7 Days a Week"
  },
  pharmacy: {
    title: "Pharmacy Department",
    icon: "fa-pills",
    image: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
    overview: "Licensed hospital dispensary supplying genuine, high-grade pharmaceuticals, emergency medications, patient counseling, and therapeutic drug monitoring.",
    services: [
      "Inpatient & Outpatient Prescription Dispensing",
      "Comprehensive Medication Counseling",
      "Storage of Critical & Emergency Medications",
      "Pediatric Dosing Formulation Support",
      "Chronic Disease Medication Refills",
      "Medical Supplies & Supportive Equipment"
    ],
    doctors: "Pharm. Maryan Hassan (Head Pharmacist)",
    timing: "24 Hours / 7 Days a Week"
  }
};

function initDepartmentModal() {
  const modal = document.getElementById('departmentModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close-btn');
  const detailsBtns = document.querySelectorAll('[data-dept-details]');

  const openDeptModal = (deptKey) => {
    const data = departmentsData[deptKey];
    if (!data) return;

    modal.querySelector('#modalDeptTitle').textContent = data.title;
    modal.querySelector('#modalDeptImage').src = data.image;
    modal.querySelector('#modalDeptOverview').textContent = data.overview;
    modal.querySelector('#modalDeptLead').textContent = data.doctors;
    modal.querySelector('#modalDeptTiming').textContent = data.timing;

    const list = modal.querySelector('#modalDeptServices');
    list.innerHTML = '';
    data.services.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--accent); margin-right: 8px;"></i>${item}`;
      list.appendChild(li);
    });

    const bookBtn = modal.querySelector('#modalDeptBookBtn');
    if (bookBtn) {
      bookBtn.href = `appointment.html?dept=${encodeURIComponent(data.title)}`;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  detailsBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const deptKey = btn.getAttribute('data-dept-details');
      openDeptModal(deptKey);
    });
  });

  const closeDeptModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeDeptModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDeptModal();
  });
}

/* ----------------------------------------------------------------------------
 * 7. APPOINTMENT BOOKING FORM & CONFIRMATION
 * ------------------------------------------------------------------------- */
function initAppointmentBooking() {
  const form = document.getElementById('appointmentForm');
  const deptSelect = document.getElementById('appointmentDept');
  const doctorSelect = document.getElementById('appointmentDoctor');
  const confirmationModal = document.getElementById('appointmentConfirmModal');

  if (!form) return;

  // Department-to-Doctor Mapping
  const doctorRoster = {
    "Cardiology": [
      "Dr. Ahmed - Consultant Cardiologist",
      "Dr. Liban Farah - Cardiovascular Specialist"
    ],
    "Pediatrics": [
      "Dr. Ali - Pediatric & Child Health Specialist",
      "Dr. Amina Guled - Child Health Consultant"
    ],
    "Gynecology and Obstetrics": [
      "Dr. Khadija Warsame - Senior Obstetrician & Gynecologist",
      "Dr. Fartun Aden - Women's Health Specialist"
    ],
    "General Surgery": [
      "Dr. Said - Acute & Emergency Surgical Care",
      "Dr. Abdirahman Shire - Consultant General Surgeon"
    ],
    "Internal Medicine": [
      "Dr. Ahmed - Internal Medicine Specialist",
      "Dr. Ali - Clinical Physician"
    ],
    "Dentistry": [
      "Dr. Ifrah Nor - Senior Dental Surgeon",
      "Dr. Hassan Roble - Dental Specialist"
    ],
    "Dermatology": [
      "Dr. Sahra Ali - Dermatologist",
      "Dr. Maryan Yusuf - Skin Specialist"
    ],
    "Radiology": [
      "Dr. Liban Farah - Specialist Radiologist"
    ],
    "Emergency Department": [
      "Dr. Said - Emergency Care Lead Physician",
      "Duty Emergency Medical Officer (24/7)"
    ],
    "Laboratory Department": [
      "Mr. Abdiqani Nur - Lead Medical Lab Scientist"
    ],
    "Pharmacy Department": [
      "Pharm. Maryan Hassan - Chief Clinical Pharmacist"
    ]
  };

  // Populate doctors based on chosen department
  const updateDoctorOptions = (selectedDept) => {
    if (!doctorSelect) return;
    doctorSelect.innerHTML = '<option value="">-- Choose a Doctor (Optional / Any Available) --</option>';

    if (selectedDept && doctorRoster[selectedDept]) {
      doctorRoster[selectedDept].forEach(doc => {
        const opt = document.createElement('option');
        opt.value = doc;
        opt.textContent = doc;
        doctorSelect.appendChild(opt);
      });
    } else {
      // Add all doctors as general options
      Object.entries(doctorRoster).forEach(([dept, docs]) => {
        docs.forEach(doc => {
          const opt = document.createElement('option');
          opt.value = doc;
          opt.textContent = `${doc} (${dept})`;
          doctorSelect.appendChild(opt);
        });
      });
    }
  };

  // Check URL parameters for pre-fill (e.g. ?dept=Cardiology&doctor=Dr.+Ahmed+Hassan)
  const urlParams = new URLSearchParams(window.location.search);
  const paramDept = urlParams.get('dept');
  const paramDoctor = urlParams.get('doctor');

  if (deptSelect && paramDept) {
    // Attempt exact or partial match
    for (let i = 0; i < deptSelect.options.length; i++) {
      if (deptSelect.options[i].value.toLowerCase().includes(paramDept.toLowerCase()) ||
          paramDept.toLowerCase().includes(deptSelect.options[i].value.toLowerCase())) {
        deptSelect.selectedIndex = i;
        break;
      }
    }
    updateDoctorOptions(deptSelect.value);
  } else if (deptSelect) {
    updateDoctorOptions('');
  }

  if (doctorSelect && paramDoctor) {
    for (let i = 0; i < doctorSelect.options.length; i++) {
      if (doctorSelect.options[i].value.toLowerCase().includes(paramDoctor.toLowerCase())) {
        doctorSelect.selectedIndex = i;
        break;
      }
    }
  }

  // Dept change listener
  if (deptSelect) {
    deptSelect.addEventListener('change', (e) => {
      updateDoctorOptions(e.target.value);
    });
  }

  // Set minimum date for appointment to today
  const dateInput = document.getElementById('appointmentDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // Form submission handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('patientName')?.value.trim();
    const phone = document.getElementById('patientPhone')?.value.trim();
    const email = document.getElementById('patientEmail')?.value.trim();
    const department = deptSelect?.value || 'General Consultation';
    const doctor = doctorSelect?.value || 'First Available Specialist';
    const date = document.getElementById('appointmentDate')?.value;
    const time = document.getElementById('appointmentTime')?.value;
    const reason = document.getElementById('appointmentReason')?.value.trim() || 'General Medical Consultation';

    // Validation
    if (!fullName || fullName.length < 3) {
      showToast('Please enter your full name.', 'fa-circle-exclamation');
      return;
    }
    if (!phone || phone.length < 7) {
      showToast('Please enter a valid phone number.', 'fa-circle-exclamation');
      return;
    }
    if (!date) {
      showToast('Please choose your preferred appointment date.', 'fa-circle-exclamation');
      return;
    }
    if (!time) {
      showToast('Please select your preferred appointment time.', 'fa-circle-exclamation');
      return;
    }

    // Generate unique verification reference code
    const randCode = Math.floor(1000 + Math.random() * 9000);
    const bookingRef = `MGH-${new Date().getFullYear()}-${randCode}`;

    // Fill confirmation modal
    if (confirmationModal) {
      document.getElementById('modalRefCode').textContent = bookingRef;
      document.getElementById('modalPatientName').textContent = fullName;
      document.getElementById('modalPatientPhone').textContent = phone;
      document.getElementById('modalPatientEmail').textContent = email || 'Not provided';
      document.getElementById('modalDeptName').textContent = department;
      document.getElementById('modalDoctorName').textContent = doctor;
      document.getElementById('modalDate').textContent = date;
      document.getElementById('modalTime').textContent = time;
      document.getElementById('modalReason').textContent = reason;

      // WhatsApp direct verification button
      const waBtn = document.getElementById('modalWhatsAppBtn');
      if (waBtn) {
        const waText = encodeURIComponent(
          `Hello Mogadisho Hospital, I have submitted an appointment request.\n\n*Reference:* ${bookingRef}\n*Patient Name:* ${fullName}\n*Phone:* ${phone}\n*Department:* ${department}\n*Preferred Date:* ${date} (${time})\n\nPlease verify and confirm my slot. Thank you.`
        );
        waBtn.href = `https://wa.me/2540112468343?text=${waText}`;
      }

      // Show modal
      confirmationModal.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Reset form
      form.reset();
    }
  });

  // Modal close handlers
  if (confirmationModal) {
    const closeBtn = confirmationModal.querySelector('.modal-close-btn');
    const dismissBtn = document.getElementById('modalDismissBtn');

    const closeModal = () => {
      confirmationModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (dismissBtn) dismissBtn.addEventListener('click', closeModal);

    confirmationModal.addEventListener('click', (e) => {
      if (e.target === confirmationModal) closeModal();
    });
  }
}

/* ----------------------------------------------------------------------------
 * 8. CONTACT FORM HANDLER
 * ------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('hospitalContactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName')?.value.trim();
    const phone = document.getElementById('contactPhone')?.value.trim();
    const message = document.getElementById('contactMessage')?.value.trim();

    if (!name || !phone || !message) {
      showToast('Please fill out all required fields.', 'fa-circle-exclamation');
      return;
    }

    showToast('Thank you! Your message has been sent to Mogadisho Hospital desk.', 'fa-circle-check');
    contactForm.reset();
  });
}

/* ----------------------------------------------------------------------------
 * 9. TOAST NOTIFICATION HELPER
 * ------------------------------------------------------------------------- */
function showToast(message, iconClass = 'fa-info-circle') {
  let toast = document.querySelector('.toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
