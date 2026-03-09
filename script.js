let ribbonCut = false;

function cutRibbon() {
  if (ribbonCut) return;
  ribbonCut = true;

  // Play music
  document.getElementById("music").play();

  // Hide ribbon page, show heart page
  document.getElementById("ribbonPage").style.display = "none";
  document.getElementById("heartPage").style.display = "flex";
  document.getElementById("heartPage").scrollIntoView({ behavior: "smooth" });

  // Heart animation
  setTimeout(() => {
    document.querySelector(".heartArea").classList.add("moveTop");
  }, 4500);

  // Blink names
  setTimeout(() => {
    document.getElementById("boy").classList.add("blink");
    document.getElementById("girl").classList.add("blink");
    createSparkles();
  }, 3000);

  setTimeout(startAutoScroll, 5000);
}

/* Auto scroll */
function startAutoScroll() {
  const scrollSpeed = 0.5; // pixels per frame
  function scrollStep() {
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    if (window.scrollY < maxScroll) {
      window.scrollBy(0, scrollSpeed);
      requestAnimationFrame(scrollStep);
    }
  }
  requestAnimationFrame(scrollStep);
}

/* Countdown */
const weddingDate = new Date("March 16 2026 10:30:00").getTime();
function updateCountdown() {
  const now = new Date().getTime();
  const gap = weddingDate - now;

  const d = Math.floor(gap / (1000 * 60 * 60 * 24));
  const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = d;
  document.getElementById("hours").innerText = h;
  document.getElementById("minutes").innerText = m;
  document.getElementById("seconds").innerText = s;
}
setInterval(updateCountdown, 1000);

/* Rose Petals */
function createPetal() {
  let petal = document.createElement("img");
  petal.src = "petal.png";
  petal.classList.add("petal");
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.width = 15 + Math.random() * 20 + "px";
  petal.style.animationDuration = 4 + Math.random() * 5 + "s";
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 9000);
}
setInterval(createPetal, 200);

/* Sparkles behind heart names */
function createSparkles() {
  const container = document.getElementById("sparkles");
  for (let i = 0; i < 30; i++) {
    const s = document.createElement("div");
    s.classList.add("sparkle");
    s.style.setProperty("--x", Math.random() * 200 - 100 + "px");
    s.style.setProperty("--y", Math.random() * 200 - 100 + "px");
    s.style.top = Math.random() * 100 + "%";
    s.style.left = Math.random() * 100 + "%";
    s.style.width = 3 + Math.random() * 5 + "px";
    s.style.height = 3 + Math.random() * 5 + "px";
    container.appendChild(s);
    setTimeout(() => s.remove(), 2000);
  }
  // Repeat sparkle
  setInterval(() => {
    for (let i = 0; i < 10; i++) {
      const s = document.createElement("div");
      s.classList.add("sparkle");
      s.style.setProperty("--x", Math.random() * 200 - 100 + "px");
      s.style.setProperty("--y", Math.random() * 200 - 100 + "px");
      s.style.top = Math.random() * 100 + "%";
      s.style.left = Math.random() * 100 + "%";
      s.style.width = 3 + Math.random() * 5 + "px";
      s.style.height = 3 + Math.random() * 5 + "px";
      container.appendChild(s);
      setTimeout(() => s.remove(), 2000);
    }
  }, 300);

  // Trigger blinking names and sparkles after ribbon cut
  function showHeartPage() {
    const heartPage = document.getElementById("heartPage");
    heartPage.style.display = "flex";
    heartPage.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
      document.querySelector(".heartArea").classList.add("moveTop");
    }, 4500);

    // Blink names
    setTimeout(() => {
      document.getElementById("boy").classList.add("blink");
      document.getElementById("girl").classList.add("blink");
      createSparkles();
    }, 3000);
  }

  /* Sparkles around names */
  function createSparkles() {
    const container = document.getElementById("sparkles");
    for (let i = 0; i < 30; i++) {
      const s = document.createElement("div");
      s.classList.add("sparkle");
      s.style.setProperty("--x", Math.random() * 200 - 100 + "px");
      s.style.setProperty("--y", Math.random() * 200 - 100 + "px");
      s.style.top = 50 + Math.random() * 40 - 20 + "%";
      s.style.left = 50 + Math.random() * 40 - 20 + "%";
      s.style.width = 3 + Math.random() * 5 + "px";
      s.style.height = 3 + Math.random() * 5 + "px";
      container.appendChild(s);
      setTimeout(() => s.remove(), 2000);
    }
    setInterval(() => {
      for (let i = 0; i < 10; i++) {
        const s = document.createElement("div");
        s.classList.add("sparkle");
        s.style.setProperty("--x", Math.random() * 200 - 100 + "px");
        s.style.setProperty("--y", Math.random() * 200 - 100 + "px");
        s.style.top = 50 + Math.random() * 40 - 20 + "%";
        s.style.left = 50 + Math.random() * 40 - 20 + "%";
        s.style.width = 3 + Math.random() * 5 + "px";
        s.style.height = 3 + Math.random() * 5 + "px";
        container.appendChild(s);
        setTimeout(() => s.remove(), 2000);
      }
    }, 300);
  }
  function createSparkles() {
    const container = document.getElementById("sparkles");
    const maxSparkles = window.innerWidth < 768 ? 10 : 30; // fewer sparkles on mobile
    for (let i = 0; i < maxSparkles; i++) {
      const s = document.createElement("div");
      s.classList.add("sparkle");
      s.style.top = 50 + Math.random() * 40 - 20 + "%";
      s.style.left = 50 + Math.random() * 40 - 20 + "%";
      s.style.width = 3 + Math.random() * 5 + "px";
      s.style.height = 3 + Math.random() * 5 + "px";
      container.appendChild(s);
      setTimeout(() => s.remove(), 2000);
    }
  }
}
