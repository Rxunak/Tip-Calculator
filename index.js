//Function for checking the people
const errorMessage = document.getElementById("errorText");
const peopleInput = document.getElementById("numberOfPeople");
const tipButtons = document.querySelectorAll(".gridItem");
const tipData = document.getElementById("tipTotal");
const totalData = document.getElementById("total");
const resetButton = document.querySelector(".resetButton");
const billInputValue = document.getElementById("billInput");
const customTip = document.getElementById("tip");

document.getElementById("numberOfPeople").addEventListener("input", (event) => {
  const numberPeople = Number(event.target.value);

  test = Number(event.target.value);
  if (numberPeople === 0) {
    errorMessage.textContent = "Cant't be zero";
    peopleInput.classList.add("errorBoundary");
  } else if (numberPeople !== 0) {
    errorMessage.textContent = "";
    peopleInput.classList.remove("errorBoundary");
  }
});

//Calculating tips and total
let testOne;
let testTwo;
let testThree;

function gatherData() {
  document.getElementById("billInput").addEventListener("input", (event) => {
    testOne = event.target.value;
    if (testOne && testTwo && testThree) {
      calculateData(testOne, testTwo, testThree);
    }
  });

  tipButtons.forEach((item, index) => {
    item.addEventListener("click", (event) => {
      document.querySelector(".active")?.classList.remove("active");
      item.classList.add("active");

      if (item.innerText.length === 2) {
        testTwo = item.innerText.slice(0, 1);
        if (testOne && testTwo && testThree) {
          calculateData(testOne, testTwo, testThree);
        }
      } else {
        testTwo = item.innerText.slice(0, 2);
        if (testOne && testTwo && testThree) {
          calculateData(testOne, testTwo, testThree);
        }
      }
    });
  });

  document.getElementById("tip").addEventListener("input", (event) => {
    testTwo = event.target.value;
    if (testOne && testTwo && testThree) {
      calculateData(testOne, testTwo, testThree);
    }
  });

  document.getElementById("tip").addEventListener("click", (event) => {
    document.querySelector(".active")?.classList.remove("active");
  });

  document
    .getElementById("numberOfPeople")
    .addEventListener("input", (event) => {
      testThree = event.target.value;
      if (testOne && testTwo && testThree) {
        calculateData(testOne, testTwo, testThree);
      }
    });
}

gatherData();

function calculateData(billInput, tipInput, numberOfPeople) {
  const finalTip = (billInput * tipInput) / 100 / numberOfPeople;
  const finalAmount = billInput / numberOfPeople;
  tipData.innerText = `$${finalTip.toFixed(2)}`;
  totalData.innerText = `$${finalAmount.toFixed(2)}`;
  resetButton.classList.add("activeColor");
}

resetButton.addEventListener("click", (event) => {
  if (tipData.textContent !== "$0.00" && totalData.textContent !== "$0.00") {
    billInputValue.value = "";
    peopleInput.value = "";
    customTip.value = "";
    document.querySelector(".active")?.classList.remove("active");
    tipData.innerText = "$0.00";
    totalData.innerText = "$0.00";
    testOne = "";
    testTwo = "";
    testThree = "";
    document.querySelector(".activeColor")?.classList.remove("activeColor");
    event.target.style.cursor = "no-drop";
  }
});

resetButton.addEventListener("mouseover", (event) => {
  if (event.target.classList.contains("activeColor") === false) {
    event.target.style.cursor = "no-drop";
  } else {
    event.target.style.cursor = "pointer";
  }
});
