---
layout: default
title: ネーベンブッフ
sitemap: true
description: "クラシック音楽やビールを入り口に、作品を聴いたときの疑問、ドイツで出会った味や風景、暮らしと社会のことを書いています。"
---

<style>
  .home-page {
    max-width: 780px;
    margin: 0 auto;
    color: #242424;
  }

  /* プロフィール */
  .home-profile {
    display: flex;
    align-items: center;
    gap: 23px;
    padding: 24px 0 30px;
    border-bottom: 1px solid #e8e8e8;
  }

  .home-avatar {
    flex: 0 0 82px;
    width: 82px;
    height: 82px;
    object-fit: cover;
    border-radius: 50%;
    border: 1px solid #e5e5e5;
  }

  .home-profile-content {
    min-width: 0;
    flex: 1;
  }

  .home-author {
    margin: 0 0 7px;
    font-size: 1.3em;
    font-weight: 600;
  }

  .home-description {
    margin: 0;
    color: #454545;
    font-size: 0.88em;
    line-height: 1.9;
  }

  .home-profile-links {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-top: 10px;
  }

  .home-profile-links a {
    color: #505050;
    font-size: 0.8em;
    text-decoration: none;
  }

  .home-profile-links a:hover {
    color: #222;
  }

  /* 共通セクション */
  .home-page > section.home-section {
    margin-top: 0;
    padding-top: 56px;
  }

  .home-section-heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #e5e5e5;
  }

  .home-section-heading h2 {
    margin: 0;
    font-size: 1.3em;
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .home-section-heading span {
    color: #606060;
    font-size: 0.72em;
    letter-spacing: 0.12em;
  }

  /* 初めて訪れた読者が、自分の関心から選べる三つの入口 */
  .first-reads {
    padding: 18px 0 16px;
    border-bottom: 1px solid #e5e5e5;
  }
  .first-reads h2 {
    margin: 0 0 10px;
    color: #242424;
    font-size: 1.04rem;
    font-weight: 600;
    line-height: 1.5;
  }
  .first-reads ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0 1.2rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .first-reads li { min-width: 0; line-height: 1.55; }
  .first-reads-genre { display: block; color: #555; font: 500 .78rem/1.55 sans-serif; }
  .first-reads a {
    display: inline-block;
    padding: 3px 0;
    color: #693944;
    font-size: .94rem;
    text-decoration: underline;
    text-underline-offset: .2em;
    overflow-wrap: anywhere;
  }
  .first-reads a:hover { color: #382128; }
  .first-reads a:focus-visible { outline: 2px solid #693944; outline-offset: 3px; }
  @media screen and (max-width: 600px) {
    .first-reads { padding: 14px 0; }
    .first-reads h2 { margin-bottom: 5px; }
    .first-reads ul { grid-template-columns: 1fr; gap: .2rem; }
    .first-reads li { display: grid; grid-template-columns: 5.6em minmax(0, 1fr); gap: .35rem; align-items: baseline; }
    .first-reads a { padding: 5px 0; }
  }

  /* 特集と連載・ランダム記事 */
  .featured-article {
    padding: 20px 22px;
    background: #f7f7f5;
    border-radius: 7px;
  }

  .featured-article h3 {
    margin: 0 0 10px;
    font-size: 1.13em;
    font-weight: 600;
    line-height: 1.7;
  }

  .featured-article h3 a {
    color: #242424;
    text-decoration: none;
  }

  .featured-article h3 a:hover,
  .article-title a:hover {
    text-decoration: underline;
  }

  .random-heading { margin: 0; }
  .random-read {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1em;
    padding: 16px 20px;
    border: 1px solid #dcdcd6;
    border-radius: 7px;
    background: #f7f7f5;
    color: #242424;
    text-decoration: none;
    line-height: 1.4;
  }
  .random-read:hover { border-color: #777; }
  .random-read:focus-visible { outline: 3px solid #62394a; outline-offset: 3px; }
  .random-read-title { font: 600 1.35rem/1.3 Georgia, serif; }
  .random-read-note { display: block; margin-top: .3em; color: #505050; font: 400 .85rem/1.65 sans-serif; }
  .random-read-arrow { flex: none; font-size: 1.2rem; }

  /* 最新記事 */
  .article-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .article-item {
    padding: 17px 0;
    border-bottom: 1px solid #eeeeee;
  }

  .article-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 13px;
    margin-bottom: 6px;
    color: #606060;
    font-size: 0.73em;
  }

  .article-title {
    margin: 0;
    font-size: 1em;
    font-weight: 600;
    line-height: 1.7;
  }

  .article-title a {
    color: #242424;
    text-decoration: none;
  }

  .article-excerpt {
    margin: 6px 0 0;
    color: #505050;
    font-size: 0.82em;
    line-height: 1.7;
  }

  .home-more {
    display: block;
    width: fit-content;
    margin: 18px auto 0;
    color: #383838;
    font-size: 0.85em;
    text-decoration: none;
  }

  .home-more:hover {
    text-decoration: underline;
  }

  /* マガジン */
  .magazine-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 13px;
  }

  .magazine-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 18px 15px;
    border: 1px solid #e5e5e5;
    border-radius: 7px;
    color: inherit;
    text-decoration: none;
    transition: background 0.2s, border-color 0.2s;
  }

  .magazine-card:hover {
    background: #f8f8f6;
    border-color: #c9c9c3;
  }

  .magazine-label {
    margin: 0 0 10px;
    color: #606060;
    font-size: 0.68em;
    letter-spacing: 0.12em;
  }

  .magazine-title {
    margin: 0 0 8px;
    color: #242424;
    font-size: 1em;
    font-weight: 600;
    line-height: 1.6;
  }

  .magazine-description {
    margin: 0;
    color: #505050;
    font-size: 0.78em;
    line-height: 1.7;
  }

  .magazine-count {
    margin-top: auto;
    padding-top: 15px;
    color: #606060;
    font-size: 0.73em;
  }

  .magazine-empty {
    margin: 12px 0 0;
    color: #606060;
    font-size: 0.75em;
    line-height: 1.6;
  }

  /* スマートフォン */
  @media screen and (max-width: 600px) {
    .home-profile {
      gap: 15px;
      padding: 18px 0 24px;
    }

    .home-avatar {
      flex-basis: 65px;
      width: 65px;
      height: 65px;
    }

    .home-author {
      font-size: 1.15em;
    }

    .home-description {
      font-size: 0.8em;
      line-height: 1.75;
    }

    .home-page > section.home-section {
      padding-top: 36px;
    }

    .featured-article {
      padding: 16px;
    }

    .magazine-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .magazine-card {
      padding: 15px 16px;
    }

    .magazine-count {
      padding-top: 10px;
    }
  }
</style>

<div class="home-page">

  <!-- プロフィール -->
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

  <nav class="first-reads" aria-labelledby="first-reads-title">
    <h2 id="first-reads-title">はじめての方へ</h2>
    <ul>
      <li><span class="first-reads-genre">クラシック</span><a href="{% post_url 2026-12-25-beethoven-01 %}">ベートーヴェンの恋文を、曜日から読み解く</a></li>
      <li><span class="first-reads-genre">ビール</span><a href="{% post_url 2026-12-20-diary17 %}">チェコで飲んだブドヴァル。麦の甘みを日本でも</a></li>
      <li><span class="first-reads-genre">暮らしと社会</span><a href="{% post_url 2026-12-21-young-carers %}">祖母を介護した年月は、履歴書にどう書く？</a></li>
    </ul>
  </nav>

  <!-- 公開済みの記事から一つだけ選ぶ -->
  {% assign nb_pool = '' | split: '' %}
  {% assign nb_now = site.time | date: '%s' | plus: 0 %}
  {% for post in site.posts %}
    {% assign nb_when = post.date | date: '%s' | plus: 0 %}
    {% if post.published != false and post.draft != true and nb_when <= nb_now %}
      {% unless post.redirect_to or post.path contains '_drafts/' %}
        {% assign nb_path = post.url | relative_url %}
        {% assign nb_pool = nb_pool | push: nb_path %}
      {% endunless %}
    {% endif %}
  {% endfor %}
  <section class="home-section" aria-labelledby="random-read-title">
    <h2 class="random-heading">
      <a id="random-read" class="random-read" href="{{ '/archive/' | relative_url }}" data-posts="{{ nb_pool | jsonify | escape }}">
        <span><span class="random-read-title" id="random-read-title" lang="en">You will like…</span><span class="random-read-note" id="random-read-note">記事一覧から、次の一本を。</span></span>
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

{% assign nb_first = site.posts | where: "nb_episode", 1 | first %}
{% if nb_first %}
  <section class="home-section">
  <div class="home-section-heading"><h2>特集と連載</h2><span>SPECIAL</span></div>
  <div class="featured-article">
    <p class="magazine-label">1770 — 1827　／　没後200年へ</p>
    <h3><a href="{{ '/beethoven/' | relative_url }}">ベートーヴェンを、もう少し好きになる。</a></h3>
    <p>ところで、エリーゼって誰？　音楽室でおなじみのあの人を、恋文や旅の話から。</p>
    <a href="{{ '/series/' | relative_url }}">連載から読む →</a>
  </div>
</section>

  {% endif %}
  <!-- 最新記事 -->
  <section class="home-section">

    <div class="home-section-heading">
      <h2>記事一覧</h2>
      <span>ARTICLES</span>
    </div>

    <ul class="article-list">

      {% for post in site.posts limit:7 %}

        <li class="article-item">

          <div class="article-meta">
            <time>{{ post.date | date: "%Y.%m.%d" }}</time>

            {% if post.tags.size > 0 %}
              <span>{{ post.tags | join: " / " }}</span>
            {% endif %}
          </div>

          <h3 class="article-title">
            <a href="{{ post.url | relative_url }}">
              {% include nb-heading.html entry=post %}
            </a>
          </h3>

          <p class="article-excerpt">
            {{ post.excerpt | strip_html | strip_newlines | truncate: 100 }}
          </p>

        </li>

      {% endfor %}

    </ul>

    <a class="home-more" href="{{ '/archive/' | relative_url }}">
      すべての記事を見る →
    </a>

  </section>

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
