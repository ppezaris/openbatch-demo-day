const DEADLINE = new Date("2026-07-28T16:00:00-07:00");
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

function formatNumber(value) {
  return String(value).padStart(2, "0");
}

function renderCountdown() {
  const now = Date.now();
  const remaining = DEADLINE.getTime() - now;

  if (remaining <= 0) {
    fields.days.textContent = "00";
    fields.hours.textContent = "00";
    fields.minutes.textContent = "00";
    fields.seconds.textContent = "00";
    document.title = "Demo Day is live";
    return;
  }

  const days = Math.floor(remaining / DAY);
  const hours = Math.floor((remaining % DAY) / HOUR);
  const minutes = Math.floor((remaining % HOUR) / MINUTE);
  const seconds = Math.floor((remaining % MINUTE) / SECOND);

  fields.days.textContent = formatNumber(days);
  fields.hours.textContent = formatNumber(hours);
  fields.minutes.textContent = formatNumber(minutes);
  fields.seconds.textContent = formatNumber(seconds);
  document.title = `${days}d ${formatNumber(hours)}h ${formatNumber(minutes)}m until Demo Day`;
}

renderCountdown();
setInterval(renderCountdown, SECOND);
