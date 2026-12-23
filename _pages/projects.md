---
layout: page
title: Projects
permalink: /projects/
nav: true
nav_order: 3
---

{% for project in site.data.research %}

<section class="research-project" id="{{ project.id }}">
  <img src="{{ project.image | prepend: '/assets/img/publication_preview/' | relative_url }}" width="300" height="180" alt="{{ project.alt }}">
  <div>
    <span class="venue">{{ project.venue }}</span>
    <h2>{{ project.title }}</h2>
    <p>{{ project.summary }}</p>
    <div class="project-links">
      <a href="{{ '/publications/' | relative_url }}#{{ project.paper }}">Publication <span aria-hidden="true">→</span></a>
      {% if project.code %}<a href="{{ project.code }}"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>{% endif %}
    </div>
  </div>
</section>
{% endfor %}
