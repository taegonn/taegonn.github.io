---
layout: tg-academic
permalink: /
description: Tae-Gon Noh is a researcher at Seoul National University Hospital studying early neurodegeneration with longitudinal clinical data, MRI, EEG, and sleep recordings.
stylesheets:
  - tg-home.css
  - tg-featured-publications.css
---

<section class="tg-home-hero" aria-labelledby="tg-name">
  <div class="tg-hero-copy">
    <p class="tg-kicker">Clinical neuroscience</p>
    <h1 id="tg-name">Tae-Gon Noh</h1>
    <p class="tg-local-name" lang="ko">노태곤</p>
    <p class="tg-hero-lead">The early course of neurodegeneration</p>
    <p class="tg-hero-summary">
      I use MRI, EEG, sleep recordings, and clinical follow-up to study early changes in isolated REM sleep behavior disorder (iRBD) and Parkinson’s disease.
    </p>
  </div>
  <figure class="tg-research-film">
    <video
      aria-label="Research overview"
      aria-describedby="tg-research-film-description"
      controls
      playsinline
      preload="none"
      poster="{{ '/assets/img/tg-research-overview-poster.jpg' | relative_url }}"
      width="1280"
      height="720"
    >
      <source src="{{ '/assets/video/tg-research-overview.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/assets/video/tg-research-overview.mp4' | relative_url }}">Open the research video</a>
    </video>
    <figcaption>
      <strong>Research overview · 17 sec</strong>
      <span id="tg-research-film-description">AI-generated illustrations of brain imaging, sleep recordings, and clinical follow-up.</span>
    </figcaption>
  </figure>
  <div class="tg-home-details">
    <ul class="tg-affiliations">
      <li><strong>Researcher</strong> at Seoul National University Hospital (ENSLAB)</li>
      <li><strong>Research collaborator</strong> with the <a href="https://sites.google.com/usc.edu/nidll/about">NIDLL</a> at the University of Southern California</li>
    </ul>
    <div class="tg-actions">
      <a class="tg-button" href="#tg-papers-title">Selected publications <span aria-hidden="true">↓</span></a>
      <a class="tg-text-link" href="{{ '/research/' | relative_url }}">Explore research <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<section class="tg-section tg-featured-publications" aria-labelledby="tg-papers-title">
  <div class="tg-section-heading">
    <h2 id="tg-papers-title">Selected publications</h2>
    <a class="tg-text-link" href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
  </div>
  <div class="tg-featured-grid">
    {% for item in site.data.highlights %}
      {% assign figure_url = item.image | prepend: '/assets/img/' | relative_url %}
      <article class="tg-featured-article" aria-labelledby="tg-highlight-{{ forloop.index }}">
        <a class="tg-featured-graphic" href="{{ figure_url }}" aria-describedby="tg-highlight-{{ forloop.index }}">
          <img src="{{ figure_url }}" alt="{{ item.alt | escape }}" width="{{ item.width }}" height="{{ item.height }}" loading="lazy" decoding="async">
          <span class="tg-featured-caption">View full-size figure <span aria-hidden="true">↗</span></span>
        </a>
        <div class="tg-featured-copy">
          <p class="tg-kicker">{{ item.journal | escape }} · {{ item.year }}</p>
          <h3 id="tg-highlight-{{ forloop.index }}">{{ item.title | escape }}</h3>
          <p class="tg-featured-finding">{{ item.finding | escape }}</p>
          {% if item.stat %}
            <p class="tg-featured-stat">
              <strong>{{ item.stat }}</strong>
              <span>{{ item.stat_caption | escape }}</span>
            </p>
          {% endif %}
          <a class="tg-text-link" href="{{ item.url }}" aria-describedby="tg-highlight-{{ forloop.index }}">Read article <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    {% endfor %}
  </div>
</section>

<section class="tg-section" aria-labelledby="tg-research-title">
  <div class="tg-section-heading">
    <h2 id="tg-research-title">How I study progression</h2>
    <a class="tg-text-link" href="{{ '/research/' | relative_url }}">Research overview <span aria-hidden="true">→</span></a>
  </div>
  <div class="tg-research-pathways">
    <article>
      <a class="tg-pathway-link" href="{{ '/research/' | relative_url }}#brain-circuits">
        <img src="{{ '/assets/img/tg-research-mri.jpg' | relative_url }}" alt="" width="720" height="540" loading="lazy" decoding="async">
        <div class="tg-pathway-copy">
          <h3>Brain imaging <span aria-hidden="true">→</span></h3>
          <p>Study structural and functional changes in brain circuits in Parkinson’s disease.</p>
        </div>
      </a>
    </article>
    <article>
      <a class="tg-pathway-link" href="{{ '/research/' | relative_url }}#sleep-and-eeg">
        <img src="{{ '/assets/img/tg-research-eeg.jpg' | relative_url }}" alt="" width="720" height="540" loading="lazy" decoding="async">
        <div class="tg-pathway-copy">
          <h3>Sleep and EEG <span aria-hidden="true">→</span></h3>
          <p>Quantify features of sleep physiology and brain activity that may help predict clinical progression.</p>
        </div>
      </a>
    </article>
    <article>
      <a class="tg-pathway-link" href="{{ '/research/' | relative_url }}#clinical-trajectories">
        <img src="{{ '/assets/img/tg-research-followup.jpg' | relative_url }}" alt="" width="720" height="540" loading="lazy" decoding="async">
        <div class="tg-pathway-copy">
          <h3>Clinical follow-up <span aria-hidden="true">→</span></h3>
          <p>Study how motor, cognitive, and mood symptoms change across visits in iRBD.</p>
        </div>
      </a>
    </article>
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
