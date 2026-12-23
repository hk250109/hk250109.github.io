---
layout: default
title: 記事一覧
sitemap: true
description: "ネーベンブッフの記事をジャンル別に一覧できます。モーツァルト『魔笛』の連載、ドイツ留学日記、ビールの試飲記、暮らしをめぐるエッセイはこちらから。"
permalink: /archive/
---

<h1>記事一覧</h1>

{% for category in site.categories %}
  <h2 style="margin-top: 40px; border-bottom: 2px solid #eee;">{{ category[0] }}</h2>
  <ul>
    {% for post in category[1] %}
      <li>
        <span style="color: #606060; font-size: 0.8em;">{{ post.date | date: "%Y-%m-%d" }}</span>
        <a href="{{ post.url | relative_url }}">{% include nb-heading.html entry=post %}</a>
      </li>
    {% endfor %}
  </ul>
{% endfor %}
