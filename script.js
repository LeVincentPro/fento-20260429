const productData = [
  {
    name: "Short Sleeve T-Shirt",
    category: "Apparel",
    file: "assets/products/short-sleeve-tshirt.png",
    kind: "apparel",
    accent: "#938efd",
    colors: ["#f5f4eb", "#222228", "#938efd", "#9fc6bb"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    description: "A clean creator merch staple for drops, bundles, and always-on storefronts."
  },
  {
    name: "Long Sleeve T-Shirt",
    category: "Apparel",
    file: "assets/products/long-sleeve-tshirt.png",
    kind: "apparel",
    accent: "#8da9c4",
    colors: ["#ffffff", "#4d4d4d", "#8da9c4"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A seasonless layer with room for subtle branding, sleeve graphics, and capsule colors."
  },
  {
    name: "Oversized T-Shirt",
    category: "Apparel",
    file: "assets/products/oversized-tshirt.png",
    kind: "apparel",
    accent: "#b7a9ff",
    colors: ["#f5f4eb", "#2b2b32", "#d8d2ff"],
    sizes: ["S", "M", "L", "XL"],
    description: "A relaxed fit product direction for premium streetwear and creator-led collections."
  },
  {
    name: "Crewneck Sweatshirt",
    category: "Apparel",
    file: "assets/products/crewneck-sweatshirt.png",
    kind: "apparel",
    accent: "#a7c7b9",
    colors: ["#e8e3d2", "#4d4d4d", "#a7c7b9"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A soft midweight classic for seasonal drops, community merch, and premium basics."
  },
  {
    name: "Pullover Hoodie",
    category: "Apparel",
    file: "assets/products/hoodie.png",
    kind: "apparel",
    accent: "#938efd",
    colors: ["#222228", "#938efd", "#f5f4eb"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A high-demand merch piece with broad branding space and strong gifting appeal."
  },
  {
    name: "Zip-Up Hoodie",
    category: "Apparel",
    file: "assets/products/zip-up-hoodie.png",
    kind: "apparel",
    accent: "#7f79ef",
    colors: ["#4d4d4d", "#938efd", "#c8c4ff"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A more versatile layer for product lines that need comfort, motion, and daily wear."
  },
  {
    name: "Half-Zip Pullover",
    category: "Apparel",
    file: "assets/products/half-zip-pullover.png",
    kind: "apparel",
    accent: "#c7b39a",
    colors: ["#f5f4eb", "#c7b39a", "#4d4d4d"],
    sizes: ["S", "M", "L", "XL"],
    description: "A polished casual layer for brands moving into lifestyle and elevated basics."
  },
  {
    name: "Windbreaker Jacket",
    category: "Outerwear",
    file: "assets/products/windbreaker-jacket.png",
    kind: "apparel",
    accent: "#7bb7c9",
    colors: ["#7bb7c9", "#222228", "#f5f4eb"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A lightweight outerwear direction for active launches, events, and limited drops."
  },
  {
    name: "Track Pants",
    category: "Apparel",
    file: "assets/products/track-pants.png",
    kind: "apparel",
    accent: "#9d9a8d",
    colors: ["#4d4d4d", "#9d9a8d", "#938efd"],
    sizes: ["S", "M", "L", "XL"],
    description: "A flexible bottom category for coordinated sets and athleisure product expansion."
  },
  {
    name: "Casual Shorts",
    category: "Apparel",
    file: "assets/products/casual-shorts.png",
    kind: "apparel",
    accent: "#d7a58b",
    colors: ["#d7a58b", "#f5f4eb", "#222228"],
    sizes: ["S", "M", "L", "XL"],
    description: "A warm-weather basic for seasonal capsules, creator kits, and lifestyle bundles."
  },
  {
    name: "Baseball Cap",
    category: "Accessories",
    file: "assets/products/baseball-cap.png",
    kind: "headwear",
    accent: "#938efd",
    colors: ["#938efd", "#222228", "#f5f4eb"],
    sizes: ["OS"],
    description: "A compact accessory with strong logo visibility and easy bundling potential."
  },
  {
    name: "Bucket Hat",
    category: "Accessories",
    file: "assets/products/bucket-hat.png",
    kind: "headwear",
    accent: "#a7c7b9",
    colors: ["#a7c7b9", "#f5f4eb", "#4d4d4d"],
    sizes: ["S/M", "L/XL"],
    description: "A softer accessory direction for lifestyle drops, events, and seasonal storytelling."
  },
  {
    name: "Sticker Pack",
    category: "Accessories",
    file: "assets/products/sticker-pack.png",
    kind: "flat",
    accent: "#ffb6a3",
    colors: ["#ffb6a3", "#938efd", "#f5f4eb"],
    sizes: ["Pack"],
    description: "A low-friction add-on for bundles, packaging moments, and community identity."
  },
  {
    name: "Nipple Cover",
    category: "Lifestyle",
    file: "assets/products/nipple-cover.png",
    kind: "round",
    accent: "#d9b8a6",
    colors: ["#d9b8a6", "#c79486", "#f1d3c5"],
    sizes: ["S", "M", "L"],
    description: "A selected lifestyle product option for intimate apparel and care-led brands."
  },
  {
    name: "Yoga Pants",
    category: "Active",
    file: "assets/products/yoga-pants.png",
    kind: "apparel",
    accent: "#7a8f82",
    colors: ["#222228", "#7a8f82", "#938efd"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "An active category for wellness, studio, and creator commerce communities."
  },
  {
    name: "Sports Bra",
    category: "Active",
    file: "assets/products/sports-bra.png",
    kind: "apparel",
    accent: "#be8fb0",
    colors: ["#be8fb0", "#4d4d4d", "#f5f4eb"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A performance-adjacent product for wellness brands and audience-led apparel lines."
  },
  {
    name: "Plush Toy",
    category: "Lifestyle",
    file: "assets/products/plush-toy.png",
    kind: "round",
    accent: "#cbb7ff",
    colors: ["#cbb7ff", "#f5f4eb", "#938efd"],
    sizes: ["Mini", "Standard"],
    description: "A character-driven collectible direction for creators, fandoms, and giftable launches."
  },
  {
    name: "Blind Box",
    category: "Collectibles",
    file: "assets/products/blind-box.png",
    kind: "box",
    accent: "#938efd",
    colors: ["#938efd", "#f5f4eb", "#4d4d4d"],
    sizes: ["Series"],
    description: "A surprise-driven product format for collectible campaigns and limited product worlds."
  },
  {
    name: "Tote Bag",
    category: "Accessories",
    file: "assets/products/tote-bag.png",
    kind: "flat",
    accent: "#d5c49f",
    colors: ["#f5f4eb", "#d5c49f", "#222228"],
    sizes: ["OS"],
    description: "A practical canvas for brand graphics, creator statements, and launch bundles."
  },
  {
    name: "Backpack",
    category: "Accessories",
    file: "assets/products/backpack.png",
    kind: "flat",
    accent: "#71839b",
    colors: ["#71839b", "#222228", "#938efd"],
    sizes: ["OS"],
    description: "A functional lifestyle product for utility-focused drops and premium kit building."
  },
  {
    name: "Phone Case",
    category: "Tech",
    file: "assets/products/phone-case.png",
    kind: "flat",
    accent: "#938efd",
    colors: ["#938efd", "#222228", "#f5f4eb"],
    sizes: ["iPhone", "Android"],
    description: "A lightweight personalization category with fast visual iteration potential."
  },
  {
    name: "Laptop Sleeve",
    category: "Tech",
    file: "assets/products/laptop-sleeve.png",
    kind: "flat",
    accent: "#9fc6bb",
    colors: ["#9fc6bb", "#4d4d4d", "#f5f4eb"],
    sizes: ["13 in", "14 in", "16 in"],
    description: "A polished utility product for work-focused communities and brand ecosystems."
  },
  {
    name: "Stainless Steel Tumbler",
    category: "Drinkware",
    file: "assets/products/stainless-steel-tumbler.png",
    kind: "round",
    accent: "#b5b8c5",
    colors: ["#b5b8c5", "#222228", "#938efd"],
    sizes: ["16 oz", "20 oz"],
    description: "A durable everyday product for lifestyle brands, community gifts, and creator kits."
  },
  {
    name: "Ceramic Mug",
    category: "Drinkware",
    file: "assets/products/ceramic-mug.png",
    kind: "round",
    accent: "#e0d0b4",
    colors: ["#f5f4eb", "#e0d0b4", "#938efd"],
    sizes: ["11 oz", "15 oz"],
    description: "A familiar product format for home, office, creator merch, and branded rituals."
  },
  {
    name: "Socks",
    category: "Apparel",
    file: "assets/products/socks.png",
    kind: "apparel",
    accent: "#8db4d2",
    colors: ["#8db4d2", "#f5f4eb", "#222228"],
    sizes: ["S/M", "L/XL"],
    description: "A high-bundle accessory for apparel drops and coordinated product systems."
  },
  {
    name: "Jewelry Set",
    category: "Lifestyle",
    file: "assets/products/jewelry-set.png",
    kind: "round",
    accent: "#c4ac72",
    colors: ["#c4ac72", "#f5f4eb", "#938efd"],
    sizes: ["OS"],
    description: "A refined small-format category for personal brands and premium gift sets."
  },
  {
    name: "Pet Apparel",
    category: "Lifestyle",
    file: "assets/products/pet-apparel.png",
    kind: "apparel",
    accent: "#c79ea8",
    colors: ["#c79ea8", "#f5f4eb", "#4d4d4d"],
    sizes: ["XS", "S", "M", "L"],
    description: "A community-friendly lifestyle category for playful drops and audience engagement."
  },
  {
    name: "Keychain",
    category: "Accessories",
    file: "assets/products/keychain.png",
    kind: "round",
    accent: "#938efd",
    colors: ["#938efd", "#d8d2ff", "#4d4d4d"],
    sizes: ["OS"],
    description: "A small collectible add-on for packaging moments, events, and limited bundles."
  },
  {
    name: "Packaging Box",
    category: "Packaging",
    file: "assets/products/packaging-box.png",
    kind: "box",
    accent: "#b7a687",
    colors: ["#b7a687", "#f5f4eb", "#938efd"],
    sizes: ["Small", "Medium", "Large"],
    description: "A brand-defining packaging layer that makes fulfillment feel intentional."
  },
  {
    name: "Custom Gift Set",
    category: "Packaging",
    file: "assets/products/custom-gift-set.png",
    kind: "box",
    accent: "#938efd",
    colors: ["#938efd", "#a7c7b9", "#f5f4eb"],
    sizes: ["Curated"],
    description: "A bundled product format for campaigns, VIP customers, creators, and seasonal launches."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initHeroReveal();
  initHowWorks();
  initReveal();
  initFaq();
  initProductUniverseScroll();
  initScrollStack();
  initProducts();
  initFrostForm();
});

function initHeader() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  const current = getCurrentPage();

  document.querySelectorAll(".site-nav a, .footer-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.classList.add("is-active");
    }
  });

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

function getCurrentPage() {
  const page = window.location.pathname.split("/").pop();
  return page || "index.html";
}

function initHeroReveal() {
  const hero = document.querySelector("[data-hero-reveal]");
  if (!hero) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (prefersReducedMotion.matches || !finePointer.matches) {
    hero.classList.add("is-static-reveal");
    return;
  }

  const writePosition = (x, y) => {
    hero.style.setProperty("--reveal-x", `${x.toFixed(2)}%`);
    hero.style.setProperty("--reveal-y", `${y.toFixed(2)}%`);
  };

  const updateTarget = (event) => {
    const rect = hero.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    writePosition(x, y);
  };

  hero.addEventListener("pointerenter", (event) => {
    hero.classList.add("is-reveal-active");
    updateTarget(event);
  }, { passive: true });

  hero.addEventListener("pointermove", updateTarget, { passive: true });

  hero.addEventListener("pointerleave", () => {
    hero.classList.remove("is-reveal-active");
    writePosition(50, 50);
  }, { passive: true });
}

function initHowWorks() {
  const section = document.querySelector("[data-how-section]");
  if (!section) return;

  const steps = Array.from(section.querySelectorAll("[data-how-step]"));
  const card = section.querySelector("[data-how-card]");
  const frontFace = section.querySelector(".how-flip-front");
  const backFace = section.querySelector(".how-flip-back");
  const frontImage = frontFace?.querySelector("img");
  const backImage = backFace?.querySelector("img");
  if (!steps.length || !card || !frontFace || !backFace || !frontImage || !backImage) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const images = [
    {
      src: "assets/images/how-it-works/step-1-products.jpg",
      alt: "Custom products selected for a brand launch"
    },
    {
      src: "assets/images/how-it-works/step-2-storefront.jpg",
      alt: "Connected ecommerce storefront for selling products"
    },
    {
      src: "assets/images/how-it-works/step-3-inventory.jpg",
      alt: "Made-to-order inventory workflow without upfront stock risk"
    },
    {
      src: "assets/images/how-it-works/step-4-fulfillment.jpg",
      alt: "Fulfillment, shipping, and payout operations handled by Fento"
    }
  ];

  let activeIndex = -1;
  let visualIndex = 0;
  let flipped = false;

  const setFaceImage = (face, image, data) => {
    face.classList.remove("is-missing");
    image.hidden = false;
    image.alt = data.alt;
    image.src = data.src;
  };

  const closeStep = (step) => {
    step.classList.remove("is-active");
    step.querySelector(".how-step-header")?.setAttribute("aria-expanded", "false");
    activeIndex = -1;
  };

  const previewStep = (nextIndex) => {
    if (!images[nextIndex]) return;
    if (nextIndex === visualIndex) return;

    const incomingFace = flipped ? frontFace : backFace;
    const incomingImage = flipped ? frontImage : backImage;
    setFaceImage(incomingFace, incomingImage, images[nextIndex]);

    visualIndex = nextIndex;
    if (reduceMotion.matches) {
      card.classList.toggle("is-flipped", !flipped);
      flipped = !flipped;
      return;
    }

    requestAnimationFrame(() => {
      flipped = !flipped;
      card.classList.toggle("is-flipped", flipped);
    });
  };

  const activateStep = (nextIndex) => {
    if (!images[nextIndex]) return;

    if (nextIndex === activeIndex) {
      closeStep(steps[nextIndex]);
      return;
    }

    steps.forEach((step, index) => {
      const isActive = index === nextIndex;
      step.classList.toggle("is-active", isActive);
      step.querySelector(".how-step-header")?.setAttribute("aria-expanded", String(isActive));
    });

    activeIndex = nextIndex;
    previewStep(nextIndex);
  };

  steps.forEach((step, index) => {
    const header = step.querySelector(".how-step-header");
    if (!header) return;

    header.addEventListener("click", () => activateStep(index));
    header.addEventListener("pointerenter", () => previewStep(index), { passive: true });
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal-on-scroll");
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

  items.forEach((item) => observer.observe(item));
}

function initFaq() {
  const faq = document.querySelector("[data-accordion]");
  if (!faq) return;

  faq.addEventListener("click", (event) => {
    const button = event.target.closest(".faq-question");
    if (!button) return;
    const item = button.closest(".faq-item");
    const isOpen = item.classList.contains("is-open");
    faq.querySelectorAll(".faq-item").forEach((node) => node.classList.remove("is-open"));
    item.classList.toggle("is-open", !isOpen);
  });
}

function initProductUniverseScroll() {
  const section = document.querySelector("[data-product-universe]");
  const video = section?.querySelector("[data-mystery-video]");
  const videoShell = section?.querySelector(".mystery-video-shell");
  const cards = Array.from(section?.querySelectorAll("[data-scroll-card]") || []);
  if (!section || !video || !videoShell || !cards.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const smoothing = 0.14;
  let duration = 0;
  let targetProgress = 0;
  let smoothedProgress = 0;
  let smoothedTime = 0;
  let measureFrame = 0;
  let scrubFrameId = 0;
  let metadataReady = false;

  const cardRanges = [
    { start: 0.1, peakIn: 0.16, peakOut: 0.27, end: 0.34, y: 24 },
    { start: 0.34, peakIn: 0.42, peakOut: 0.54, end: 0.62, y: 26 },
    { start: 0.62, peakIn: 0.72, peakOut: 1, end: 1, y: 22 }
  ];

  const setCardState = (card, opacity, yOffset, isLive) => {
    card.style.opacity = opacity.toFixed(3);
    card.style.transform = `translate(-50%, -50%) translateY(${yOffset.toFixed(1)}px)`;
    card.classList.toggle("is-live", isLive);
  };

  const cardOpacity = (progress, range) => {
    if (progress < range.start || progress > range.end) return 0;
    if (progress < range.peakIn) return (progress - range.start) / Math.max(0.001, range.peakIn - range.start);
    if (progress <= range.peakOut) return 1;
    return 1 - ((progress - range.peakOut) / Math.max(0.001, range.end - range.peakOut));
  };

  const progressToVideoProgress = (progress) => {
    if (progress <= 0.1) return 0;
    if (progress >= 0.96) return 1;
    return (progress - 0.1) / 0.86;
  };

  const renderCards = (progress) => {
    cards.forEach((card, index) => {
      const range = cardRanges[index];
      const opacity = reduceMotion.matches && index === 2 ? 1 : cardOpacity(progress, range);
      const yOffset = (1 - opacity) * range.y;
      setCardState(card, opacity, yOffset, index === 2 && opacity > 0.6);
    });
  };

  const updateTargetProgress = () => {
    measureFrame = 0;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const progress = reduceMotion.matches ? 1 : clamp((0 - rect.top) / scrollable, 0, 1);
    targetProgress = progress;
    section.style.setProperty("--universe-progress", targetProgress.toFixed(4));
    section.classList.toggle("is-pinned", !reduceMotion.matches && rect.top <= 0 && rect.bottom >= window.innerHeight);
    section.classList.toggle("is-after", !reduceMotion.matches && rect.bottom < window.innerHeight);

    requestScrubFrame();
  };

  function scrubFrame() {
    const progressDelta = targetProgress - smoothedProgress;
    smoothedProgress += progressDelta * smoothing;
    if (Math.abs(progressDelta) < 0.001) smoothedProgress = targetProgress;

    let timeDelta = 0;
    if (metadataReady && Number.isFinite(duration) && duration > 0) {
      const videoProgress = clamp(progressToVideoProgress(targetProgress), 0, 1);
      const targetTime = videoProgress * duration;
      timeDelta = targetTime - smoothedTime;
      smoothedTime += timeDelta * smoothing;
      if (Math.abs(timeDelta) < 0.015) smoothedTime = targetTime;
      if (Math.abs(video.currentTime - smoothedTime) > 0.015) {
        try {
          video.currentTime = smoothedTime;
        } catch (error) {
          videoShell.classList.add("is-missing");
          video.classList.add("is-missing");
        }
      }
    }

    renderCards(smoothedProgress);

    if (Math.abs(targetProgress - smoothedProgress) > 0.001 || Math.abs(timeDelta) > 0.015) {
      scrubFrameId = window.requestAnimationFrame(scrubFrame);
    } else {
      scrubFrameId = 0;
    }
  };

  function requestScrubFrame() {
    if (scrubFrameId) return;
    scrubFrameId = window.requestAnimationFrame(scrubFrame);
  }

  const requestMeasure = () => {
    if (measureFrame) return;
    measureFrame = window.requestAnimationFrame(updateTargetProgress);
  };

  const syncDuration = () => {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      duration = video.duration;
      metadataReady = true;
    }
    if (reduceMotion.matches) {
      section.classList.add("is-reduced-motion");
      try {
        smoothedProgress = 1;
        targetProgress = 1;
        smoothedTime = duration;
        video.currentTime = duration;
      } catch (error) {
        videoShell.classList.add("is-missing");
        video.classList.add("is-missing");
      }
    }
    requestMeasure();
  };

  video.pause();
  video.addEventListener("loadedmetadata", syncDuration, { once: true });
  video.addEventListener("durationchange", syncDuration);
  video.addEventListener("error", () => {
    videoShell.classList.add("is-missing");
    video.classList.add("is-missing");
    requestMeasure();
  }, { once: true });

  reduceMotion.addEventListener?.("change", requestMeasure);
  window.addEventListener("scroll", requestMeasure, { passive: true });
  window.addEventListener("resize", requestMeasure);
  video.load();
  updateTargetProgress();

  if (video.readyState >= 1) {
    syncDuration();
  }
}

function initScrollStack() {
  const section = document.querySelector("[data-scroll-stack]");
  const cards = Array.from(section?.querySelectorAll("[data-stack-card]") || []);
  if (!section || !cards.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  cards.forEach((card, index) => {
    card.style.setProperty("--stack-z", String(index + 1));
  });

  if (reduceMotion.matches) {
    cards.forEach((card) => {
      card.style.opacity = "1";
      card.style.transform = "none";
    });
    return;
  }

  const smoothing = 0.15;
  let targetProgress = 0;
  let smoothedProgress = 0;
  let measureFrame = 0;
  let renderFrame = 0;

  const stackGap = () => {
    if (window.innerWidth <= 580) return 16;
    if (window.innerWidth <= 860) return 20;
    return 30;
  };

  const renderCards = (progress) => {
    const gap = stackGap();
    const travel = window.innerHeight * 0.82;
    const starts = [-0.06, 0.2, 0.46, 0.72];
    const duration = 0.28;
    const centerOffset = (cards.length - 1) / 2;

    cards.forEach((card, index) => {
      const raw = clamp((progress - starts[index]) / duration, 0, 1);
      const eased = easeOutCubic(raw);
      const finalY = (index - centerOffset) * gap;
      const startY = travel + (index * 18);
      const y = startY + ((finalY - startY) * eased);
      const depth = cards.length - 1 - index;
      const finalScale = 1 - (depth * 0.014);
      const scale = 0.985 + ((finalScale - 0.985) * eased);
      const opacity = clamp(raw * 1.7, 0, 1);

      card.style.opacity = opacity.toFixed(3);
      card.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    });
  };

  const updateTargetProgress = () => {
    measureFrame = 0;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    targetProgress = clamp((0 - rect.top) / scrollable, 0, 1);
    requestRenderFrame();
  };

  function renderFrameTick() {
    const delta = targetProgress - smoothedProgress;
    smoothedProgress += delta * smoothing;
    if (Math.abs(delta) < 0.001) smoothedProgress = targetProgress;

    renderCards(smoothedProgress);

    if (Math.abs(targetProgress - smoothedProgress) > 0.001) {
      renderFrame = window.requestAnimationFrame(renderFrameTick);
    } else {
      renderFrame = 0;
    }
  }

  function requestRenderFrame() {
    if (renderFrame) return;
    renderFrame = window.requestAnimationFrame(renderFrameTick);
  }

  const requestMeasure = () => {
    if (measureFrame) return;
    measureFrame = window.requestAnimationFrame(updateTargetProgress);
  };

  window.addEventListener("scroll", requestMeasure, { passive: true });
  window.addEventListener("resize", requestMeasure);
  updateTargetProgress();
}

function initProducts() {
  const grid = document.querySelector("[data-products-grid]");
  if (!grid) return;

  const search = document.querySelector("[data-product-search]");
  const filterRow = document.querySelector("[data-product-filters]");
  const empty = document.querySelector("[data-empty-products]");
  let activeCategory = "All";
  const categories = ["All", ...Array.from(new Set(productData.map((product) => product.category)))];

  if (filterRow) {
    filterRow.innerHTML = categories.map((category) => (
      `<button class="filter-chip interactive-lift${category === "All" ? " is-active" : ""}" type="button" data-category="${category}">${category}</button>`
    )).join("");

    filterRow.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      activeCategory = button.dataset.category;
      filterRow.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("is-active"));
      button.classList.add("is-active");
      renderProducts();
    });
  }

  if (search) {
    search.addEventListener("input", renderProducts);
  }

  function renderProducts() {
    const query = (search?.value || "").trim().toLowerCase();
    const products = productData.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const searchable = `${product.name} ${product.category}`.toLowerCase();
      return matchesCategory && searchable.includes(query);
    });

    grid.innerHTML = products.map((product, index) => productCardTemplate(product, index)).join("");
    if (empty) empty.hidden = products.length > 0;

    grid.querySelectorAll(".product-img").forEach((image) => {
      image.addEventListener("error", () => {
        image.classList.add("is-missing");
        image.setAttribute("aria-hidden", "true");
      }, { once: true });
    });

    grid.querySelectorAll(".product-card").forEach((card) => {
      card.addEventListener("dblclick", () => {
        const product = productData.find((item) => item.name === card.dataset.productName);
        if (product) openProductModal(product);
      });
    });
  }

  renderProducts();
  initProductModal();
}

function productCardTemplate(product, index) {
  return `
    <article class="product-card interactive-lift reveal-on-scroll is-visible" data-product-name="${product.name}" style="--accent:${product.accent}">
      <div class="product-visual-wrap">
        <!-- Replace this future asset with a real transparent product render at ${product.file}. -->
        <img class="product-img" src="${product.file}" alt="${product.name}">
        <div class="product-object ${product.kind}" aria-hidden="true"></div>
      </div>
      <h3>${product.name}</h3>
      <p class="product-category">${product.category}</p>
      <div class="option-row">
        <span>Colors</span>
        <div class="swatches" aria-label="${product.name} color options">
          ${product.colors.map((color) => `<span class="swatch" style="--swatch:${color}"></span>`).join("")}
        </div>
      </div>
      <div class="option-row">
        <span>Sizes</span>
        <div class="size-list">
          ${product.sizes.map((size) => `<span class="size-pill">${size}</span>`).join("")}
        </div>
      </div>
    </article>
  `;
}

function initProductModal() {
  const modal = document.querySelector("[data-product-modal]");
  if (!modal) return;

  modal.querySelectorAll("[data-modal-close]").forEach((closer) => {
    closer.addEventListener("click", closeProductModal);
  });

  modal.addEventListener("dblclick", (event) => {
    if (event.target.closest(".modal-card")) closeProductModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) closeProductModal();
  });

  const tilt = modal.querySelector("[data-modal-tilt]");
  const visual = modal.querySelector("[data-modal-visual]");
  if (tilt && visual) {
    tilt.addEventListener("mousemove", (event) => {
      const rect = tilt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      visual.style.transform = `rotateY(${x * 18}deg) rotateX(${y * -14}deg) translateZ(18px)`;
    });

    tilt.addEventListener("mouseleave", () => {
      visual.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0)";
    });
  }
}

function openProductModal(product) {
  const modal = document.querySelector("[data-product-modal]");
  if (!modal) return;

  const visual = modal.querySelector("[data-modal-visual]");
  const title = modal.querySelector("[data-modal-title]");
  const category = modal.querySelector("[data-modal-category]");
  const description = modal.querySelector("[data-modal-description]");
  const colors = modal.querySelector("[data-modal-colors]");
  const sizes = modal.querySelector("[data-modal-sizes]");

  if (visual) {
    visual.innerHTML = `<div class="product-object ${product.kind}" style="--accent:${product.accent}" aria-hidden="true"></div>`;
  }
  if (title) title.textContent = product.name;
  if (category) category.textContent = product.category;
  if (description) description.textContent = product.description;
  if (colors) colors.innerHTML = product.colors.map((color) => `<span class="swatch" style="--swatch:${color}"></span>`).join("");
  if (sizes) sizes.innerHTML = product.sizes.map((size) => `<span class="modal-size">${size}</span>`).join("");

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  const modal = document.querySelector("[data-product-modal]");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initFrostForm() {
  const wrapper = document.querySelector("[data-frost-experience]");
  const canvas = document.querySelector("[data-frost-canvas]");
  const form = document.querySelector("[data-contact-form]");
  const success = document.querySelector("[data-form-success]");
  const instruction = document.querySelector("[data-frost-instruction]");
  if (!wrapper || !canvas || !form) return;

  const ctx = canvas.getContext("2d");
  let drawing = false;
  let revealedAmount = 0;

  const drawFrost = () => {
    const rect = wrapper.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "rgba(255,255,255,0.88)");
    gradient.addColorStop(0.52, "rgba(228,226,255,0.82)");
    gradient.addColorStop(1, "rgba(147,142,253,0.56)");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "rgba(255,255,255,0.3)";
    for (let i = 0; i < 180; i += 1) {
      const x = (i * 73) % rect.width;
      const y = (i * 131) % rect.height;
      ctx.beginPath();
      ctx.arc(x, y, (i % 5) + 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(255,255,255,0.36)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 22; i += 1) {
      const y = (i / 22) * rect.height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(rect.width * 0.28, y - 20, rect.width * 0.62, y + 32, rect.width, y - 10);
      ctx.stroke();
    }
  };

  const wipeAt = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";

    const wipe = ctx.createRadialGradient(x, y, 0, x, y, 82);
    wipe.addColorStop(0, "rgba(0,0,0,0.95)");
    wipe.addColorStop(0.65, "rgba(0,0,0,0.58)");
    wipe.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = wipe;
    ctx.beginPath();
    ctx.arc(x, y, 84, 0, Math.PI * 2);
    ctx.fill();

    revealedAmount += 1;
    if (revealedAmount > 2 && instruction) instruction.classList.add("is-hidden");
    if (revealedAmount > 16) {
      canvas.style.pointerEvents = "none";
      canvas.style.opacity = "0.22";
    }
  };

  drawFrost();
  window.addEventListener("resize", drawFrost);

  canvas.addEventListener("pointerdown", (event) => {
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    wipeAt(event.clientX, event.clientY);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!drawing) return;
    wipeAt(event.clientX, event.clientY);
  });

  canvas.addEventListener("pointerup", () => {
    drawing = false;
  });

  canvas.addEventListener("pointercancel", () => {
    drawing = false;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (success) success.hidden = false;
    form.reset();
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}
