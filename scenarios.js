// シナリオデータはここだけ編集します。
// かむに概要とトレーラー画像を投げてもらえれば、こちらで整えて追加します。
// 画像は images/ フォルダに入れ、"images/ファイル名.jpg" のように書きます。
//
// 記入例（コメントを外して使えます）:
// {
//   title: "シナリオ名",
//   author: "作者名 / サークル名",
//   players: "2PL固定",
//   time: "3h",  // 指定した時間をそのまま表示します（例: "3h"、"10h"）
//   stage: "現代シティ",
//   skills: "目星・聞き耳",
//   lost: "中",
//   age: "全年齢",
//   tags: ["秘匿あり"],  // 短編・中編・長編は付けず、時間（time）で表します
//   summary: "PL向けの概要をここに書きます。ネタバレは含めません。",
//   images: ["images/example-1.jpg", "images/example-2.jpg"],  // 1枚目がカードのサムネイル、全部が詳細でスライド表示
//   link: "https://example.com/"
// },

const SCENARIOS = [
  {
    "title": "ゴースト×刑事",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "9時間",
    "stage": "現代日本シティ",
    "skills": "各HOに記載あり",
    "lost": "中",
    "tags": [
      "秘匿あり",
      "キャンペーン"
    ],
    "summary": "◆1話「陸へ上がった河童」\n◆2話「慌てる蟹は穴へ入れぬ」\n◆3話「鰐の空涙」",
    "images": [
      "images/ghost-keiji.svg",
      "images/ghost-keiji-2.svg",
      "images/ghost-keiji-3.svg",
      "images/ghost-keiji-4.svg"
    ],
    "link": "https://tl45.booth.pm/items/3373881"
  },
  {
    "title": "星籠のスカラシップ",
    "author": "4.5トルコリラ / CALM",
    "players": "4PL固定",
    "time": "50時間〜",
    "tags": [
      "秘匿あり",
      "キャンペーン"
    ],
    "summary": "◆1章「秋晴れの文化祭」\n◆2話「出席番号8番」\n◆3話「星屑達の子守唄」",
    "link": "https://tl45.booth.pm/items/8296951"
  },
  {
    "title": "沈沈（しんしん）",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL",
    "time": "約9時間",
    "age": "R18",
    "tags": [
      "秘匿あり",
      "R18"
    ],
    "link": "https://tl45.booth.pm/items/8918402",
    "images": [
      "images/shinshin.svg",
      "images/shinshin-2.svg",
      "images/shinshin-3.svg",
      "images/shinshin-4.svg",
      "images/shinshin-5.svg"
    ],
    "skills": "オカルト・歴史",
    "lost": "高"
  },
  {
    "title": "スターティング★オーバーヒート",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL",
    "tags": [
      "秘匿あり"
    ]
  },
  {
    "title": "えっち♡ぴくちゃー",
    "author": "4.5トルコリラ / CALM",
    "players": "1PL",
    "time": "1〜1.5時間",
    "stage": "現代シティ",
    "skills": "写真術",
    "age": "R18",
    "tags": [
      "タイマン",
      "R18"
    ],
    "link": "https://tl45.booth.pm/items/2237852"
  },
  {
    "title": "イエロー・ベリード・アクアリウム",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL",
    "time": "3時間",
    "stage": "現代日本（都心から車で2時間ほどの水族館）",
    "skills": "目星・知識（準推奨：聞き耳・回避）",
    "lost": "選択可能",
    "age": "全年齢",
    "link": "https://tl45.booth.pm/items/8945620"
  },
  {
    "title": "ゴースト×刑事 外伝",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "各話で異なる（全8話）",
    "stage": "現代日本・とある街",
    "age": "全年齢",
    "tags": [
      "続編"
    ],
    "link": "https://tl45.booth.pm/items/5185495",
    "summary": "◆Ep.1「柳の下の泥鰌たち」\n◆Ep.2「一淵両鮫ならずとも」\n◆Ep.3「狐が死して兎泣く」\n◆Ep.4「犬が西向きゃ尾は東」\n◆Ep.5「竜の雲を得る如し」\n◆Ep.6「猿猴月取る合戦場」\n◆Ep.7「蛙が鳴くと雨が降る」\n◆Ep.8「雲雀が高く登ると晴れ」"
  },
  {
    "title": "月曜日の前奏曲",
    "author": "4.5トルコリラ / CALM",
    "players": "1PL",
    "time": "2時間",
    "stage": "現代",
    "lost": "低",
    "tags": [
      "タイマン"
    ],
    "summary": "「今日が今日であるうちに - weekdays -」収録",
    "link": "https://tl45.booth.pm/items/8805849"
  },
  {
    "title": "火曜日の円舞曲",
    "author": "4.5トルコリラ / CALM",
    "players": "1PL",
    "time": "1.5時間",
    "stage": "現代",
    "lost": "低",
    "tags": [
      "タイマン"
    ],
    "summary": "「今日が今日であるうちに - weekdays -」収録",
    "link": "https://tl45.booth.pm/items/8805849"
  },
  {
    "title": "水曜日の交響曲",
    "author": "4.5トルコリラ / CALM",
    "players": "1PL",
    "time": "2時間",
    "stage": "現代",
    "lost": "中",
    "tags": [
      "タイマン"
    ],
    "summary": "「今日が今日であるうちに - weekdays -」収録",
    "link": "https://tl45.booth.pm/items/8805849"
  },
  {
    "title": "木曜日の幻想曲",
    "author": "4.5トルコリラ / CALM",
    "players": "1PL",
    "time": "1.5時間",
    "stage": "時代問わず",
    "lost": "低",
    "tags": [
      "タイマン"
    ],
    "summary": "「今日が今日であるうちに - weekdays -」収録",
    "link": "https://tl45.booth.pm/items/8805849"
  },
  {
    "title": "金曜日の受難曲",
    "author": "4.5トルコリラ / CALM",
    "players": "1PL",
    "time": "2時間",
    "stage": "現代",
    "lost": "中",
    "tags": [
      "タイマン"
    ],
    "summary": "「今日が今日であるうちに - weekdays -」収録",
    "link": "https://tl45.booth.pm/items/8805849"
  },
  {
    "title": "ばにぃずキッチンとにんじんのグラッセ",
    "author": "4.5トルコリラ / CALM",
    "players": "1PL",
    "time": "3〜4時間",
    "stage": "現代日本・クローズド",
    "skills": "低すぎないDEX",
    "age": "全年齢",
    "tags": [
      "タイマン"
    ],
    "link": "https://tl45.booth.pm/items/7205469"
  },
  {
    "title": "西綺譚 - We were in the WEST -",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "5〜6時間",
    "stage": "中世ヨーロッパ・シティ（16世紀初頭）",
    "age": "全年齢",
    "tags": [
      "秘匿あり"
    ],
    "link": "https://tl45.booth.pm/items/5535912"
  },
  {
    "title": "東亡記 - Escape to the EAST -",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "8時間",
    "stage": "中世アラビア・シティ（オスマン帝国時代）",
    "skills": "戦闘技能・三大探索技能ほか",
    "age": "全年齢",
    "tags": [
      "秘匿あり"
    ],
    "link": "https://tl45.booth.pm/items/4569629"
  },
  {
    "title": "ヤンキーミーツマドンナ",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "前編3〜5時間、後編4時間",
    "stage": "現代日本・シティ（咲鐘高校）",
    "age": "全年齢",
    "tags": [
      "秘匿あり"
    ],
    "link": "https://tl45.booth.pm/items/4290918"
  },
  {
    "title": "メルティメトロピカルナイト",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "8時間〜",
    "stage": "現代日本・クローズド",
    "age": "全年齢",
    "tags": [
      "秘匿あり"
    ],
    "link": "https://tl45.booth.pm/items/4075449"
  },
  {
    "title": "お地蔵さんは呼んでいる",
    "author": "4.5トルコリラ / CALM",
    "players": "複数人可",
    "time": "2時間〜",
    "stage": "現代日本",
    "skills": "目星",
    "lost": "なし",
    "age": "全年齢",
    "link": "https://tl45.booth.pm/items/3238966"
  },
  {
    "title": "Fortitude",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "3時間",
    "stage": "現代日本・クローズド",
    "skills": "目星・図書館",
    "age": "全年齢",
    "link": "https://tl45.booth.pm/items/2475090"
  },
  {
    "title": "チャルディーニの法則~最強のSTK物語~",
    "author": "4.5トルコリラ / CALM",
    "players": "4PL",
    "time": "全話で10〜12時間程度",
    "stage": "現代日本",
    "skills": "第1話＝目星・聞き耳・英語ほか、第2話＝目星・聞き耳ほか、第3話＝戦闘技能",
    "age": "全年齢",
    "tags": [
      "秘匿あり",
      "キャンペーン"
    ],
    "summary": "◆「チャルディーニの法則」\n◆「チャルディーニの法則2　~新たなライバル！？うるせえ 俺が 婚約者だ~」\n◆「チャルディーニの法則3　~1.5%の茶番要素と98.5%の宇宙的恐怖~」",
    "link": "https://tl45.booth.pm/items/1713895"
  },
  {
    "title": "ネイビーブルーのマーメイド",
    "author": "4.5トルコリラ / CALM",
    "players": "2PL固定",
    "time": "7時間〜",
    "stage": "現代日本・シティ（房総半島の港町、1999年）",
    "age": "全年齢",
    "tags": [
      "秘匿あり"
    ],
    "link": "https://tl45.booth.pm/items/7599242"
  },
  {
    "title": "エリファス・レヴィの優雅なお茶会",
    "author": "4.5トルコリラ / CALM",
    "players": "複数人可",
    "time": "1時間〜",
    "stage": "いつでもどこでも",
    "skills": "聞き耳・高DEX",
    "age": "全年齢",
    "tags": [
      "タイマン"
    ],
    "link": "https://tl45.booth.pm/items/4418740"
  },
];
