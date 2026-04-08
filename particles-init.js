// shared initialization for particles background
document.addEventListener('DOMContentLoaded', () => {
  const config = {
    "particles": {
      "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
      "color": { "value": ["#3b82f6", "#60a5fa", "#93c5fd"] },
      "shape": { "type": "circle" },
      "opacity": { "value": 0.5, "random": true },
      "size": { "value": 3, "random": true },
      "line_linked": { "enable": false },
      "move": {
        "enable": true,
        "speed": 1,
        "direction": "none",
        "random": true,
        "straight": false,
        "out_mode": "out",
        "bounce": false
      }
    },
    "interactivity": {
      "detect_on": "canvas",
      "events": {
        "onhover": { "enable": true, "mode": "grab" },
        "onclick": { "enable": true, "mode": "push" },
        "resize": true
      },
      "modes": {
        "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } },
        "push": { "particles_nb": 4 }
      }
    },
    "retina_detect": true
  };

  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', config);
  } else {
    // if the library loads after DOMContentLoaded, wait a bit and try again
    const tryInit = () => {
      if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', config);
      } else {
        setTimeout(tryInit, 200);
      }
    };
    tryInit();
  }
});
