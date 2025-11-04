let faqContainer = document.querySelector("#faq-container");

faqContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("question")) {
    debugger;
    const answer = event.target.nextElementSibling;
    answer.classList.toggle("showAnswer");
  }
});

document.addEventListener("keydown", function (event) {
  event.preventDefault();
  if (event.shiftKey) {
    console.log("Shift key is currently pressed.");
    /// Clicking on a question while holding the Shift key toggles all answers in the FAQ section.
    const answers = document.querySelectorAll(".answer");
    answers.forEach((answer) => {
      answer.classList.toggle("showAnswer");
    });
  } else {
    console.log("Shift key is not pressed.");
  }
});

const resetButton = document.querySelector("#reset-button");
resetButton.addEventListener("click", () => {
  const answers = document.querySelectorAll(".answer");
  answers.forEach((answer) => {
    answer.classList.add("showAnswer");
  });
});
