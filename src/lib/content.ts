export const siteMeta = {
  title: "SAKAREKI（サカレキ）｜サッカー・フットサルの活動記録アプリ",
  description:
    "SAKAREKI（サカレキ）は、サッカー・フットサルの活動、得点・アシスト、写真、日記、過去の所属歴を記録できる無料Webアプリ。蹴った日々を記録に、積み重ねた記録を歴史に。",
};

export const nav = [
  { label: "SAKAREKIとは", href: "#about" },
  { label: "主な機能", href: "#features" },
  { label: "使い方", href: "#how-to-use" },
  { label: "よくある質問", href: "#faq" },
];

export const ctaText = {
  primary: "LINEで無料ではじめる",
  final: "LINEでSAKAREKIをはじめる",
  note: "完全無料｜スマートフォン対応",
  noteFinal: "完全無料｜スマートフォンで利用可能",
};

export const hero = {
  label: "自分だけのサッカー日記",
  headlineLines: ["蹴った日々を、", "記録に。"],
  headlineLines2: ["積み重ねた記録を、", "歴史に。"],
  sub: ["試合も、練習も、個サルも。", "いつもの一日が、自分だけのサッカーの歴史になる。"],
};

export const problem = {
  label: "THE QUESTION",
  badge: "YOUR FOOTBALL LIFE, ONE LOG.",
  headline: ["自分って、どれくらい", "ボールを蹴ってきたんだろう？"],
  body: [
    "今年は何回サッカーをした？",
    "何ゴール決めた？",
    "どんなチームで、どんな仲間とプレーしてきた？",
  ],
  body2: [
    "毎週のように繰り返すサッカーの日々。",
    "でも、その一日一日をすべて覚えておくのは難しい。",
    "だからこそ、サッカーを楽しんだ日々を記録に残そう。",
  ],
  tags: ["活動回数", "得点・アシスト", "所属したチーム"],
  pullQuote: "記憶だけでは残せない日々を、記録に。",
};

export const about = {
  label: "ABOUT SAKAREKI",
  heading: "SAKAREKIとは",
  body: [
    "SAKAREKIは、サッカー・フットサルの活動を、チームや場所を問わず自分の記録として残せる「自分だけのサッカー日記」です。",
    "試合や練習の記録はもちろん、得点・アシスト、写真、日記、過去の所属歴まで。あなたがボールを蹴ってきた日々を、一つのサッカー人生として積み重ねていけます。",
  ],
  subcopy: "どこで蹴っても、全部自分のサカレキ。",
  caption: "どこで蹴っても、全部自分のサカレキ。",
};

export const features = {
  label: "FEATURES",
  heading: "続けるほど、サッカーがもっと楽しくなる。",
  sub: "記録・成績・思い出・歴史。すべてを一つの場所に。",
  items: [
    {
      number: "01",
      title: ["今日のサッカーを、", "かんたんに記録。"],
      body: [
        "試合・練習・個サルなど、参加した活動の日付や種類を記録できます。",
        "未来の予定も含めて、自分のサッカーライフを管理できます。",
      ],
      tags: ["クイック登録", "まとめて登録"],
      image: {
        src: "/images/app/phone-quick-register.webp",
        alt: "SAKAREKIアプリのクイック登録画面。活動日・参加状況・活動種別を選択する画面",
      },
    },
    {
      number: "02",
      title: ["数字で見える、", "自分の成長。"],
      body: [
        "年間・月間の活動回数、得点、アシストなどを蓄積し、年間・月間の成績を振り返れます。",
        "最近の調子や過去との違いを見つける楽しさがあります。",
      ],
      tags: ["「去年より増えた！」"],
      image: {
        src: "/images/app/phone-analysis.webp",
        alt: "SAKAREKIアプリの分析画面。活動回数・試合数・ゴール・アシストと月別活動回数のグラフ",
      },
    },
    {
      number: "03",
      title: ["スコアだけじゃ、", "残せない思い出も。"],
      body: [
        "試合結果だけではなく、写真や日記、その日に感じたことを記録できます。",
        "仲間と楽しんだ日々を、未来に残せます。",
      ],
      tags: ["写真", "日記"],
      image: {
        src: "/images/photos/team-huddle.webp",
        alt: "グラウンドで談笑するサッカーチームの仲間たち",
      },
    },
    {
      number: "04",
      title: ["自分だけの、", "サッカー年表。"],
      body: [
        "学生時代から現在までの所属チームや活動歴を年表として記録できます。",
        "日付のわからない過去の所属歴と、実際に参加した日の活動記録は区別して扱います。",
      ],
      tags: ["サッカー年表"],
      timeline: [
        { period: "2010-", title: "学生時代", note: "部活・クラブ" },
        { period: "2016-", title: "大学時代", note: "サークル・仲間" },
        { period: "2022-", title: "社会人", note: "チーム・個サル" },
      ],
      timelineDisclaimer: "※年表はイメージです",
    },
  ],
};

export const recordingMethods = {
  label: "MORE WAYS TO RECORD",
  heading: "記録の始め方も、自由でいい。",
  sub: ["今日の活動も、過去のサッカーも。", "自分に合う方法で、無理なくサカレキを残そう。"],
  cards: [
    {
      icon: "CalendarPlus",
      title: "クイック登録",
      body: "日付・活動種別などから気軽に記録する",
    },
    {
      icon: "CalendarCheck2",
      title: "複数日をまとめて登録",
      body: "過去の参加日をカレンダーから複数選択する",
    },
    {
      icon: "RefreshCcw",
      title: "繰り返し活動から登録",
      body: "曜日と期間を指定してまとめて登録する",
    },
    {
      icon: "History",
      title: "過去の所属歴を追加",
      body: "学生時代などのチーム・クラブの所属期間を残す",
    },
  ],
  note: {
    title: "過去の「所属歴」と、実際に参加した日の記録は分けて管理。",
    body: "曖昧な昔の記憶も、無理に参加日を決めずに残せます。",
  },
};

export const whyItMatters = {
  label: "WHY IT MATTERS",
  heading: ["成績だけじゃ、", "残せないものがある。"],
  body: [
    "得点した日も、悔しかった日も。",
    "仲間と笑った、何気ない週末も。",
    "写真や日記と一緒に残せば、数年後に見返したとき、あの日の自分に会える。",
  ],
  emphasis: "今日の記録が、未来の思い出になる。",
};

export const howToUse = {
  label: "HOW TO USE",
  heading: "はじめ方は、たった3ステップ。",
  sub: "特別な準備は不要。今日の記録から始めよう。",
  steps: [
    { code: "LINE", number: "01", title: "SAKAREKI専用公式LINEを追加", icon: "MessageCircle" },
    { code: "APP", number: "02", title: "Webアプリを開く", icon: "Smartphone" },
    { code: "LOG", number: "03", title: "活動を記録する", icon: "NotebookPen" },
  ],
  note: {
    title: "「今日はボールを蹴った」からでいい。",
    body: "得点や写真、日記はあとから追加できます。",
  },
};

export const targetUsers = {
  label: "FOR EVERY PLAYER",
  heading: "サッカーが好きなら、誰でも。",
  sub: "所属チームも、競技レベルも、年齢も関係ない。",
  items: [
    { title: "社会人サッカー", body: "週末の練習・試合も" },
    { title: "フットサル・個サル", body: "どこでも気軽に参加" },
    { title: "複数チームで活動", body: "全部まとめて自分の記録" },
    { title: "過去のサッカー歴も記録", body: "昔の所属歴も一つの歴史に" },
    { title: "久しぶりに再開した人", body: "ブランクがあっても大丈夫" },
    { title: "これからも長く楽しみたい人", body: "何年先も振り返れる場所に" },
  ],
  tagline: "どこで蹴っても、全部、自分のサカレキ。",
};

export const philosophy = {
  label: "OUR PHILOSOPHY",
  headline: ["サッカーを、", "生涯スポーツに。"],
  body: ["10年後、20年後。", "あの頃の自分に出会えるように。", "サッカーを楽しんだ日々が、いつまでも残る場所へ。"],
  brandMessage: "蹴った日々を、記録に。積み重ねた記録を、歴史に。",
  timeline: [
    { label: "過去", note: "所属歴" },
    { label: "今日", note: "活動の記録" },
    { label: "未来", note: "自分の歴史" },
  ],
};

export const faq = {
  label: "FAQ",
  heading: "よくある質問",
  items: [
    { q: "利用料金はかかりますか？", a: "SAKAREKIは無料でご利用いただけます。" },
    { q: "チームに所属していなくても使えますか？", a: "はい。個サルやフットサルなど、個人で参加している活動も記録できます。" },
    { q: "過去のサッカー歴も登録できますか？", a: "はい。過去の所属チームや活動期間を、サカレキ年表に登録できます。" },
    { q: "スマートフォンから利用できますか？", a: "はい。スマートフォンのブラウザから利用できます。" },
    { q: "得点やアシストも記録できますか？", a: "はい。活動ごとに記録して、あとから振り返れます。" },
  ],
};

export const finalCta = {
  heading: "今から、あなたのサッカー人生を残そう。",
};

export const footer = {
  tagline: "FOOTBALL LIFE LOG",
  product: "PRODUCT BY F.C.rivière",
};
