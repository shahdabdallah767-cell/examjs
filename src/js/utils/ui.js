export function showLoader(text = "Loading...") {
  const overlay = document.getElementById("loading-overlay");
  const loadingText = document.getElementById("loading-text");

  loadingText.textContent = text;
  overlay.classList.remove("hidden");
}

export function hideLoader() {
  const overlay = document.getElementById("loading-overlay");
  overlay.classList.add("hidden");
}
