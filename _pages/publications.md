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

  <section class="tg-pub-section" aria-labelledby="pub-{{ publication_key }}">
    <h2 id="pub-{{ publication_key }}">{{ section[1] }}</h2>
    {% for year in publication_years %}
      <div class="tg-pub-year">
        <h3>{{ year.name }}</h3>
        <ul class="tg-pub-list" role="list">
          {% for paper in year.items %}
            {% assign figure = site.data.paper_figures[paper.doi] %}
            <li class="tg-pub-item{% if figure.image %} tg-pub-item-visual{% endif %}">
              <div>
                <h4><a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a></h4>
                <p class="tg-pub-authors">{{ paper.authors | escape | replace: "Noh TG", "<strong>Noh TG</strong>" }}.</p>
                <p class="tg-pub-citation">
                  <cite>{{ paper.venue | escape }}</cite>.
                  {{ paper.year }}{% if paper.volume %}, {{ paper.volume }}{% if paper.issue %} ({{ paper.issue }}){% endif %}{% endif %}{% if paper.pages %}, {{ paper.pages }}{% endif %}{% if paper.abstract_number %}, abstract {{ paper.abstract_number }}{% endif %}.
                </p>
                {% if figure.caption %}
                  <p class="tg-pub-takeaway">{{ figure.caption | escape }}</p>
                {% endif %}
              </div>
              {% if figure.image %}
                {% assign local_figure = figure.image | prepend: '/assets/img/papers/' | relative_url %}
                {% assign full_figure = figure.full_image | default: figure.image | prepend: '/assets/img/papers/' | relative_url %}
                <figure class="tg-pub-graphic">
                  <a href="{{ full_figure }}" aria-label="Enlarge {{ figure.figure_name | escape }} for {{ figure.short_title | escape }}">
                    <img src="{{ local_figure }}" alt="{{ figure.alt | escape }}" width="{{ figure.width }}" height="{{ figure.height }}" loading="lazy" decoding="async">
                  </a>
                  <figcaption>
                    <a href="{{ figure.source_url | escape }}">{{ figure.figure_name | escape }}{% if figure.credit %}, {{ figure.credit | escape }}{% endif %}</a>
                    {% if figure.license_url %}<a href="{{ figure.license_url | escape }}">{{ figure.license_name | escape }}</a>{% endif %}
                  </figcaption>
                </figure>
              {% endif %}
            </li>
          {% endfor %}
        </ul>
      </div>
    {% endfor %}
  </section>
{% endfor %}
