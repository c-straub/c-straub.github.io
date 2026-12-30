(() => {
  const panel = document.querySelector("#news-filters");
  const entries = Array.from(document.querySelectorAll(".news > li"), element => ({
    element,
    categories: new Set(Array.from(element.querySelectorAll("[data-news-category]"), label => label.dataset.newsCategory))
  }));
  const options = panel.querySelector(".category-filter-options");
  const buttons = Array.from(options.querySelectorAll("[data-filter-category]"));
  const resultCount = panel.querySelector("#news-result-count");
  const empty = document.querySelector("#news-empty");
  const selected = new Set();

  function countMatches(items, button) {
    return items.filter(entry => entry.categories.has(button.dataset.filterCategory)).length;
  }

  buttons.sort((a, b) => countMatches(entries, b) - countMatches(entries, a));
  options.append(...buttons);

  function update() {
    const visible = [];
    for (const entry of entries) {
      entry.element.hidden = !Array.from(selected).every(category => entry.categories.has(category));
      if (!entry.element.hidden) visible.push(entry);
    }
    for (const button of buttons) {
      const active = selected.has(button.dataset.filterCategory);
      const count = countMatches(visible, button);
      button.setAttribute("aria-pressed", String(active));
      button.dataset.empty = String(count === 0);
      button.disabled = count === 0 && !active;
      button.querySelector(".news-count").textContent = "(" + count + ")";
    }
    empty.hidden = visible.length !== 0;
    resultCount.textContent = visible.length + " of " + entries.length + " news items displayed";
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const category = button.dataset.filterCategory;
      if (selected.has(category)) selected.delete(category);
      else selected.add(category);
      update();
    });
  }

  for (const label of document.querySelectorAll(".news [data-news-category]")) {
    label.addEventListener("click", () => {
      selected.clear();
      selected.add(label.dataset.newsCategory);
      panel.open = true;
      update();
      panel.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
      panel.scrollIntoView({ block: "start" });
    });
  }

  for (const button of document.querySelectorAll("[data-clear-filters]")) {
    button.addEventListener("click", () => {
      selected.clear();
      update();
    });
  }
  update();
  panel.hidden = false;
})();
