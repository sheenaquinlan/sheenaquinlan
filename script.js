// Sets the site's colours and greeting from the visitor's local time,
// and moves the sun (or moon) up and down the little sky in the hero.

(function () {
  const hour = new Date().getHours();
  const root = document.documentElement;

  let time, greeting;
  if (hour >= 5 && hour < 9)       { time = "dawn";  greeting = "Good morning. It's early, take your time."; }
  else if (hour >= 9 && hour < 17) { time = "day";   greeting = "Good afternoon."; }
  else if (hour >= 17 && hour < 21){ time = "dusk";  greeting = "Good evening. Winding down?"; }
  else                             { time = "night"; greeting = "It's late. You should probably be asleep."; }

  if (hour >= 9 && hour < 12) greeting = "Good morning.";

  root.dataset.time = time;

  const g = document.querySelector(".greeting");
  if (g) g.textContent = greeting;

  // Sun height: rises from 5am, peaks at 1pm, sets by 9pm.
  // At night the moon sits low-ish in the sky.
  const sun = document.querySelector(".sun");
  if (sun) {
    let y;
    if (hour >= 5 && hour < 21) {
      const progress = (hour - 5) / 16;            // 0 → 1 across the day
      y = Math.sin(progress * Math.PI) * 90 - 20;  // arc from -20px to 70px
    } else {
      y = 55;
    }
    // Start below the horizon so it visibly rises on page load
    sun.style.setProperty("--sun-y", "-60px");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => sun.style.setProperty("--sun-y", y + "px"))
    );
  }
})();
