function updateCountdown() {
  const birthday = new Date("December 6, 2025 00:00:00").getTime();
  const now = new Date().getTime();
  const distance = birthday - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("timer").innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s";
}

setInterval(updateCountdown, 1000);

document.getElementById("wish-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const wishText = document.getElementById("wish-text").value;
  if (wishText.trim() === "") return;

  const wishContainer = document.getElementById("wish-container");
  
  // Create a star element for the wish
  const star = document.createElement("div");
  star.className = "wish-star";
  star.innerHTML = "★";
  
  // Set random final position inside the jar
  const xEnd = Math.random() * 80 - 40; // -40px to +40px from center
  const yEnd = Math.random() * 60 - 140; // -140px to -80px from top
  
  star.style.setProperty('--x-end', `${xEnd}px`);
  star.style.setProperty('--y-end', `${yEnd}px`);

  wishContainer.appendChild(star);

  // Clear the input
  document.getElementById("wish-text").value = "";

  // To prevent too many stars, you can optionally remove them after animation
  setTimeout(() => {
      // The star remains visually, but you could remove the element if performance is a concern
      // wishContainer.removeChild(star); 
  }, 2000);
});

