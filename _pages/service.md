---
bilingual: true
layout: directory
motif: service-network.svg
title: Service
permalink: /service/
nav: true
nav_order: 4
---

{% assign service = site.data.cv | where: 'title', 'Professional Service' | first %}
{% for group in service.contents %}
{% include service_section.liquid title=group.title icon=group.icon items=group.items %}
{% endfor %}

{% assign talks = site.data.cv | where: 'title', 'Invited Talks' | first %}
{% include service_section.liquid title="Invited talks" icon="talk" items=talks.contents %}
