// -----------------------------
// NAV ACTIVE LINK
// -----------------------------
function initNavActive() {
  const links = document.querySelectorAll(".nav a");
  const page = window.location.pathname.split("/").pop();

  links.forEach(function (link) {
    if (link.getAttribute("href") === page) {
      link.classList.add("active");
    }
  });
}

// -----------------------------
// BUTTON HOVER ANIMATION
// -----------------------------
function initBtnAnimate() {
  const buttons = document.querySelectorAll(".btn-animate");

  buttons.forEach(function (btn) {
    btn.addEventListener("mouseenter", function () {
      btn.style.transform = "translateY(-3px)";
    });

    btn.addEventListener("mouseleave", function () {
      btn.style.transform = "translateY(0)";
    });
  });
}

// -----------------------------
// CONTACT FORM VALIDATION
// -----------------------------
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.fname.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (name.length < 2) {
      alert("Name must be at least 2 letters");
      return;
    }

    if (!email.includes("@")) {
      alert("Email is invalid");
      return;
    }

    if (message.length < 10) {
      alert("Message too short");
      return;
    }

    alert("Message sent!");
    form.reset();
  });
}

// -----------------------------
// BMI CALCULATOR (SIMPLE)
// -----------------------------
function initBMI() {
  const cards = document.querySelectorAll(".stat");
  let card = null;

  cards.forEach(function (c) {
    const label = c.querySelector(".label");
    if (label && label.textContent.includes("BMI")) {
      card = c;
    }
  });

  if (!card) return;

  const valueEl = card.querySelector(".value");

  valueEl.addEventListener("click", function () {
    const weight = parseFloat(prompt("Enter weight (kg):"));
    const height = parseFloat(prompt("Enter height (cm):")) / 100;

    if (!weight || !height) {
      alert("Invalid input");
      return;
    }

    const bmi = (weight / (height * height)).toFixed(1);
    valueEl.textContent = bmi;
  });
}

// -----------------------------
// WORKOUT FILTER + CARDS
// -----------------------------
function initWorkouts() {
  const container = document.querySelector(".grid-3");
  const badges = document.querySelectorAll(".badge");

  if (!container || badges.length === 0) return;

  const workouts = [
    { title: "Yoga", level: "Beginner", time: "45min" },
    { title: "HIIT", level: "Advanced", time: "30min" },
    { title: "Strength", level: "Intermediate", time: "50min" }
  ];

  function render(list) {
    container.innerHTML = "";

    list.forEach(function (w) {
      const card = document.createElement("div");
      card.className = "workout card";
      card.innerHTML = `
        <h3>${w.title}</h3>
        <p>${w.level} • ${w.time}</p>
        <button class="join-btn">View</button>
      `;
      container.appendChild(card);
    });
  }

  render(workouts);

  badges.forEach(function (badge) {
    badge.addEventListener("click", function () {
      const level = badge.textContent.trim();

      badges.forEach(function (b) {
        b.classList.remove("active");
      });

      badge.classList.add("active");

      if (level === "All Levels") {
        render(workouts);
        return;
      }

      const filtered = workouts.filter(function (w) {
        return w.level.toLowerCase() === level.toLowerCase();
      });

      render(filtered);
    });
  });
}

// -----------------------------
// ASYNC DEMO (NO SHORTCUTS)
// -----------------------------
async function loadTips() {
  const box = document.querySelector(".cta-large");
  if (!box) return;

  box.innerHTML += "<p>Loading health tips...</p>";

  const tips = await new Promise(function (resolve) {
    setTimeout(function () {
      resolve([
        "Drink 3L water daily",
        "Take 10,000 steps",
        "Sleep 7 hours"
      ]);
    }, 800);
  });

  const ul = document.createElement("ul");

  tips.forEach(function (tip) {
    const li = document.createElement("li");
    li.textContent = tip;
    ul.appendChild(li);
  });

  box.appendChild(ul);
}

// -----------------------------
// RUN AFTER PAGE LOAD
// -----------------------------
document.addEventListener("DOMContentLoaded", function () {
  initNavActive();
  initBtnAnimate();
  initContactForm();
  initBMI();
  initWorkouts();
  loadTips();
});
