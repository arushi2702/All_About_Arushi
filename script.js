const projects = {
  aletheia: {
    title: "Aletheia",
    summary: "An AI-powered system that detects, explains, and mitigates bias across text and images while improving media trust.",
    metrics: [
      "Improved interpretability by 92% with token-level explanations for sentence and article bias.",
      "Integrated Gemini-powered neutral rewriting to transform biased language into factual alternatives.",
      "Built CNN and YOLO modules with 84% accuracy for deepfake and manipulation detection."
    ],
    stack: ["Python", "FastAPI", "Transformers", "SHAP", "CNNs", "YOLO", "React", "Firebase"]
  },
  "exam-cell": {
    title: "IIITL Exam Cell Management System",
    summary: "A secure and scalable platform for handling exam workflows, student communication, and certificate issuance.",
    metrics: [
      "Implemented OTP and JWT-based authentication for robust access control.",
      "Reduced response time by 23% using automated notifications across email, WhatsApp, and Firebase.",
      "Improved operational efficiency by 60% with an intuitive admin and student dashboard."
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL", "JWT", "iText", "React", "Vite", "Tailwind CSS"]
  },
  empower: {
    title: "emPOWER",
    summary: "A social-impact platform created by an all-women team to improve legal awareness, opportunity access, and health insights.",
    metrics: [
      "Built an AI legal chatbot to make female foeticide laws more accessible and actionable.",
      "Personalized career and scholarship recommendations using the Google Gemini API.",
      "Added a pay comparison tool and menstrual health quiz for equity-focused, individualized guidance."
    ],
    stack: ["Python", "Scikit-learn", "NumPy", "Pandas", "Google API", "Flask", "HTML", "CSS", "JavaScript"]
  }
};

const spotlightTitle = document.getElementById("spotlight-title");
const spotlightSummary = document.getElementById("spotlight-summary");
const spotlightMetrics = document.getElementById("spotlight-metrics");
const spotlightStack = document.getElementById("spotlight-stack");
const revealElements = document.querySelectorAll(".reveal");
const statValues = document.querySelectorAll(".mini-value");
const starCanvas = document.getElementById("starfield");
const projectTiles = document.querySelectorAll(".project-tile");
const tiltCards = document.querySelectorAll(".tilt-card, .project-detail, .contact-panel");

function renderProject(projectKey) {
  const project = projects[projectKey];
  if (!project) return;

  spotlightTitle.textContent = project.title;
  spotlightSummary.textContent = project.summary;
  spotlightMetrics.innerHTML = project.metrics.map((metric) => `<li>${metric}</li>`).join("");
  spotlightStack.innerHTML = project.stack.map((item) => `<span>${item}</span>`).join("");

  projectTiles.forEach((tile) => {
    tile.classList.toggle("active", tile.dataset.project === projectKey);
  });
}

projectTiles.forEach((tile) => {
  const activate = () => renderProject(tile.dataset.project);
  tile.addEventListener("click", activate);
  tile.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateValue(entry.target);
      statObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.45 }
);

statValues.forEach((value) => statObserver.observe(value));

function animateValue(node) {
  const max = Number(node.dataset.target);
  const suffix = node.dataset.suffix || "";
  const startTime = performance.now();
  const duration = 1400;

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    node.textContent = `${Math.floor(max * eased)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      node.textContent = `${max}${suffix}`;
    }
  }

  requestAnimationFrame(update);
}

function setupTiltCards() {
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const rotateX = ((y / bounds.height) - 0.5) * -8;
      const rotateY = ((x / bounds.width) - 0.5) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty("--mx", `${(x / bounds.width) * 100}%`);
      card.style.setProperty("--my", `${(y / bounds.height) * 100}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupStarfield() {
  if (!starCanvas) return;

  const context = starCanvas.getContext("2d");
  const stars = [];
  const starCount = 220;

  function resize() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
  }

  function buildStars() {
    stars.length = 0;
    for (let index = 0; index < starCount; index += 1) {
      stars.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        radius: Math.random() * 1.7,
        alpha: 0.12 + Math.random() * 0.85,
        velocity: 0.08 + Math.random() * 0.16
      });
    }
  }

  function draw() {
    context.clearRect(0, 0, starCanvas.width, starCanvas.height);

    stars.forEach((star) => {
      star.y += star.velocity;
      if (star.y > starCanvas.height) {
        star.y = -4;
        star.x = Math.random() * starCanvas.width;
      }

      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255,255,255,${star.alpha})`;
      context.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  buildStars();
  draw();

  window.addEventListener("resize", () => {
    resize();
    buildStars();
  });
}

function setupThreeHero() {
  const mount = document.getElementById("hero-three");
  if (!mount || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas: mount,
    antialias: true,
    alpha: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(mount.clientWidth, mount.clientHeight, false);

  const group = new THREE.Group();
  scene.add(group);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 1),
    new THREE.MeshPhysicalMaterial({
      color: 0xba8fff,
      emissive: 0x4f2d8e,
      roughness: 0.15,
      metalness: 0.5,
      clearcoat: 1,
      transparent: true,
      opacity: 0.95
    })
  );
  group.add(core);

  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.65, 1),
    new THREE.MeshBasicMaterial({
      color: 0x7f9fff,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    })
  );
  group.add(shell);

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xf3e8ff,
    transparent: true,
    opacity: 0.72
  });

  const rings = [];
  [
    { rotation: [1.2, 0.1, 0.2], scale: 2.25 },
    { rotation: [0.3, 1.4, 0.8], scale: 2.75 },
    { rotation: [0.9, 0.7, 1.6], scale: 3.2 }
  ].forEach((config) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(config.scale, 0.03, 24, 180), ringMaterial.clone());
    ring.rotation.set(...config.rotation);
    group.add(ring);
    rings.push(ring);
  });

  const particleGeometry = new THREE.SphereGeometry(0.04, 10, 10);
  const particleGroup = new THREE.Group();
  for (let i = 0; i < 120; i += 1) {
    const particle = new THREE.Mesh(
      particleGeometry,
      new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xf3e8ff : i % 2 === 0 ? 0xb98cff : 0x7094ff
      })
    );
    const radius = 2.8 + Math.random() * 2.2;
    const angle = Math.random() * Math.PI * 2;
    const spread = (Math.random() - 0.5) * 2.8;
    particle.position.set(Math.cos(angle) * radius, spread, Math.sin(angle) * radius * 0.65);
    particle.userData = { radius, angle, speed: 0.002 + Math.random() * 0.003, y: spread };
    particleGroup.add(particle);
  }
  scene.add(particleGroup);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.64);
  const keyLight = new THREE.PointLight(0xf1ddff, 15, 26);
  const fillLight = new THREE.PointLight(0x6d96ff, 9, 24);
  const backLight = new THREE.PointLight(0xa56eff, 10, 30);
  keyLight.position.set(0, 0, 5);
  fillLight.position.set(-5, 2, 3);
  backLight.position.set(2, -3, -2);

  scene.add(ambientLight, keyLight, fillLight, backLight);

  let pointerX = 0;
  let pointerY = 0;

  mount.addEventListener("pointermove", (event) => {
    const bounds = mount.getBoundingClientRect();
    pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 1.2;
    pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.8;
  });

  mount.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
  });

  function resizeRenderer() {
    const width = mount.clientWidth;
    const height = mount.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function animate() {
    requestAnimationFrame(animate);

    core.rotation.x += 0.006;
    core.rotation.y += 0.008;
    shell.rotation.x -= 0.002;
    shell.rotation.y += 0.003;

    rings.forEach((ring, index) => {
      ring.rotation.z += 0.002 + index * 0.0014;
      ring.rotation.x += 0.0012;
    });

    particleGroup.children.forEach((particle) => {
      particle.userData.angle += particle.userData.speed;
      particle.position.x = Math.cos(particle.userData.angle) * particle.userData.radius;
      particle.position.z = Math.sin(particle.userData.angle) * particle.userData.radius * 0.65;
      particle.position.y = particle.userData.y + Math.sin(particle.userData.angle * 2) * 0.16;
    });

    group.rotation.y += ((pointerX * 0.7) - group.rotation.y) * 0.04;
    group.rotation.x += ((-pointerY * 0.7) - group.rotation.x) * 0.04;
    particleGroup.rotation.y += 0.0018;

    renderer.render(scene, camera);
  }

  resizeRenderer();
  animate();
  window.addEventListener("resize", resizeRenderer);
}

renderProject("aletheia");
setupTiltCards();
setupStarfield();
