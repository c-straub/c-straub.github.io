---
layout: page
permalink: /publications/
title: Publications
description: 
nav: true
nav_order: 1
---
<!-- _pages/publications.md -->

<p>
Publications (incl. preprints) in reverse chronological order. Bibliographic data can be found on <a href="https://scholar.google.de/citations?hl=en&user=Q30OgVkAAAAJ">Google Scholar</a>, preprint versions of some of the articles are available on <a href="https://arxiv.org/a/straub_c_1.html">arXiv</a>.
</p>

<link rel="stylesheet" href="{{ '/assets/css/category-filters.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/publications.css' | relative_url }}">
<details id="publication-filters" class="category-filters" hidden>
  <summary>Browse by categories</summary>
  <div class="category-filter-content">
    {% for group in site.data.publication_categories %}
      <div class="category-filter-group" role="group" aria-label="{{ group[0] | capitalize }}">
        <div class="category-filter-options publication-filter-options">
          {% for category in group[1] %}
            <button type="button" class="category-label publication-label publication-label--{{ group[0] }} publication-label--{{ category | slugify }}" data-filter-category="{{ category | escape }}" aria-pressed="false">{{ category }} <span class="publication-count"></span></button>
          {% endfor %}
        </div>
      </div>
    {% endfor %}
    <div class="category-filter-group" role="group" aria-label="Years">
      <div class="category-filter-options publication-filter-options" id="publication-year-options">
        <button type="button" class="category-filter-action" id="publication-clear-years">Deselect all years</button>
      </div>
    </div>
    <div class="category-filter-actions">
      <button type="button" class="category-filter-action" data-clear-filters>Clear all filters</button>
      <span id="publication-result-count" role="status" aria-live="polite"></span>
    </div>
  </div>
</details>
<div id="publication-empty" hidden>
  <p>No publications match the selected filters.</p>
  <button type="button" class="category-filter-action" data-clear-filters>Clear all filters</button>
</div>
<script defer src="{{ '/assets/js/publication-filters.js' | relative_url }}"></script>

<div class="publications">

{% bibliography %}

</div>
