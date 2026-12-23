---
layout: directory
motif: publication-surface.svg
permalink: /publications/
title: Publications
nav: true
nav_order: 2
---

<div class="paper-tools" hidden>
  <div role="group" aria-label="Publication type">
    <button type="button" data-filter="all" aria-pressed="true">All <span></span></button>
    <button type="button" data-filter="article" aria-pressed="false">Journals <span></span></button>
    <button type="button" data-filter="inproceedings" aria-pressed="false">Conferences <span></span></button>
  </div>
  <label class="paper-search">
    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
    <input type="search" placeholder="Search publications" aria-label="Search by title, author, venue, year or DOI">
  </label>
</div>
<div class="publications paper-list">

{% bibliography %}

</div>
<p class="sr-only" role="status"></p>
<div class="no-papers" hidden>
  <p>No matching publications.</p>
  <button type="button">Clear filters</button>
</div>
<script defer src="{{ '/assets/js/publications.js' | relative_url | bust_file_cache }}"></script>
