# 特集と連載の更新
記事の先頭にある YAML に series: 楽譜を開いてみると のように指定。候補は _data/nb_series.yml。タグ・タイトルによる自動収録もある。
人物は _data/nb_people.yml に追加し、本文で **登録名** と表記。link は beethoven.html の節 ID。
自演音源と掲載可能な譜例を用意したら beethoven.html の先頭の YAML に次の形式で追記。score は省略可。

    tracks:
      - title: ヴァイオリンソナタ第8番
        audio: /assets/audio/violin8.mp3
        score: /assets/scores/violin8.png
      - title: ピアノソナタ第31番
        audio: /assets/audio/piano31.mp3

別の記事では本文に {% include nb-listen.html tracks=page.tracks %} を配置。2件以上で表示。