export async function initParticles() {
  const el = document.getElementById("bg-particles");
  if (!el) return;
  if (!window.tsParticles?.load) return;

  try {
    await window.tsParticles.load({
      id: "bg-particles",
      options: {
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        fullScreen: { enable: false },
        detectRetina: true,
        particles: {
          number: { value: 88, density: { enable: true, area: 900 } },
          color: { value: ["#a855f7", "#7c3aed", "#ec4899"] },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.12, max: 0.60 },
            animation: { enable: true, speed: 0.6, sync: false, startValue: "random" },
          },
          size: { value: { min: 1, max: 2.8 } },
          move: {
            enable: true,
            speed: 0.65,
            direction: "none",
            outModes: { default: "out" },
          },
          links: {
            enable: true,
            color: "#a855f7",
            distance: 165,
            opacity: 0.36,
            width: 1.2,
          },
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: { enable: true, mode: "grab" },
            onClick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            grab: { distance: 210, links: { opacity: 0.55 } },
            push: { quantity: 3 },
          },
        },
      },
    });
  } catch {
    // If CDN fails, the rest of the site still works.
  }
}

