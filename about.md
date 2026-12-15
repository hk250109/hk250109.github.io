---
layout: default
title: About Me
---

<style>
  .about-page {
    max-width: 780px;
    margin: 0 auto;
    color: #333;
  }

  /* プロフィール上部 */
  .about-cover {
    padding: 30px 24px;
    margin-bottom: 0;
    background: #f3f4f1;
    border-radius: 10px 10px 0 0;
    text-align: center;
  }

  .about-cover-label {
    color: #777;
    font-size: 0.72em;
    letter-spacing: 0.2em;
    margin: 0;
  }

  .about-cover-title {
    font-size: 1.5em;
    font-weight: normal;
    letter-spacing: 0.1em;
    margin: 10px 0 0;
  }

  .about-profile {
    padding: 30px 24px 26px;
    border: 1px solid #e8e8e4;
    border-top: none;
    border-radius: 0 0 10px 10px;
    text-align: center;
  }

  .about-avatar {
    display: block;
    width: 104px;
    height: 104px;
    border-radius: 50%;
    object-fit: cover;
    margin: 0 auto 15px;
    border: 1px solid #e5e5e5;
  }

  .about-name {
    font-size: 1.55em;
    font-weight: normal;
    margin: 0 0 10px;
    letter-spacing: 0.06em;
  }

  .about-intro {
    max-width: 540px;
    margin: 0 auto;
    color: #666;
    font-size: 0.92em;
    line-height: 1.9;
  }

  .about-links {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 20px;
  }

  .about-link {
    display: inline-block;
    padding: 7px 19px;
    border: 1px solid #333;
    border-radius: 22px;
    color: #333 !important;
    text-decoration: none !important;
    font-size: 0.82em;
    transition: background 0.2s, color 0.2s;
  }

  .about-link:hover {
    background: #333;
    color: #fff !important;
  }

  /* ページ内メニュー */
  .about-menu {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 25px;
    padding: 19px 10px;
    margin-bottom: 40px;
    border-bottom: 1px solid #e5e5e5;
  }

  .about-menu a {
    color: #666;
    font-size: 0.82em;
    text-decoration: none;
  }

  .about-menu a:hover {
    color: #111;
  }

  /* セクション */
  .about-section {
    margin: 0 0 46px;
  }

  .about-section-heading {
    margin: 0 0 8px;
    font-size: 1.35em;
    font-weight: normal;
    letter-spacing: 0.04em;
  }

  .about-section-lead {
    margin: 0 0 20px;
    color: #777;
    font-size: 0.86em;
    line-height: 1.8;
  }

  /* 関心分野のカード */
  .interest-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .interest-card {
    display: block;
    padding: 19px 18px;
    min-width: 0;
    background: #fafaf8;
    border: 1px solid #e9e9e5;
    border-radius: 8px;
    color: inherit !important;
    text-decoration: none !important;
    transition: background 0.2s, border-color 0.2s;
  }

  .interest-card:hover {
    background: #f2f3ef;
    border-color: #c9cec3;
  }

  .interest-number {
    display: block;
    color: #999;
    font-size: 0.7em;
    letter-spacing: 0.15em;
    margin-bottom: 10px;
  }

  .interest-title {
    display: block;
    font-size: 1.08em;
    font-weight: bold;
    margin-bottom: 8px;
  }

  .interest-description {
    display: block;
    color: #777;
    font-size: 0.84em;
    line-height: 1.8;
  }

  /* 経歴・プロフィール情報 */
  .about-background {
    padding: 22px 24px;
    background: #fafaf8;
    border-radius: 8px;
  }

  .about-background p {
    margin: 0;
    font-size: 0.9em;
    line-height: 2;
    color: #555;
  }

  .about-facts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin-top: 16px;
  }

  .about-fact {
    padding: 14px 10px;
    text-align: center;
    border: 1px solid #e6e6e2;
    border-radius: 7px;
    background: #fff;
  }

  .about-fact-label {
    display: block;
    color: #999;
    font-size: 0.72em;
    margin-bottom: 6px;
  }

  .about-fact-value {
    display: block;
    color: #444;
    font-size: 0.86em;
  }

  /* ブログ紹介 */
  .about-blog {
    padding: 25px;
    background: #f3f4f1;
    border-radius: 9px;
    text-align: center;
  }

  .about-blog p {
    max-width: 560px;
    margin: 10px auto 17px;
    color: #666;
    font-size: 0.88em;
    line-height: 1.9;
  }

  .about-blog a {
    color: #333;
  }

  /* スマートフォン */
  @media screen and (max-width: 600px) {
    .about-cover {
      padding: 24px 16px;
    }

    .about-profile {
      padding: 25px 17px 22px;
    }

    .about-avatar {
      width: 88px;
      height: 88px;
    }

    .about-name {
      font-size: 1.4em;
    }

    .about-intro {
      font-size: 0.85em;
    }

    .about-menu {
      gap: 17px;
      margin-bottom: 32px;
    }

    .about-menu a {
      font-size: 0.76em;
    }

    .interest-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .interest-card {
      padding: 16px;
    }

    .about-facts {
      grid-template-columns: 1fr;
      gap: 8px;
    }

    .about-fact {
      display: flex;
      justify-content: space-between;
      align-items: center;
      text-align: left;
      padding: 12px 14px;
    }

    .about-fact-label {
      margin: 0;
    }

    .about-background {
      padding: 18px;
    }
  }
</style>

<div class="about-page">

  <!-- プロフィール -->
  <div class="about-cover">
    <p class="about-cover-label">ABOUT THE AUTHOR</p>
    <h2 class="about-cover-title">About Me</h2>
  </div>

  <div class="about-profile">
    <img
      class="about-avatar"
      src="{{ '/images/profile.webp' | relative_url }}"
      alt="さかたのプロフィール画像"
    >

    <h2 class="about-name">さかた</h2>

    <p class="about-intro">
      クラシック音楽とビールが好きです。
      生命理工学を学んできましたが、関心は科学だけにとどまらず、
      歴史、文化、思想、社会など、さまざまな分野に広がっています。
      気になったことを調べ、自分なりに考えたことを発信しています。
    </p>

    <div class="about-links">
      <a class="about-link" href="https://note.com/classicalstudent" target="_blank" rel="noopener noreferrer">Note</a>
      <a class="about-link" href="https://x.com/berlin_log" target="_blank" rel="noopener noreferrer">X</a>
      <a class="about-link" href="{{ '/archive/' | relative_url }}">記事一覧</a>
    </div>
  </div>

  <!-- ページ内メニュー -->
  <nav class="about-menu">
    <a href="#interests">Interests</a>
    <a href="#background">Background</a>
    <a href="#blog">About This Blog</a>
  </nav>

  <!-- 関心分野 -->
  <section class="about-section" id="interests">
    <h2 class="about-section-heading">Interests</h2>
    <p class="about-section-lead">
      日頃から関心を持っていること。専門に限らず、気になったものを幅広く追いかけています。
    </p>

    <div class="interest-grid">

      <a class="interest-card" href="{{ '/archive/' | relative_url }}">
        <span class="interest-number">01 / MUSIC</span>
        <span class="interest-title">クラシック音楽</span>
        <span class="interest-description">
          モーツァルトやベートーヴェンをはじめとする作曲家、オペラ、交響曲、音楽史。演奏することも、作品の背景を調べることも好きです。
        </span>
      </a>

      <a class="interest-card" href="{{ '/archive/' | relative_url }}">
        <span class="interest-number">02 / BEER</span>
        <span class="interest-title">ビール</span>
        <span class="interest-description">
          醸造方法や酵母、原料、地域ごとのビール文化。味わいだけでなく、その背景にある歴史や科学にも興味があります。
        </span>
      </a>

      <a class="interest-card" href="{{ '/archive/' | relative_url }}">
        <span class="interest-number">03 / SCIENCE</span>
        <span class="interest-title">生命科学</span>
        <span class="interest-description">
          生物の仕組みやタンパク質、微生物など。大学・大学院で学んできた分野です。
        </span>
      </a>

      <a class="interest-card" href="{{ '/archive/' | relative_url }}">
        <span class="interest-number">04 / SOCIETY</span>
        <span class="interest-title">社会・思想・文化</span>
        <span class="interest-description">
          リベラルアーツ、行政、ジェンダー、社会制度、音楽学など。異なる分野から社会や人間について考えることに関心があります。
        </span>
      </a>

    </div>
  </section>

  <!-- バックグラウンド -->
  <section class="about-section" id="background">
    <h2 class="about-section-heading">Background</h2>

    <div class="about-background">
      <p>
        大学・大学院では生命理工学を学び、生物の仕組みを応用する研究に取り組んできました。
        また、ドイツへの交換留学を経験し、現地の音楽やビール、文化に触れたことも、
        今の関心につながっています。
      </p>
      <p style="margin-top: 13px;">
        学びの中では専門分野以外にも目を向けるようになり、
        リベラルアーツや行政、ジェンダー、音楽学などにも関心を広げてきました。
        一つの視点だけで物事を捉えず、さまざまな角度から考えることを大切にしています。
      </p>
    </div>

    <div class="about-facts">

      <div class="about-fact">
        <span class="about-fact-label">BEER</span>
        <span class="about-fact-value">ビール検定2級</span>
      </div>

      <div class="about-fact">
        <span class="about-fact-label">PIANO</span>
        <span class="about-fact-value">3歳から</span>
      </div>

      <div class="about-fact">
        <span class="about-fact-label">VIOLIN</span>
        <span class="about-fact-value">高校から</span>
      </div>

    </div>
  </section>

  <!-- ブログについて -->
  <section class="about-section" id="blog">
    <div class="about-blog">
      <h2 class="about-section-heading">About This Blog</h2>

      <p>
        「ネーベンブッフ」は、日々の記録や興味を持ったことを残していく個人ブログです。
        クラシック音楽やビールを入り口に、科学、歴史、文化、社会まで、
        分野を横断しながら書いています。
      </p>

      <a href="{{ '/archive/' | relative_url }}">これまでの記事を見る →</a>
    </div>
  </section>

</div>
