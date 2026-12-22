import { greet } from "./lib/greeting.js";

const form = document.querySelector("#greet-form");
const input = document.querySelector("#name");
const output = document.querySelector("#greeting");

output.textContent = greet("");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // textContent, never innerHTML: whatever people type stays plain text.
  output.textContent = greet(input.value);
});
