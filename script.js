/* Final-project criterion: external JavaScript enhancement.
   Named functions handle the home-page tip and community suggestion form.
   The form provides client-side confirmation only; no data is transmitted.
*/
"use strict";

function toggleCreatorTip(event) {
  const tipButton = event.currentTarget;
  const quickTip = document.querySelector("#quick-tip");

  if (!quickTip) return;

  const isExpanded = tipButton.getAttribute("aria-expanded") === "true";
  quickTip.hidden = isExpanded;
  tipButton.setAttribute("aria-expanded", String(!isExpanded));
  tipButton.textContent = isExpanded
    ? "Show a quick creator tip"
    : "Hide the creator tip";
}

function handleSuggestionSubmit(event) {
  event.preventDefault();

  const suggestionForm = event.currentTarget;
  const formResponse = document.querySelector("#form-response");
  const name = document.querySelector("#suggestion-name").value.trim();
  const topic = document.querySelector("#suggestion-topic").value.trim();

  if (name && topic) {
    formResponse.textContent = `Thanks, ${name}! Your topic suggestion, “${topic},” is ready for review.`;
    suggestionForm.reset();
  } else {
    formResponse.textContent = "Please complete the required fields.";
  }
}

function initializeEnhancements() {
  const tipButton = document.querySelector("#tip-toggle");
  if (tipButton) {
    tipButton.addEventListener("click", toggleCreatorTip);
  }

  const suggestionForm = document.querySelector("#suggestion-form");
  if (suggestionForm) {
    suggestionForm.addEventListener("submit", handleSuggestionSubmit);
  }
}

document.addEventListener("DOMContentLoaded", initializeEnhancements);
