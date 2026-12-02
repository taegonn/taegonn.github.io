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
            {% assign figure = site.data.paper_figures[paper.doi] %}
            <li class="tg-pub-item{% if figure %} tg-pub-item-visual{% endif %}">
              <div>
                <h4><a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a></h4>
                <p class="tg-pub-authors">{{ paper.authors | escape | replace: "Noh TG", "<strong>Noh TG</strong>" }}.</p>
                <p class="tg-pub-citation">
                  <cite>{{ paper.venue | escape }}</cite>.
                  {{ paper.year }}{% if paper.volume %}, {{ paper.volume }}{% if paper.issue %} ({{ paper.issue }}){% endif %}{% endif %}{% if paper.pages %}, {{ paper.pages }}{% endif %}{% if paper.abstract_number %}, abstract {{ paper.abstract_number }}{% endif %}.
                </p>
                {% if figure %}
                  <p class="tg-pub-takeaway">{{ figure.caption | escape }}</p>
                {% endif %}
              </div>
              {% if figure %}
                {% assign local_figure = figure.image | prepend: '/assets/img/papers/' | relative_url %}
                <figure class="tg-pub-graphic">
                  <a href="{{ local_figure }}" aria-label="Enlarge figure for {{ figure.short_title | escape }}">
                    <img src="{{ local_figure }}" alt="{{ figure.alt | escape }}" width="{{ figure.width }}" height="{{ figure.height }}" loading="lazy" decoding="async">
                  </a>
                  {% if figure.original_image %}
                    <figcaption><a href="{{ figure.original_image | relative_url }}">Original graphical abstract <span aria-hidden="true">↗</span></a></figcaption>
                  {% elsif figure.figure_url and figure.figure_url != paper.url %}
                    <figcaption><a href="{{ figure.figure_url | escape }}">Figure source <span aria-hidden="true">↗</span></a></figcaption>
                  {% endif %}
                </figure>
              {% endif %}
            </li>
          {% endfor %}
        </ul>
      </div>
    {% endfor %}
  </section>
{% endfor %}
