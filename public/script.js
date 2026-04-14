const weddingDate = new Date("2026-05-10T11:00:00");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const attendBtn = document.getElementById("attendBtn");
const declineBtn = document.getElementById("declineBtn");

const modal = document.getElementById("rsvpModal");
const closeModal = document.getElementById("closeModal");
const gratitudeOkBtn = document.getElementById("gratitudeOkBtn");

const declineModal = document.getElementById("declineModal");
const closeDeclineModal = document.getElementById("closeDeclineModal");
const funnyOkBtn = document.getElementById("funnyOkBtn");

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

function openModal() {
  modal.classList.remove("hidden");
}

function closeModalFn() {
  modal.classList.add("hidden");
}

function openDeclineModal() {
  declineModal.classList.remove("hidden");
}

function closeDeclineModalFn() {
  declineModal.classList.add("hidden");
}

attendBtn.addEventListener("click", openModal);
declineBtn.addEventListener("click", openDeclineModal);

closeModal.addEventListener("click", closeModalFn);
gratitudeOkBtn.addEventListener("click", closeModalFn);

closeDeclineModal.addEventListener("click", closeDeclineModalFn);
funnyOkBtn.addEventListener("click", closeDeclineModalFn);

modal.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    closeModalFn();
  }
});

declineModal.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    closeDeclineModalFn();
  }
});