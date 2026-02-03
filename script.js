// Portfolio Website JavaScript

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all functions
  initializeLoadingScreen();
  initMobileMenu();
  initThemeToggle();
  initTypewriter();
  initResumeTabs();
  initPortfolioFilter();
  initTestimonialsSlider();
  initContactForm();
  initNewsletterForm();
  initBackToTop();
  initProjectModals();
  updateCurrentYear();
  initHeaderScroll();
  initScrollAnimations();
  animateSkillBars();
});

// Loading Screen
function initializeLoadingScreen() {
  const loadingScreen = document.querySelector(".loading-screen");
  setTimeout(() => {
    loadingScreen.classList.add("hidden");
  }, 1000);
}

// Mobile Menu Toggle
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      mobileMenuBtn.innerHTML = navLinks.classList.contains("active")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';

        // Update active nav link
        document.querySelectorAll(".nav-links a").forEach((item) => {
          item.classList.remove("active");
        });
        link.classList.add("active");
      });
    });
  }
}

// Theme Toggle
function initThemeToggle() {
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  if (!themeToggle) return;

  // Check for saved theme preference
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-theme");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      localStorage.setItem("theme", "dark");
    } else {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      localStorage.setItem("theme", "light");
    }
  });
}

// Typewriter Effect
function initTypewriter() {
  const typewriterElement = document.getElementById("typewriter");
  if (!typewriterElement) return;

  const professions = [
    "UI/UX Designer",
    "Frontend Developer",
    "Creative Designer",
    "Brand Strategist",
  ];
  let professionIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeWriter() {
    const currentProfession = professions[professionIndex];

    if (isDeleting) {
      // Deleting characters
      typewriterElement.textContent = currentProfession.substring(
        0,
        charIndex - 1,
      );
      charIndex--;
      typingSpeed = 50;
    } else {
      // Adding characters
      typewriterElement.textContent = currentProfession.substring(
        0,
        charIndex + 1,
      );
      charIndex++;
      typingSpeed = 100;
    }

    // If word is complete
    if (!isDeleting && charIndex === currentProfession.length) {
      // Pause at the end
      isDeleting = true;
      typingSpeed = 1500;
      setTimeout(typeWriter, typingSpeed);
      return;
    }

    // If word is deleted
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      professionIndex = (professionIndex + 1) % professions.length;
      typingSpeed = 500;
      setTimeout(typeWriter, typingSpeed);
      return;
    }

    // Continue typing/deleting
    setTimeout(typeWriter, typingSpeed);
  }

  // Start typewriter effect
  setTimeout(typeWriter, 1000);
}

// Resume Tabs
function initResumeTabs() {
  const tabs = document.querySelectorAll(".resume-tab");
  const tabContents = document.querySelectorAll(".tab-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabId = tab.getAttribute("data-tab");

      // Update active tab
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      // Show corresponding content
      tabContents.forEach((content) => {
        content.classList.remove("active");
        if (content.id === `${tabId}-tab`) {
          content.classList.add("active");
        }
      });
    });
  });
}

// Portfolio Filtering
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      // Show/hide portfolio items with animation
      portfolioItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
          }, 100);
        } else {
          item.style.opacity = "0";
          item.style.transform = "translateY(20px)";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

// Testimonials Slider
function initTestimonialsSlider() {
  const testimonialCards = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".slider-prev");
  const nextBtn = document.querySelector(".slider-next");
  let currentIndex = 0;

  function showTestimonial(index) {
    // Hide all testimonials
    testimonialCards.forEach((card) => card.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    // Show current testimonial
    testimonialCards[index].classList.add("active");
    dots[index].classList.add("active");
    currentIndex = index;
  }

  function nextTestimonial() {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= testimonialCards.length) nextIndex = 0;
    showTestimonial(nextIndex);
  }

  function prevTestimonial() {
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = testimonialCards.length - 1;
    showTestimonial(prevIndex);
  }

  // Auto-rotate testimonials
  let slideInterval = setInterval(nextTestimonial, 5000);

  // Event listeners
  if (nextBtn)
    nextBtn.addEventListener("click", () => {
      nextTestimonial();
      clearInterval(slideInterval);
      slideInterval = setInterval(nextTestimonial, 5000);
    });

  if (prevBtn)
    prevBtn.addEventListener("click", () => {
      prevTestimonial();
      clearInterval(slideInterval);
      slideInterval = setInterval(nextTestimonial, 5000);
    });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showTestimonial(index);
      clearInterval(slideInterval);
      slideInterval = setInterval(nextTestimonial, 5000);
    });
  });
}

// Contact Form Submission
function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");
  const successClose = document.getElementById("successClose");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      // Get form values
      const formData = {
        name: this.querySelector("#name").value.trim(),
        email: this.querySelector("#email").value.trim(),
        subject: this.querySelector("#subject").value.trim(),
        message: this.querySelector("#message").value.trim(),
      };

      // Simple validation
      if (
        !formData.name ||
        !formData.email ||
        !formData.subject ||
        !formData.message
      ) {
        showNotification("Please fill in all fields.", "error");
        return;
      }

      // Email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        showNotification("Please enter a valid email address.", "error");
        return;
      }

      // Show loading state
      const submitButton = this.querySelector('button[type="submit"]');
      const originalText = submitButton.innerHTML;
      submitButton.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitButton.disabled = true;

      try {
        const res = await fetch("http://localhost:5000/send-message", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const result = await res.json();

        if (result.success) {
          successMessage.classList.add("active");
          contactForm.reset();
          showNotification("Message sent successfully!", "success");
        } else {
          showNotification("Error: " + (result.msg || "Failed to send message"), "error");
        }
      } catch (error) {
        showNotification("Error sending message. Please try again.", "error");
      } finally {
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
      }
    });
  }

  // Close success message
  if (successClose) {
    successClose.addEventListener("click", () => {
      successMessage.classList.remove("active");
    });
  }
}

// Newsletter Form
function initNewsletterForm() {
  const newsletterForm = document.getElementById("newsletterForm");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = this.querySelector('input[type="email"]').value;

      if (!email) {
        showNotification("Please enter your email address.", "error");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showNotification("Please enter a valid email address.", "error");
        return;
      }

      // Simulate subscription
      this.querySelector("button").innerHTML =
        '<i class="fas fa-spinner fa-spin"></i>';

      setTimeout(() => {
        showNotification("Successfully subscribed to newsletter!", "success");
        this.reset();
        this.querySelector("button").innerHTML =
          '<i class="fas fa-paper-plane"></i>';
      }, 1000);
    });
  }
}

// Show Notification
function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.innerHTML = `
        <i class="fas fa-${type === "success" ? "check-circle" : "exclamation-circle"}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === "success" ? "var(--success-color)" : "var(--error-color)"};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1002;
        transform: translateX(150%);
        transition: transform 0.3s ease;
    `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 10);

  // Close button
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(150%)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (document.body.contains(notification)) {
      notification.style.transform = "translateX(150%)";
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }
  }, 5000);
}

// Back to Top Button
function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Project Modals
function initProjectModals() {
  const viewProjectBtns = document.querySelectorAll(".view-project");
  const projectModal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalBody = document.getElementById("modalBody");

  // Project data
  const projects = {
    1: {
      title: "Modern E-commerce Platform",
      category: "Web Design & Development",
      description:
        "Complete redesign and development of an e-commerce platform with focus on user experience and conversion optimization. The project involved creating a seamless shopping experience with intuitive navigation, fast checkout process, and responsive design.",
      features: [
        "Responsive design for all devices",
        "User-friendly product browsing and filtering",
        "Secure checkout process with multiple payment options",
        "Admin dashboard for inventory management",
        "Integration with shipping and tax calculators",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Stripe API", "AWS"],
      client: "Fashion Retail Brand",
      year: "2023",
      link: "#",
    },
    2: {
      title: "Fitness & Wellness App",
      category: "Mobile App Design",
      description:
        "Mobile application for tracking workouts, nutrition, and health metrics with social features. The app helps users achieve their fitness goals through personalized plans, progress tracking, and community support.",
      features: [
        "Personalized workout plans",
        "Nutrition tracking with barcode scanner",
        "Progress visualization with charts",
        "Social features for motivation",
        "Integration with wearables (Apple Watch, Fitbit)",
      ],
      technologies: ["React Native", "Firebase", "Redux", "Chart.js"],
      client: "HealthTech Startup",
      year: "2022",
      link: "#",
    },
    3: {
      title: "Tech Startup Brand Identity",
      category: "Branding & Visual Identity",
      description:
        "Complete brand identity for a tech startup including logo, color palette, typography, and brand guidelines. The identity reflects the company's innovative approach and technical expertise while remaining accessible to a broad audience.",
      features: [
        "Logo design with multiple variations",
        "Comprehensive brand guidelines",
        "Color palette and typography system",
        "Marketing collateral design",
        "Social media templates",
      ],
      technologies: ["Adobe Illustrator", "Photoshop", "InDesign"],
      client: "AI Technology Startup",
      year: "2023",
      link: "#",
    },
  };

  viewProjectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectId = btn.getAttribute("data-project");
      const project = projects[projectId];

      if (project) {
        modalBody.innerHTML = `
                    <div class="project-modal-content">
                        <h2>${project.title}</h2>
                        <p class="project-category">${project.category}</p>
                        
                        <div class="project-image">
                            <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="${project.title}">
                        </div>
                        
                        <div class="project-details">
                            <div class="project-description">
                                <h3>Project Overview</h3>
                                <p>${project.description}</p>
                            </div>
                            
                            <div class="project-features">
                                <h3>Key Features</h3>
                                <ul>
                                    ${project.features.map((feature) => `<li><i class="fas fa-check"></i> ${feature}</li>`).join("")}
                                </ul>
                            </div>
                            
                            <div class="project-info">
                                <div class="info-item">
                                    <h4>Technologies Used</h4>
                                    <div class="tech-tags">
                                        ${project.technologies.map((tech) => `<span>${tech}</span>`).join("")}
                                    </div>
                                </div>
                                
                                <div class="info-item">
                                    <h4>Client</h4>
                                    <p>${project.client}</p>
                                </div>
                                
                                <div class="info-item">
                                    <h4>Year</h4>
                                    <p>${project.year}</p>
                                </div>
                            </div>
                            
                            <div class="project-actions">
                                <a href="${project.link}" class="btn btn-primary" target="_blank">
                                    <i class="fas fa-external-link-alt"></i> View Live Project
                                </a>
                                <button class="btn btn-outline" id="closeModalBtn">
                                    <i class="fas fa-times"></i> Close
                                </button>
                            </div>
                        </div>
                    </div>
                `;

        projectModal.classList.add("active");

        // Add styles for modal content
        const style = document.createElement("style");
        style.textContent = `
                    .project-modal-content {
                        color: var(--dark-color);
                    }
                    
                    .dark-theme .project-modal-content {
                        color: var(--white);
                    }
                    
                    .project-modal-content h2 {
                        font-size: 2rem;
                        margin-bottom: 10px;
                    }
                    
                    .project-category {
                        color: var(--primary-color);
                        font-weight: 600;
                        margin-bottom: 30px;
                        font-size: 1.1rem;
                    }
                    
                    .project-image {
                        margin-bottom: 30px;
                        border-radius: 12px;
                        overflow: hidden;
                    }
                    
                    .project-image img {
                        width: 100%;
                        height: auto;
                        display: block;
                    }
                    
                    .project-details h3 {
                        font-size: 1.5rem;
                        margin-bottom: 15px;
                        margin-top: 30px;
                    }
                    
                    .project-features ul {
                        padding-left: 20px;
                    }
                    
                    .project-features li {
                        margin-bottom: 10px;
                        display: flex;
                        align-items: flex-start;
                        gap: 10px;
                    }
                    
                    .project-features i {
                        color: var(--primary-color);
                        margin-top: 3px;
                    }
                    
                    .project-info {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                        gap: 30px;
                        margin: 30px 0;
                        padding: 30px;
                        background-color: var(--gray-light);
                        border-radius: 12px;
                    }
                    
                    .dark-theme .project-info {
                        background-color: rgba(255, 255, 255, 0.05);
                    }
                    
                    .tech-tags {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 10px;
                        margin-top: 10px;
                    }
                    
                    .tech-tags span {
                        background-color: rgba(108, 99, 255, 0.1);
                        color: var(--primary-color);
                        padding: 5px 15px;
                        border-radius: 50px;
                        font-size: 0.9rem;
                        font-weight: 500;
                    }
                    
                    .project-actions {
                        display: flex;
                        gap: 15px;
                        margin-top: 40px;
                    }
                    
                    @media (max-width: 768px) {
                        .project-actions {
                            flex-direction: column;
                        }
                    }
                `;

        modalBody.appendChild(style);

        // Close modal button inside modal
        const closeModalBtn = document.getElementById("closeModalBtn");
        if (closeModalBtn) {
          closeModalBtn.addEventListener("click", () => {
            projectModal.classList.remove("active");
          });
        }
      }
    });
  });

  // Close modal with X button
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      projectModal.classList.remove("active");
    });
  }

  // Close modal when clicking outside content
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) {
      projectModal.classList.remove("active");
    }
  });
}

// Update Current Year
function updateCurrentYear() {
  const currentYearElement = document.getElementById("currentYear");
  if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
  }
}

// Header Scroll Effect
function initHeaderScroll() {
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.style.padding = "10px 0";
      header.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)";
    } else {
      header.style.padding = "15px 0";
      header.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.05)";
    }
  });
}

// Animate Skill Bars
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".progress-bar");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute("data-width");
          entry.target.style.width = width + "%";
        }
      });
    },
    { threshold: 0.5 },
  );

  skillBars.forEach((bar) => observer.observe(bar));
}

// Scroll Animations
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    ".timeline-item, .service-card, .portfolio-item, .education-card, .cert-card, .skill-category",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");
        }
      });
    },
    { threshold: 0.1 },
  );

  animatedElements.forEach((el) => observer.observe(el));
}

// Resume Download
document.addEventListener("DOMContentLoaded", function () {
  const downloadResumeBtn = document.getElementById("downloadResumeBtn");
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      showNotification("Resume download started!", "success");

      // In a real application, this would trigger an actual file download
      // For demo purposes, we'll just show a notification
      setTimeout(() => {
        showNotification("Resume downloaded successfully!", "success");
      }, 1000);
    });
  }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    if (href === "#") return;

    const targetElement = document.querySelector(href);
    if (targetElement) {
      e.preventDefault();

      // Update active nav link
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.classList.remove("active");
      });
      this.classList.add("active");

      // Scroll to target
      const headerHeight = document.querySelector("header").offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Form Input Focus Effects
document
  .querySelectorAll(
    ".form-group input, .form-group textarea, .form-group select",
  )
  .forEach((input) => {
    input.addEventListener("focus", function () {
      this.parentElement.classList.add("focused");
    });

    input.addEventListener("blur", function () {
      if (!this.value) {
        this.parentElement.classList.remove("focused");
      }
    });
  });
