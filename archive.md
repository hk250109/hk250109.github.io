---
layout: default
title: 記事一覧
sitemap: true
description: "ネーベンブッフの記事をジャンル別に一覧できます。モーツァルト『魔笛』の連載、ドイツ留学日記、ビールの試飲記、暮らしをめぐるエッセイはこちらから。"
permalink: /archive/
---

<h1>記事一覧</h1>

{% comment %}
  閲覧用の分類だけをまとめ、URLを決める投稿のcategoriesは変更しない。
  複数の分類が付いているときは音楽、次にエッセイを優先する。
  どちらでもなければ先頭の分類をそのまま使い、各記事は一度だけ載せる。
{% endcomment %}
{% assign nb_per_post = '' | split: '' %}
{% assign nb_sections = '' | split: '' %}
{% for post in site.posts %}
  {% assign nb_group = post.categories.first | default: 'その他' %}
  {% for label in post.categories %}
    {% assign nb_label = label | downcase | strip %}
    {% if nb_label == 'music' or nb_label == '音楽' or nb_label == 'クラシック音楽' %}
      {% assign nb_group = '音楽' %}
      {% break %}
    {% elsif nb_label == 'essay' or nb_label == 'エッセイ' %}
      {% assign nb_group = 'エッセイ' %}
    {% endif %}
  {% endfor %}
  {% assign nb_per_post = nb_per_post | push: nb_group %}
  {% unless nb_sections contains nb_group %}
    {% assign nb_sections = nb_sections | push: nb_group %}
  {% endunless %}
{% endfor %}

{% assign nb_sections = nb_sections | sort_natural %}
{% for group in nb_sections %}
  <h2 style="margin-top: 40px; border-bottom: 2px solid #eee;">{{ group | escape }}</h2>
  <ul>
    {% for post in site.posts %}
      {% assign nb_group = nb_per_post[forloop.index0] %}
      {% if nb_group == group %}
        <li>
          <span style="color: #606060; font-size: 0.8em;">{{ post.date | date: "%Y-%m-%d" }}</span>
          <a href="{{ post.url | relative_url }}">{% include nb-heading.html entry=post %}</a>
        </li>
      {% endif %}
    {% endfor %}
  </ul>
{% endfor %}
