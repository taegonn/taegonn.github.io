---
layout: tg-academic
permalink: /
description: Tae-Gon Noh studies why patients with similar clinical findings follow different neurodegenerative trajectories.
stylesheet: tg-home.css
asset_revision: full-frame
profile_photos:
  - file: tg-profile-20260608.jpg
    label: At the lectern
    alt: Tae-Gon Noh speaking at a lectern
    width: 1220
    height: 1466
  - file: profile/graduation-group.webp
    label: Graduation in the lab
    alt: A graduate in cap and gown holding flowers with four others in the lab.
    width: 1008
    height: 1024
  - file: profile/graduation-lab.webp
    label: At the whiteboard
    alt: A graduate and a colleague pointing to a whiteboard in the lab.
    width: 1008
    height: 1344
  - file: profile/graduation-campus.webp
    label: Graduation on campus
    alt: Five people celebrating graduation together on campus with flowers and a diploma.
    width: 1187
    height: 1000
  - file: profile/degree-ceremony.webp
    label: Degree ceremony
    alt: Two people in suits at the Pusan National University degree ceremony.
    width: 736
    height: 981
---

<section class="tg-wrap tg-story-hero" aria-labelledby="tg-profile-name">
  <div class="tg-story-intro">
    <h1 class="tg-story-name" id="tg-profile-name">Tae-Gon Noh <span lang="ko">노태곤</span></h1>
    <h2 id="tg-story-question">Why do similar patients progress differently?</h2>
    <p class="tg-story-summary">
      I study early neurodegeneration across repeated visits, connecting sleep physiology, EEG, and brain circuitry to the clinical course of isolated REM sleep behavior disorder and Parkinson’s disease.
    </p>
    <a class="tg-button" href="{{ '/research/' | relative_url }}">Explore my research</a>
  </div>
  <figure class="tg-profile">
    {% assign photo_count = page.profile_photos | size %}
    <div class="tg-portrait-gallery" role="region" aria-roledescription="carousel" aria-label="Profile photos">
      <div class="tg-portrait-track" id="tg-profile-photos" tabindex="0" role="group" aria-label="Photos">
        {% for photo in page.profile_photos %}
          <div class="tg-portrait-slide" role="group" aria-roledescription="slide" aria-label="{{ forloop.index }} of {{ photo_count }}">
            <img {% if forloop.first %}class="tg-story-portrait"{% else %}loading="lazy"{% endif %}
              src="{{ photo.file | prepend: '/assets/img/' | relative_url }}{% unless forloop.first %}?v={{ page.asset_revision }}{% endunless %}"
              alt="{{ photo.alt | escape }}" width="{{ photo.width }}" height="{{ photo.height }}" decoding="async">
          </div>
        {% endfor %}
      </div>
      <div class="tg-photo-controls" hidden>
        <div class="tg-photo-index" role="group" aria-label="Choose a photo">
          {% for photo in page.profile_photos %}
            {% assign thumbnail = photo.file | split: '/' | last | split: '.' | first | append: '.webp' %}
            <button class="tg-photo-choice" type="button" aria-controls="tg-profile-photos"
              aria-label="Show photo {{ forloop.index }} of {{ photo_count }}, {{ photo.label | escape }}"
              {% if forloop.first %}aria-current="true"{% else %}tabindex="-1"{% endif %}>
              <img src="{{ thumbnail | prepend: '/assets/img/profile/thumbs/' | relative_url }}" alt="" width="{{ photo.width }}" height="{{ photo.height }}" decoding="async">
            </button>
          {% endfor %}
        </div>
        <div class="tg-photo-pagination">
          <span class="tg-photo-count" aria-live="polite" aria-atomic="true">1 / {{ photo_count }}</span>
          <button type="button" class="tg-photo-prev" aria-label="Previous photo" aria-controls="tg-profile-photos"></button>
          <button type="button" class="tg-photo-next" aria-label="Next photo" aria-controls="tg-profile-photos"></button>
        </div>
      </div>
    </div>
    <figcaption class="tg-story-affiliation">
      Researcher, Seoul National University Hospital<br>
      Research collaborator, <a href="https://sites.google.com/usc.edu/nidll/about">USC NIDLL</a>
    </figcaption>
  </figure>
</section>

<section class="tg-section tg-research-film" id="research-film" aria-labelledby="tg-film-title">
  <div class="tg-wrap">
    <div class="tg-film-player">
      <video
        aria-label="What should we measure next? A 15-second research film with English narration"
        aria-describedby="tg-film-summary"
        controls
        playsinline
        preload="none"
        poster="{{ '/assets/img/tg-research-abstract-15s.jpg' | relative_url }}"
        width="1280"
        height="720"
      >
        <source src="{{ '/assets/video/tg-research-abstract-15s.mp4' | relative_url }}?v=narrated" type="video/mp4">
        <track kind="captions" src="{{ '/assets/video/tg-research-abstract-15s.en.vtt' | relative_url }}" srclang="en" label="English captions">
        <track kind="descriptions" src="{{ '/assets/video/tg-research-abstract-15s.vtt' | relative_url }}" srclang="en" label="English visual descriptions">
        <a href="{{ '/assets/video/tg-research-abstract-15s.mp4' | relative_url }}?v=narrated">Open the 15-second research film</a>
      </video>
      <button class="tg-film-play" type="button" hidden>Play with sound (15 sec)</button>
    </div>
    <div class="tg-film-intro">
      <h2 id="tg-film-title">What should we measure next?</h2>
      <p id="tg-film-summary">Two patients can have similar symptoms at their first visit. I use EEG, brain imaging, and clinical follow-up to study whether their paths diverge because they started at different disease stages or because one is progressing faster.</p>
    </div>
  </div>
</section>

<section class="tg-wrap tg-section tg-publication-highlights" aria-labelledby="tg-papers-title">
  <div class="tg-section-heading">
    <h2 id="tg-papers-title">Publication highlights</h2>
    <a class="tg-text-link" href="{{ '/publications/' | relative_url }}">Full citations</a>
  </div>
  <div class="tg-paper-gallery">
    {% for paper in site.data.publications.peer_reviewed %}
      {% assign figure = site.data.paper_figures[paper.doi] %}
      {% assign figure_title = figure.short_title | default: paper.title %}
      <article class="tg-paper-highlight" aria-labelledby="tg-paper-title-{{ forloop.index }}">
        {% if figure.image %}
          {% assign local_figure = figure.image | prepend: '/assets/img/papers/' | relative_url %}
          {% assign full_figure = figure.full_image | default: figure.image | prepend: '/assets/img/papers/' | relative_url %}
          <a class="tg-paper-image" href="{{ full_figure }}" aria-label="Enlarge {{ figure.figure_name | escape }} for {{ figure_title | escape }}">
            <img src="{{ local_figure }}"
              {% if forloop.first and figure.full_width %}
                srcset="./assets/img/papers/{{ figure.image | escape }} {{ figure.width }}w, ./assets/img/papers/{{ figure.full_image | escape }} {{ figure.full_width }}w"
                sizes="(max-width: 39rem) 90vw, (max-width: 80rem) 46vw, 38rem"
              {% endif %}
              alt="{{ figure.alt | escape }}" width="{{ figure.width }}" height="{{ figure.height }}" loading="lazy" decoding="async">
          </a>
        {% endif %}
        <div class="tg-paper-description">
          <p class="tg-paper-journal"><cite>{{ paper.venue | escape }}</cite> <time>{{ paper.year }}</time></p>
          <h3 id="tg-paper-title-{{ forloop.index }}"><a href="{{ paper.url | escape }}">{{ figure_title | escape }}</a></h3>
          {% if figure.caption %}
            <p class="tg-paper-takeaway">{{ figure.caption | escape }}</p>
          {% endif %}
          {% if figure.source_url %}
            <p class="tg-paper-source">
              <a href="{{ figure.source_url | escape }}">{{ figure.figure_name | escape }}{% if figure.credit %}, {{ figure.credit | escape }}{% endif %}</a>
              {% if figure.license_url %}<a href="{{ figure.license_url | escape }}">{{ figure.license_name | escape }}</a>{% endif %}
            </p>
          {% endif %}
        </div>
      </article>
    {% endfor %}
  </div>
</section>

<script src="{{ '/assets/js/tg-portrait-gallery.js' | relative_url }}?v={{ page.asset_revision }}" defer></script>
<script src="{{ '/assets/js/tg-research-film.js' | relative_url }}" defer></script>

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
