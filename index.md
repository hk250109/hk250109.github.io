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

  /* おすすめ記事 */
  .featured-article {
    padding: 20px 22px;
    background: #f7f7f5;
    border-radius: 7px;
  }

  .featured-label {
    margin: 0 0 9px;
    color: #595959;
    font-size: 0.72em;
    letter-spacing: 0.13em;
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

  .featured-excerpt {
    margin: 0;
    color: #505050;
    font-size: 0.85em;
    line-height: 1.8;
  }

  .featured-more {
    display: inline-block;
    margin-top: 12px;
    color: #383838;
    font-size: 0.82em;
  }

  .reader-entrances { margin: 1.1rem 0 0; }
  .reader-entrances h3 { margin:0 0 .45rem; font-size:.98rem; }
  .reader-entrances ul { margin:0; padding:0 0 0 1.3em; font-size:.92rem; line-height:1.85; }
  .reader-entrances a { text-underline-offset:.18em; }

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

  <!-- おすすめ記事 -->
  {% assign pinned_title = "ドイツで『第九』を聴いて、人生の解像度が少し上がった話" %}
  {% assign pinned_post = site.posts | where: "title", pinned_title | first %}

  {% if pinned_post %}
  <section class="home-section">

    <div class="home-section-heading">
      <h2>おすすめの記事</h2>
      <span>FEATURED</span>
    </div>

    <div class="featured-article">
      <p class="featured-label">PICK UP</p>

      <h3>
        <a href="{{ pinned_post.url | relative_url }}">
          {{ pinned_post.title }}
        </a>
      </h3>

      <p class="featured-excerpt">
        {{ pinned_post.excerpt | strip_html | strip_newlines | truncate: 130 }}
      </p>

      <a class="featured-more" href="{{ pinned_post.url | relative_url }}">
        記事を読む →
      </a>
    </div>

    <nav class="reader-entrances" aria-labelledby="reader-entrances-title">
      <h3 id="reader-entrances-title">気になる話から読む</h3>
      <ul>
        {% assign nb_flute_intro = site.posts | where: 'series', 'magic-flute' | sort: 'series_order' | first %}
        {% if nb_flute_intro %}<li><a href="{{ nb_flute_intro.url | relative_url }}">『魔笛』のあらすじと、夜の女王がアリアを歌う場面</a></li>{% endif %}
        {% assign nb_beer_intro = site.posts | where: 'slug', 'diary17' | first %}
        {% if nb_beer_intro %}<li><a href="{{ nb_beer_intro.url | relative_url }}">チェコで飲んだビール、ブドヴァルはどんな味？</a></li>{% endif %}
        {% assign nb_care_intro = site.posts | where: 'slug', 'young-carers' | first %}
        {% if nb_care_intro %}<li><a href="{{ nb_care_intro.url | relative_url }}">祖母を介護した経験は、履歴書にどう書けばいい？</a></li>{% endif %}
      </ul>
    </nav>
  </section>
  {% endif %}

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

      {% assign latest_count = 0 %}

      {% for post in site.posts %}

        {% if post.title != pinned_title and latest_count < 7 %}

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

        {% assign latest_count = latest_count | plus: 1 %}

        {% endif %}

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
