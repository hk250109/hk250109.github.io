---
layout: default
title: 記事一覧
sitemap: true
description: "ネーベンブッフの記事をジャンル別に一覧できます。モーツァルト『魔笛』の連載、ドイツ留学日記、ビールの試飲記、暮らしをめぐるエッセイはこちらから。"
permalink: /archive/
---
<div class="nb-archive">
  <div class="nb-archive-intro"><span class="nb-eyebrow">ARCHIVE</span><h1>記事一覧</h1><p>作品名、人名、地名から、読みたい記事を探せます。</p></div>
  <form class="nb-searchbox" id="nb-search" role="search" hidden>
    <label class="nb-sr" for="nb-q">検索する言葉</label>
    <input id="nb-q" name="q" type="search" autocomplete="off" placeholder="例：バッハ、チェコ、介護">
    <button type="submit">検索</button>
  </form>
  <noscript><p>キーワードはブラウザーのページ内検索で探せます。以下にはすべての記事を掲載しています。</p></noscript>
  <div id="nb-quick" class="nb-quick" hidden>たとえば {% assign words = 'バッハ,ブドヴァル,ヤングケアラー,ベルリン' | split: ',' %}{% for word in words %}<button type="button" data-word="{{ word }}">{{ word }}</button>{% endfor %}</div>
  <div id="nb-filters" class="nb-filters" aria-label="分野で絞り込む" hidden>{% assign groups = 'すべて,クラシック,ビール,暮らしと社会,留学日記,エッセイ' | split: ',' %}{% for label in groups %}<button type="button" data-filter="{{ label }}" aria-pressed="{% if forloop.first %}true{% else %}false{% endif %}">{{ label }}</button>{% endfor %}</div>
  <div class="nb-indexhead"><span id="nb-count" role="status" aria-live="polite">全{{ site.posts.size }}記事</span><span>新しい順</span></div>
  <ul class="nb-list" id="nb-results">{% for post in site.posts %}{% include nb-reader-card.html entry=post %}{% endfor %}</ul>
  <div id="nb-empty" hidden><h2>一致する記事が見つかりません。</h2><p>別の言葉を試すか、絞り込みを解除してください。</p><button type="button" id="nb-reset">すべての記事に戻す</button></div>
  <nav id="nb-pages" class="nb-pages" aria-label="記事一覧のページ送り"></nav>
</div>