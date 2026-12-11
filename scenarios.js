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
    title: "ゴースト×刑事",
    author: "4.5トルコリラ / CALM",
    players: "2PL固定",
    time: "9時間",
    stage: "現代日本シティ",
    skills: "各HOに記載あり",
    lost: "中",
    tags: ["秘匿あり", "3章キャンペーン"],
    summary: "◆1話「陸へ上がった河童」\n◆2話「慌てる蟹は穴へ入れぬ」\n◆3話「鰐の空涙」",
    images: [
      "images/ghost-keiji.svg",
      "images/ghost-keiji-2.svg",
      "images/ghost-keiji-3.svg",
      "images/ghost-keiji-4.svg"
    ],
    link: "https://tl45.booth.pm/items/3373881"
  },
];
