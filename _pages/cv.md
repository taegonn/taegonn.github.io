---
layout: tg-academic
permalink: /cv/
title: CV
nav: true
nav_order: 3
stylesheet: tg-cv.css
description: Research appointments, education, awards, and methods of Tae-Gon Noh, researcher at Seoul National University Hospital.
---

{% assign profile = site.data.cv.cv %}
{% assign appointments = profile.sections["Research Appointments"] %}
{% assign awards = profile.sections["Honors and Awards"] %}
{% assign methods = profile.sections["Research Methods"] %}

<header class="tg-page-head">
  <h1>Curriculum vitae</h1>
  <p>{{ profile.sections.Summary | first | escape }}</p>
  <div class="tg-cv-actions">
    <a class="tg-button" href="{{ '/assets/rendercv/rendercv_output/Tae-Gon_Noh_CV.pdf' | relative_url }}" download>Download PDF</a>
    <a class="tg-text-link" href="mailto:{{ profile.email | escape }}">Email</a>
  </div>
</header>

<section class="tg-section tg-cv-section" aria-labelledby="cv-appointments">
  <h2 id="cv-appointments">Research appointments</h2>
  <ul class="tg-cv-entries" role="list">
    {% for entry in appointments %}
      <li class="tg-cv-entry">
        <h3>{{ entry.position | escape }}</h3>
        <p class="tg-cv-date">
          <time datetime="{{ entry.start_date }}">{{ entry.start_date | append: '-01' | date: '%b %Y' }}</time>
          <span aria-hidden="true">–</span><span class="tg-cv-date-separator"> to </span>
          {% if entry.end_date == 'present' %}
            present
          {% else %}
            <time datetime="{{ entry.end_date }}">{{ entry.end_date | append: '-01' | date: '%b %Y' }}</time>
          {% endif %}
        </p>
        <div class="tg-cv-entry-body">
          <p class="tg-cv-institution">{{ entry.company | escape }}</p>
          <p>{{ entry.summary | escape }}</p>
        </div>
      </li>
    {% endfor %}
  </ul>
</section>

<section class="tg-section tg-cv-section" aria-labelledby="cv-education">
  <h2 id="cv-education">Education</h2>
  <ul class="tg-cv-entries" role="list">
    {% for entry in profile.sections.Education %}
      <li class="tg-cv-entry">
        <h3>{{ entry.degree | escape }} in {{ entry.area | escape }}</h3>
        <p class="tg-cv-date">
          <time datetime="{{ entry.start_date }}">{{ entry.start_date | append: '-01' | date: '%b %Y' }}</time>
          <span aria-hidden="true">–</span><span class="tg-cv-date-separator"> to </span>
          <time datetime="{{ entry.end_date }}">{{ entry.end_date | append: '-01' | date: '%b %Y' }}</time>
        </p>
        <div class="tg-cv-entry-body">
          <p class="tg-cv-institution">{{ entry.institution | escape }}</p>
          {% for highlight in entry.highlights %}
            <p>{{ highlight | escape }}</p>
          {% endfor %}
        </div>
      </li>
    {% endfor %}
  </ul>
</section>

<section class="tg-section tg-cv-section" aria-labelledby="cv-publications">
  <h2 id="cv-publications">Publications</h2>
  <div class="tg-cv-panel">
    <p>Peer-reviewed papers and conference abstracts, with links to the original publications.</p>
    <a class="tg-text-link" href="{{ '/publications/' | relative_url }}">View publications</a>
  </div>
</section>

<section class="tg-section tg-cv-section" aria-labelledby="cv-honors">
  <h2 id="cv-honors">Honors and awards</h2>
  <ul class="tg-cv-entries" role="list">
    {% for entry in awards %}
      <li class="tg-cv-entry">
        <h3>{{ entry.name | escape }}</h3>
        <p class="tg-cv-date"><time datetime="{{ entry.date }}">{{ entry.date | append: '-01' | date: '%b %Y' }}</time></p>
        <p class="tg-cv-entry-body">{{ entry.summary | escape }}</p>
      </li>
    {% endfor %}
  </ul>
</section>

<section class="tg-section tg-cv-section" aria-labelledby="cv-methods">
  <h2 id="cv-methods">Research methods</h2>
  <dl class="tg-cv-methods">
    {% for method in methods %}
      <div>
        <dt>{{ method.label | escape }}</dt>
        <dd>{{ method.details | escape }}</dd>
      </div>
    {% endfor %}
  </dl>
</section>
