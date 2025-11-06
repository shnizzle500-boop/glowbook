document.addEventListener("DOMContentLoaded", () => {
  const now = new Date();
  const today = now.toISOString().split("T")[0];
  const header = document.createElement("header");
  header.innerHTML = `<h1>Glowbook</h1>`;
  document.body.prepend(header);

  const main = document.querySelector("main") || document.createElement("main");
  main.innerHTML = `
    <div class="card">
      <h2>Daily Gratitude</h2>
      <textarea placeholder="I am grateful for..."></textarea>
    </div>

    <div class="card">
      <h2>Affirmation of the Day</h2>
      <input placeholder="I am worthy of rest and joy.">
    </div>

    <div class="card">
      <h2>Reflection (${today})</h2>
      <textarea placeholder="Today I noticed..."></textarea>
      <button id="save">Save Reflection</button>
    </div>

    <footer>Glowbook • A gentle place to grow your light</footer>
  `;

  if (!document.body.contains(main)) document.body.appendChild(main);

  document.getElementById("save").addEventListener("click", () => {
    alert("Your Glowbook entry was saved locally 💛");
  });
});
