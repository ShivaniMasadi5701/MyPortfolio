document.getElementById("year").textContent = String(new Date().getFullYear());

const revealTargets = document.querySelectorAll(
  ".section-head, .summary-text, .skill-list, .experience, .project, .github-list, .education, .contact-list"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealTargets.forEach((el) => observer.observe(el));
