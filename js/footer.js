async function loadFooter() {
  const container = document.getElementById("site-footer");
  if (!container) return;

  try {
    const response = await fetch("/components/footer.txt");

    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    container.innerHTML = await response.text();
  } catch (error) {
    console.error("Footeri laadimine ebaõnnestus:", error);
    container.textContent = "Kontakt: +372 5342 3572";
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadFooter, { once: true });
} else {
  loadFooter();
}
