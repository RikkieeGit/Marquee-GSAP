document.addEventListener("DOMContentLoaded", () => {
  const marqueeTrack = document.querySelector(".marquee-track");
  const items = gsap.utils.toArray(".marquee-item");

  items.forEach((item) => marqueeTrack.appendChild(item.cloneNode(true)));

  let marqueePosition = 0;

  let trackWidth = 0;
  function measureTrackWidth() {
    trackWidth = marqueeTrack.scrollWidth / 2;
  }
  measureTrackWidth();
  window.addEventListener("resize", measureTrackWidth);

  const baseSpeed = 1.45;

  gsap.ticker.add(() => {
    marqueePosition -= baseSpeed;

    if (trackWidth > 0 && marqueePosition <= -trackWidth) {
      marqueePosition += trackWidth;
    }

    gsap.set(marqueeTrack, { x: marqueePosition });
  });
});
