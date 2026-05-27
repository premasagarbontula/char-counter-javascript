let inputEl = document.getElementById("input");
let checkBtnEl = document.getElementById("check-btn");
let charCount = document.getElementById("char-count");
let wordCount = document.getElementById("word-count");

checkBtnEl.addEventListener("click", function () {
  let text = inputEl.value;
  charCount.textContent = text.length;
  if (text.trim() === "") {
    wordCount.textContent = 0;
  } else {
    wordCount.textContent = text.trim().split(/\s+/).length;
  }
  inputEl.value = "";
});
