/* Final-project criterion: external JavaScript enhancement.
   The home-page button updates visible text and aria-expanded after a user action.
   The community form provides a visible client-side confirmation; no data is transmitted. */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const tipButton = document.querySelector("#tip-toggle");
  const quickTip = document.querySelector("#quick-tip");

  if (tipButton && quickTip) {
    tipButton.addEventListener("click", () => {
      const isExpanded = tipButton.getAttribute("aria-expanded") === "true";
      quickTip.hidden = isExpanded;
      tipButton.setAttribute("aria-expanded", String(!isExpanded));
      tipButton.textContent = isExpanded
        ? "Show a quick creator tip"
        : "Hide the creator tip";
    });
  }

  const suggestionForm = document.querySelector("#suggestion-form");
  const formResponse = document.querySelector("#form-response");

  if (suggestionForm && formResponse) {
    suggestionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#suggestion-name").value.trim();
      const topic = document.querySelector("#suggestion-topic").value.trim();

      if (name && topic) {
        formResponse.textContent = `Thanks, ${name}! Your topic suggestion, “${topic},” is ready for review.`;
        suggestionForm.reset();
      } else {
        formResponse.textContent = "Please complete the required fields.";
      }
    });
  }
});
