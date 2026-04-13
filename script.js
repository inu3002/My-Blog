let count = 0;

function likePost() {
  count++;
  document.getElementById("likes").innerText = count + " Likes";
}

function sendMessage() {
  alert("Message Sent!");
}

// Scroll progress bar
window.onscroll = function () {
  let winScroll = document.documentElement.scrollTop;
  let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let scrolled = (winScroll / height) * 100;
  
  let bar = document.getElementById("progressBar");
  if (bar) {
    bar.style.width = scrolled + "%";
  }
};
console.log("JS Loaded");

// Register Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    console.log("Trying to register SW...");

    navigator.serviceWorker.register("sw.js")
      .then(reg => console.log("Service Worker Registered"))
      .catch(err => console.log("SW registration failed:", err));
  });
}