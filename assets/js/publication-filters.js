(() => {
  const panel = document.querySelector("#publication-filters");
  const publications = document.querySelector(".publications");
  if (!panel || !publications) return;

  const groups = Array.from(publications.querySelectorAll("h2.bibliography")).map(heading => {
    const list = heading.nextElementSibling;
    const year = heading.textContent.trim();
    const entries = Array.from(list.children).map(element => ({
      element,
      year,
      categories: new Set(Array.from(element.querySelectorAll("[data-publication-category]"), label => label.dataset.publicationCategory))
    }));
    return { heading, list, year, entries };
  });
  const entries = groups.flatMap(group => group.entries);
  const selectedCategories = new Set();
  const years = new Set(groups.map(group => group.year));
  const selectedYears = new Set(years);
  const categoryButtons = Array.from(panel.querySelectorAll("[data-filter-category]"));
  const totalCounts = new Map(categoryButtons.map(button => {
    const category = button.dataset.filterCategory;
    return [category, entries.filter(entry => entry.categories.has(category)).length];
  }));
  for (const options of panel.querySelectorAll(".publication-filter-options")) {
    const buttons = Array.from(options.querySelectorAll("[data-filter-category]"));
    buttons.sort((a, b) => totalCounts.get(b.dataset.filterCategory) - totalCounts.get(a.dataset.filterCategory));
    options.append(...buttons);
  }
  const categoryOrder = new Map(
    Array.from(panel.querySelectorAll("[data-filter-category]"), (button, index) => [button.dataset.filterCategory, index])
  );
  for (const labels of publications.querySelectorAll(".publication-labels")) {
    const buttons = Array.from(labels.querySelectorAll("[data-publication-category]"));
    buttons.sort((a, b) => categoryOrder.get(a.dataset.publicationCategory) - categoryOrder.get(b.dataset.publicationCategory));
    labels.append(...buttons);
  }
  const yearOptions = document.querySelector("#publication-year-options");
  const clearYears = document.querySelector("#publication-clear-years");
  const yearButtons = Array.from(years, year => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-label publication-label publication-label--year";
    button.textContent = year + " ";
    const count = document.createElement("span");
    count.className = "publication-count";
    button.append(count);
    button.addEventListener("click", () => {
      if (selectedYears.has(year)) selectedYears.delete(year);
      else selectedYears.add(year);
      update();
    });
    yearOptions.insertBefore(button, clearYears);
    return { button, year };
  });

  function matchesCategories(entry) {
    return Array.from(selectedCategories).every(category => entry.categories.has(category));
  }

  function updateButton(button, selected, count) {
    button.setAttribute("aria-pressed", String(selected));
    button.dataset.empty = String(count === 0);
    button.querySelector(".publication-count").textContent = "(" + count + ")";
  }

  function update() {
    const categoryMatches = entries.filter(matchesCategories);
    const visible = new Set(categoryMatches.filter(entry => selectedYears.has(entry.year)));
    for (const group of groups) {
      for (const entry of group.entries) entry.element.hidden = !visible.has(entry);
      const hasVisible = group.entries.some(entry => visible.has(entry));
      group.heading.hidden = !hasVisible;
      group.list.hidden = !hasVisible;
    }
    for (const button of categoryButtons) {
      const category = button.dataset.filterCategory;
      const count = Array.from(visible).filter(entry => entry.categories.has(category)).length;
      updateButton(button, selectedCategories.has(category), count);
    }
    for (const { button, year } of yearButtons) {
      const count = categoryMatches.filter(entry => entry.year === year).length;
      updateButton(button, selectedYears.has(year), count);
    }
    document.querySelector("#publication-empty").hidden = visible.size !== 0;
    document.querySelector("#publication-result-count").textContent = visible.size + " of " + entries.length + " publications displayed";
  }

  for (const button of categoryButtons) {
    button.addEventListener("click", () => {
      const category = button.dataset.filterCategory;
      if (selectedCategories.has(category)) selectedCategories.delete(category);
      else selectedCategories.add(category);
      update();
    });
  }
  for (const label of publications.querySelectorAll("[data-publication-category]")) {
    label.addEventListener("click", () => {
      selectedCategories.add(label.dataset.publicationCategory);
      panel.open = true;
      update();
      panel.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }
  for (const button of document.querySelectorAll("[data-clear-filters]")) {
    button.addEventListener("click", () => {
      selectedCategories.clear();
      for (const year of years) selectedYears.add(year);
      update();
    });
  }
  clearYears.addEventListener("click", () => {
    selectedYears.clear();
    update();
  });
  update();
  panel.hidden = false;
})();
