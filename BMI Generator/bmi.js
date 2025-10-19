const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if (!height || height <= 0) {
    results.innerHTML = `Please give a valid height`;
    return;
  }
  if (!weight || weight <= 0) {
    results.innerHTML = `Please give a valid weight`;
    return;
  }

  const bmi = (weight / ((height * height) / 10000)).toFixed(2);

  results.innerHTML = `<span>Your BMI: ${bmi}</span>`;

  if (bmi < 18.5) {
    results.innerHTML += `<p>You are Underweight</p>`;
  } 
  else if (bmi >= 18.5 && bmi < 24.9) {
    results.innerHTML += `<p>You have Normal weight</p>`;
  } 
  else {
    results.innerHTML += `<p>You are Overweight</p>`;
  }
});
