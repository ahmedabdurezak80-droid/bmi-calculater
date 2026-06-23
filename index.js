const btnEl = document.getElementById("btn");
const bmiInputResult = document.getElementById("bmi");
const condationResult = document.getElementById("weight-value");

function calBmi() {
      const heightVal = document.getElementById("height").value;
      const weightVal = document.getElementById("weight").value;

      const heightMeter = heightVal / 100;

      const bmiVal = weightVal / (heightMeter * heightMeter);

      bmiInputResult.value = bmiVal.toFixed(2);

      if (bmiVal < 18.5) {
            condationResult.innerText = "Ulfaatina gadi-aanaa (Underweight)";
      } else if (bmiVal >= 18.5 && bmiVal <= 24.9) {
            condationResult.innerText = "Ulfaatina sirrii (Normal Weight)";
      } else if (bmiVal >= 25 && bmiVal <= 29.9) {
            condationResult.innerText = "Ulfaatina dabalataa (Overweight)";
      } else {
            condationResult.innerText = "Ulfaatina baay'ee (Obese)";
      }
}

btnEl.addEventListener("click", calBmi);