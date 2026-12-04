---
layout: tg-academic
permalink: /
description: Tae-Gon Noh studies why patients with similar clinical findings follow different neurodegenerative trajectories.
stylesheet: tg-home.css
additional_portraits:
  - file: graduation-group.webp
    alt: A graduate in cap and gown holding flowers with four others in the lab.
  - file: graduation-lab.webp
    alt: A graduate and a colleague pointing to a whiteboard in the lab.
  - file: graduation-campus.webp
    alt: Five people celebrating graduation together on campus with flowers and a diploma.
  - file: degree-ceremony.webp
    alt: Two people in suits at the Pusan National University degree ceremony.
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
    {% assign photo_count = page.additional_portraits | size | plus: 1 %}
    <div class="tg-portrait-gallery" role="region" aria-roledescription="carousel" aria-label="Profile photos">
      <div class="tg-portrait-track" id="tg-profile-photos" tabindex="0" role="group" aria-label="Photos">
        <div class="tg-portrait-crop" role="group" aria-roledescription="slide" aria-label="1 of {{ photo_count }}">
          <img class="tg-story-portrait" src="{{ '/assets/img/tg-profile-20260608.jpg' | relative_url }}" alt="Tae-Gon Noh speaking at a lectern" width="1220" height="1466">
        </div>
        {% for photo in page.additional_portraits %}
          <div class="tg-portrait-crop" role="group" aria-roledescription="slide" aria-label="{{ forloop.index | plus: 1 }} of {{ photo_count }}">
            <img class="tg-group-portrait" src="{{ photo.file | prepend: '/assets/img/profile/' | relative_url }}" alt="{{ photo.alt | escape }}" width="1008" height="720" loading="lazy" decoding="async">
          </div>
        {% endfor %}
      </div>
      <div class="tg-photo-controls" hidden>
        <button type="button" class="tg-photo-prev" aria-label="Previous photo" aria-controls="tg-profile-photos"><span aria-hidden="true">←</span></button>
        <span class="tg-photo-count" aria-live="polite" aria-atomic="true">1 / {{ photo_count }}</span>
        <button type="button" class="tg-photo-next" aria-label="Next photo" aria-controls="tg-profile-photos"><span aria-hidden="true">→</span></button>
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
        aria-label="What should we measure next? A 15-second silent research film"
        aria-describedby="tg-film-summary"
        controls
        playsinline
        preload="none"
        poster="{{ '/assets/img/tg-research-abstract-15s.jpg' | relative_url }}"
        width="1280"
        height="720"
      >
        <source src="{{ '/assets/video/tg-research-abstract-15s.mp4' | relative_url }}" type="video/mp4">
        <track kind="descriptions" src="{{ '/assets/video/tg-research-abstract-15s.vtt' | relative_url }}" srclang="en" label="English visual descriptions">
        <a href="{{ '/assets/video/tg-research-abstract-15s.mp4' | relative_url }}">Open the 15-second research film</a>
      </video>
      <button class="tg-film-play" type="button" hidden>Play film (15 sec)</button>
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

<script src="{{ '/assets/js/tg-portrait-gallery.js' | relative_url }}" defer></script>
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
