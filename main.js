/**
 * Sameesh Gangolli — Personal Portfolio
 * Architectural JavaScript:
 * - Interactive 3D WebGL Visualization (Three.js with Realtime Controls)
 * - Interactive Repository Tree Inspector
 * - 3D Card Tilt & Dynamic Specular Sheen
 * - Scalable Project Model, Navigation & Clipboard Utilities
 */

import * as THREE from 'three';

// -----------------------------------------------------------------------------
// 1. Scalable Projects Data Model
// -----------------------------------------------------------------------------
/**
 * @typedef {Object} ProjectItem
 * @property {string} id
 * @property {string} title
 * @property {string[]} tags
 * @property {'In Progress' | 'Completed' | 'Exploration'} status
 * @property {string} synopsis
 * @property {string[]} goals
 * @property {string | null} [repoUrl]
 * @property {string | null} [demoUrl]
 * @property {string} statusNote
 */

/** @type {ProjectItem[]} */
export const projectsData = [
  {
    id: 'ai-repository-analyzer',
    title: 'AI Repository Analyzer',
    tags: ['EXPLORATION', 'RESEARCH', 'REPOSITORY ANALYSIS'],
    status: 'In Progress',
    synopsis:
      'The AI Repository Analyzer is an ongoing project exploring how artificial intelligence can help developers analyze software repositories and understand codebases more easily. The project focuses on exploring repository structures, understanding code, and investigating how AI-powered tools can assist developers in navigating and analyzing software projects.',
    goals: [
      'Apply programming knowledge to practical problems.',
      'Improve logical thinking and problem-solving.',
      'Gain hands-on software development experience.',
      'Explore AI-powered development tools and technologies.',
      'Build useful and efficient digital solutions.',
      'Document progress and showcase the development journey.',
    ],
    repoUrl: null,
    demoUrl: null,
    statusNote:
      'Repository & demo links will be published once public milestones are reached. Ongoing work tracked on GitHub Profile.',
  },
  {
    id: 'campus-lost-and-found',
    title: 'Campus Lost and Found Project',
    tags: ['CAMPUS UTILITY', 'WEB DEVELOPMENT', 'PROBLEM-SOLVING'],
    status: 'In Progress',
    synopsis:
      'The Campus Lost and Found Project is an ongoing initiative designed to help students report, find, and recover lost belongings on campus. By centralizing lost and found reports in a simple, structured space, the project aims to make it easier for students to reconnect with misplaced items across campus.',
    goals: [
      'Help students report lost and found belongings easily on campus.',
      'Make it simpler to search for and recover misplaced items.',
      'Design a clear, user-friendly layout focused on practical everyday use.',
      'Apply programming and web development fundamentals to a real student need.',
      'Strengthen problem-solving, planning, and structured thinking.',
      'Document progress honestly as the project moves through development.',
    ],
    repoUrl: null,
    demoUrl: null,
    statusNote:
      'Currently under development. Updates and public links will be shared on GitHub Profile as milestones are reached.',
  },
];

// -----------------------------------------------------------------------------
// 2. Interactive 3D WebGL Visualization (Three.js with Runtime Controls)
// -----------------------------------------------------------------------------
function initHero3D() {
  const canvas = document.getElementById('webgl-canvas');
  const stage = document.getElementById('hero-3d-stage');
  const wrapper = canvas?.parentElement;

  if (!canvas || !wrapper) return;

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scene & Camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    45,
    wrapper.clientWidth / wrapper.clientHeight,
    0.1,
    100
  );
  camera.position.z = 7.5;

  // Renderer with High Dynamic Pixel Ratio
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Main 3D Composition Group
  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  // 1. Inner Geometric Core (Algorithmic Logic & Graphic Geometry)
  const innerGeo = new THREE.IcosahedronGeometry(1.5, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x6366f1,
    wireframe: true,
    roughness: 0.2,
    metalness: 0.85,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  masterGroup.add(innerMesh);

  // 2. Outer Repository Node Network (AST Structure / Connected Modules)
  const outerGeo = new THREE.IcosahedronGeometry(2.35, 1);
  const wireGeo = new THREE.WireframeGeometry(outerGeo);
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.35,
  });
  const wireLines = new THREE.LineSegments(wireGeo, lineMat);
  masterGroup.add(wireLines);

  // Vertices / Glowing Nodes
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', outerGeo.attributes.position);

  const nodeMat = new THREE.PointsMaterial({
    color: 0x22d3ee,
    size: 0.14,
    transparent: true,
    opacity: 0.9,
  });
  const nodePoints = new THREE.Points(nodeGeo, nodeMat);
  masterGroup.add(nodePoints);

  // 3. Orbital Data Rings
  const ringGeo = new THREE.TorusGeometry(3.0, 0.018, 16, 100);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x818cf8,
    transparent: true,
    opacity: 0.28,
  });
  const ring1 = new THREE.Mesh(ringGeo, ringMat);
  ring1.rotation.x = Math.PI / 3;
  masterGroup.add(ring1);

  const ring2 = new THREE.Mesh(ringGeo, ringMat);
  ring2.rotation.y = Math.PI / 4;
  ring2.rotation.x = -Math.PI / 5;
  masterGroup.add(ring2);

  // 4. Subtle Ambient Particle Cloud
  const particleCount = 80;
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    pPositions[i] = (Math.random() - 0.5) * 8.5;
    pPositions[i + 1] = (Math.random() - 0.5) * 8.5;
    pPositions[i + 2] = (Math.random() - 0.5) * 8.5;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xfbbf24,
    size: 0.055,
    transparent: true,
    opacity: 0.65,
  });
  const particleField = new THREE.Points(particleGeo, particleMat);
  scene.add(particleField);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x06b6d4, 4.5, 20);
  pointLight1.position.set(5, 5, 5);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x8b5cf6, 3.5, 20);
  pointLight2.position.set(-5, -4, 3);
  scene.add(pointLight2);

  // Mouse Orbit & Drag Controls
  let targetRotationX = 0;
  let targetRotationY = 0;
  let isDragging = false;
  let previousMouseX = 0;
  let previousMouseY = 0;

  const onPointerMove = (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

    if (isDragging) {
      const deltaX = e.clientX - previousMouseX;
      const deltaY = e.clientY - previousMouseY;
      targetRotationY += deltaX * 0.01;
      targetRotationX += deltaY * 0.01;
      previousMouseX = e.clientX;
      previousMouseY = e.clientY;
    } else {
      targetRotationY = x * 0.6;
      targetRotationX = y * 0.4;
    }
  };

  const onPointerDown = (e) => {
    isDragging = true;
    previousMouseX = e.clientX;
    previousMouseY = e.clientY;
  };

  const onPointerUp = () => {
    isDragging = false;
  };

  wrapper.addEventListener('pointermove', onPointerMove, { passive: true });
  wrapper.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);

  // 3D Runtime Buttons
  const toggleBtn = document.getElementById('btn-toggle-wire');
  if (toggleBtn) {
    let wireState = true;
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      wireState = !wireState;
      innerMat.wireframe = wireState;
      wireLines.visible = wireState;
      toggleBtn.querySelector('span').textContent = wireState ? 'Toggle Lattice' : 'Solid Mode';
    });
  }

  const resetBtn = document.getElementById('btn-reset-3d');
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      targetRotationX = 0;
      targetRotationY = 0;
      masterGroup.rotation.x = 0;
      masterGroup.rotation.y = 0;
    });
  }

  // Window Resize Handler
  const handleResize = () => {
    if (!wrapper) return;
    const width = wrapper.clientWidth;
    const height = wrapper.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  };
  window.addEventListener('resize', handleResize, { passive: true });

  // Animation Loop with In-Viewport Optimization
  let isVisible = true;
  let animationFrameId = null;

  if (stage && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animationFrameId) {
        animate();
      }
    });
    observer.observe(stage);
  }

  function animate() {
    if (!isVisible) {
      animationFrameId = null;
      return;
    }

    animationFrameId = requestAnimationFrame(animate);

    if (!isReducedMotion) {
      // Natural ambient rotation
      masterGroup.rotation.y += 0.003;
      innerMesh.rotation.x -= 0.004;
      innerMesh.rotation.y += 0.005;
      ring1.rotation.z += 0.002;
      ring2.rotation.z -= 0.002;
      particleField.rotation.y += 0.0006;

      // Smooth damping interpolation toward target mouse rotation
      masterGroup.rotation.y += (targetRotationY - masterGroup.rotation.y) * 0.05;
      masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x) * 0.05;
    }

    renderer.render(scene, camera);
  }

  animate();
}

// -----------------------------------------------------------------------------
// 3. Interactive Repository Tree Inspector
// -----------------------------------------------------------------------------
function initRepoInspector() {
  const treeLines = document.querySelectorAll('.tree-line[data-node]');
  const nameEl = document.getElementById('inspect-name');
  const roleEl = document.getElementById('inspect-role');
  const descEl = document.getElementById('inspect-desc');

  if (!treeLines.length || !nameEl || !roleEl || !descEl) return;

  const nodeData = {
    root: {
      name: 'repository/ (Project Root)',
      role: 'Top-level repository boundary & workspace structure',
      desc: 'Encompasses all source modules, configuration headers, and architectural documentation for codebase analysis.',
    },
    src: {
      name: 'src/ (Core Source Modules)',
      role: 'Directory traversal & source code organization',
      desc: 'Focuses on exploring repository structures and understanding relationships between files.',
    },
    ast: {
      name: 'ast_walker.c (AST Syntax Traversal)',
      role: 'Syntax tree parsing & code structure mapping',
      desc: 'Explores how abstract syntax trees allow developers and AI models to inspect code hierarchies safely.',
    },
    tokens: {
      name: 'token_stream.h (Semantic Indexer)',
      role: 'Lexical breakdown & semantic indexing',
      desc: 'Analyzes keywords, identifiers, and symbols across the codebase for fast search and navigation.',
    },
    analysis: {
      name: 'analysis/ (Reasoning Logic)',
      role: 'Code understanding & analytical pipeline',
      desc: 'Investigates how AI-powered tools assist developers in comprehending logic patterns and code intent.',
    },
    matcher: {
      name: 'pattern_matcher (AI Assistance Model)',
      role: 'Assisted codebase intelligence & pattern recognition',
      desc: 'Helps developers navigate large software projects by matching architectural patterns and discovering dependencies.',
    },
  };

  treeLines.forEach((line) => {
    line.addEventListener('click', () => {
      const key = line.getAttribute('data-node');
      if (!key || !nodeData[key]) return;

      treeLines.forEach((l) => l.classList.remove('active'));
      line.classList.add('active');

      const data = nodeData[key];
      nameEl.textContent = data.name;
      roleEl.textContent = data.role;
      descEl.textContent = data.desc;
    });
  });
}

// -----------------------------------------------------------------------------
// 4. 3D Card Tilt & Specular Sheen Physics
// -----------------------------------------------------------------------------
function init3DCardTilt() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || isReduced) return;

  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const tiltX = (x - centerX) / centerX;
      const tiltY = (y - centerY) / centerY;

      // Subtle, realistic 3D perspective tilt
      const rotX = -tiltY * 5;
      const rotY = tiltX * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;

      // Specular highlight coordinate variables
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

// -----------------------------------------------------------------------------
// 5. DOM & UI Controller
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // A. Set Dynamic Current Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  // B. Scroll Progress Bar & Header State
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('header');

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (header) {
      if (scrollTop > 24) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // C. Active Section Navigation Spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 100;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // D. Mobile Navigation Drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileBtn && mobileNav) {
    const toggleMenu = () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', isOpen.toString());
    };

    mobileBtn.addEventListener('click', toggleMenu);

    mobileNav.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !mobileBtn.contains(e.target)
      ) {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // E. Copy to Clipboard Interaction
  const copyButtons = document.querySelectorAll('.copy-url-btn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');

    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = btn.textContent || 'Copy Link';
        btn.textContent = 'Copied!';
        showToast(`Copied URL: ${textToCopy}`);
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      } catch {
        const input = document.createElement('input');
        input.value = textToCopy;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast(`Copied URL: ${textToCopy}`);
      }
    });
  });

  // F. Viewport Reveal
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');

  if (!isReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Initialize Interactive Systems
  initHero3D();
  initRepoInspector();
  init3DCardTilt();
});
