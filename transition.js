/* transition.js */
/* Handles:
   - page fade-out on link click (.nav-page)
   - loader hide on load
   - mouse parallax on hero layers
   - 3D tilt effect on .tilt elements
*/

(function() {
  // PAGE TRANSITION (same as before)
  document.querySelectorAll(".nav-page").forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const target = this.href;
      document.body.classList.add("fade-out");
      setTimeout(() => { window.location.href = target; }, 300);
    });
  });

  // LOADER: if #loader exists, hide it after content ready
  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.style.transition = "opacity .6s ease, visibility .6s";
      loader.style.opacity = "0";
      setTimeout(() => { loader.style.display = "none"; }, 700);
    }
  });

  // PARALLAX: subtle movement on mousemove + slight on scroll
  const hero = document.querySelector(".hero");
  if (hero) {
    const layers = hero.querySelectorAll(".parallax-layer");
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      layers.forEach((layer, i) => {
        const depth = (i+1) * 6; // tweak depth
        const tx = -dx * depth;
        const ty = -dy * depth;
        layer.style.transform = `translate3d(calc(-50% + ${tx}px), calc(-50% + ${ty}px), 0)`;
      });
    });

    // scroll parallax (subtle)
    window.addEventListener("scroll", () => {
      const s = window.scrollY;
      layers.forEach((layer, i) => {
        const move = s * (0.03 + i*0.01);
        layer.style.transform = `translate3d(calc(-50%), calc(-50% + ${move}px), 0)`;
      });
    });
  }

  // 3D TILT EFFECT (works on any .tilt)
  function initTilt() {
    const nodes = document.querySelectorAll(".tilt");
    nodes.forEach(node => {
      const height = node.clientHeight;
      const width = node.clientWidth;

      node.addEventListener("mousemove", (e) => {
        const rect = node.getBoundingClientRect();
        const x = (e.clientX - rect.left) / width;
        const y = (e.clientY - rect.top) / height;
        // tilt values
        const tiltX = (y - 0.5) * 12; // rotateX
        const tiltY = (x - 0.5) * -12; // rotateY
        node.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
        node.classList.add("tilt-shadow");
      });

      node.addEventListener("mouseleave", () => {
        node.style.transform = "";
        node.classList.remove("tilt-shadow");
      });

      node.addEventListener("mouseenter", () => {
        node.style.transition = "transform .15s ease";
      });
    });
  }

  // init on DOM ready
  document.addEventListener("DOMContentLoaded", initTilt);
})();
