const targetDate = new Date("2026-06-27T00:00:00-05:00");
const units = {
  days: document.querySelector('[data-countdown="days"]'),
  hours: document.querySelector('[data-countdown="hours"]'),
  minutes: document.querySelector('[data-countdown="minutes"]'),
  seconds: document.querySelector('[data-countdown="seconds"]'),
};

const pad = (value) => String(value).padStart(2, "0");

function updateCountdown() {
  const remaining = Math.max(targetDate.getTime() - Date.now(), 0);
  const secondsTotal = Math.floor(remaining / 1000);
  const days = Math.floor(secondsTotal / 86400);
  const hours = Math.floor((secondsTotal % 86400) / 3600);
  const minutes = Math.floor((secondsTotal % 3600) / 60);
  const seconds = secondsTotal % 60;

  units.days.textContent = pad(days);
  units.hours.textContent = pad(hours);
  units.minutes.textContent = pad(minutes);
  units.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const form = document.querySelector(".signup");
const emailInput = document.querySelector("#drop-email");
const message = document.querySelector(".signup__message");
const submitButton = form.querySelector("button");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!emailInput.validity.valid) {
    message.textContent = "Enter a valid email to join the list.";
    emailInput.focus();
    return;
  }

  const email = emailInput.value.trim().toLowerCase();

  try {
    const signups = JSON.parse(localStorage.getItem("june27DropSignups") || "[]");

    if (!signups.includes(email)) {
      signups.push(email);
      localStorage.setItem("june27DropSignups", JSON.stringify(signups));
    }
  } catch (error) {
    console.warn("Signup could not be stored locally.", error);
  }

  message.textContent = "You're on the list. Watch your inbox on drop day.";
  submitButton.textContent = "Joined";
  submitButton.disabled = true;
});
