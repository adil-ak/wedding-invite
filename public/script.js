const weddingDate = new Date("2026-05-10T11:00:00");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const attendBtn = document.getElementById("attendBtn");
const declineBtn = document.getElementById("declineBtn");

const modal = document.getElementById("rsvpModal");
const closeModal = document.getElementById("closeModal");
<<<<<<< HEAD
const gratitudeOkBtn = document.getElementById("gratitudeOkBtn");
=======
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925

const declineModal = document.getElementById("declineModal");
const closeDeclineModal = document.getElementById("closeDeclineModal");
const funnyOkBtn = document.getElementById("funnyOkBtn");

<<<<<<< HEAD
=======
const minusBtn = document.getElementById("minusBtn");
const plusBtn = document.getElementById("plusBtn");
const guestCountEl = document.getElementById("guestCount");
const rsvpForm = document.getElementById("rsvpForm");
const formStep = document.getElementById("formStep");
const successStep = document.getElementById("successStep");

let guestCount = 1;
let attendingStatus = true;

>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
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
<<<<<<< HEAD
  modal.classList.remove("hidden");
=======
  attendingStatus = true;
  modal.classList.remove("hidden");
  formStep.classList.remove("hidden");
  successStep.classList.add("hidden");

  guestCount = 1;
  guestCountEl.textContent = 1;
  minusBtn.disabled = false;
  plusBtn.disabled = false;
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
}

function closeModalFn() {
  modal.classList.add("hidden");
<<<<<<< HEAD
=======
  rsvpForm.reset();
  guestCount = 1;
  guestCountEl.textContent = 1;
  minusBtn.disabled = false;
  plusBtn.disabled = false;
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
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
<<<<<<< HEAD
gratitudeOkBtn.addEventListener("click", closeModalFn);

=======
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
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
<<<<<<< HEAD
=======
});

plusBtn.addEventListener("click", () => {
  guestCount++;
  guestCountEl.textContent = guestCount;
});

minusBtn.addEventListener("click", () => {
  if (guestCount > 1) {
    guestCount--;
    guestCountEl.textContent = guestCount;
  }
});

rsvpForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const guestName = document.getElementById("guestName").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!guestName) {
    alert("Please enter your name.");
    return;
  }

  const payload = {
    guestName,
    attending: attendingStatus,
    totalGuests: guestCount,
    message
  };

  try {
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (result.success) {
      formStep.classList.add("hidden");
      successStep.classList.remove("hidden");

      setTimeout(() => {
        closeModalFn();
      }, 2200);
    } else {
      alert(result.message || "Something went wrong.");
    }
  } catch (error) {
    console.error("Error submitting RSVP:", error);
    alert("Could not submit RSVP. Please try again.");
  }
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
});