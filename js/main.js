/**
 * Jelajah Desa - Interaktivitas Utama
 * Mengelola render konten modular, filter & pencarian destinasi,
 * navigasi scroll, lightbox galeri, tautan WhatsApp, dan form kontak.
 */

(function () {
  const data = window.JELAJAH_DESA_DATA;
  if (!data) return;

  const { village, destinations, umkmProducts, events, gallery, testimonials } = data;

  // Helper: Buat tautan WhatsApp dengan pesan terisi otomatis
  function createWhatsAppUrl(message) {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${village.whatsappNumber}?text=${encoded}`;
  }

  // Helper: Tampilkan notifikasi toast singkat
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toast-message");
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
    toast.classList.add("opacity-100", "translate-y-0");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
      toast.classList.remove("opacity-100", "translate-y-0");
    }, 4200);
  }

  // 1. Inisialisasi Informasi Desa & Tautan Dinamis
  function initVillageInfo() {
    const subtitle = document.getElementById("nav-subtitle");
    const heroBadge = document.getElementById("hero-location-badge");
    const addressEl = document.getElementById("contact-address");
    const waLink = document.getElementById("contact-wa-link");
    const emailLink = document.getElementById("contact-email-link");
    const hoursEl = document.getElementById("contact-hours");
    const mapsDirect = document.getElementById("maps-direct-link");
    const mapsIframe = document.getElementById("maps-iframe");
    const floatingWa = document.getElementById("floating-wa-btn");
    const umkmAllWa = document.getElementById("umkm-all-wa");
    const yearEl = document.getElementById("current-year");

    if (subtitle) subtitle.textContent = village.villageName;
    if (heroBadge) heroBadge.textContent = `${village.villageName} • ${village.locationShort}`;
    if (addressEl) addressEl.textContent = village.addressFull;
    if (hoursEl) hoursEl.textContent = village.openingHours;
    if (mapsDirect) mapsDirect.href = village.mapsDirectUrl;
    if (mapsIframe) mapsIframe.src = village.mapsEmbedUrl;
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    if (waLink) {
      waLink.href = createWhatsAppUrl(
        `Halo ${village.villageName}, saya ingin bertanya informasi kunjungan wisata.`
      );
    }

    if (emailLink) {
      emailLink.textContent = village.email;
      emailLink.href = `mailto:${village.email}`;
    }

    if (floatingWa) {
      floatingWa.href = createWhatsAppUrl(
        `Halo Admin ${village.brandName} (${village.villageName}), saya ingin memesan paket wisata / homestay.`
      );
    }

    if (umkmAllWa) {
      umkmAllWa.href = createWhatsAppUrl(
        `Halo ${village.villageName}, saya ingin melihat katalog lengkap produk UMKM & kuliner khas desa.`
      );
    }

    const ig = document.getElementById("social-instagram");
    const yt = document.getElementById("social-youtube");
    const tt = document.getElementById("social-tiktok");
    if (ig) ig.href = village.instagram;
    if (yt) yt.href = village.youtube;
    if (tt) tt.href = village.tiktok;
  }

  // 2. Navbar Scroll State & Mobile Drawer
  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const openIcon = document.getElementById("menu-icon-open");
    const closeIcon = document.getElementById("menu-icon-close");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");

    function updateNavbarOnScroll() {
      if (!navbar) return;
      if (window.scrollY > 40) {
        navbar.classList.add("navbar-scrolled", "text-obsidian-950");
        navbar.classList.remove("navbar-transparent", "text-white");
      } else {
        navbar.classList.remove("navbar-scrolled", "text-obsidian-950");
        navbar.classList.add("navbar-transparent", "text-white");
      }
    }

    window.addEventListener("scroll", updateNavbarOnScroll, { passive: true });
    updateNavbarOnScroll();

    function toggleMobileMenu(forceClose = false) {
      if (!mobileMenu || !mobileBtn) return;
      const isHidden = mobileMenu.classList.contains("hidden");
      const shouldOpen = forceClose ? false : isHidden;

      mobileMenu.classList.toggle("hidden", !shouldOpen);
      mobileBtn.setAttribute("aria-expanded", String(shouldOpen));
      if (openIcon && closeIcon) {
        openIcon.classList.toggle("hidden", shouldOpen);
        closeIcon.classList.toggle("hidden", !shouldOpen);
      }
    }

    if (mobileBtn) {
      mobileBtn.addEventListener("click", () => toggleMobileMenu());
    }

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMobileMenu(true));
    });
  }

  // 3. Render & Filter Destinasi Wisata
  function initDestinations() {
    const grid = document.getElementById("destinations-grid");
    const emptyState = document.getElementById("destinations-empty");
    const searchInput = document.getElementById("destination-search");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const resetBtn = document.getElementById("reset-filter-btn");

    let activeCategory = "Semua";
    let searchQuery = "";

    const categoryBadgeColor = {
      Alam: "bg-obsidian-950 text-sun-400",
      Budaya: "bg-sun-400 text-obsidian-950",
      Edukasi: "bg-white text-obsidian-950 ring-1 ring-obsidian-950/20",
    };

    function renderDestinations() {
      if (!grid || !emptyState) return;

      const query = searchQuery.trim().toLowerCase();
      const filtered = destinations.filter((item) => {
        const matchesCat = activeCategory === "Semua" || item.category === activeCategory;
        const matchesSearch =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
      }

      emptyState.classList.add("hidden");
      grid.innerHTML = filtered
        .map((item) => {
          const waHref = createWhatsAppUrl(
            `Halo ${village.villageName}, saya tertarik berkunjung ke "${item.name}". Mohon info rute dan paket wisatanya.`
          );
          const badgeStyle = categoryBadgeColor[item.category] || "bg-obsidian-950 text-sun-400";

          return `
            <article class="card-nature flex flex-col overflow-hidden rounded-3xl border border-paper-200 bg-white shadow-sm">
              <div class="relative h-56 overflow-hidden">
                <img
                  src="${item.image}"
                  alt="${item.alt}"
                  class="h-full w-full object-cover"
                  loading="lazy"
                />
                <div class="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span class="rounded-full px-3 py-1 text-xs font-bold shadow-sm ${badgeStyle}">
                    ${item.category}
                  </span>
                  <span class="rounded-full bg-obsidian-950/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    ${item.badge}
                  </span>
                </div>
              </div>

              <div class="flex flex-1 flex-col p-6">
                <p class="text-xs font-bold uppercase tracking-wider text-sun-700">
                  ${item.location}
                </p>
                <h3 class="mt-1.5 font-display text-xl font-bold text-obsidian-950 leading-snug">
                  ${item.name}
                </h3>
                <p class="mt-2.5 text-sm text-paper-600 leading-relaxed flex-1">
                  ${item.description}
                </p>

                <div class="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-paper-100 p-3 text-xs border border-paper-200">
                  <div>
                    <span class="block text-paper-600">Jam Buka</span>
                    <span class="font-semibold text-obsidian-950">${item.hours}</span>
                  </div>
                  <div>
                    <span class="block text-paper-600">Tiket Masuk</span>
                    <span class="font-bold text-obsidian-950">${item.price}</span>
                  </div>
                </div>

                <a
                  href="${waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian-950 px-4 py-2.5 text-sm font-semibold text-sun-400 transition hover:bg-sun-400 hover:text-obsidian-950"
                >
                  <span>Tanya Paket &amp; Rute</span>
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category") || "Semua";
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderDestinations();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderDestinations();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeCategory = "Semua";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        filterButtons.forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-category") === "Semua");
        });
        renderDestinations();
      });
    }

    renderDestinations();
  }

  // 4. Render Produk UMKM & Kuliner
  function initUmkm() {
    const grid = document.getElementById("umkm-grid");
    if (!grid) return;

    grid.innerHTML = umkmProducts
      .map((product) => {
        const waHref = createWhatsAppUrl(
          `Halo ${village.villageName}, saya ingin memesan produk UMKM "${product.name}" (${product.price}). Apakah stok tersedia?`
        );

        return `
          <article class="card-nature flex flex-col overflow-hidden rounded-3xl border border-paper-200 bg-white shadow-sm">
            <div class="relative h-48 overflow-hidden">
              <img
                src="${product.image}"
                alt="${product.alt}"
                class="h-full w-full object-cover"
                loading="lazy"
              />
              <span class="absolute left-3 top-3 rounded-full bg-obsidian-950 px-3 py-1 text-[11px] font-bold text-sun-400 shadow-sm">
                ${product.category}
              </span>
            </div>

            <div class="flex flex-1 flex-col p-5">
              <p class="text-xs font-medium text-paper-600">${product.maker}</p>
              <h3 class="mt-1 font-display text-lg font-bold text-obsidian-950 leading-snug">
                ${product.name}
              </h3>
              <p class="mt-2 text-sm text-paper-600 leading-relaxed flex-1">
                ${product.description}
              </p>

              <div class="mt-4 pt-3 border-t border-paper-200 flex items-center justify-between">
                <span class="text-base font-bold text-obsidian-950">${product.price}</span>
              </div>

              <a
                href="${waHref}"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-sun-400 px-4 py-2.5 text-sm font-bold text-obsidian-950 shadow-sm transition hover:bg-obsidian-950 hover:text-sun-400"
              >
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.03 2C6.5 2 2 6.5 2 12.03c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.98 9.98 0 0 0 4.94 1.31h.01c5.52 0 10.02-4.5 10.02-10.02C22.06 6.5 17.56 2 12.03 2Z" />
                </svg>
                <span>Pesan via WhatsApp</span>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // 5. Render Galeri + Lightbox Interaktif
  function initGallery() {
    const grid = document.getElementById("gallery-grid");
    const modal = document.getElementById("lightbox-modal");
    const modalImg = document.getElementById("lightbox-img");
    const modalCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (!grid) return;

    let currentIndex = 0;

    grid.innerHTML = gallery
      .map(
        (photo, idx) => `
          <button
            type="button"
            data-gallery-index="${idx}"
            class="group relative overflow-hidden rounded-3xl border border-paper-200 bg-white shadow-sm text-left focus:outline-none focus:ring-2 focus:ring-obsidian-950"
          >
            <div class="h-64 overflow-hidden">
              <img
                src="${photo.src}"
                alt="${photo.alt}"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div
              class="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent opacity-90 transition group-hover:opacity-100 flex flex-col justify-end p-5"
            >
              <span class="text-[11px] font-bold uppercase tracking-wider text-sun-400">
                ${photo.category}
              </span>
              <p class="mt-1 font-display text-lg font-semibold text-white">
                ${photo.caption}
              </p>
            </div>
          </button>
        `
      )
      .join("");

    function openLightbox(index) {
      if (!modal || !modalImg || !modalCaption) return;
      currentIndex = (index + gallery.length) % gallery.length;
      const item = gallery[currentIndex];
      modalImg.src = item.src;
      modalImg.alt = item.alt;
      modalCaption.textContent = `${item.caption} (${currentIndex + 1}/${gallery.length})`;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!modal) return;
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    }

    grid.querySelectorAll("[data-gallery-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gallery-index")) || 0;
        openLightbox(idx);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => openLightbox(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => openLightbox(currentIndex + 1));

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!modal || modal.classList.contains("hidden")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
      if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
    });
  }

  // 6. Render Agenda Acara & Festival
  function initEvents() {
    const container = document.getElementById("events-list");
    if (!container) return;

    container.innerHTML = events
      .map((ev) => {
        const waHref = createWhatsAppUrl(
          `Halo ${village.villageName}, saya ingin info pendaftaran / jadwal untuk acara "${ev.title}" (${ev.day} ${ev.month}).`
        );

        return `
          <article class="card-nature flex flex-col justify-between rounded-3xl border border-paper-200 bg-white p-6 shadow-sm">
            <div>
              <div class="flex items-start justify-between gap-4">
                <div class="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-obsidian-950 text-white shadow-sm">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-sun-400">${ev.month}</span>
                  <span class="font-display text-2xl font-bold leading-none mt-0.5">${ev.day}</span>
                </div>
                <span class="rounded-full bg-sun-100 px-3 py-1 text-xs font-bold text-obsidian-950">
                  ${ev.tag}
                </span>
              </div>

              <h4 class="mt-4 font-display text-xl font-bold text-obsidian-950 leading-snug">
                ${ev.title}
              </h4>
              <p class="mt-2 text-sm text-paper-600 leading-relaxed">
                ${ev.description}
              </p>
            </div>

            <div class="mt-5 pt-4 border-t border-paper-200 space-y-1.5 text-xs text-paper-600">
              <p><strong class="text-obsidian-950">Waktu:</strong> ${ev.time}</p>
              <p><strong class="text-obsidian-950">Lokasi:</strong> ${ev.location}</p>
              <a
                href="${waHref}"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-3 inline-flex items-center gap-1.5 font-bold text-sun-700 hover:underline pt-1"
              >
                Tanya Info Acara &rarr;
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // 7. Render Testimoni Pengunjung
  function initTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid) return;

    grid.innerHTML = testimonials
      .map((item) => {
        const stars = "★".repeat(item.rating);
        const initials = item.name
          .split(" ")
          .map((n) => n[0])
          .slice(0, 2)
          .join("");

        return `
          <article class="card-nature flex flex-col justify-between rounded-3xl border border-paper-200 bg-white p-7 shadow-sm">
            <div>
              <div class="text-sun-500 text-base tracking-widest" aria-label="Rating ${item.rating} dari 5">
                ${stars}
              </div>
              <blockquote class="mt-4 text-obsidian-900 leading-relaxed text-sm sm:text-base">
                "${item.quote}"
              </blockquote>
            </div>

            <div class="mt-6 pt-4 border-t border-paper-200 flex items-center gap-3.5">
              <div class="flex h-11 w-11 items-center justify-center rounded-full bg-obsidian-950 font-display font-bold text-sun-400">
                ${initials}
              </div>
              <div>
                <p class="font-semibold text-sm text-obsidian-950">${item.name}</p>
                <p class="text-xs text-paper-600">${item.origin}</p>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // 8. Form Kontak & Kirim via WhatsApp
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const waBtn = document.getElementById("send-via-wa-btn");
    if (!form) return;

    function getFormValues() {
      const name = document.getElementById("sender-name")?.value.trim() || "";
      const contact = document.getElementById("sender-phone")?.value.trim() || "";
      const interest = document.getElementById("visit-interest")?.value || "Informasi Kunjungan";
      const message = document.getElementById("sender-message")?.value.trim() || "";
      return { name, contact, interest, message };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, contact, message } = getFormValues();
      if (!name || !contact || !message) {
        showToast("Mohon lengkapi nama, kontak, dan pesan Anda terlebih dahulu.");
        return;
      }

      showToast(`Terima kasih, ${name}! Pesan Anda sudah dicatat oleh tim ${village.villageName}.`);
      form.reset();
    });

    if (waBtn) {
      waBtn.addEventListener("click", () => {
        const { name, contact, interest, message } = getFormValues();
        const composed =
          `Halo ${village.villageName},\n` +
          `Nama: ${name || "-"}\n` +
          `Kontak: ${contact || "-"}\n` +
          `Keperluan: ${interest}\n` +
          `Pesan: ${message || "Saya ingin bertanya informasi wisata desa."}`;

        window.open(createWhatsAppUrl(composed), "_blank", "noopener,noreferrer");
      });
    }
  }

  // 9. Animasi Scroll Reveal (IntersectionObserver)
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Jalankan seluruh modul saat DOM siap
  document.addEventListener("DOMContentLoaded", () => {
    initVillageInfo();
    initNavigation();
    initDestinations();
    initUmkm();
    initGallery();
    initEvents();
    initTestimonials();
    initContactForm();
    initScrollReveal();
  });
})();
