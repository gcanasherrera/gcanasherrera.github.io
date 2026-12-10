---
layout: about
title: home
permalink: /
subtitle: >
  <span class="home-name">Guadalupe Cañas-Herrera</span>
  <span class="home-role">Cosmologist · Veni Research Fellow at <a href="https://www.universiteitleiden.nl/en/science/astronomy">Leiden Observatory</a></span>

selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: true
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<style>
  .post-header { text-align: center; margin-bottom: 1.5rem; }
  .post-header .post-title:empty { display: none; }
  .home-name { display: block; font-size: 2.4rem; font-weight: 300; line-height: 1.2; margin-bottom: 0.4rem; color: var(--global-text-color); }
  .home-role { display: block; font-size: 1.05rem; }
  .home-photo { width: 200px; height: 200px; object-fit: cover; object-position: center 20%; border-radius: 50% !important; }
  .home-contact { font-size: 0.95rem; color: var(--global-text-color-light); line-height: 1.6; }
  .post article > h2, .post article > .news { max-width: 640px; margin-left: auto; margin-right: auto; }
  .post article > h2 { font-size: 1.4rem; text-align: center; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--global-divider-color); }
  .post article > .news table { margin-bottom: 0; }
  .post article > .news th { width: 8.5rem !important; font-weight: 400; color: var(--global-text-color-light); white-space: nowrap; }
  .post article > .social { margin-top: 2.5rem; }
  .post article > .social .contact-icons { font-size: 2rem; }
  .post article > .social .contact-icons a { margin: 0 0.4rem; }
</style>

<div class="text-center">
  <img src="{{ '/assets/img/profile-1.png' | relative_url }}" alt="Guadalupe Cañas-Herrera" class="home-photo z-depth-1 rounded-circle mb-4">

  <p class="mx-auto" style="max-width: 640px;">
    Welcome! I’m Dr. Guadalupe Cañas-Herrera, a Spanish cosmologist based in the Netherlands. My research sits at the interface between theory and observations, with a strong focus on combining diverse astronomical probes and advanced data-analysis techniques to extract robust cosmological information.
  </p>

  <p class="mx-auto" style="max-width: 640px;">
    Read more <a href="{{ '/about/' | relative_url }}">about me</a>, my <a href="{{ '/science/' | relative_url }}">science</a> and my <a href="{{ '/software/' | relative_url }}">software</a>.
  </p>

  <p class="home-contact mt-4 mb-0">
    Leiden Observatory, office 3.35 · Gorlaeus Building, Einsteinweg 55 · Leiden, the Netherlands
  </p>
</div>
