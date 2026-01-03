// Adds (or updates) an element on the page.
// I ended up reusing this in a couple places, so keeping it generic.
function addElementToDOM(elementId, content) {
  let existingEl = document.getElementById(elementId);

  // If it's already there, just update it and bail early
  if (existingEl) {
    existingEl.textContent = content;
    return;
  }

  // Otherwise, create a new div (maybe this should be configurable later?)
  const newDiv = document.createElement('div');
  newDiv.id = elementId;
  newDiv.textContent = content;

  document.body.appendChild(newDiv);
}


// Simple helper to clean up elements when we don’t need them anymore
function removeElementFromDOM(id) {
  const node = document.getElementById(id);

  // Not throwing errors here on purpose — missing elements are fine
  if (node) {
    node.remove();
  }
}


// This doesn’t *actually* click anything, just mimics the end result.
// Naming might be misleading but it made sense at the time.
function simulateClick(targetId, message) {
  let targetEl = document.getElementById(targetId);

  if (!targetEl) {
    // Create it on the fly if it doesn’t exist yet
    targetEl = document.createElement('div');
    targetEl.id = targetId;
    document.body.appendChild(targetEl);
  }

  // Overwriting content every time — no history tracking for now
  targetEl.textContent = message;
}


// Handles a basic form submit without refreshing the page
function handleFormSubmit(formId, targetId) {
  const formEl = document.getElementById(formId);
  const inputEl = formEl.querySelector('input'); // assumes only one input
  const targetEl = document.getElementById(targetId);
  const errorEl = document.getElementById('error-message');

  // Basic validation — might expand this later
  if (inputEl.value.trim() === '') {
    errorEl.textContent = 'Input cannot be empty';
    errorEl.classList.remove('hidden');
    return; // stop everything else
  }

  // Clear error state if we got here
  errorEl.textContent = '';
  errorEl.classList.add('hidden');

  // Update the target with whatever the user typed
  targetEl.textContent = inputEl.value;

  // Note: not clearing the input yet — undecided UX-wise
}


module.exports = {
  addElementToDOM,
  removeElementFromDOM,
  simulateClick,
  handleFormSubmit
};
