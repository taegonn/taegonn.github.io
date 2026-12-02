---
layout: tg-academic
permalink: /
description: Tae-Gon Noh is a researcher at Seoul National University Hospital studying early neurodegeneration with longitudinal clinical data, MRI, EEG, and sleep recordings.
---

<section class="tg-hero" aria-labelledby="tg-name">
  <div class="tg-hero-copy">
    <p class="tg-kicker">Clinical neuroscience</p>
    <h1 id="tg-name">Tae-Gon Noh</h1>
    <p class="tg-local-name" lang="ko">노태곤</p>
    <p class="tg-hero-lead">The early course of neurodegeneration</p>
    <p class="tg-hero-summary">
      I study how early signs of neurodegeneration change over time and which measurements help predict later clinical outcomes. My work combines longitudinal clinical data,
      brain MRI, EEG, and sleep recordings in isolated REM sleep behavior disorder (iRBD) and Parkinson’s disease.
    </p>
    <ul class="tg-affiliations">
      <li><strong>Researcher</strong> at Seoul National University Hospital (ENSLAB)</li>
      <li><strong>Research collaborator</strong> with the <a href="https://sites.google.com/usc.edu/nidll/about">NIDLL</a> at the University of Southern California</li>
    </ul>
    <div class="tg-actions">
      <a class="tg-button" href="{{ '/research/' | relative_url }}">Explore research <span aria-hidden="true">→</span></a>
      <a class="tg-text-link" href="{{ '/cv/' | relative_url }}">View CV <span aria-hidden="true">→</span></a>
    </div>
  </div>
  <div class="tg-hero-media">
    <img
      src="{{ '/assets/img/tg-profile-20260608.jpg' | relative_url }}"
      width="1220"
      height="1466"
      fetchpriority="high"
      alt="Tae-Gon Noh speaking at a lectern"
    >
  </div>
</section>

<section class="tg-section" aria-labelledby="tg-research-title">
  <div class="tg-section-heading">
    <h2 id="tg-research-title">Research</h2>
    <a class="tg-text-link" href="{{ '/research/' | relative_url }}">Research overview <span aria-hidden="true">→</span></a>
  </div>
  <div class="tg-grid tg-themes">
    <article>
      <h3>Clinical trajectories in iRBD</h3>
      <p>I study how motor, cognitive, and mood symptoms change before clinical conversion and how those trajectories relate to brain structure and function.</p>
    </article>
    <article>
      <h3>Brain circuits in Parkinson’s disease</h3>
      <p>I use multimodal MRI to examine how changes in brain circuits relate to motor and non-motor symptoms over time.</p>
    </article>
    <article>
      <h3>Sleep and EEG biomarkers</h3>
      <p>I develop quantitative measures of REM sleep and brain activity to characterize iRBD and investigate predictors of clinical conversion.</p>
    </article>
  </div>
</section>

<section class="tg-section" aria-labelledby="tg-papers-title">
  <div class="tg-section-heading">
    <h2 id="tg-papers-title">Selected publications</h2>
    <a class="tg-text-link" href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
  </div>
  <div class="tg-grid">
    {% for item in site.data.highlights %}
      <article class="tg-paper-card">
        <a href="{{ item.url }}" class="tg-paper-link">
          <div class="tg-paper-figure">
            <img src="{{ item.image | prepend: '/assets/img/' | relative_url }}" alt="" width="{{ item.width }}" height="{{ item.height }}" loading="lazy" decoding="async">
          </div>
          <div class="tg-paper-copy">
            <p class="tg-kicker">{{ item.journal }} · {{ item.year }}</p>
            <h3>{{ item.title }} <span aria-hidden="true">↗</span></h3>
          </div>
        </a>
      </article>
    {% endfor %}
  </div>
</section>

<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": {{ '/' | absolute_url | append: '#tae-gon-noh' | jsonify }},
    "name": "Tae-Gon Noh",
    "alternateName": ["노태곤", "TG Noh", "Tae Gon Noh", "taegonn"],
    "url": {{ '/' | absolute_url | jsonify }},
    "image": {{ '/assets/img/tg-profile-20260608.jpg' | absolute_url | jsonify }},
    "email": {{ site.data.socials.email | prepend: 'mailto:' | jsonify }},
    "jobTitle": "Researcher",
    "worksFor": {
      "@type": "Organization",
      "name": "Seoul National University Hospital"
    },
    "alumniOf": [
      {"@type": "CollegeOrUniversity", "name": "Seoul National University"},
      {"@type": "CollegeOrUniversity", "name": "Pusan National University"}
    ],
    "sameAs": [
      {{ site.data.socials.scholar_userid | prepend: 'https://scholar.google.com/citations?user=' | jsonify }},
      {{ site.data.socials.orcid_id | prepend: 'https://orcid.org/' | jsonify }},
      {{ site.data.socials.linkedin_username | prepend: 'https://www.linkedin.com/in/' | append: '/' | jsonify }},
      {{ site.data.socials.github_username | prepend: 'https://github.com/' | jsonify }}
    ],
    "knowsAbout": ["Disease progression", "Sleep physiology", "Neurodegeneration", "Neuroimaging", "Electrophysiology"]
  }
</script>
