---
layout: tg-academic
permalink: /publications/
title: Publications
description: Peer-reviewed articles and conference abstracts by Tae-Gon Noh on sleep, EEG, and neurodegenerative disease progression.
nav: true
nav_order: 2
stylesheet: tg-research.css
---

<header class="tg-page-head">
  <h1>Publications</h1>
  <p>Journal articles and conference abstracts on sleep physiology, EEG, and neurodegenerative disease progression.</p>
  <a class="tg-text-link" href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en">Google Scholar</a>
</header>

{% assign publication_sections = "peer_reviewed|Peer-reviewed articles,conference|Conference abstracts" | split: "," %}
{% for publication_section in publication_sections %}
{% assign section = publication_section | split: "|" %}
{% assign publication_key = section[0] %}
{% assign publication_years = site.data.publications[publication_key] | group_by: "year" | sort: "name" | reverse %}

  <section class="tg-pub-section">
    <h2>{{ section[1] }}</h2>
    {% for year in publication_years %}
      <div class="tg-pub-year">
        <h3>{{ year.name }}</h3>
        <ul class="tg-pub-list" role="list">
          {% for paper in year.items %}
            <li class="tg-pub-item">
              <h4><a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a></h4>
              <p class="tg-pub-authors">{{ paper.authors | escape | replace: "Noh TG", "<strong>Noh TG</strong>" }}.</p>
              <p class="tg-pub-citation">
                <cite>{{ paper.venue | escape }}</cite>.
                {{ paper.year }}{% if paper.volume %}, {{ paper.volume }}{% if paper.issue %} ({{ paper.issue }}){% endif %}{% endif %}{% if paper.pages %}, {{ paper.pages }}{% endif %}{% if paper.abstract_number %}, abstract {{ paper.abstract_number }}{% endif %}.
              </p>
            </li>
          {% endfor %}
        </ul>
      </div>
    {% endfor %}
  </section>
{% endfor %}
