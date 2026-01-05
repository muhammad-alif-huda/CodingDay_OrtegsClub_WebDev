gsap.registerPlugin(ScrollTrigger);

// HERO TEXT
gsap.from(".hero-content h1", {
  y: 50,
  opacity: 0,
  duration: 1.2
});

gsap.from(".hero-content p", {
  y: 30,
  opacity: 0,
  delay: 0.5
});

const video = document.getElementById("hero");

ScrollTrigger.create({
  trigger: ".hero",
  start: "top 70%",
  end: "bottom 30%",
  onEnter: () => video.play(),
  onEnterBack: () => video.play(),
  onLeave: () => {
    video.pause();
    video.currentTime = 0;
  },
  onLeaveBack: () => {
    video.pause();
    video.currentTime = 0;
  }
});

// CARDS
gsap.from(".card", {
  y: 50,
  opacity: 0,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".cards",
    start: "top 80%"
  }
});

// SCENE IMAGE
gsap.from(".scene img", {
  scale: 1.2,
  scrollTrigger: {
    trigger: ".scene",
    scrub: true
  }
});

// SCENE TEXT
gsap.from(".scene h2", {
  y: 50,
  opacity: 0,
  scrollTrigger: {
    trigger: ".scene",
    start: "top 70%"
  }
});
