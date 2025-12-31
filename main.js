// traversing the dom.

// const btns = document.querySelectorAll(".question-btn");

// btns.forEach(function (orange) {
//   orange.addEventListener("click", function (event) {
//     const question =
//       event.currentTarget.parentElement.parentElement.parentElement;

//     question.classList.toggle("show-text");
//   });
// });

//Using selectors inside the element
const questions = document.querySelectorAll(".question");

questions.forEach(function (parameter) {
  //   console.log(parameter);
  const btn = parameter.querySelector(".question-btn");
  //   console.log(btn);

  btn.addEventListener("click", function () {
    questions.forEach(function (item) {
      if (item !== parameter) {
        item.classList.remove("show-text");
      }
    });

    parameter.classList.toggle("show-text");
  });
});
