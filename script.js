const input = document.querySelector('.timeInput');
const btn = document.querySelector('.calcBtn');
const result = document.querySelector('.result');
const error = document.querySelector('.error');

// Allow only numbers + one dot
input.addEventListener('input', () => {
  input.value = input.value
    .replace(/[^0-9.]/g, '')
    .replace(/(\..*)\./g, '$1');
});

btn.addEventListener('click', () => {
  error.innerText = "";
  result.innerText = "";

  const value = input.value;

  if (!value) {
    error.innerText = "Please enter time!";
    return;
  }

  let hours = 0;
  let minutes = 0;

  if (value.includes('.')) {
    const parts = value.split('.');
    hours = Number(parts[0]);
    minutes = Number(parts[1]);

    if (minutes >= 60) {
      error.innerText = "Minutes must be less than 60!";
      return;
    }

  } else {
    hours = Number(value);
  }

  const total = (hours * 2200) + (minutes * (2200 / 60));

  result.innerText = "₹ " + total.toFixed(2);
});