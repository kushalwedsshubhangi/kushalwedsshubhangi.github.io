(function () {
  // Wedding: 11 Feb 2027, 8:00 PM, Asia/Kolkata (IST, UTC+5:30)
  var weddingDate = new Date("2027-02-11T20:00:00+05:30").getTime();

  var daysEl = document.getElementById("cd-days");
  var hoursEl = document.getElementById("cd-hours");
  var minsEl = document.getElementById("cd-mins");
  var secsEl = document.getElementById("cd-secs");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    var distance = weddingDate - Date.now();

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      return;
    }

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var secs = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
})();

(function () {
  var track = document.getElementById("gallery-track");
  var dotsWrap = document.getElementById("gallery-dots");
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  if (!track || !items.length) return;

  var dots = items.map(function (_, i) {
    var dot = document.createElement("button");
    dot.setAttribute("aria-label", "Go to photo " + (i + 1));
    dot.addEventListener("click", function () { scrollToIndex(i); });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function setActiveDot(index) {
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === index);
    });
  }

  function scrollToIndex(index) {
    var item = items[index];
    var target = item.offsetLeft - (track.clientWidth - item.clientWidth) / 2;
    var pageY = window.scrollY;
    track.scrollTo({ left: target, behavior: "smooth" });
    if (window.scrollY !== pageY) {
      window.scrollTo({ top: pageY, left: window.scrollX, behavior: "instant" });
    }
  }

  var activeIndex = 0;
  setActiveDot(0);

  var autoScrollTimer = null;
  var isPaused = false;

  function advance() {
    if (isPaused || document.hidden) return;
    activeIndex = (activeIndex + 1) % items.length;
    scrollToIndex(activeIndex);
    setActiveDot(activeIndex);
  }

  function startAutoScroll() {
    if (autoScrollTimer) return;
    autoScrollTimer = setInterval(advance, 3000);
  }
  function stopAutoScroll() {
    clearInterval(autoScrollTimer);
    autoScrollTimer = null;
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) startAutoScroll();
      else stopAutoScroll();
    }, { threshold: 0.4 }).observe(track);
  } else {
    startAutoScroll();
  }

  ["mouseenter", "touchstart", "pointerdown"].forEach(function (evt) {
    track.addEventListener(evt, function () { isPaused = true; }, { passive: true });
  });
  ["mouseleave", "touchend"].forEach(function (evt) {
    track.addEventListener(evt, function () { isPaused = false; }, { passive: true });
  });

  // Keep dots in sync if the user scrolls manually
  var scrollSyncTimeout = null;
  track.addEventListener("scroll", function () {
    clearTimeout(scrollSyncTimeout);
    scrollSyncTimeout = setTimeout(function () {
      var trackCenter = track.scrollLeft + track.clientWidth / 2;
      var closest = 0;
      var closestDist = Infinity;
      items.forEach(function (item, i) {
        var itemCenter = item.offsetLeft + item.clientWidth / 2;
        var dist = Math.abs(itemCenter - trackCenter);
        if (dist < closestDist) { closestDist = dist; closest = i; }
      });
      activeIndex = closest;
      setActiveDot(closest);
    }, 120);
  }, { passive: true });

  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCount = document.getElementById("lightbox-count");
  var closeBtn = document.getElementById("lightbox-close");
  var prevBtn = document.getElementById("lightbox-prev");
  var nextBtn = document.getElementById("lightbox-next");

  var current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    var full = items[current].getAttribute("data-full");
    lightboxImg.classList.remove("is-visible");
    var img = new Image();
    img.onload = function () {
      lightboxImg.src = full;
      lightboxImg.alt = items[current].querySelector("img").alt;
      requestAnimationFrame(function () {
        lightboxImg.classList.add("is-visible");
      });
    };
    img.src = full;
    lightboxCount.textContent = (current + 1) + " / " + items.length;
  }

  function open(index) {
    show(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    isPaused = true;
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    isPaused = false;
  }

  items.forEach(function (item, index) {
    item.addEventListener("click", function () { open(index); });
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () { show(current - 1); });
  nextBtn.addEventListener("click", function () { show(current + 1); });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // Basic swipe support on touch devices
  var touchStartX = null;
  lightbox.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", function (e) {
    if (touchStartX === null) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      show(dx > 0 ? current - 1 : current + 1);
    }
    touchStartX = null;
  }, { passive: true });
})();
