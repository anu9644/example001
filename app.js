const hero = document.querySelector(".hero-frame");
const crystal = document.querySelector(".crystal-field");
const orbs = Array.from(document.querySelectorAll(".orb"));

if (hero && crystal) {
  hero.addEventListener("mousemove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    crystal.style.transform = `translate(${x * 18}px, ${y * 12}px) scale(1)`;

    orbs.forEach((orb, index) => {
      const factor = (index + 1) * 4;
      orb.style.transform = `translate(${x * factor}px, ${y * factor * -0.6}px)`;
    });
  });

  hero.addEventListener("mouseleave", () => {
    crystal.style.transform = "";
    orbs.forEach((orb) => {
      orb.style.transform = "";
    });
  });
}
