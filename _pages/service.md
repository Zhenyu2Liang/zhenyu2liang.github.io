---
layout: page
title: Service
permalink: /service/
nav: true
nav_order: 4
---

{% assign service = site.data.cv | where: 'title', 'Professional Service' | first %}
{% for group in service.contents %}

<section class="academic-row">
  <h2>{{ group.title }}</h2>
  <ul>
    {% for item in group.items %}
    <li>{{ item }}</li>
    {% endfor %}
  </ul>
</section>
{% endfor %}

{% assign talks = site.data.cv | where: 'title', 'Invited Talks' | first %}

<section class="academic-row">
  <h2>Invited talks</h2>
  <ul>
    {% for talk in talks.contents %}
    <li>
      <strong>{{ talk.title }}</strong>
      <div class="talk-details">{{ talk.institution }} · {{ talk.year }}</div>
    </li>
    {% endfor %}
  </ul>
</section>
