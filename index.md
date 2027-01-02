---
layout: default
title: ネーベンブッフ
sitemap: true
description: "クラシック音楽やビールを入り口に、作品を聴いたときの疑問、ドイツで出会った味や風景、暮らしと社会のことを書いています。"
---

<div class="nb-home home-page">
<nav class="first-reads" aria-labelledby="first-reads-title">
    <h2 id="first-reads-title">はじめての方へ</h2>
    <ul>
      <li><span class="first-reads-genre">クラシック</span><a href="{% post_url 2026-12-25-beethoven-01 %}">ベートーヴェンの恋文を、曜日から読み解く</a></li>
      <li><span class="first-reads-genre">ビール</span><a href="{% post_url 2026-12-20-diary17 %}">ブドヴァルはどんな味？ チェコで出会ったビール</a></li>
      <li><span class="first-reads-genre">暮らしと社会</span><a href="{% post_url 2026-12-21-young-carers %}">祖母を介護した年月は、履歴書にどう書く？</a></li>
    </ul>
  </nav>
  <nav class="nb-topic-nav" aria-label="分野別の記事一覧">
    <h2>分野から探す</h2>
    <ul>
      {% assign nb_home_groups = 'クラシック,ビール,暮らしと社会,留学日記,エッセイ' | split: ',' %}
      {% for group in nb_home_groups %}
        <li><a href="{{ '/archive/' | relative_url }}?category={{ group | url_encode }}" data-nb-event="nb_home_category_select">{{ group }}</a></li>
      {% endfor %}
    </ul>
  </nav>
{% assign featured = site.posts | first %}
{% if featured %}
{% include nb-cover-info.html entry=featured %}
<a class="nb-hero{% if nb_cover == '' %} nb-hero-text{% endif %}" href="{{ featured.url | relative_url }}">
  {% if nb_cover != '' %}<div class="nb-heropic{% if nb_cover_source %} nb-thumb-credit{% endif %}"><img src="{{ nb_cover | relative_url }}" alt="{{ nb_cover_alt | escape }}" fetchpriority="high" width="820" height="500">{% if nb_cover_caption %}<span>{{ nb_cover_caption | escape }}</span>{% endif %}</div>{% endif %}
  <div class="nb-herocopy">
    <span class="nb-eyebrow">新着　／　{{ featured.date | date: "%Y.%m.%d" }}</span>
    <h2>{% include nb-reader-title.html entry=featured %}</h2>
    <p>{{ featured.description | default: featured.excerpt | strip_html | normalize_whitespace | truncate: 150 | escape_once }}</p>
    <span class="nb-go">記事を読む →</span>
  </div>
</a>
{% endif %}
<div class="nb-desk">
  <section class="home-section nb-latest">
    <div class="home-section-heading"><h2>新着記事</h2><span>Latest entries</span></div>
    <ul class="nb-list">{% for post in site.posts offset:1 limit:6 %}{% include nb-reader-card.html entry=post %}{% endfor %}</ul>
    <a class="nb-more" href="{{ '/archive/' | relative_url }}">すべての記事を見る <span>{{ site.posts.size }}本 →</span></a>
  </section>
  <aside class="nb-sidebar">
  {% assign nb_first = site.posts | where: "url", "/beethoven/letters/" | first %}
{% if nb_first %}
  <section class="home-section">
  <div class="home-section-heading"><h2>特集と連載</h2><span>SPECIAL</span></div>
  <div class="featured-article">
    <p class="magazine-label">1770 — 1827　／　没後200年へ</p>
    <h3><a href="{{ '/beethoven/' | relative_url }}">ベートーヴェンの愛と喜び</a></h3>
    <p>ところで、エリーゼって誰？　音楽室でおなじみのあの人を、恋文や旅の話から。</p>
    <a href="{{ '/series/' | relative_url }}">連載から読む →</a>
  </div>
</section>

  {% endif %}
  <section class="home-profile">

    <img
      class="home-avatar"
      src="{{ '/images/profile.webp' | relative_url }}"
      alt="さかたのプロフィール画像"
    >

    <div class="home-profile-content">
      <h2 class="home-author">さかた</h2>

      <p class="home-description">
        クラシック音楽とビールを中心に、文化・歴史・思想・社会など、
        気になったことを調べて書いています。
      </p>

      <div class="home-profile-links">
        <a href="{{ '/about.html' | relative_url }}">プロフィール</a>
        <a href="https://note.com/classicalstudent" target="_blank" rel="noopener noreferrer">Note</a>
        <a href="https://x.com/berlin_log" target="_blank" rel="noopener noreferrer">X</a>
      </div>
    </div>

  </section>
  <!-- 公開済みの記事から一つだけ選ぶ -->
  {% assign nb_pool = '' | split: '' %}
  {% assign nb_now = site.time | date: '%s' | plus: 0 %}
  {% for post in site.posts %}
    {% assign nb_when = post.date | date: '%s' | plus: 0 %}
    {% if post.published != false and post.draft != true and nb_when <= nb_now %}
      {% unless post.redirect_to or post.path contains '_drafts/' %}
        {% assign nb_random_path = post.url | relative_url %}
        {% assign nb_pool = nb_pool | push: nb_random_path %}
      {% endunless %}
    {% endif %}
  {% endfor %}
  <section class="home-section" aria-labelledby="random-read-title">
    <h2 class="random-heading">
      <a id="random-read" class="random-read" href="{{ '/archive/' | relative_url }}" data-posts="{{ nb_pool | jsonify | escape }}">
        <span><span class="random-read-title" id="random-read-title" lang="en">You will like…</span><span class="random-read-note" id="random-read-note">一覧から次に読む記事を選ぶ</span></span>
        <span class="random-read-arrow" aria-hidden="true">→</span>
      </a>
    </h2>
  </section>
  <script>
  (() => {
    const link = document.getElementById('random-read');
    const note = document.getElementById('random-read-note');
    const posts = JSON.parse(link.dataset.posts).filter(path => {
      if (typeof path !== 'string' || !path.startsWith('/')) return false;
      try { return new URL(path, location.href).origin === location.origin; }
      catch (_) { return false; }
    });
    if (!posts.length) return; // The archive link also works without JavaScript.
    const key = 'nebenbuch-last-random-article';
    let last = '';
    try { last = sessionStorage.getItem(key) || ''; } catch (_) {}
    function choose() {
      const options = posts.length > 1 ? posts.filter(path => path !== last) : posts;
      link.setAttribute('href', options[Math.floor(Math.random() * options.length)]);
    }
    function remember() {
      last = link.getAttribute('href');
      try { sessionStorage.setItem(key, last); } catch (_) {}
      // Keep native click, Enter, and open-in-new-tab behavior.
      setTimeout(choose, 0);
    }
    choose();
    note.textContent = 'ランダムに記事をひとつ読む';
    link.addEventListener('click', remember);
    link.addEventListener('auxclick', event => { if (event.button === 1) remember(); });
    window.addEventListener('pageshow', event => { if (event.persisted) choose(); });
  })();
  </script>
  </aside>
</div>
<!-- マガジン -->
  <section class="home-section">

    <div class="home-section-heading">
      <h2>マガジン</h2>
      <span>MAGAZINES</span>
    </div>

    <div class="magazine-grid">

      {% for magazine in site.data.magazines %}

        {% assign magazine_count = 0 %}

        {% for post in site.posts %}
          {% if post.magazines contains magazine.id %}
            {% assign magazine_count = magazine_count | plus: 1 %}
          {% endif %}
        {% endfor %}

        <a class="magazine-card" href="{{ magazine.url | relative_url }}">

          <p class="magazine-label">MAGAZINE</p>

          <h3 class="magazine-title">
            {{ magazine.title }}
          </h3>

          <p class="magazine-description">
            {{ magazine.description }}
          </p>

          <span class="magazine-count">
            {{ magazine_count }} 件の記事
          </span>

        </a>

      {% endfor %}

    </div>

  </section>

</div>
