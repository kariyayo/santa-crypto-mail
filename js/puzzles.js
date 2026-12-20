/**
 * 『サンタへの暗号ミステリー 〜雪夜の暗号書簡〜』
 * Mystery Puzzle Definitions & Real Step-by-Step Crypto Strategy Simulator.
 *
 * Players receive only the situation, constraints, and a hand of authentic
 * cryptographic action cards (including realistic traps!).
 * Pressing 「解明！」 runs the real state-machine simulation on the player's
 * exact timeline order, producing faithful animations for ANY valid solution or mistake.
 */

export const CHAPTERS = [
  {
    id: 'ch1',
    label: '第1章',
    title: '暗号のきほん',
    items: [
      { id: 'prologue', num: '序章', name: '怪事件' },
      { id: 'p1', num: '001', name: '共通鍵' },
      { id: 'p2', num: '002', name: '公開鍵' },
      { id: 'p3', num: '003', name: '署名' },
      { id: 'p4', num: '004', name: '証明書' },
    ],
    puzzleIds: ['p1', 'p2', 'p3', 'p4'],
  },
  {
    id: 'ch2',
    label: '第2章',
    title: '発展セキュリティ',
    items: [
      { id: 'p5', num: '005', name: 'ハイブリッド' },
      { id: 'p6', num: '006', name: 'リプレイ' },
      { id: 'p7', num: '007', name: '前方秘匿性' },
      { id: 'p8', num: '008', name: 'mTLS' },
      { id: 'p9', num: '009', name: '証明書失効' },
    ],
    puzzleIds: ['p5', 'p6', 'p7', 'p8', 'p9'],
  },
];

export const PUZZLE_ORDER = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'];

export const PROLOGUE_SCENES = [
  {
    speaker: 'ユウタ',
    avatar: 'child',
    mood: 'happy',
    text: 'もうすぐクリスマス！サンタさんへ「最新ゲーム機がほしいです！」って手紙を書いて、雪道のポストから送ったんだ。',
  },
  {
    speaker: '悪意のある第三者（イヴ）',
    avatar: 'eve',
    mood: 'evil',
    text: 'へへへ…暗号化されていない「平文」の手紙は丸見えだな！中身を盗み読んで、「まっくろな石炭がほしい」に書き換えてやったぜ！',
  },
  {
    speaker: 'サンタさん',
    avatar: 'santa',
    mood: 'think',
    text: 'ほっほっほ…どうやら雪道に悪巧みをする者（イヴ）が潜んでおるようじゃな。手紙を守る「暗号のナゾ」、キミのひらめきで解き明かしてくれんか？',
  },
];

export const PUZZLES = {
  p1: {
    id: 'p1',
    number: 'ナゾ 001',
    title: '双子の鍵と雪の夜道',
    subtitle: '共通鍵暗号のひらめき',
    maxCoins: 30,
    slots: 5,
    eveLevelNum: 'Lv.1',
    eveLevelTitle: '雪道の見張り番',
    eveLevelTier: 1,
    eveSkills: [
      { icon: '👁️', name: '盗聴', signature: false },
      { icon: '✏️', name: '改竄', signature: false },
    ],
    eveQuote: '「雪道を通る手紙もカギも、暗号がかかってなければ全部丸見えだぜ！勝手に石炭へ書き換えてやる！」',
    storyIntro: [
      {
        speaker: 'ユウタ',
        avatar: 'child',
        text: 'イヴが雪道で手紙を盗み見たり書き換えたりしてるんだ！どうすれば安全に届けられるかな？',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: '今のうちはワシもこの町におるから、カギを「直接」手渡すこともできるぞい。手元にある「共通鍵 #A」とコピー機を使って作戦を立ててみるのじゃ！',
      },
    ],
    prompt:
      'イヴが見張る雪道を通って、ユウタの願いを盗聴・改竄されずにサンタへ届けよ。ユウタは「共通鍵 #A」を1本持っている。2人とも手元に共通鍵を持った状態で、サンタが中身を正しく読める作戦を5手で組み立てよ。',
    constraints: [
      '初期状態：ユウタが「共通鍵 #A」を1本所持（サンタは0本）',
      '雪道を通るものはすべてイヴに見られる（暗号文は読めない）',
      'この町にいる間は「直接手渡す」カードが使える',
    ],
    initialMap: {
      childKeys: ['🔑 共通鍵 #A'],
      santaKeys: [],
      eveNote: '雪道を監視中',
    },
    hints: [
      '【ヒント1】 暗号化と復号に同じ「共通鍵 #A」を使うには、ユウタとサンタの2人とも同じ鍵を持っている必要があります。今ある1本をそのまま渡してしまうと、ユウタの手元から消えてしまいますよ。',
      '【ヒント2】 まずは「共通鍵 #A」をコピーして2本に増やしましょう。増やした鍵は雪道で送るのではなく、「直接」サンタへ渡すのがポイントです。',
      '【ヒント3】 正解の一例：①共通鍵をコピー → ②サンタへ直接手渡す → ③ユウタが共通鍵で暗号化 → ④手紙を雪道で送る → ⑤サンタが共通鍵で復号！',
    ],
    cards: [
      {
        id: 'copy_shared',
        house: 'child',
        icon: '🖨️',
        title: '共通鍵をコピー',
        desc: '共通鍵 #A を2本に増やす',
        actor: '準備',
        theme: 'brass',
      },
      {
        id: 'hand_shared_santa',
        house: 'child',
        icon: '🤝',
        title: 'サンタへ直接渡す',
        desc: '共通鍵 #A を1本、直接手渡す',
        actor: '直接',
        theme: 'gold',
      },
      {
        id: 'mail_shared_santa',
        house: 'child',
        icon: '📮',
        title: '共通鍵を雪道で送る',
        desc: '共通鍵 #A を雪道でサンタへ郵送',
        actor: '雪道',
        theme: 'crimson',
      },
      {
        id: 'encrypt_shared',
        house: 'child',
        icon: '🔒',
        title: '共通鍵で暗号化',
        desc: 'ユウタが手紙を共通鍵 #A でロック',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'write_secret_note',
        house: 'child',
        icon: '📝',
        title: '「ヒミツ」と書く',
        desc: '封筒に「見るな！」と大きく書く',
        actor: 'ユウタ',
        theme: 'sepia',
      },
      {
        id: 'send_letter',
        house: 'child',
        icon: '✉️',
        title: '手紙を雪道で送る',
        desc: 'ユウタからサンタへ手紙を発送',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'decrypt_shared',
        house: 'santa',
        requiresAny: ['hand_shared_santa', 'mail_shared_santa'],
        icon: '🔓',
        title: '共通鍵 #A で復号',
        desc: 'サンタが届いた手紙を共通鍵 #A で開く',
        actor: 'サンタ',
        theme: 'emerald',
      },
      {
        id: 'decrypt_wrong_key',
        house: 'santa',
        icon: '🔑',
        title: '別の鍵 #B で復号',
        desc: 'サンタ手持ちの別の鍵 #B で開こうとする',
        actor: 'サンタ',
        theme: 'sepia',
      },
    ],
    solvedExplanation: {
      headline: 'これが「共通鍵暗号（対称鍵暗号）」じゃ！',
      summary:
        '暗号化（ロック）と復号（アンロック）にまったく同じ1種類の鍵を使う仕組みを「共通鍵暗号」と呼びます。鍵を持たない第三者には暗号文が意味不明な文字列に見え、盗聴も改竄も防げます。',
      keyPoints: [
        '送信者（ユウタ）と受信者（サンタ）が、事前に同じ鍵を安全に共有しておく必要がある。',
        'もし共通鍵そのものを盗聴される経路（雪道）で送ってしまうと、鍵をコピーされて暗号が破られる！',
      ],
      nextTeaser: 'しかし翌日、サンタは遠い北極へ帰ってしまった…もう「直接手渡す」ことができない！',
    },
  },

  p2: {
    id: 'p2',
    number: 'ナゾ 002',
    title: '遠すぎる北極のジレンマ',
    subtitle: '鍵配送問題と公開鍵暗号',
    maxCoins: 40,
    slots: 4,
    eveLevelNum: 'Lv.1',
    eveLevelTitle: '雪道の見張り番',
    eveLevelTier: 1,
    eveSkills: [
      { icon: '👁️', name: '盗聴', signature: false },
      { icon: '✏️', name: '改竄', signature: false },
      { icon: '🔑', name: '鍵コピー', signature: true },
    ],
    eveQuote: '「北極は遠くて直接渡せないだろ？雪道を通るカギはぜんぶ俺が合鍵を作ってやるぜ！」',
    storyIntro: [
      {
        speaker: 'ユウタ',
        avatar: 'child',
        text: '大変だ！サンタさんが北極へ帰っちゃったから、もう直接カギを渡せないよ！共通鍵を雪道で送ったらイヴにコピーされちゃう…',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'ふむ、それが有名な「鍵配送問題」じゃな。じゃが心配無用！ワシの手元には「閉める専用の公開鍵」と「開ける専用の秘密鍵」のペアがあるぞい。さあ、4手の作戦を閃いてみよ！',
      },
    ],
    prompt:
      '北極は遠く、すべてのやり取りはイヴが見張る雪道を通る。サンタは「サンタの公開鍵（閉める専用）」と「サンタの秘密鍵（開ける専用）」を、ユウタは「共通鍵 #A」を持っている。イヴに中身を読まれずに手紙を届ける4手の作戦を組め。',
    constraints: [
      '初期状態：ユウタ「共通鍵 #A」／サンタ「サンタの公開鍵」「サンタの秘密鍵」',
      '雪道を通る鍵はすべてイヴにコピーされる',
      '公開鍵は「閉める専用」で、コピーされても中身は開けられない',
    ],
    initialMap: {
      childKeys: ['🔑 共通鍵 #A'],
      santaKeys: ['🔒 サンタの公開鍵', '🗝️ サンタの秘密鍵'],
      eveNote: '通過する鍵をコピー',
    },
    hints: [
      '【ヒント1】 共通鍵や秘密鍵を雪道で送ると、イヴにコピーされて手紙が開けられてしまいます。「コピーされても開けられない鍵」が1つだけありませんか？',
      '【ヒント2】 サンタからユウタへ「サンタの公開鍵（閉める専用）」を雪道で送りましょう。イヴがコピーしても「開ける」ことはできません！',
      '【ヒント3】 正解：①サンタの公開鍵を雪道でユウタへ送る → ②ユウタがサンタの公開鍵で暗号化 → ③手紙を雪道で送る → ④サンタが「サンタの秘密鍵」で復号！',
    ],
    cards: [
      {
        id: 'mail_shared_to_santa',
        house: 'child',
        icon: '📮',
        title: '共通鍵を雪道で送る',
        desc: 'ユウタの共通鍵 #A をサンタへ郵送',
        actor: '雪道',
        theme: 'gold',
      },
      {
        id: 'mail_santa_pub',
        house: 'santa',
        icon: '📮',
        title: 'サンタの公開鍵を送る',
        desc: '閉める専用の公開鍵を雪道でユウタへ',
        actor: '雪道',
        theme: 'cyan',
      },
      {
        id: 'mail_santa_priv',
        house: 'santa',
        icon: '📮',
        title: 'サンタの秘密鍵を送る',
        desc: '開ける専用の秘密鍵を雪道でユウタへ',
        actor: '雪道',
        theme: 'crimson',
      },
      {
        id: 'encrypt_shared',
        house: 'child',
        icon: '🔒',
        title: '共通鍵で暗号化',
        desc: 'ユウタが手紙を共通鍵 #A でロック',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'encrypt_santa_pub',
        house: 'child',
        requiresAny: ['mail_santa_pub'],
        icon: '🔒',
        title: 'サンタの公開鍵で暗号化',
        desc: 'ユウタが届いた公開鍵で手紙をロック',
        actor: 'ユウタ',
        theme: 'cyan',
      },
      {
        id: 'send_letter',
        house: 'child',
        icon: '✉️',
        title: '手紙を雪道で送る',
        desc: 'ユウタからサンタへ手紙を発送',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'decrypt_shared_p2',
        house: 'santa',
        requiresAny: ['mail_shared_to_santa'],
        icon: '🔓',
        title: '共通鍵 #A で復号',
        desc: '届いた共通鍵 #A で手紙を開こうとする',
        actor: 'サンタ',
        theme: 'gold',
      },
      {
        id: 'decrypt_santa_pub',
        house: 'santa',
        icon: '🔓',
        title: 'サンタの公開鍵で復号',
        desc: 'サンタが公開鍵で手紙を開こうとする',
        actor: 'サンタ',
        theme: 'sepia',
      },
      {
        id: 'decrypt_santa_priv',
        house: 'santa',
        icon: '🗝️',
        title: 'サンタの秘密鍵で復号',
        desc: 'サンタが秘密鍵で暗号文を復号する',
        actor: 'サンタ',
        theme: 'emerald',
      },
    ],
    solvedExplanation: {
      headline: '見事！「公開鍵暗号」で鍵配送問題を突破じゃ！',
      summary:
        '「暗号化（閉める）専用の公開鍵」と「復号（開ける）専用の秘密鍵」をペアで使うことで、盗聴される通信経路でも安全に鍵を届けられます。',
      keyPoints: [
        '公開鍵は誰に見られても・コピーされても安全（閉めることしかできないため）。',
        '秘密鍵は絶対に外へ出さず、受信者（サンタ）だけが大切に保管する。',
      ],
      nextTeaser: 'ところが…公開鍵を手に入れたイヴが、不敵な笑みを浮かべてレベルアップした！？',
    },
  },

  p3: {
    id: 'p3',
    number: 'ナゾ 003',
    title: 'イヴの逆襲・なりすましを見破れ',
    subtitle: '公開鍵暗号＋デジタル署名',
    maxCoins: 50,
    slots: 6,
    eveLevelNum: '⚡ Lv.2',
    eveLevelTitle: 'なりすまし怪盗',
    eveLevelTier: 2,
    eveSkills: [
      { icon: '👁️', name: '盗聴', signature: false },
      { icon: '✏️', name: '改竄', signature: false },
      { icon: '🔑', name: '鍵コピー', signature: false },
      { icon: '🎭', name: 'なりすまし', signature: true },
    ],
    eveQuote: '「サンタの公開鍵は俺も持っている！俺が作ったニセ手紙を暗号化してすり替えても、サンタには見抜けないぜ！」',
    storyIntro: [
      {
        speaker: '悪意のある第三者（イヴ）',
        avatar: 'eve',
        text: 'ふはは！レベルアップしたぜ！「サンタの公開鍵」は俺も持っている！つまり俺が「まっくろな石炭がほしい」ってニセ手紙を暗号化してすり替えれば、サンタは気づかないぜ！',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'おおっと！公開鍵は誰でも使えるゆえ、中身は隠せても「本当にユウタが書いたか」が分からんのじゃ！ユウタ専用の「秘密鍵（署名用）」と「公開鍵（検証用）」を組み合わせ、6手の作戦で撃退するのじゃ！',
      },
    ],
    prompt:
      'ユウタはすでに「サンタの公開鍵」を持っているが、そのまま送るとイヴがニセ手紙を暗号化してすり替えてしまう！新たに用意した「ユウタの秘密鍵（署名作成）」と「ユウタの公開鍵（署名検証）」を使い、盗聴となりすましの両方を防ぐ6手の作戦を組め。',
    constraints: [
      '初期状態：ユウタ「サンタの公開鍵」「ユウタの秘密鍵」「ユウタの公開鍵」／サンタ「サンタの秘密鍵」「サンタの公開鍵」',
      '盗聴を防ぐ「暗号化」と、本物証明の「デジタル署名」の両方が必要',
      'どちらの秘密鍵も、雪道に出した瞬間にイヴに盗まれる',
    ],
    initialMap: {
      childKeys: ['🔒 サンタの公開鍵', '🖋️ ユウタの秘密鍵', '🔍 ユウタの公開鍵'],
      santaKeys: ['🗝️ サンタの秘密鍵', '🔒 サンタの公開鍵'],
      eveNote: 'サンタの公開鍵でニセ手紙を画策',
    },
    hints: [
      '【ヒント1】 暗号化は「サンタの公開鍵 → サンタの秘密鍵」のペア。デジタル署名は逆向きで、「ユウタの秘密鍵で署名 → ユウタの公開鍵で検証」のペアを使います！',
      '【ヒント2】 手紙を雪道で送る前に、ユウタ側で「暗号化」と「デジタル署名」の両方を済ませましょう。そしてサンタが検証できるように「ユウタの公開鍵」だけを雪道で送ります（ユウタの秘密鍵は絶対に出さない！）。',
      '【ヒント3】 正解の一例：①ユウタの秘密鍵でデジタル署名 → ②サンタの公開鍵で暗号化 → ③ユウタの公開鍵を雪道でサンタへ送る → ④手紙を雪道で送る → ⑤サンタの秘密鍵で復号 → ⑥ユウタの公開鍵で署名検証！（順序が合理的であれば別順も正解になります）',
    ],
    cards: [
      {
        id: 'sign_yuta_priv',
        house: 'child',
        icon: '🖋️',
        title: 'ユウタの秘密鍵で署名',
        desc: 'ユウタ本人だけのデジタル署名を付与',
        actor: 'ユウタ',
        theme: 'purple',
      },
      {
        id: 'encrypt_santa_pub',
        house: 'child',
        icon: '🔒',
        title: 'サンタの公開鍵で暗号化',
        desc: '手紙の中身をサンタの公開鍵でロック',
        actor: 'ユウタ',
        theme: 'cyan',
      },
      {
        id: 'mail_yuta_pub',
        house: 'child',
        icon: '📮',
        title: 'ユウタの公開鍵を送る',
        desc: '署名検証用の公開鍵を雪道でサンタへ',
        actor: '雪道',
        theme: 'teal',
      },
      {
        id: 'mail_yuta_priv',
        house: 'child',
        icon: '📮',
        title: 'ユウタの秘密鍵を送る',
        desc: '署名用の秘密鍵を雪道でサンタへ郵送',
        actor: '雪道',
        theme: 'crimson',
      },
      {
        id: 'send_letter',
        house: 'child',
        icon: '✉️',
        title: '手紙を雪道で送る',
        desc: '準備した手紙（＋署名）をサンタへ発送',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'decrypt_santa_priv',
        house: 'santa',
        icon: '🗝️',
        title: 'サンタの秘密鍵で復号',
        desc: 'サンタが届いた暗号文を秘密鍵で開く',
        actor: 'サンタ',
        theme: 'emerald',
      },
      {
        id: 'verify_yuta_pub',
        house: 'santa',
        requiresAny: ['mail_yuta_pub'],
        icon: '🔍',
        title: 'ユウタの公開鍵で検証',
        desc: '本物のユウタの署名かチェッカーで確認',
        actor: 'サンタ',
        theme: 'teal',
      },
      {
        id: 'verify_yuta_priv',
        house: 'santa',
        requiresAny: ['mail_yuta_priv'],
        icon: '🖋️',
        title: '届いたユウタの秘密鍵で確認',
        desc: '雪道で届いた秘密鍵で検証を試みる',
        actor: 'サンタ',
        theme: 'crimson',
      },
      {
        id: 'verify_santa_pub',
        house: 'santa',
        icon: '🔍',
        title: 'サンタの公開鍵で検証',
        desc: 'サンタの公開鍵で署名を確かめようとする',
        actor: 'サンタ',
        theme: 'sepia',
      },
    ],
    solvedExplanation: {
      headline: '完璧じゃ！「暗号化＋デジタル署名」の二段構え！',
      summary:
        '公開鍵暗号は「盗聴」を防ぎますが、なりすましは防げません。送信者（ユウタ）だけが持つ秘密鍵でデジタル署名を作り、受信者（サンタ）がユウタの公開鍵で検証することで、本物証明と改竄検知ができます！',
      keyPoints: [
        '暗号化：受信者の公開鍵でロック → 受信者の秘密鍵で復号（秘密を守る）',
        'デジタル署名：送信者の秘密鍵で署名 → 送信者の公開鍵で検証（本人確認＆改竄検知）',
      ],
      nextTeaser: 'いよいよ最終章！イヴが「サンタの公開鍵そのもの」を狙う禁断のワザを仕掛けてきた…！',
    },
  },

  p4: {
    id: 'p4',
    number: 'ナゾ 004',
    title: '仮面の配達人・最後の大トリック',
    subtitle: '中間者攻撃とデジタル証明書（認証局）',
    maxCoins: 60,
    slots: 5,
    eveLevelNum: '🔥 Lv.3',
    eveLevelTitle: '仮面の中間者',
    eveLevelTier: 3,
    eveSkills: [
      { icon: '👁️', name: '盗聴', signature: false },
      { icon: '✏️', name: '改竄', signature: false },
      { icon: '🔑', name: '鍵コピー', signature: false },
      { icon: '🎭', name: 'なりすまし', signature: false },
      { icon: '🔥', name: '公開鍵すり替え（MITM）', signature: true },
    ],
    eveQuote: '「サンタが送る公開鍵そのものを、雪道の途中で俺の公開鍵にすり替えてやる！これぞ中間者攻撃（MITM）だ！」',
    storyIntro: [
      {
        speaker: '悪意のある第三者（イヴ）',
        avatar: 'eve',
        text: 'これが奥義「中間者攻撃（MITM）」だ！サンタが雪道で送る「サンタの公開鍵」を、途中で俺の公開鍵にすり替えてユウタに届けてやる！ユウタは俺の鍵で暗号化するから中身も丸見えだぜ！',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'むむっ…強敵じゃな！じゃがユウタもワシも信頼している第三者機関「🏛️ サンタ協会（認証局・CA）」があるぞい！本物の公開鍵だと証明する最後の5手を閃いてみよ！',
      },
    ],
    prompt:
      'イヴは雪道で送られる「サンタの公開鍵」を自分の偽鍵にすり替えてくる！ユウタは「サンタ協会（認証局）」の署名を信頼している。公開鍵のすり替えを見抜き、安全に手紙を届ける5手の作戦を組め。',
    constraints: [
      '初期状態：ユウタ「サンタ協会を信頼中（鍵なし）」／サンタ「サンタの公開鍵」「サンタの秘密鍵」',
      '証明書のない公開鍵を雪道で送ると、イヴに自分の鍵へすり替えられる',
      '秘密鍵は認証局（サンタ協会）であっても渡してはならない',
    ],
    initialMap: {
      childKeys: ['🏛️ サンタ協会を信頼中'],
      santaKeys: ['🔒 サンタの公開鍵', '🗝️ サンタの秘密鍵'],
      eveNote: '公開鍵を偽物にすり替え待ち',
    },
    hints: [
      '【ヒント1】 そのまま「サンタの公開鍵」を雪道で送ると、途中でイヴの鍵にすり替えられてしまいます。送る前に「本物であるお墨付き」をもらう場所がありませんか？',
      '【ヒント2】 まず「サンタ協会（認証局）」でサンタの公開鍵にデジタル証明書を発行してもらい、その「証明書付き公開鍵」を雪道でユウタへ送りましょう。',
      '【ヒント3】 正解：①サンタ協会で公開鍵に証明書を発行 → ②証明書付き公開鍵を雪道でユウタへ送る → ③ユウタが証明書を検証し本物の公開鍵で暗号化 → ④手紙を雪道で送る → ⑤サンタの秘密鍵で復号！',
    ],
    cards: [
      {
        id: 'ca_cert_pub',
        house: 'santa',
        icon: '🏛️',
        title: 'サンタ協会で証明書発行',
        desc: 'サンタの公開鍵に認証局の証明書を付与',
        actor: '認証局',
        theme: 'emerald',
      },
      {
        id: 'ca_cert_priv',
        house: 'santa',
        icon: '🏛️',
        title: '秘密鍵をサンタ協会へ渡す',
        desc: 'サンタの秘密鍵に証明書を頼もうとする',
        actor: '認証局',
        theme: 'crimson',
      },
      {
        id: 'mail_cert_pub',
        house: 'santa',
        requiresAny: ['ca_cert_pub'],
        icon: '📜',
        title: '証明書付き公開鍵を送る',
        desc: '証明書付き公開鍵を雪道でユウタへ郵送',
        actor: '雪道',
        theme: 'emerald',
      },
      {
        id: 'mail_raw_pub',
        house: 'santa',
        icon: '📮',
        title: 'そのままの公開鍵を送る',
        desc: '証明書なしのサンタの公開鍵を雪道で郵送',
        actor: '雪道',
        theme: 'cyan',
      },
      {
        id: 'verify_cert_and_encrypt',
        house: 'child',
        requiresAny: ['mail_cert_pub', 'mail_raw_pub'],
        icon: '🔒',
        title: '証明書を確認し暗号化',
        desc: 'ユウタが証明書を検証して本物の鍵でロック',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'blind_encrypt',
        house: 'child',
        requiresAny: ['mail_cert_pub', 'mail_raw_pub'],
        icon: '🔒',
        title: '確認せず公開鍵で暗号化',
        desc: '届いた公開鍵をそのまま信じてロック',
        actor: 'ユウタ',
        theme: 'sepia',
      },
      {
        id: 'send_letter',
        house: 'child',
        icon: '✉️',
        title: '手紙を雪道で送る',
        desc: 'ユウタからサンタへ手紙を発送',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'decrypt_santa_priv',
        house: 'santa',
        icon: '🗝️',
        title: 'サンタの秘密鍵で復号',
        desc: 'サンタが届いた暗号文を秘密鍵で開く',
        actor: 'サンタ',
        theme: 'emerald',
      },
    ],
    solvedExplanation: {
      headline: '第1章クリア！！これが「HTTPS」の基本4本柱じゃ！',
      summary:
        '公開鍵のすり替え（中間者攻撃）を防ぐため、信頼できる第三者機関である「認証局（CA）」が公開鍵にデジタル証明書を発行します。ブラウザの🔒マーク（HTTPS）は、第1章で解いた4つのナゾの結晶なのじゃ！',
      keyPoints: [
        '共通鍵暗号（高速な秘密のやり取り）＋ 公開鍵暗号（安全な鍵交換）',
        'デジタル署名（なりすまし・改竄の防止）＋ デジタル証明書（公開鍵が本物である保証）',
      ],
      nextTeaser: '📖 いよいよ第2章『発展セキュリティ』開幕！まずは公開鍵暗号の“ある弱点”から大渋滞が発生…！？',
    },
  },

  /* ========================================================================
     CHAPTER 2: ADVANCED MODERN SECURITY (p5 - p9)
     ======================================================================== */

  p5: {
    id: 'p5',
    chapter: 'ch2',
    number: 'ナゾ 005',
    title: 'クリスマス大渋滞！重すぎる公開鍵',
    subtitle: 'ハイブリッド暗号（共通鍵×公開鍵の合体）',
    maxCoins: 60,
    slots: 6,
    eveLevelNum: '🔥 Lv.3',
    eveLevelTitle: '仮面の中間者',
    eveLevelTier: 3,
    eveSkills: [
      { icon: '👁️', name: '盗聴', signature: false },
      { icon: '✏️', name: '改竄', signature: false },
      { icon: '🔑', name: '鍵コピー', signature: false },
      { icon: '🎭', name: 'なりすまし', signature: false },
      { icon: '🔥', name: '公開鍵すり替え（MITM）', signature: true },
    ],
    eveQuote: '「証明書で俺はブロックされたが…公開鍵暗号って計算がめちゃくちゃ重いんだろ？写真つきの長い手紙はクリスマスに間に合わないぜ！」',
    storyIntro: [
      {
        speaker: 'ユウタ',
        avatar: 'child',
        text: 'やったー！第1章でデジタル証明書まで突破したよ！さっそく欲しいゲームの写真と詳しい地図を貼った“超ロング手紙”を公開鍵で送るね！',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'おおっと待つのじゃ！公開鍵暗号は安全じゃが、計算がとても重くて長い手紙をそのまま暗号化するとクリスマスに間に合わん！高速な「共通鍵」と安全な「公開鍵」のいいとこ取りをする6手を閃いてみよ！',
      },
    ],
    prompt:
      '写真つきの大容量レターを安全かつ高速に届けよ！公開鍵暗号は計算が重く、長い手紙を直接暗号化するとタイムアウトしてしまう。一方、共通鍵暗号は超高速だ。検証済みの「サンタの公開鍵」と「今回限りの共通鍵（セッション鍵）」を組み合わせ、6手の作戦を組め。',
    constraints: [
      '初期状態：ユウタ「サンタの公開鍵（証明書確認済）」／サンタ「サンタの秘密鍵」',
      '長い手紙を直接「サンタの公開鍵」で暗号化すると重すぎてタイムアウト！',
      '小さな「セッション鍵（使い捨て共通鍵）」だけなら公開鍵でも一瞬で暗号化できる',
    ],
    initialMap: {
      childKeys: ['📜 サンタの公開鍵（検証済）'],
      santaKeys: ['🗝️ サンタの秘密鍵'],
      eveNote: '雪道を監視中',
    },
    hints: [
      '【ヒント1】 長い手紙を高速に守れるのは「共通鍵（セッション鍵）」だけ。でもそのセッション鍵をそのまま雪道で送るとイヴに盗まれてしまいますよね？',
      '【ヒント2】 小さな「セッション鍵」だけを「サンタの公開鍵」で暗号化し、長い手紙本体は高速な「セッション鍵」で暗号化してセットで送りましょう！',
      '【ヒント3】 正解：①セッション鍵を生成 → ②長い手紙をセッション鍵で高速暗号化 → ③セッション鍵をサンタの公開鍵で暗号化（②と③は逆でもOK）→ ④手紙＋暗号化セッション鍵を送る → ⑤サンタの秘密鍵でセッション鍵を復号 → ⑥セッション鍵で長い手紙を高速復号！',
    ],
    cards: [
      {
        id: 'gen_session_key',
        house: 'child',
        icon: '🎲',
        title: 'セッション鍵を生成',
        desc: '今回限りの高速な共通鍵（セッション鍵）を作る',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'enc_letter_session',
        house: 'child',
        requiresAny: ['gen_session_key'],
        icon: '⚡',
        title: 'セッション鍵で手紙を暗号化',
        desc: '長い手紙本体を共通鍵で超高速にロック',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'enc_session_pub',
        house: 'child',
        requiresAny: ['gen_session_key'],
        icon: '🔒',
        title: '公開鍵でセッション鍵を暗号化',
        desc: '小さなセッション鍵だけをサンタの公開鍵でロック',
        actor: 'ユウタ',
        theme: 'cyan',
      },
      {
        id: 'enc_letter_pub_direct',
        house: 'child',
        icon: '🐢',
        title: '公開鍵で長い手紙を直接暗号化',
        desc: '大容量の手紙をそのまま公開鍵で暗号化する',
        actor: 'ユウタ',
        theme: 'sepia',
      },
      {
        id: 'send_hybrid_bundle',
        house: 'child',
        icon: '✉️',
        title: '暗号文を雪道で送る',
        desc: '暗号化した手紙（と鍵）を雪道でサンタへ発送',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'dec_session_priv',
        house: 'santa',
        requiresAny: ['send_hybrid_bundle'],
        icon: '🗝️',
        title: '秘密鍵でセッション鍵を復号',
        desc: 'サンタの秘密鍵でセッション鍵だけを取り出す',
        actor: 'サンタ',
        theme: 'emerald',
      },
      {
        id: 'dec_letter_session',
        house: 'santa',
        requiresAny: ['dec_session_priv'],
        icon: '⚡',
        title: 'セッション鍵で手紙を高速復号',
        desc: '取り出したセッション鍵で長い手紙を一瞬で開く',
        actor: 'サンタ',
        theme: 'emerald',
      },
      {
        id: 'dec_letter_priv_direct',
        house: 'santa',
        icon: '🐢',
        title: '秘密鍵で手紙を直接復号',
        desc: '長い手紙本体を秘密鍵だけで直接開こうとする',
        actor: 'サンタ',
        theme: 'sepia',
      },
    ],
    solvedExplanation: {
      headline: '見事じゃ！これが実用HTTPSの要「ハイブリッド暗号」じゃ！',
      summary:
        '「共通鍵暗号の圧倒的な速さ」と「公開鍵暗号の安全な鍵交換」を組み合わせる方式をハイブリッド暗号と呼びます。ナゾ 001 と 002〜004 が1つに合体し、大容量の動画や写真も安全＆爆速でやり取りできます！',
      keyPoints: [
        'データ本体は毎回作る「セッション鍵（共通鍵）」で高速に暗号化・復号する。',
        '小さなセッション鍵の受け渡しにだけ「公開鍵暗号」を使うのが現代の TLS/HTTPS の基本形！',
      ],
      nextTeaser: '完全な暗号通信が完成したはずだった…ところが翌日、サンタの家に「同じ手紙」が100通も届き始めた！？',
    },
  },

  p6: {
    id: 'p6',
    chapter: 'ch2',
    number: 'ナゾ 006',
    title: '同じ手紙が100通届いた！？',
    subtitle: 'リプレイ攻撃（再送攻撃）とノンス',
    maxCoins: 70,
    slots: 5,
    eveLevelNum: '⏳ Lv.4',
    eveLevelTitle: '時の複製魔',
    eveLevelTier: 4,
    eveSkills: [
      { icon: '👁️', name: '盗聴', signature: false },
      { icon: '✏️', name: '改竄', signature: false },
      { icon: '🎭', name: 'なりすまし', signature: false },
      { icon: '🔁', name: 'リプレイ攻撃（再送）', signature: true },
    ],
    eveQuote: '「へへへ、中身は読めなくても関係ねえ！ユウタが送った『本物の暗号＋署名付き手紙』を丸ごとコピーして100回再送してやる！サンタのソリをゲーム機100台でパンクさせてやるぜ！」',
    storyIntro: [
      {
        speaker: '悪意のある第三者（イヴ）',
        avatar: 'eve',
        text: 'ふはは！Lv.4 の新必殺技「🔁 リプレイ攻撃」だ！暗号も署名も破れないなら、本物の手紙を丸ごとコピーして何度も送りつければいいだけさ！',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'なんとっ！暗号も本物、ユウタのデジタル署名も本物じゃから見分けがつかん！このままでは同じ願いを何度も受け取ってしまうぞい。再送を見抜く5手の作戦を閃いてくれ！',
      },
    ],
    prompt:
      '暗号化もデジタル署名も完璧なはずなのに、イヴが「本物の手紙」を雪道で丸ごと録画・コピーして何度も再送（リプレイ攻撃）してくる！2通目以降のコピー再送を確実に見抜いて弾く5手の作戦を組め。',
    constraints: [
      '初期状態：ユウタ「サンタの公開鍵」「ユウタの秘密鍵」／サンタ「サンタの秘密鍵」「ユウタの公開鍵」「受信済みノート」',
      'イヴは中身を読めなくても、手紙データをそのままコピーして何度でも再送できる',
      '封筒の外側（署名・暗号化の外）に書いたメモは、イヴに書き換えられてしまう',
    ],
    initialMap: {
      childKeys: ['🔒 サンタの公開鍵', '🖋️ ユウタの秘密鍵'],
      santaKeys: ['🗝️ サンタの秘密鍵', '🔍 ユウタの公開鍵', '📓 受信済みノート'],
      eveNote: '本物の暗号文を録画＆再送待ち',
    },
    hints: [
      '【ヒント1】 1通目と2通目（コピー）を見分けるには、手紙の中に「1回限りの番号（ノンス）と日時」が入っていて、それをサンタが記録しておく必要があります。',
      '【ヒント2】 大事なのは順番！「ノンスと日時」は封筒の外ではなく、手紙の中身に含めてから「暗号化＋デジタル署名」をしないとイヴに書き換えられてしまいます。',
      '【ヒント3】 正解：①1回限りの番号（ノンス）と日時を手紙に書く → ②暗号化＋デジタル署名を付ける → ③手紙を雪道で送る → ④復号＋署名検証をする → ⑤使用済みノンスを確認し重複を弾く！',
    ],
    cards: [
      {
        id: 'add_nonce_inside',
        house: 'child',
        icon: '🎲',
        title: 'ノンスと日時を手紙に書く',
        desc: '1回限りの番号（ノンス）と日時を本文に記す',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'write_date_outside',
        house: 'child',
        icon: '🏷️',
        title: '封筒の外側に日付を書く',
        desc: '暗号化・署名の外側にメモ書きで日付を貼る',
        actor: 'ユウタ',
        theme: 'sepia',
      },
      {
        id: 'encrypt_and_sign',
        house: 'child',
        icon: '🔒',
        title: '暗号化＋デジタル署名',
        desc: '手紙を暗号化し、ユウタの秘密鍵で署名を付与',
        actor: 'ユウタ',
        theme: 'purple',
      },
      {
        id: 'send_letter',
        house: 'child',
        icon: '✉️',
        title: '手紙を雪道で送る',
        desc: '手紙を発送（イヴが丸ごとコピーして再送を狙う）',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'decrypt_and_verify',
        house: 'santa',
        requiresAny: ['send_letter'],
        icon: '🗝️',
        title: '復号＋署名検証をする',
        desc: '秘密鍵で開き、本物のユウタの署名を確認する',
        actor: 'サンタ',
        theme: 'teal',
      },
      {
        id: 'check_nonce_reject',
        house: 'santa',
        requiresAny: ['decrypt_and_verify'],
        icon: '📋',
        title: '使用済みノンスを確認し重複を弾く',
        desc: 'ノンスをノートに記録し、同じ番号の再送を拒否',
        actor: 'サンタ',
        theme: 'emerald',
      },
      {
        id: 'accept_all_valid',
        house: 'santa',
        requiresAny: ['decrypt_and_verify'],
        icon: '📬',
        title: '署名が本物なのでそのまま受理',
        desc: '番号チェックせず届いた手紙をすべて受け取る',
        actor: 'サンタ',
        theme: 'crimson',
      },
    ],
    solvedExplanation: {
      headline: 'お見事！「ノンス（使い捨て番号）」でリプレイ攻撃を撃退じゃ！',
      summary:
        '暗号文そのものを再送する「リプレイ攻撃」は、暗号化と署名だけでは防げません。1回限りの番号（ノンス）やタイムスタンプを「署名・暗号化の内側」に含め、受信側が使用済み番号を拒否することで完全に防げます！',
      keyPoints: [
        'ノンス（Number used once）は署名・暗号化の対象に含めることが必須（外側だと書き換えられる）。',
        'ネット銀行の送金やログイン認証、TLS通信でも同じ仕組みが活躍している。',
      ],
      nextTeaser: '再送も封じられたイヴ…しかし「今読めなくてもいい、10年後に全部読んでやる！」と不気味な倉庫を見せ始めた！',
    },
  },

  p7: {
    id: 'p7',
    chapter: 'ch2',
    number: 'ナゾ 007',
    title: '狙われた10年分の暗号倉庫',
    subtitle: '前方秘匿性（一時鍵交換 / PFS）',
    maxCoins: 70,
    slots: 5,
    eveLevelNum: '🌑 Lv.5',
    eveLevelTitle: '未来を待つ収集家',
    eveLevelTier: 5,
    eveSkills: [
      { icon: '👁️', name: '盗聴', signature: false },
      { icon: '🔁', name: 'リプレイ攻撃', signature: false },
      { icon: '📦', name: '過去ログ保存（後で解読）', signature: true },
    ],
    eveQuote: '「今すぐ開けられなくても構わねえ！毎年すべての暗号文を倉庫に貯めておき、いつかサンタの長期秘密鍵を盗んだ日に『過去10年分の手紙』を一気に全部解読してやるぜ！」',
    storyIntro: [
      {
        speaker: '悪意のある第三者（イヴ）',
        avatar: 'eve',
        text: 'くくく…今の暗号文は全部倉庫に保存しておいたぜ。もし数年後にサンタの長期秘密鍵が手に入ったら、過去の暗号文もぜ〜んぶ一網打尽だ！',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'なんという執念じゃ…！もし将来ワシの長期秘密鍵が盗まれたとしても、過去の暗号文だけは絶対に解読できないようにする「前方秘匿性（PFS）」の5手を組み立ててみよう！',
      },
    ],
    prompt:
      'イヴは毎年の暗号文を倉庫に保存し、将来サンタの長期秘密鍵が漏れたときに過去の通信をすべて解読しようとしている（Harvest Now, Decrypt Later）。たとえ将来長期秘密鍵が盗まれても、今回の手紙が二度と解読できない5手の作戦を組め。',
    constraints: [
      '初期状態：ユウタ「サンタの証明書検証済」／サンタ「サンタの長期秘密鍵（本人証明用）」',
      'サンタの長期公開鍵で手紙や鍵を直接暗号化すると、将来長期秘密鍵が漏れた瞬間に過去ログが全解読される',
      '一時鍵ペア（ECDHE）で今回限りの共通鍵を作り、使い終わったら一時秘密鍵を跡形もなく消すことがカギ！',
    ],
    initialMap: {
      childKeys: ['📜 サンタの証明書検証済'],
      santaKeys: ['🗝️ サンタの長期秘密鍵'],
      eveNote: 'すべての暗号文を倉庫に保存中',
    },
    hints: [
      '【ヒント1】 長期的な鍵で手紙を暗号化してしまうと、将来その鍵が漏れたときに保存されていた過去の暗号文まですべて開いてしまいます。',
      '【ヒント2】 今回限りの「一時鍵ペア（ECDHE）」でお互いに公開部分を交換し、そこから作った今回限りの共通鍵で手紙を暗号化・復号しましょう！',
      '【ヒント3】 仕上げが一番大事！通信が終わったら「一時秘密鍵を即座に破棄」しましょう（①一時鍵ペアで公開部分を交換 → ②一時共通鍵で暗号化 → ③手紙を送る → ④一時共通鍵で復号 → ⑤一時秘密鍵を即座に破棄）。',
    ],
    cards: [
      {
        id: 'ecdhe_exchange',
        house: 'child',
        icon: '🔄',
        title: '一時鍵ペア（ECDHE）を交換',
        desc: '今回限りの一時鍵ペアを作り公開部分を交換',
        actor: '雪道',
        theme: 'cyan',
      },
      {
        id: 'enc_ephemeral',
        house: 'child',
        requiresAny: ['ecdhe_exchange'],
        icon: '🔒',
        title: '一時共通鍵で手紙を暗号化',
        desc: '一時鍵から導いた今回限りの共通鍵でロック',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'enc_longterm_pub',
        house: 'child',
        icon: '🏛️',
        title: '長期公開鍵でそのまま暗号化',
        desc: '毎年同じサンタの長期公開鍵で手紙をロック',
        actor: 'ユウタ',
        theme: 'sepia',
      },
      {
        id: 'send_letter',
        house: 'child',
        icon: '✉️',
        title: '手紙を雪道で送る',
        desc: '暗号文を発送（イヴが倉庫にコピー保存する）',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'dec_ephemeral',
        house: 'santa',
        requiresAny: ['ecdhe_exchange'],
        icon: '🔓',
        title: '一時共通鍵で手紙を復号',
        desc: 'サンタ側の一時鍵から同じ共通鍵を作り開く',
        actor: 'サンタ',
        theme: 'emerald',
      },
      {
        id: 'destroy_ephemeral',
        house: 'santa',
        requiresAny: ['dec_ephemeral'],
        icon: '🔥',
        title: '一時秘密鍵を即座に破棄する',
        desc: '通信終了後、今回限りの一時秘密鍵を完全消去',
        actor: 'サンタ',
        theme: 'emerald',
      },
      {
        id: 'archive_ephemeral',
        house: 'santa',
        requiresAny: ['dec_ephemeral'],
        icon: '🗄️',
        title: '一時秘密鍵を倉庫に保管する',
        desc: '念のため使い終わった一時秘密鍵を保存しておく',
        actor: 'サンタ',
        theme: 'crimson',
      },
    ],
    solvedExplanation: {
      headline: '完璧じゃ！これが「前方秘匿性（Perfect Forward Secrecy）」じゃ！',
      summary:
        '毎回その場限りの一時鍵ペア（ECDHE など）で共通鍵を導出し、通信終了と同時に一時秘密鍵を破棄することで、将来サーバーの長期秘密鍵が流出しても過去の暗号文は一切解読できなくなります！',
      keyPoints: [
        '現代の TLS 1.3 では、この前方秘匿性（一時鍵交換）が必須仕様になっている。',
        '一時鍵は「使い終わったら確実に破棄する」ことで初めて過去の通信を守り切れる！',
      ],
      nextTeaser: '通信の守りは鉄壁になった！ところが今度は、サンタ工房のVIPゲートに“偽のユウタ”が現れた！？',
    },
  },

  p8: {
    id: 'p8',
    chapter: 'ch2',
    number: 'ナゾ 008',
    title: 'サンタ工房VIPゲート・お互いが本物か？',
    subtitle: 'mTLS（相互TLS認証・クライアント証明書）',
    maxCoins: 80,
    slots: 5,
    eveLevelNum: '🎭 Lv.5',
    eveLevelTitle: '偽クライアント怪盗',
    eveLevelTier: 5,
    eveSkills: [
      { icon: '🎭', name: 'なりすまし', signature: false },
      { icon: '🔥', name: '公開鍵すり替え', signature: false },
      { icon: '👤', name: '偽クライアント侵入', signature: true },
    ],
    eveQuote: '「サンタが本物かどうかは証明書で確認できたろ？でも逆はどうだ！俺が『ユウタです！』って名乗って偽の公開鍵を出せば、サンタ工房VIPゲートに潜り込めるぜ！」',
    storyIntro: [
      {
        speaker: 'ユウタ',
        avatar: 'child',
        text: 'サンタさんのサーバー証明書は確認できたよ！でも、サンタ工房のVIP予約ゲートには「登録された本物のユウタ」しか入れないはずなのに、イヴが僕になりすまして入ろうとしてる！',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'ほっほっほ、片方向TLSではワシが本物だと証明できても、接続してくる相手（クライアント）が本物かまでは保証せんのじゃ！お互いが証明書を見せ合う「mTLS（相互認証）」の5手を閃いてみよ！',
      },
    ],
    prompt:
      'サンタのサーバー証明書は確認済み（片方向TLS）だが、イヴがユウタになりすまし偽の公開鍵でサンタ工房VIPゲートへ侵入しようとしている！サンタ側も「相手が本物のユウタである」と確実に検証できる相互認証（mTLS）の5手を組め。',
    constraints: [
      '初期状態：ユウタ「ユウタの公開鍵」「ユウタの秘密鍵」（サンタ検証済）／サンタ「サンタ協会を信頼中」',
      '証明書のないユウタの公開鍵を送ると、イヴが自分の偽子ども鍵にすり替えて侵入する',
      'ユウタの秘密鍵は認証局（サンタ協会）であっても絶対に渡してはならない',
    ],
    initialMap: {
      childKeys: ['🔍 ユウタの公開鍵', '🖋️ ユウタの秘密鍵'],
      santaKeys: ['🏛️ サンタ協会を信頼中', '🗝️ サンタの秘密鍵'],
      eveNote: '偽クライアントとして侵入待ち',
    },
    hints: [
      '【ヒント1】 ナゾ 004 でサンタが本物だと証明した仕組みを、今度は「ユウタ側（クライアント側）」にも使ってみましょう！',
      '【ヒント2】 ユウタの公開鍵にサンタ協会から「クライアント証明書」を発行してもらい、雪道でサンタへ送り、さらにユウタの秘密鍵で本人証明の署名を添えて接続します。',
      '【ヒント3】 正解：①サンタ協会でユウタのクライアント証明書を発行 → ②クライアント証明書を雪道でサンタへ送る → ③ユウタの秘密鍵で本人証明の署名を添えて接続（②と③は逆でもOK）→ ④サンタがクライアント証明書を検証 → ⑤相互認証（mTLS）完了！VIP通信を許可！',
    ],
    cards: [
      {
        id: 'ca_client_cert',
        house: 'child',
        icon: '🏛️',
        title: 'クライアント証明書を発行',
        desc: 'サンタ協会でユウタの公開鍵に証明書を付与',
        actor: '認証局',
        theme: 'emerald',
      },
      {
        id: 'ca_client_priv_trap',
        house: 'child',
        icon: '🏛️',
        title: 'ユウタの秘密鍵を協会へ渡す',
        desc: 'ユウタの秘密鍵に証明書を頼もうとする',
        actor: '認証局',
        theme: 'crimson',
      },
      {
        id: 'send_client_cert',
        house: 'child',
        requiresAny: ['ca_client_cert'],
        icon: '📜',
        title: 'クライアント証明書を送る',
        desc: 'サンタ協会のお墨付き証明書を雪道でサンタへ',
        actor: '雪道',
        theme: 'emerald',
      },
      {
        id: 'send_raw_client_pub',
        house: 'child',
        icon: '📮',
        title: '証明書なしの公開鍵を送る',
        desc: '証明書を付けずにユウタの公開鍵を雪道で送る',
        actor: '雪道',
        theme: 'cyan',
      },
      {
        id: 'prove_client_priv',
        house: 'child',
        icon: '🖋️',
        title: '秘密鍵で本人証明して接続',
        desc: '証明書の持ち主本人だとユウタの秘密鍵で署名',
        actor: 'ユウタ',
        theme: 'purple',
      },
      {
        id: 'santa_verify_client_cert',
        house: 'santa',
        requiresAny: ['send_client_cert', 'send_raw_client_pub'],
        icon: '🔍',
        title: 'クライアント証明書を検証',
        desc: 'サンタ協会の署名と本人署名をサンタが確認',
        actor: 'サンタ',
        theme: 'teal',
      },
      {
        id: 'santa_allow_blind',
        house: 'santa',
        icon: '🔓',
        title: '証明書を見ずにゲートを開放',
        desc: 'クライアント認証を省略して接続を許可する',
        actor: 'サンタ',
        theme: 'sepia',
      },
      {
        id: 'mtls_complete',
        house: 'santa',
        requiresAny: ['santa_verify_client_cert'],
        icon: '🎁',
        title: '相互認証完了！VIP通信を許可',
        desc: 'サーバー＆クライアント双方の本物確認で開門',
        actor: 'サンタ',
        theme: 'emerald',
      },
    ],
    solvedExplanation: {
      headline: '素晴らしい！これがゼロトラストの要「mTLS（相互TLS認証）」じゃ！',
      summary:
        '通常の HTTPS（片方向TLS）はサーバー側だけが証明書を提示しますが、mTLS（Mutual TLS）ではクライアント側も「クライアント証明書」を提示し、双方が秘密鍵の所有を証明し合います。',
      keyPoints: [
        'サーバーとクライアントの双方が認証局の証明書で身元を確認するため、なりすまし侵入を遮断できる。',
        '企業のAPI間通信、IoT機器、社内システム、ゼロトラストネットワークで広く採用されている！',
      ],
      nextTeaser: 'いよいよ最後の緊急事態！！サンタさんがソリから「古い秘密鍵」を落としてイヴに拾われてしまった…！？',
    },
  },

  p9: {
    id: 'p9',
    chapter: 'ch2',
    number: 'ナゾ 009',
    title: '盗まれた秘密鍵！有効期限前の危機',
    subtitle: '証明書の失効（CRL / OCSP）と鍵ローテーション',
    maxCoins: 90,
    slots: 6,
    eveLevelNum: '👑 Lv.MAX',
    eveLevelTitle: '偽サンタ皇帝',
    eveLevelTier: 6,
    eveSkills: [
      { icon: '🔥', name: '中間者攻撃', signature: false },
      { icon: '🔁', name: 'リプレイ攻撃', signature: false },
      { icon: '📦', name: '過去ログ保存', signature: false },
      { icon: '💀', name: '有効な旧証明書でなりすまし', signature: true },
    ],
    eveQuote: '「ふははは！サンタが落とした『旧秘密鍵』を拾ったぞ！しかも旧証明書は来年12月まで有効期限が残っている！堂々と本物の証明書を掲げて、今年のクリスマスを乗っ取ってやるぜ！」',
    storyIntro: [
      {
        speaker: '悪意のある第三者（イヴ）',
        avatar: 'eve',
        text: 'サンタ協会のお墨付き『旧証明書』と『旧秘密鍵』の両方が俺の手にあるんだ！有効期限内だからユウタも信じちまうぜ！',
      },
      {
        speaker: 'サンタさん',
        avatar: 'santa',
        text: 'おおっ、大変じゃ！旧秘密鍵を落としてしまった！有効期限が切れる来年まで待っておれんぞい。サンタ協会と連携し、旧証明書を無効化して新しい鍵へ切り替える最後の6手を閃いてくれ！',
      },
    ],
    prompt:
      'サンタの旧秘密鍵がイヴに拾われてしまった！旧証明書は来年まで有効期限が残っており、イヴが「本物のサンタ」としてなりすましている。旧証明書を即座に無効化（失効）し、新しい鍵ペアで安全に手紙を届ける最後の6手を組め！',
    constraints: [
      '初期状態：ユウタ「サンタ協会を信頼中」／サンタ「サンタ協会と連絡可（旧秘密鍵が流出！）」',
      '失効手続きをしないと、有効期限内の旧証明書を掲げるイヴにユウタが騙されてしまう',
      'ユウタ側も、届いた証明書が「失効リスト（CRL / OCSP）」に載っていないか確認が必要！',
    ],
    initialMap: {
      childKeys: ['🏛️ サンタ協会を信頼中'],
      santaKeys: ['⚠️ 旧秘密鍵が流出！', '🏛️ サンタ協会と連絡可'],
      eveNote: '旧秘密鍵＋旧証明書で偽サンタ化',
    },
    hints: [
      '【ヒント1】 秘密鍵が漏れたら、まず「サンタ協会へ旧証明書の失効（CRL/OCSP）を届け出る」こと、そして「新しい鍵ペアと新証明書を発行してもらう」ことの2つが必須です！',
      '【ヒント2】 新しい証明書付き公開鍵をユウタへ送ったら、ユウタは有効期限だけでなく「失効リスト（CRL/OCSP）に載っていないか」を確認してから暗号化しましょう。',
      '【ヒント3】 正解：①旧証明書の失効（CRL/OCSP）を届け出る → ②新しい鍵ペア＆新証明書を発行 → ③新しい証明書付き公開鍵を雪道で送る（①と②③の順序は合理的であればOK）→ ④失効リストを確認し新公開鍵で暗号化 → ⑤手紙を雪道で送る → ⑥新しい秘密鍵で復号！',
    ],
    cards: [
      {
        id: 'revoke_old_cert',
        house: 'santa',
        icon: '🚫',
        title: '旧証明書の失効を届け出る',
        desc: 'サンタ協会の失効リスト（CRL/OCSP）へ登録',
        actor: '認証局',
        theme: 'crimson',
      },
      {
        id: 'issue_new_cert',
        house: 'santa',
        icon: '✨',
        title: '新鍵ペア＆新証明書を発行',
        desc: '新しい秘密鍵・公開鍵を作り新証明書を取得',
        actor: '認証局',
        theme: 'emerald',
      },
      {
        id: 'mail_new_cert',
        house: 'santa',
        requiresAny: ['issue_new_cert'],
        icon: '📜',
        title: '新しい証明書付き公開鍵を送る',
        desc: '新証明書付き公開鍵を雪道でユウタへ郵送',
        actor: '雪道',
        theme: 'emerald',
      },
      {
        id: 'wait_until_expire',
        house: 'santa',
        icon: '⏳',
        title: '有効期限切れまで来年まで待つ',
        desc: '失効せず期限が自然切れするのを放置する',
        actor: 'サンタ',
        theme: 'sepia',
      },
      {
        id: 'check_crl_and_encrypt',
        house: 'child',
        requiresAny: ['mail_new_cert'],
        icon: '🔎',
        title: '失効確認し新公開鍵で暗号化',
        desc: 'CRL/OCSPで失効なしを確認し本物の新鍵でロック',
        actor: 'ユウタ',
        theme: 'gold',
      },
      {
        id: 'check_expiry_only',
        house: 'child',
        icon: '📅',
        title: '有効期限だけ見て暗号化',
        desc: '失効リストを見ずに有効期限内の鍵でロック',
        actor: 'ユウタ',
        theme: 'sepia',
      },
      {
        id: 'send_letter',
        house: 'child',
        icon: '✉️',
        title: '手紙を雪道で送る',
        desc: 'ユウタからサンタへ安全な手紙を発送',
        actor: '雪道',
        theme: 'navy',
      },
      {
        id: 'dec_new_priv',
        house: 'santa',
        requiresAny: ['issue_new_cert'],
        icon: '🗝️',
        title: '新しい秘密鍵で復号する',
        desc: '新しく作った秘密鍵で手紙を安全に復号する',
        actor: 'サンタ',
        theme: 'emerald',
      },
    ],
    solvedExplanation: {
      headline: '全9問完全制覇！！現代セキュリティのマスターじゃ！！',
      summary:
        '秘密鍵が万一流出しても、認証局の「証明書失効リスト（CRL）」や「OCSP」に即座に登録し、新しい鍵ペアへローテーションすることで被害を食い止められます。技術だけでなく「運用」まで含めてセキュリティが完成するのじゃ！',
      keyPoints: [
        '第1章（基礎）：共通鍵暗号 → 公開鍵暗号 → デジタル署名 → デジタル証明書（CA）',
        '第2章（発展）：ハイブリッド暗号 → リプレイ防止（ノンス）→ 前方秘匿性（PFS）→ mTLS → 証明書失効（CRL/OCSP）',
      ],
      nextTeaser: '🎄🏆 メリークリスマス！全9問のクリスマス暗号ミステリーをすべて解き明かしました！おめでとう！！',
    },
  },
};

/* ==========================================================================
   Real Step-by-Step Cryptographic Simulation Engine
   Evaluates ANY card sequence the player builds, producing beat-by-beat
   story playback frames and an accurate pass/fail judgment!
   ========================================================================== */

export function simulateStrategy(puzzleId, cardIds) {
  if (puzzleId === 'p1') return simulatePuzzle1(cardIds);
  if (puzzleId === 'p2') return simulatePuzzle2(cardIds);
  if (puzzleId === 'p3') return simulatePuzzle3(cardIds);
  if (puzzleId === 'p4') return simulatePuzzle4(cardIds);
  if (puzzleId === 'p5') return simulatePuzzle5(cardIds);
  if (puzzleId === 'p6') return simulatePuzzle6(cardIds);
  if (puzzleId === 'p7') return simulatePuzzle7(cardIds);
  if (puzzleId === 'p8') return simulatePuzzle8(cardIds);
  if (puzzleId === 'p9') return simulatePuzzle9(cardIds);
  return { solved: false, beats: [], failTitle: '不明なナゾです', failReason: '' };
}

function makeBeat({
  stepIndex,
  cardId,
  actor,
  headline,
  detail,
  status = 'ok', // 'ok' | 'warn' | 'evil' | 'blocked' | 'win'
  sound = 'stepTick',
  packetFrom = null, // null | 'child' | 'mid' | 'santa'
  packetPos = null, // null | 'child' | 'mid' | 'santa'
  packetLabel = '',
  eveItems = [],
}) {
  return {
    stepIndex,
    cardId,
    actor,
    headline,
    detail,
    status,
    sound,
    packetFrom,
    packetPos,
    packetLabel,
    eveItems: eveItems.map((it) => ({ ...it })),
  };
}

function addEveItem(list, label, danger = false) {
  if (!list.some((it) => it.label === label)) {
    list.push({ label, danger });
  }
}

/* ---------- Puzzle 1: Symmetric Key ---------- */
function simulatePuzzle1(cardIds) {
  const s = {
    childSharedCount: 1,
    santaSharedCount: 0,
    eveHasShared: false,
    eveItems: [],
    letterEncrypted: false,
    letterHasFakeNote: false,
    letterSent: false,
    letterTampered: false,
    santaDecrypted: false,
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'copy_shared') {
      if (s.childSharedCount >= 1) {
        s.childSharedCount += 1;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '準備',
          headline: '共通鍵 #A をコピーして2本にした！',
          detail: `ユウタの手元に同じ共通鍵 #A が${s.childSharedCount}本そろった。`,
          status: 'ok',
          sound: 'copy',
          packetPos: 'child',
          packetLabel: '🔑 ×2',
        });
      } else {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '準備',
          headline: 'コピーする共通鍵が手元にない！',
          detail: 'すでにサンタへ渡してしまったため、ユウタの手元に鍵が残っていない…！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: 'コピーする鍵が残っていません！',
          failReason: '1本しかない共通鍵を先に渡してしまうとコピーできなくなります。順番を見直してみよう！',
        };
      }
    } else if (id === 'hand_shared_santa') {
      if (s.childSharedCount <= 0) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '直接',
          headline: '渡せる共通鍵がユウタの手元にない！',
          detail: '先にコピーして増やしておかないと渡せないぞ…！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手渡せる共通鍵がありません！',
          failReason: '共通鍵 #A をコピーして2本にしてからサンタへ直接渡そう！',
        };
      }
      s.childSharedCount -= 1;
      s.santaSharedCount += 1;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '直接',
        headline: 'サンタへ共通鍵 #A を直接手渡した！',
        detail: '雪道を通らず直接渡したので、イヴには一切気づかれなかった！',
        status: 'ok',
        sound: 'equip',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🤝 共通鍵 #A',
      });
    } else if (id === 'mail_shared_santa') {
      if (s.childSharedCount <= 0) {
        return {
          solved: false,
          beats: [
            ...beats,
            makeBeat({
              stepIndex: i,
              cardId: id,
              actor: '雪道',
              headline: '送れる共通鍵が手元にない！',
              detail: 'ユウタの手元に共通鍵が残っていない。',
              status: 'warn',
              sound: 'wrong',
            }),
          ],
          failTitle: '送れる鍵がありません！',
          failReason: 'しかも雪道で共通鍵を送るとイヴに盗まれてしまいます。「直接渡す」カードを使おう！',
        };
      }
      s.childSharedCount -= 1;
      s.santaSharedCount += 1;
      s.eveHasShared = true;
      addEveItem(s.eveItems, '😈 共通鍵 #A（コピー済）', true);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: 'あっ！雪道でイヴが共通鍵 #A をコピーした！',
        detail: 'イヴ「へへっ！共通鍵が雪道を飛んできたぜ！こっそり合鍵を作っておこう！」',
        status: 'evil',
        sound: 'evil',
        packetFrom: 'child',
        packetPos: 'mid',
        packetLabel: '😈 共通鍵コピー！',
      });
    } else if (id === 'encrypt_shared') {
      if (s.childSharedCount <= 0) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'ユウタの手元に共通鍵がなく暗号化できない！',
          detail: '1本しかなかった鍵を先にサンタへ渡してしまったため、手紙をロックできない…！',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'child',
          packetLabel: '❌ 鍵なし',
        });
        return {
          solved: false,
          beats,
          failTitle: 'ユウタに共通鍵がありません！',
          failReason: '先に「共通鍵をコピー」して2本にしておけば、ユウタもサンタも1本ずつ持てます！',
        };
      }
      s.letterEncrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '手紙を共通鍵 #A で暗号化した！',
        detail: '「最新ゲーム機」の願い事が謎の暗号文「X8Q2-M7#K-9P4L」にロックされた！',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🔒 暗号文',
      });
    } else if (id === 'write_secret_note') {
      s.letterHasFakeNote = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '封筒に「ヒミツ！見るな！」と大きく書いた…',
        detail: '…これでイヴは遠慮してくれるだろうか？',
        status: 'warn',
        sound: 'stepTick',
        packetPos: 'child',
        packetLabel: '📝 ヒミツ！',
      });
    } else if (id === 'send_letter') {
      s.letterSent = true;
      if (!s.letterEncrypted) {
        s.letterTampered = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: s.letterHasFakeNote
            ? 'イヴ「『見るな』って言われたら余計見るぜ！」'
            : '平文のまま送ってしまい、イヴに盗聴・改竄された！',
          detail: '暗号化していない手紙は雪道で丸見え！「まっくろな石炭」に書き換えられてしまった！',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 改竄された！',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が盗聴・改竄されてしまいました！',
          failReason: '雪道で送る前に、ユウタが「共通鍵で暗号化」して手紙をロックしておこう！',
        };
      }

      if (s.eveHasShared) {
        s.letterTampered = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: 'イヴが盗んだ共通鍵で手紙を開けて改竄した！',
          detail: 'イヴ「さっき雪道でコピーした共通鍵 #A でオープン！『石炭』に書き換えてロックし直しちゃえ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 鍵で解読＆改竄！',
        });
        return {
          solved: false,
          beats,
          failTitle: '雪道で送った共通鍵が盗まれていました！',
          failReason: '共通鍵を雪道で送るとイヴにコピーされます。今は同じ町にいるので「サンタへ直接渡す」を使おう！',
        };
      }

      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '暗号文の手紙がイヴの前を通過！完全ブロック！',
        detail: 'イヴ「くそっ！暗号文でチンプンカンプンだ！読めないし書き換えもできないぞ〜！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🛡️ 暗号文が到着！',
      });
    } else if (id === 'decrypt_shared') {
      if (!s.letterSent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだサンタに手紙が届いていない！',
          detail: 'サンタ「ほっほっほ…？まだ手紙が来ておらんぞい！」',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'santa',
          packetLabel: '❓ 未着',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: '「手紙を雪道で送る」のあとに「共通鍵で復号」を並べてみよう！',
        };
      }
      if (s.santaSharedCount <= 0) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'サンタに共通鍵がなく、暗号文が開けない！',
          detail: 'サンタ「暗号文は届いたが、開けるための共通鍵 #A を持っておらんぞい！」',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'santa',
          packetLabel: '🔒 開かない！',
        });
        return {
          solved: false,
          beats,
          failTitle: 'サンタが共通鍵を持っていません！',
          failReason: '共通鍵 #A をコピーして、サンタにも直接渡しておこう！',
        };
      }
      s.santaDecrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタが同じ共通鍵 #A で見事に復号！',
        detail: 'サンタ「ほっほっほ！『最新ゲーム機がほしいです！』しっかり読めたぞい！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '🔓 復号成功！',
      });
    } else if (id === 'decrypt_wrong_key') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '別の鍵 #B では暗号文が開かない！',
        detail: 'サンタ「ほっほっほ…？ユウタが閉めた共通鍵 #A と違う鍵では開けられんぞい！」',
        status: 'warn',
        sound: 'wrong',
        packetPos: 'santa',
        packetLabel: '❌ 鍵不一致！',
      });
      return {
        solved: false,
        beats,
        failTitle: '違う鍵では復号できません！',
        failReason: '共通鍵暗号では、暗号化に使った「共通鍵 #A」とまったく同じ鍵をコピーしてサンタへ渡す必要があります！',
      };
    }
  }

  if (s.santaDecrypted && !s.letterTampered && !s.eveHasShared && s.childSharedCount >= 1 && s.santaSharedCount >= 1) {
    return { solved: true, beats };
  }

  if (s.santaDecrypted && s.childSharedCount < 1) {
    return {
      solved: false,
      beats,
      failTitle: 'おしい！条件「2人とも手元に共通鍵を持つ」が未達成です！',
      failReason: 'ユウタが1本だけの鍵を渡してしまい、手元に鍵が残っていません。先に「共通鍵をコピー」して2本にしよう！',
    };
  }

  return {
    solved: false,
    beats,
    failTitle: 'まだ作戦が完了していません！',
    failReason: s.letterSent
      ? '手紙は届きましたが、サンタが復号して中身を読むところまで作戦に入れよう！'
      : '手紙を雪道で送り、サンタが復号するところまで作戦を組み立てよう！',
  };
}

/* ---------- Puzzle 2: Public-Key Cryptography ---------- */
function simulatePuzzle2(cardIds) {
  const s = {
    childHasSantaPub: false,
    childHasSantaPriv: false,
    santaHasShared: false,
    eveHasShared: false,
    eveHasSantaPub: false,
    eveHasSantaPriv: false,
    eveItems: [],
    encWith: null, // 'shared' | 'santa_pub'
    letterSent: false,
    letterTampered: false,
    santaDecrypted: false,
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'mail_shared_to_santa') {
      s.santaHasShared = true;
      s.eveHasShared = true;
      addEveItem(s.eveItems, '😈 共通鍵 #A（コピー済）', true);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: 'イヴが雪道で共通鍵 #A をコピーした！',
        detail: 'イヴ「うひょー！共通鍵を雪道で送るとは太っ腹だな！合鍵いただきだぜ！」',
        status: 'evil',
        sound: 'evil',
        packetFrom: 'child',
        packetPos: 'mid',
        packetLabel: '😈 共通鍵流出！',
      });
    } else if (id === 'mail_santa_priv') {
      s.childHasSantaPriv = true;
      s.eveHasSantaPriv = true;
      addEveItem(s.eveItems, '🚨 サンタの秘密鍵（コピー済）', true);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '大惨事！サンタの秘密鍵がイヴに盗まれた！',
        detail: 'イヴ「ラッキー！開ける専用の『サンタの秘密鍵』を丸ごとコピーしたぜ！」',
        status: 'evil',
        sound: 'evil',
        packetFrom: 'santa',
        packetPos: 'mid',
        packetLabel: '🚨 秘密鍵流出！',
      });
    } else if (id === 'mail_santa_pub') {
      s.childHasSantaPub = true;
      s.eveHasSantaPub = true;
      addEveItem(s.eveItems, '🔓 サンタの公開鍵（コピー済）', false);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: 'サンタの公開鍵をユウタへ郵送！（イヴは開けられない！）',
        detail: 'イヴ「コピーしたぞ！…あれ？これ『閉める専用』で中身を開けられないじゃん！」',
        status: 'blocked',
        sound: 'copy',
        packetFrom: 'santa',
        packetPos: 'child',
        packetLabel: '🔒 公開鍵到着',
      });
    } else if (id === 'encrypt_shared') {
      s.encWith = 'shared';
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: 'ユウタが共通鍵 #A で手紙を暗号化した',
        detail: '手紙が共通鍵 #A でロックされた。',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🔒 共通鍵ロック',
      });
    } else if (id === 'encrypt_santa_pub') {
      if (!s.childHasSantaPub) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'まだユウタに「サンタの公開鍵」が届いていない！',
          detail: 'ユウタ「公開鍵がまだ手元にないから暗号化できないよ！」',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'child',
          packetLabel: '❓ 公開鍵なし',
        });
        return {
          solved: false,
          beats,
          failTitle: 'まだサンタの公開鍵が届いていません！',
          failReason: '先にサンタから「サンタの公開鍵を送る」を実行してから暗号化しよう！',
        };
      }
      s.encWith = 'santa_pub';
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '届いた「サンタの公開鍵」で手紙を暗号化した！',
        detail: 'サンタの秘密鍵を持つ者しか開けられない強力な暗号文になった！',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🔒 公開鍵ロック',
      });
    } else if (id === 'send_letter') {
      s.letterSent = true;
      if (!s.encWith) {
        s.letterTampered = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '平文のまま送ってしまい、イヴに盗聴・改竄された！',
          detail: '暗号化せずに送ったため、中身が丸見えで「石炭」に書き換えられてしまった！',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 平文被害',
        });
        return {
          solved: false,
          beats,
          failTitle: '暗号化せずに手紙を送ってしまいました！',
          failReason: '雪道で送る前に、安全な鍵で手紙を暗号化しよう！',
        };
      }
      if (s.encWith === 'shared' && s.eveHasShared) {
        s.letterTampered = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '鍵配送問題が発生！盗まれた共通鍵で解読・改竄された！',
          detail: 'イヴ「さっき雪道でコピーした共通鍵で余裕の解読！『石炭』にチェンジだぜ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '💥 鍵配送問題！',
        });
        return {
          solved: false,
          beats,
          failTitle: '共通鍵を雪道で送ったため破られました！',
          failReason: 'これが「鍵配送問題」です！共通鍵ではなく、コピーされても開けられない「サンタの公開鍵」を送ってみよう！',
        };
      }
      if (s.encWith === 'santa_pub' && s.eveHasSantaPriv) {
        s.letterTampered = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '盗まれた「サンタの秘密鍵」でイヴに解読・改竄された！',
          detail: 'イヴ「秘密鍵を雪道に流してくれたおかげで開け放題だぜ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '🚨 秘密鍵で解読！',
        });
        return {
          solved: false,
          beats,
          failTitle: 'サンタの秘密鍵が流出していました！',
          failReason: '秘密鍵は絶対に外（雪道）へ出してはいけません！「サンタの公開鍵」だけを送ろう！',
        };
      }

      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '暗号文が雪道を通過！イヴは手出しできない！',
        detail: 'イヴ「ぐぬぬ…公開鍵はコピーしたけど『閉める専用』だから開けられないぞ〜！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🛡️ 暗号文が到着！',
      });
    } else if (id === 'decrypt_shared_p2') {
      if (!s.letterSent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙がサンタに届いていない！',
          detail: '手紙を雪道で送ってから復号しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: 'しかも共通鍵を雪道で送るとイヴに盗まれてしまいます。公開鍵暗号を使おう！',
        };
      }
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '共通鍵で開いたが…中身はイヴに改竄されていた！',
        detail: 'サンタ「ほっほっほ…？『まっくろな石炭』じゃと…！雪道で共通鍵を盗まれておったのか！」',
        status: 'evil',
        sound: 'evil',
        packetPos: 'santa',
        packetLabel: '💥 鍵配送問題！',
      });
      return {
        solved: false,
        beats,
        failTitle: '共通鍵が盗まれたため破られました！',
        failReason: '雪道で送っても安全な「サンタの公開鍵」で暗号化し、「サンタの秘密鍵」で復号しよう！',
      };
    } else if (id === 'decrypt_santa_pub') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '公開鍵では手紙を開けられない！',
        detail: 'サンタ「ほっほっほ…？公開鍵は『閉める専用』だから開かないぞい！開ける専用の鍵を使おう！」',
        status: 'warn',
        sound: 'wrong',
        packetPos: 'santa',
        packetLabel: '🔒 開かない！',
      });
      return {
        solved: false,
        beats,
        failTitle: '公開鍵では復号できません！',
        failReason: '公開鍵でロックした手紙を開けられるのは、ペアになっている「サンタの秘密鍵」だけです！',
      };
    } else if (id === 'decrypt_santa_priv') {
      if (!s.letterSent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙がサンタに届いていない！',
          detail: '先に「手紙を雪道で送る」を実行しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: '手紙を雪道で送ったあとに、サンタの秘密鍵で復号しよう！',
        };
      }
      if (s.encWith !== 'santa_pub') {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: '共通鍵でロックされた手紙は、サンタの秘密鍵では開かない！',
          detail: 'サンタ「鍵の種類が合わんぞい！ワシの公開鍵でロックされた手紙なら秘密鍵で開くのじゃが…」',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'santa',
          packetLabel: '❌ 鍵不一致',
        });
        return {
          solved: false,
          beats,
          failTitle: '暗号化と復号の鍵が一致していません！',
          failReason: '「サンタの公開鍵」で暗号化し、「サンタの秘密鍵」で復号するペアをそろえよう！',
        };
      }
      s.santaDecrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタが秘密鍵で暗号文を見事に復号！',
        detail: 'サンタ「ほっほっほ！遠く北極からでも安全に願い事が届いたぞい！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '🗝️ 復号成功！',
      });
    }
  }

  if (s.santaDecrypted && !s.letterTampered && !s.eveHasSantaPriv) {
    return { solved: true, beats };
  }

  return {
    solved: false,
    beats,
    failTitle: '作戦が途中で止まっています！',
    failReason: '公開鍵を送る → 公開鍵で暗号化 → 手紙を送る → 秘密鍵で復号 の4手を組み立ててみよう！',
  };
}

/* ---------- Puzzle 3: Public-Key Encryption + Digital Signature ---------- */
function simulatePuzzle3(cardIds) {
  const s = {
    signed: false,
    encrypted: false,
    santaHasYutaPub: false,
    eveHasYutaPriv: false,
    eveItems: [{ label: '🔓 サンタの公開鍵（所持中）', danger: false }],
    letterSent: false,
    letterSpoofed: false,
    letterEavesdropped: false,
    santaDecrypted: false,
    santaVerified: false,
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'sign_yuta_priv') {
      s.signed = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: 'ユウタの秘密鍵でデジタル署名を押した！',
        detail: 'ユウタ本人にしか作れない固有のデジタル署名「SIG-CPW9」が手紙に添えられた！',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🖋️ 署名あり',
      });
    } else if (id === 'encrypt_santa_pub') {
      s.encrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: 'サンタの公開鍵で手紙を暗号化した！',
        detail: '手紙の中身がロックされ、サンタの秘密鍵以外では読めなくなった！',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🔒 暗号化済',
      });
    } else if (id === 'mail_yuta_pub') {
      s.santaHasYutaPub = true;
      addEveItem(s.eveItems, '🔍 ユウタの公開鍵（コピー済）', false);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: 'ユウタの公開鍵（検証用）をサンタへ送った！',
        detail: 'イヴ「ちっ、署名を確認するだけの公開鍵か…コピーしても署名は偽造できないな！」',
        status: 'blocked',
        sound: 'copy',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🔍 検証鍵到着',
      });
    } else if (id === 'mail_yuta_priv') {
      s.eveHasYutaPriv = true;
      addEveItem(s.eveItems, '🚨 ユウタの秘密鍵（コピー済）', true);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: 'しまった！ユウタの秘密鍵がイヴに盗まれた！',
        detail: 'イヴ「うひょー！署名スタンプ（ユウタの秘密鍵）をコピーしたぜ！本物そっくりの署名が偽造し放題だ！」',
        status: 'evil',
        sound: 'evil',
        packetFrom: 'child',
        packetPos: 'mid',
        packetLabel: '🚨 署名鍵流出！',
      });
    } else if (id === 'send_letter') {
      s.letterSent = true;
      if (!s.encrypted) {
        s.letterEavesdropped = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '暗号化していないため、イヴに中身を盗聴された！',
          detail: 'イヴ「へへっ、デジタル署名だけじゃ中身は隠せないんだぜ！『最新ゲーム機』が欲しいんだな！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '👀 盗聴された！',
        });
        return {
          solved: false,
          beats,
          failTitle: 'デジタル署名だけでは「盗聴」を防げません！',
          failReason: '手紙を送る前に、「サンタの公開鍵で暗号化」と「ユウタの秘密鍵で署名」の両方を済ませよう！',
        };
      }
      if (s.eveHasYutaPriv) {
        s.letterSpoofed = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: 'イヴが盗んだユウタの秘密鍵で署名を偽造し、すり替えた！',
          detail: 'イヴ「盗んだ秘密鍵で偽造署名もバッチリ！石炭のニセ手紙にすり替え完了だぜ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 署名偽造！',
        });
        return {
          solved: false,
          beats,
          failTitle: '署名用の「ユウタの秘密鍵」が流出していました！',
          failReason: 'ユウタの秘密鍵は絶対に雪道へ出さず、サンタへは確認専用の「ユウタの公開鍵」だけを送ろう！',
        };
      }
      if (!s.signed) {
        s.letterSpoofed = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '署名がない！イヴがサンタの公開鍵でニセ手紙にすり替えた！',
          detail: 'イヴ「中身は読めないけど、俺もサンタの公開鍵を持ってるぜ！『まっくろな石炭』のニセ手紙にすり替えちゃえ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '🎭 なりすまし！',
        });
        return {
          solved: false,
          beats,
          failTitle: 'イヴの「なりすまし」にやられてしまいました！',
          failReason: '手紙を雪道で送る前に、「ユウタの秘密鍵で署名」を付けて本物だと証明しよう！',
        };
      }
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '暗号化＋署名付きの手紙が通過！イヴは完全お手上げ！',
        detail: 'イヴ「げっ！中身も読めないし、ユウタの署名がついてるからすり替えても一発でバレるぞ…！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🛡️ 手紙＋署名到着！',
      });
    } else if (id === 'decrypt_santa_priv') {
      if (!s.letterSent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙が届いていない！',
          detail: '手紙を雪道で送ってから復号しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: '「手紙を雪道で送る」のあとに復号を実行しよう！',
        };
      }
      s.santaDecrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタの秘密鍵で暗号文を復号した！',
        detail: 'サンタ「ほっほっほ、中身は『最新ゲーム機』じゃな！」',
        status: s.santaVerified ? 'win' : 'ok',
        sound: s.santaVerified ? 'solved' : 'equip',
        packetPos: 'santa',
        packetLabel: '🗝️ 復号OK',
      });
    } else if (id === 'verify_yuta_priv') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'ユウタの秘密鍵は外へ出してはいけない！',
        detail: 'サンタ「秘密鍵を雪道で送ってしまったから、イヴに署名を偽造されてしまうぞい！」',
        status: 'evil',
        sound: 'evil',
        packetPos: 'santa',
        packetLabel: '🚨 秘密鍵流出！',
      });
      return {
        solved: false,
        beats,
        failTitle: '署名用の秘密鍵を雪道で送ってはいけません！',
        failReason: 'サンタへ送るのは検証専用の「ユウタの公開鍵」だけにして、「ユウタの公開鍵で検証」を使おう！',
      };
    } else if (id === 'verify_santa_pub') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタの公開鍵ではユウタの署名を検証できない！',
        detail: 'サンタ「ユウタの秘密鍵で作った署名を確かめるには、『ユウタの公開鍵』が必要じゃぞ！」',
        status: 'warn',
        sound: 'wrong',
        packetPos: 'santa',
        packetLabel: '❌ 鍵が違う！',
      });
      return {
        solved: false,
        beats,
        failTitle: '検証に使う鍵が間違っています！',
        failReason: 'ユウタの秘密鍵で作ったデジタル署名は、ペアの「ユウタの公開鍵」で検証します！',
      };
    } else if (id === 'verify_yuta_pub') {
      if (!s.letterSent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙が届いていないため署名を検証できない！',
          detail: '手紙を雪道で送ってから検証しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に署名を検証しようとしています！',
          failReason: '手紙を雪道で送ったあとに、サンタが署名を検証しよう！',
        };
      }
      if (!s.santaHasYutaPub) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'サンタが「ユウタの公開鍵」を持っていない！',
          detail: 'サンタ「署名は届いておるが、照合する『ユウタの公開鍵』がワシの手元にないぞい！」',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'santa',
          packetLabel: '❓ 検証鍵なし',
        });
        return {
          solved: false,
          beats,
          failTitle: 'サンタに「ユウタの公開鍵」が届いていません！',
          failReason: '検証する前に「ユウタの公開鍵を送る」を実行してサンタへ届けておこう！',
        };
      }
      s.santaVerified = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'ユウタの公開鍵で検証成功！間違いなく本物のユウタだ！',
        detail: 'サンタ「ほっほっほ！署名一致！イヴのなりすましではなく正真正銘ユウタの手紙じゃ！」',
        status: s.santaDecrypted ? 'win' : 'ok',
        sound: s.santaDecrypted ? 'solved' : 'equip',
        packetPos: 'santa',
        packetLabel: '✅ 本物確認！',
      });
    }
  }

  if (s.santaDecrypted && s.santaVerified && !s.letterSpoofed && !s.letterEavesdropped && !s.eveHasYutaPriv) {
    return { solved: true, beats };
  }

  return {
    solved: false,
    beats,
    failTitle: 'あと一歩！復号と署名検証の両方を完了させよう！',
    failReason: !s.santaDecrypted
      ? 'サンタが「サンタの秘密鍵で復号」するステップが足りません！'
      : 'サンタが「ユウタの公開鍵で検証」するステップが足りません！',
  };
}

/* ---------- Puzzle 4: Certificate Authority (CA) & MITM Defense ---------- */
function simulatePuzzle4(cardIds) {
  const s = {
    hasCertifiedPub: false,
    childReceived: null, // 'cert_pub' | 'eve_fake_pub'
    encryptedWith: null, // 'real_pub' | 'eve_fake_pub'
    eveItems: [],
    letterSent: false,
    mitmAttacked: false,
    santaDecrypted: false,
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'ca_cert_priv') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '認証局',
        headline: 'サンタ協会「秘密鍵は絶対に外へ出してはいけません！」',
        detail: 'たとえ信頼できる認証局であっても、秘密鍵はサンタ本人しか持ってはいけない鉄則だ！',
        status: 'warn',
        sound: 'wrong',
        packetPos: 'santa',
        packetLabel: '🚫 秘密鍵NG',
      });
      return {
        solved: false,
        beats,
        failTitle: '秘密鍵は認証局にも渡してはいけません！',
        failReason: 'デジタル証明書を発行してもらうのは「サンタの公開鍵」のほうです！',
      };
    } else if (id === 'ca_cert_pub') {
      s.hasCertifiedPub = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '認証局',
        headline: 'サンタ協会が「証明書付き公開鍵」を発行した！',
        detail: 'サンタ協会の署名が付き、「これは本物のサンタの公開鍵である」と保証された！',
        status: 'ok',
        sound: 'copy',
        packetPos: 'santa',
        packetLabel: '📜 証明書発行！',
      });
    } else if (id === 'mail_raw_pub') {
      s.childReceived = 'eve_fake_pub';
      addEveItem(s.eveItems, '😈 公開鍵すり替え済', true);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '罠発動！イヴが公開鍵を「イヴの偽公開鍵」にすり替えた！',
        detail: 'イヴ「証明書がないな！途中で俺の公開鍵にすり替えてユウタへ届けてやったぜ！（中間者攻撃）」',
        status: 'evil',
        sound: 'evil',
        packetFrom: 'santa',
        packetPos: 'mid',
        packetLabel: '😈 偽鍵すり替え！',
      });
    } else if (id === 'mail_cert_pub') {
      if (!s.hasCertifiedPub) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: 'まだ証明書を発行してもらっていない！',
          detail: '先に「サンタ協会で証明書発行」を行ってから送ろう！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: 'まだ証明書付き公開鍵が手元にありません！',
          failReason: '最初に「サンタ協会で証明書発行」を置いて、証明書付き公開鍵を作ろう！',
        };
      }
      s.childReceived = 'cert_pub';
      addEveItem(s.eveItems, '📜 証明書付き公開鍵（コピー済）', false);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '証明書付き公開鍵が通過！イヴはすり替えできない！',
        detail: 'イヴ「うげっ！サンタ協会のデジタル証明書がついてる！コピーしても偽造できないから一発でバレるぞ…！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'santa',
        packetPos: 'child',
        packetLabel: '📜 すり替え不可！',
      });
    } else if (id === 'verify_cert_and_encrypt') {
      if (!s.childReceived) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'まだユウタに公開鍵が届いていない！',
          detail: '先に証明書付き公開鍵を雪道でユウタへ送ろう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: 'ユウタの手元に公開鍵が届いていません！',
          failReason: '証明書付き公開鍵を雪道で送ってから暗号化しよう！',
        };
      }
      if (s.childReceived === 'eve_fake_pub') {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'ユウタ「あれっ！？サンタ協会の証明書がついていない！ニセモノだ！」',
          detail: '証明書を確認したおかげで偽鍵には気づけたが、本物の公開鍵が届いていないため暗号化できない！',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'child',
          packetLabel: '⚠️ 偽鍵を検知！',
        });
        return {
          solved: false,
          beats,
          failTitle: '偽鍵に気づきましたが、本物の公開鍵が必要です！',
          failReason: 'サンタ協会で証明書を発行し、「証明書付き公開鍵を送る」で本物を届けよう！',
        };
      }
      s.encryptedWith = 'real_pub';
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: 'サンタ協会の証明書を検証OK！本物の公開鍵で暗号化！',
        detail: 'ユウタ「間違いなく本物のサンタの公開鍵だ！これで安心して手紙をロックしたよ！」',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '📜🔒 検証＆暗号化',
      });
    } else if (id === 'blind_encrypt') {
      if (!s.childReceived) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'まだ公開鍵が届いていない！',
          detail: '公開鍵をユウタへ送ってから暗号化しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '公開鍵が届いていません！',
          failReason: '証明書付き公開鍵をユウタへ送り、証明書を確認して暗号化しよう！',
        };
      }
      if (s.childReceived === 'eve_fake_pub') {
        s.encryptedWith = 'eve_fake_pub';
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'ユウタが偽物と知らず「イヴの公開鍵」で暗号化してしまった…！',
          detail: '証明書を確認せずに信じてしまったため、イヴの鍵でロックしてしまった！',
          status: 'evil',
          sound: 'evil',
          packetPos: 'child',
          packetLabel: '😈 偽鍵でロック…',
        });
      } else {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'おっと！せっかくの証明書を確認せずに使ってしまった！',
          detail: '証明書を検証しないと、本物かどうか確認する意味がなくなってしまうぞ！',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'child',
          packetLabel: '⚠️ 未検証！',
        });
        return {
          solved: false,
          beats,
          failTitle: '届いた証明書を検証するステップが必要です！',
          failReason: 'せっかく証明書付き公開鍵を届けたので、「証明書を確認し暗号化」カードを使おう！',
        };
      }
    } else if (id === 'send_letter') {
      s.letterSent = true;
      if (!s.encryptedWith) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '暗号化せずに送ってしまい、イヴに盗聴・改竄された！',
          detail: 'まずは証明書付き公開鍵で手紙を暗号化しよう！',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 平文被害',
        });
        return {
          solved: false,
          beats,
          failTitle: '平文のまま送られてしまいました！',
          failReason: '証明書付き公開鍵で暗号化してから手紙を雪道で送ろう！',
        };
      }
      if (s.encryptedWith === 'eve_fake_pub') {
        s.mitmAttacked = true;
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '中間者攻撃（MITM）成功されてしまった！',
          detail: 'イヴ「引っかかったな！俺の秘密鍵でオープン！『石炭』に書き換えて、本物のサンタの公開鍵でロックし直して送ってやるぜ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '🕵️ MITM攻撃！',
        });
        return {
          solved: false,
          beats,
          failTitle: '中間者攻撃（MITM）に引っかかりました！',
          failReason: '証明書のない公開鍵は途中でイヴにすり替えられます。「サンタ協会で証明書発行」→「証明書付き公開鍵を送る」→「証明書を確認し暗号化」の順で突破しよう！',
        };
      }
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '本物の公開鍵で守られた手紙が通過！イヴ完全降参！',
        detail: 'イヴ「ぐぬぬ…証明書で偽造もできず、本物の公開鍵でロックされて手も足も出ないぞ〜！降参だ〜！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🏆 手紙が到着！',
      });
    } else if (id === 'decrypt_santa_priv') {
      if (!s.letterSent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙が届いていない！',
          detail: '手紙を雪道で送ってから復号しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: '「手紙を雪道で送る」のあとに復号を置こう！',
        };
      }
      s.santaDecrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタが秘密鍵で見事に復号！完全勝利！',
        detail: 'サンタ「ほっほっほ！メリークリスマス！『最新ゲーム機』を必ず届けるから楽しみにしておれ！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '🏆 完全防衛！',
      });
    }
  }

  if (s.santaDecrypted && !s.mitmAttacked) {
    return { solved: true, beats };
  }

  return {
    solved: false,
    beats,
    failTitle: '作戦がまだ最後まで届いていません！',
    failReason: 'サンタが秘密鍵で復号するところまで5手の作戦を完成させよう！',
  };
}

/* ---------- Puzzle 5: Hybrid Encryption (Session Key + Public Key) ---------- */
function simulatePuzzle5(cardIds) {
  const s = {
    hasSessionKey: false,
    letterEncSession: false,
    sessionEncPub: false,
    sent: false,
    santaHasSession: false,
    santaDecryptedLetter: false,
    eveItems: [{ label: '📜 サンタの公開鍵（所持中）', danger: false }],
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'gen_session_key') {
      s.hasSessionKey = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '今回限りの「セッション鍵（共通鍵）」を生成した！',
        detail: '軽くて超高速な共通鍵がユウタの手元に用意された！',
        status: 'ok',
        sound: 'copy',
        packetPos: 'child',
        packetLabel: '🎲 セッション鍵',
      });
    } else if (id === 'enc_letter_pub_direct') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '重すぎてタイムアウト！クリスマスに間に合わない！',
        detail: '写真つきの大容量レターを公開鍵で直接暗号化しようとしたら計算に何時間もかかってしまった…！',
        status: 'warn',
        sound: 'wrong',
        packetPos: 'child',
        packetLabel: '🐢 タイムアウト！',
      });
      return {
        solved: false,
        beats,
        failTitle: '公開鍵での直接暗号化は重すぎて間に合いません！',
        failReason: '長い手紙本体は高速な「セッション鍵（共通鍵）」で暗号化し、小さなセッション鍵だけを「サンタの公開鍵」で暗号化しよう！',
      };
    } else if (id === 'enc_letter_session') {
      if (!s.hasSessionKey) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'まだセッション鍵が生成されていない！',
          detail: '先に「セッション鍵を生成」してから手紙を暗号化しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: 'セッション鍵がありません！',
          failReason: '最初に「セッション鍵を生成」を置こう！',
        };
      }
      s.letterEncSession = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '長い手紙をセッション鍵で一瞬で暗号化した！',
        detail: '共通鍵暗号なので写真つきの大容量手紙でも一瞬でロック完了！',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '⚡ 手紙ロック完了',
      });
    } else if (id === 'enc_session_pub') {
      if (!s.hasSessionKey) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'まだセッション鍵が生成されていない！',
          detail: '先に「セッション鍵を生成」しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: 'セッション鍵がありません！',
          failReason: '先に「セッション鍵を生成」してから公開鍵で暗号化しよう！',
        };
      }
      s.sessionEncPub = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '小さなセッション鍵だけをサンタの公開鍵で暗号化した！',
        detail: '鍵はとても小さいので公開鍵でも一瞬！これで雪道で送ってもイヴに盗まれない！',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🔒 鍵もロック！',
      });
    } else if (id === 'send_hybrid_bundle') {
      s.sent = true;
      if (!s.letterEncSession) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '手紙が暗号化されておらず、イヴに盗聴・改竄された！',
          detail: '手紙本体を「セッション鍵で手紙を暗号化」してから送ろう！',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 平文被害',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙本体が暗号化されていませんでした！',
          failReason: '送る前に「セッション鍵で手紙を暗号化」と「公開鍵でセッション鍵を暗号化」の両方を済ませよう！',
        };
      }
      if (!s.sessionEncPub) {
        addEveItem(s.eveItems, '😈 セッション鍵（コピー済）', true);
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: 'セッション鍵がむき出し！イヴにコピーされて解読された！',
          detail: 'イヴ「共通鍵をそのまま雪道に流してくれたな！合鍵で手紙を丸読みだぜ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 鍵を盗まれた！',
        });
        return {
          solved: false,
          beats,
          failTitle: 'セッション鍵が暗号化されていませんでした！',
          failReason: '送る前に「公開鍵でセッション鍵を暗号化」して、サンタの秘密鍵でしか開けないようにしよう！',
        };
      }
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '暗号化手紙＋暗号化セッション鍵が爆速通過！イヴ完全ブロック！',
        detail: 'イヴ「ちっ！手紙も鍵も両方ガッチリ暗号化されてて手も足も出ねえ！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🛡️ ハイブリッド到着！',
      });
    } else if (id === 'dec_letter_priv_direct') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '秘密鍵だけではセッション鍵でロックされた手紙は開かない！',
        detail: 'サンタ「まずワシの秘密鍵で『セッション鍵』を取り出し、そのセッション鍵で手紙を開くのじゃ！」',
        status: 'warn',
        sound: 'wrong',
        packetPos: 'santa',
        packetLabel: '❌ 手順が違う！',
      });
      return {
        solved: false,
        beats,
        failTitle: '手紙を直接秘密鍵で開くことはできません！',
        failReason: '「秘密鍵でセッション鍵を復号」→「セッション鍵で手紙を高速復号」の2段で開こう！',
      };
    } else if (id === 'dec_session_priv') {
      if (!s.sent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙と鍵が届いていない！',
          detail: '先に雪道で送ってから復号しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '届く前に復号しようとしています！',
          failReason: '「暗号文を雪道で送る」のあとに復号を置こう！',
        };
      }
      s.santaHasSession = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタの秘密鍵で小さな「セッション鍵」を一瞬で復号！',
        detail: 'サンタ「小さな鍵だけなら秘密鍵でも一瞬じゃな！よし、セッション鍵が手に入ったぞ！」',
        status: 'ok',
        sound: 'equip',
        packetPos: 'santa',
        packetLabel: '🗝️ セッション鍵取得',
      });
    } else if (id === 'dec_letter_session') {
      if (!s.santaHasSession) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだセッション鍵を取り出せていない！',
          detail: '先に「秘密鍵でセッション鍵を復号」してから手紙を開こう！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: 'セッション鍵をまだ復号していません！',
          failReason: '「秘密鍵でセッション鍵を復号」のあとに「セッション鍵で手紙を高速復号」を置こう！',
        };
      }
      s.santaDecryptedLetter = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'セッション鍵で大容量レターを超高速復号！クリスマスに間に合った！',
        detail: 'サンタ「ほっほっほ！写真つきの長〜い手紙が一瞬で開いたぞい！ハイブリッド暗号の勝利じゃ！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '⚡ 高速復号成功！',
      });
    }
  }

  if (s.santaDecryptedLetter) return { solved: true, beats };
  return {
    solved: false,
    beats,
    failTitle: '作戦が途中で止まっています！',
    failReason: 'セッション鍵で手紙を高速復号するところまで6手を組み立てよう！',
  };
}

/* ---------- Puzzle 6: Replay Attack & Nonce / Timestamp ---------- */
function simulatePuzzle6(cardIds) {
  const s = {
    nonceInside: false,
    dateOutside: false,
    encryptedSigned: false,
    nonceSigned: false,
    sent: false,
    decryptedVerified: false,
    checkedNonce: false,
    eveItems: [],
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'add_nonce_inside') {
      s.nonceInside = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '1回限りの番号（ノンス）と日時を手紙の本文に書いた！',
        detail: s.encryptedSigned
          ? 'あっ！もう暗号化と署名を終えた後なので、署名の中に入れられていない…！'
          : '「2026/12/24・番号 #8391」を手紙に記入した！あとはこれを丸ごと暗号化＆署名しよう！',
        status: s.encryptedSigned ? 'warn' : 'ok',
        sound: s.encryptedSigned ? 'wrong' : 'equip',
        packetPos: 'child',
        packetLabel: '🎲 ノンス記入',
      });
    } else if (id === 'write_date_outside') {
      s.dateOutside = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '封筒の外側に日付をメモ書きした…',
        detail: '暗号化や署名の外側にあるメモは、途中で誰でも書き換えられてしまうぞ…？',
        status: 'warn',
        sound: 'stepTick',
        packetPos: 'child',
        packetLabel: '🏷️ 外側メモ',
      });
    } else if (id === 'encrypt_and_sign') {
      s.encryptedSigned = true;
      if (s.nonceInside) s.nonceSigned = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: s.nonceSigned
          ? 'ノンスと日時ごと暗号化＋デジタル署名した！'
          : '手紙を暗号化＋デジタル署名した（ノンスは未記入）',
        detail: s.nonceSigned
          ? 'ノンスも署名に組み込まれたので、イヴが番号を書き換えることは不可能になった！'
          : '中身と署名はバッチリだが、1回限りの番号が入っていないぞ…？',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: s.nonceSigned ? '🔒🖋️ ノンスごと保護' : '🔒🖋️ 暗号＋署名',
      });
    } else if (id === 'send_letter') {
      s.sent = true;
      if (!s.encryptedSigned) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '暗号化・署名なしで送ってしまいイヴに改竄された！',
          detail: '先に「暗号化＋デジタル署名」をしてから送ろう！',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 平文被害',
        });
        return {
          solved: false,
          beats,
          failTitle: '暗号化・署名せずに送ってしまいました！',
          failReason: 'ノンスを書いて「暗号化＋デジタル署名」をしてから雪道で送ろう！',
        };
      }
      addEveItem(s.eveItems, '🔁 録画した暗号手紙（再送用）', true);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '手紙が到着！…しかしイヴが暗号文を丸ごとコピーして100回再送した！',
        detail: 'イヴ「中身は読めないけど関係ねえ！本物の暗号手紙を丸ごとコピーして連続再送だぜ！（リプレイ攻撃）」',
        status: 'evil',
        sound: 'evil',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🔁 100通再送中！',
      });
    } else if (id === 'decrypt_and_verify') {
      if (!s.sent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙が届いていない！',
          detail: '手紙を雪道で送ってから復号＆検証しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: '手紙を送ったあとに復号＋署名検証を置こう！',
        };
      }
      s.decryptedVerified = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '復号＆署名検証OK！…だが同じ手紙が次々と届いているぞ！？',
        detail: 'サンタ「1通目も2通目も署名自体は本物じゃ！このままでは100通全部受理してしまうぞい！」',
        status: 'ok',
        sound: 'equip',
        packetPos: 'santa',
        packetLabel: '🗝️ 検証OK（重複？）',
      });
    } else if (id === 'accept_all_valid') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'リプレイ攻撃成功！ゲーム機100台の注文を受理してしまった！',
        detail: 'イヴ「計画どおり！サンタのソリが100台のゲーム機でパンクだぜ！」',
        status: 'evil',
        sound: 'evil',
        packetPos: 'santa',
        packetLabel: '💥 100通受理！',
      });
      return {
        solved: false,
        beats,
        failTitle: 'リプレイ攻撃（再送攻撃）にやられてしまいました！',
        failReason: '本物の手紙をコピー再送されても防げるよう、ノンスを確認して「使用済みノンスを確認し重複を弾く」を使おう！',
      };
    } else if (id === 'check_nonce_reject') {
      if (!s.decryptedVerified) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙を復号していないため中のノンスが読めない！',
          detail: '先に「復号＋署名検証をする」を実行しよう！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '復号前にノンスは確認できません！',
          failReason: '「復号＋署名検証をする」のあとに「使用済みノンスを確認し重複を弾く」を置こう！',
        };
      }
      if (!s.nonceSigned) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: s.dateOutside
            ? '外側のメモはイヴに書き換えられてしまった！'
            : '手紙の署名内にノンスが入っておらず、重複を判定できない！',
          detail: s.dateOutside
            ? 'イヴ「封筒の外に貼った日付なんて俺が1通ごとに書き換え放題だぜ！」'
            : 'サンタ「番号が書かれていないか、署名の後で書いてしまったため信用できんぞい！」',
          status: 'evil',
          sound: 'evil',
          packetPos: 'santa',
          packetLabel: '⚠️ ノンス無効！',
        });
        return {
          solved: false,
          beats,
          failTitle: '署名されたノンスが手紙に入っていません！',
          failReason: '必ず「暗号化＋デジタル署名」の前に「ノンスと日時を手紙に書く」を実行しよう！',
        };
      }
      s.checkedNonce = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '1通目の番号 #8391 を記録し、2通目以降のコピー再送をすべてブロック！',
        detail: 'サンタ「ほっほっほ！同じ番号 #8391 の手紙はすべてイヴの再送じゃ！きっちり1通だけ受理したぞい！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '🛡️ 再送完全ブロック！',
      });
    }
  }

  if (s.checkedNonce) return { solved: true, beats };
  return {
    solved: false,
    beats,
    failTitle: 'リプレイ攻撃を防ぎきれていません！',
    failReason: 'ノンスを記入→暗号化＆署名→送信→復号＆検証→使用済みノンスで重複を弾く、の5手を組もう！',
  };
}

/* ---------- Puzzle 7: Perfect Forward Secrecy (Ephemeral ECDHE) ---------- */
function simulatePuzzle7(cardIds) {
  const s = {
    exchanged: false,
    encWith: null, // 'ephemeral' | 'longterm'
    sent: false,
    decrypted: false,
    destroyed: false,
    eveItems: [],
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'ecdhe_exchange') {
      s.exchanged = true;
      addEveItem(s.eveItems, '🔄 一時公開鍵（コピーしても共通鍵は計算不可）', false);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '今回限りの一時鍵ペア（ECDHE）の公開部分を交換した！',
        detail: 'イヴ「公開部分はコピーしたけど、お互いの一時秘密鍵がないと共通鍵は計算できねえな…！」',
        status: 'blocked',
        sound: 'copy',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🔄 一時鍵交換OK',
      });
    } else if (id === 'enc_longterm_pub') {
      s.encWith = 'longterm';
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '毎年同じ「サンタの長期公開鍵」で手紙を暗号化した…',
        detail: '今は安全に見えるが、もし将来長期秘密鍵が漏れたらどうなる…？',
        status: 'warn',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🏛️ 長期鍵でロック',
      });
    } else if (id === 'enc_ephemeral') {
      if (!s.exchanged) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'まだ一時鍵ペアを交換していない！',
          detail: '先に「一時鍵ペア（ECDHE）を交換」しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '一時鍵交換がまだ行われていません！',
          failReason: '最初に「一時鍵ペア（ECDHE）を交換」を置こう！',
        };
      }
      s.encWith = 'ephemeral';
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '今回限りの「一時共通鍵」で手紙を暗号化した！',
        detail: 'サンタの長期秘密鍵とは完全に独立した、今回だけの暗号文になった！',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🔒 一時鍵ロック',
      });
    } else if (id === 'send_letter') {
      s.sent = true;
      if (!s.encWith) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '暗号化せずに送ってしまいイヴに即座に盗聴された！',
          detail: '一時共通鍵で暗号化してから送ろう！',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 平文被害',
        });
        return {
          solved: false,
          beats,
          failTitle: '平文のまま送られてしまいました！',
          failReason: '一時鍵交換で作った今回限りの共通鍵で暗号化してから送ろう！',
        };
      }
      addEveItem(s.eveItems, '📦 保存した暗号文（未来解読用）', s.encWith === 'longterm');
      if (s.encWith === 'longterm') {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: 'イヴが暗号文を倉庫に保存！数年後に長期秘密鍵が漏れて全解読された！',
          detail: 'イヴ「長期公開鍵でロックしたな！数年後に長期秘密鍵を盗んだ瞬間、過去10年分の手紙が全部オープンだぜ！」',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '📦 未来で全解読！',
        });
        return {
          solved: false,
          beats,
          failTitle: '前方秘匿性がなく、過去の通信が将来解読されました！',
          failReason: '長期公開鍵ではなく、毎回作り直す「一時鍵ペア（ECDHE）」から今回限りの共通鍵を作って暗号化しよう！',
        };
      }
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '一時共通鍵の暗号文が通過！イヴは倉庫に保存したが…',
        detail: 'イヴ「一応倉庫に保存したぜ…いつか鍵が手に入れば読めるはずだ！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🛡️ 暗号文到着！',
      });
    } else if (id === 'dec_ephemeral') {
      if (!s.sent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙が届いていない！',
          detail: '手紙を雪道で送ってから復号しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: '手紙を雪道で送ってから復号しよう！',
        };
      }
      s.decrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタ側の一時鍵から同じ共通鍵を作り、手紙を復号した！',
        detail: 'サンタ「願い事はしっかり読めたぞ！さあ、使い終わった一時秘密鍵はどうすべきかのう？」',
        status: 'ok',
        sound: 'equip',
        packetPos: 'santa',
        packetLabel: '🔓 復号完了',
      });
    } else if (id === 'archive_ephemeral') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'しまった！倉庫に保管した一時秘密鍵が将来盗まれ、過去ログが全解読された！',
        detail: 'イヴ「使い終わった一時鍵まで丁寧に保存してくれてありがとうな！倉庫の暗号文が全部読めるぜ！」',
        status: 'evil',
        sound: 'evil',
        packetPos: 'santa',
        packetLabel: '💥 過去ログ流出！',
      });
      return {
        solved: false,
        beats,
        failTitle: '一時秘密鍵を残したため、過去ログが解読されました！',
        failReason: '前方秘匿性を完成させるには、復号が終わったら「一時秘密鍵を即座に破棄する」ことが必須です！',
      };
    } else if (id === 'destroy_ephemeral') {
      if (!s.decrypted) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: '復号する前に一時秘密鍵を捨ててしまった！',
          detail: '先に復号してから破棄しよう！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '復号前に鍵を破棄してしまいました！',
          failReason: '「一時共通鍵で手紙を復号」のあとに「一時秘密鍵を即座に破棄する」を置こう！',
        };
      }
      s.destroyed = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '一時秘密鍵を完全破棄！未来の誰にも過去の手紙は二度と読めない！',
        detail: 'イヴ「うわぁぁ！長期秘密鍵を盗めても、一時鍵が消えてるから倉庫の過去ログが一生開かないぞ〜！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '🔥 前方秘匿性完成！',
      });
    }
  }

  if (s.destroyed) return { solved: true, beats };
  return {
    solved: false,
    beats,
    failTitle: '前方秘匿性がまだ完成していません！',
    failReason: '一時鍵交換 → 暗号化 → 送信 → 復号 → 通信終了後に一時秘密鍵を即座に破棄、の5手を組もう！',
  };
}

/* ---------- Puzzle 8: mTLS (Mutual TLS / Client Certificate) ---------- */
function simulatePuzzle8(cardIds) {
  const s = {
    hasClientCert: false,
    santaReceived: null, // 'client_cert' | 'raw_pub'
    provedPriv: false,
    santaVerified: false,
    mtlsDone: false,
    eveItems: [],
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'ca_client_priv_trap') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '認証局',
        headline: 'サンタ協会「ユウタの秘密鍵は絶対に外へ出してはいけません！」',
        detail: 'たとえ認証局でも、クライアント証明書を発行するのは「公開鍵」だけじゃ！',
        status: 'warn',
        sound: 'wrong',
        packetPos: 'child',
        packetLabel: '🚫 秘密鍵NG',
      });
      return {
        solved: false,
        beats,
        failTitle: '秘密鍵はサンタ協会にも渡してはいけません！',
        failReason: '「クライアント証明書を発行（ユウタの公開鍵）」カードを使おう！',
      };
    } else if (id === 'ca_client_cert') {
      s.hasClientCert = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '認証局',
        headline: 'サンタ協会が「ユウタのクライアント証明書」を発行した！',
        detail: 'サンタ協会のお墨付きが付き、「これは間違いなくユウタの公開鍵」と保証された！',
        status: 'ok',
        sound: 'copy',
        packetPos: 'child',
        packetLabel: '📜 クライアント証明書',
      });
    } else if (id === 'send_raw_client_pub') {
      s.santaReceived = 'raw_pub';
      addEveItem(s.eveItems, '😈 偽子ども公開鍵にすり替え済', true);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '罠発動！イヴがユウタの公開鍵を「イヴの偽子ども鍵」にすり替えた！',
        detail: 'イヴ「証明書がないな！俺の公開鍵にすり替えて『ユウタです！』とVIPゲートへ侵入してやるぜ！」',
        status: 'evil',
        sound: 'evil',
        packetFrom: 'child',
        packetPos: 'mid',
        packetLabel: '😈 偽クライアント侵入！',
      });
    } else if (id === 'send_client_cert') {
      if (!s.hasClientCert) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: 'まだクライアント証明書を発行してもらっていない！',
          detail: '先に「クライアント証明書を発行」しよう！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: 'クライアント証明書がありません！',
          failReason: '最初に「クライアント証明書を発行」を置こう！',
        };
      }
      s.santaReceived = 'client_cert';
      addEveItem(s.eveItems, '📜 クライアント証明書（コピーしても秘密鍵なし）', false);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: 'クライアント証明書がサンタへ到着！イヴはすり替えできない！',
        detail: 'イヴ「くっ！サンタ協会の証明書がついてるし、ユウタの秘密鍵がないから本人証明も偽造できないぜ…！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '📜 証明書到着！',
      });
    } else if (id === 'prove_client_priv') {
      s.provedPriv = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: 'ユウタの秘密鍵で本人証明の署名を添えて接続した！',
        detail: '証明書をコピーしただけの偽物（イヴ）には絶対に作れない本人証明の署名を送信！',
        status: 'ok',
        sound: 'equip',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🖋️ 本人署名送信',
      });
    } else if (id === 'santa_allow_blind') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '証明書を確認せずに開門してしまい、イヴがVIP工房へ侵入した！',
        detail: 'イヴ「確認なしとはラッキー！プレゼント倉庫をいただきだぜ！」',
        status: 'evil',
        sound: 'evil',
        packetPos: 'santa',
        packetLabel: '🚨 不正侵入！',
      });
      return {
        solved: false,
        beats,
        failTitle: 'クライアント認証を省略したため侵入されました！',
        failReason: 'サンタ側で「クライアント証明書を検証」してからVIP通信を許可しよう！',
      };
    } else if (id === 'santa_verify_client_cert') {
      if (s.santaReceived === 'raw_pub') {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'サンタ「サンタ協会の証明書がついておらん！ニセモノじゃな！」',
          detail: '偽物には気づけたが、本物のクライアント証明書が届いていないためユウタも通せない！',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'santa',
          packetLabel: '⚠️ 証明書なし！',
        });
        return {
          solved: false,
          beats,
          failTitle: '本物のクライアント証明書が届いていません！',
          failReason: '「クライアント証明書を発行」→「クライアント証明書を送る」で本物の証明書を届けよう！',
        };
      }
      if (!s.santaReceived || !s.provedPriv) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: !s.santaReceived
            ? 'まだクライアント証明書が届いていない！'
            : '証明書はあるが、ユウタ本人だという「秘密鍵での本人証明」がまだ届いていない！',
          detail: 'クライアント証明書と本人証明署名の両方がそろって初めて検証できるぞい！',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'santa',
          packetLabel: '❓ 検証材料不足',
        });
        return {
          solved: false,
          beats,
          failTitle: '検証の前に証明書と本人証明の両方が必要です！',
          failReason: '「クライアント証明書を送る」と「秘密鍵で本人証明して接続」の両方を検証より前に置こう！',
        };
      }
      s.santaVerified = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタ協会の証明書＆本人署名を確認OK！正真正銘ユウタじゃ！',
        detail: 'サンタ「ほっほっほ！サーバーもクライアントもお互い本物だと確認できたぞい！」',
        status: 'ok',
        sound: 'blocked',
        packetPos: 'santa',
        packetLabel: '✅ 相互検証OK',
      });
    } else if (id === 'mtls_complete') {
      if (!s.santaVerified) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだクライアント証明書の検証が完了していない！',
          detail: '先に「クライアント証明書を検証」してから開門しよう！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '検証前にVIPゲートを開こうとしています！',
          failReason: '「クライアント証明書を検証」のあとに「相互認証完了！VIP通信を許可」を置こう！',
        };
      }
      s.mtlsDone = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'mTLS（相互TLS認証）完了！イヴを締め出してVIP通信が開通！',
        detail: 'サンタ「これでお互いが100%本物と証明されたぞい！ようこそVIP工房へ！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '🎁 mTLS開通！',
      });
    }
  }

  if (s.mtlsDone) return { solved: true, beats };
  return {
    solved: false,
    beats,
    failTitle: '相互認証がまだ完了していません！',
    failReason: 'クライアント証明書発行 → 送信＆本人証明 → 検証 → VIP通信を許可 の5手を組もう！',
  };
}

/* ---------- Puzzle 9: Certificate Revocation (CRL / OCSP) & Key Rotation ---------- */
function simulatePuzzle9(cardIds) {
  const s = {
    oldRevoked: false,
    newIssued: false,
    newMailed: false,
    childEncryptedNew: false,
    childTrickedOld: false,
    sent: false,
    decrypted: false,
    eveItems: [{ label: '💀 拾った旧秘密鍵＋旧証明書（有効期限内）', danger: true }],
  };
  const beats = [];
  const pushBeat = (cfg) => beats.push(makeBeat({ ...cfg, eveItems: s.eveItems }));

  for (let i = 0; i < cardIds.length; i += 1) {
    const id = cardIds[i];

    if (id === 'wait_until_expire') {
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: '来年まで放置したせいで、今年のクリスマスがイヴに乗っ取られた！',
        detail: 'イヴ「有効期限内だから俺が本物のサンタだぜ！世界中の願い事を全部いただきだ！」',
        status: 'evil',
        sound: 'evil',
        packetPos: 'mid',
        packetLabel: '💀 偽サンタ乗っ取り！',
      });
      return {
        solved: false,
        beats,
        failTitle: '有効期限切れを待っていては間に合いません！',
        failReason: '秘密鍵が漏れたら即座に「旧証明書の失効を届け出る」→「新鍵ペア＆新証明書を発行」を行おう！',
      };
    } else if (id === 'revoke_old_cert') {
      s.oldRevoked = true;
      s.eveItems = [{ label: '🚫 失効済みの旧証明書（無効！）', danger: false }];
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '認証局',
        headline: 'サンタ協会が旧証明書を「失効リスト（CRL/OCSP）」へ即座に登録！',
        detail: '有効期限が残っていても、旧証明書は公式に「無効」と宣言された！イヴの武器が封じられたぞ！',
        status: 'blocked',
        sound: 'blocked',
        packetPos: 'santa',
        packetLabel: '🚫 旧証明書を失効！',
      });
    } else if (id === 'issue_new_cert') {
      s.newIssued = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '認証局',
        headline: '新しい鍵ペアを作成し、サンタ協会から「新証明書」を発行してもらった！',
        detail: 'イヴの知らない真新しい秘密鍵＆新証明書付き公開鍵がサンタの手元に誕生した！',
        status: 'ok',
        sound: 'copy',
        packetPos: 'santa',
        packetLabel: '✨ 新鍵＆新証明書',
      });
    } else if (id === 'mail_new_cert') {
      if (!s.newIssued) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: 'まだ新しい証明書が発行されていない！',
          detail: '先に「新鍵ペア＆新証明書を発行」しよう！',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '新しい証明書がまだありません！',
          failReason: '先に「新鍵ペア＆新証明書を発行」を置こう！',
        };
      }
      s.newMailed = true;
      addEveItem(s.eveItems, '📜 新証明書付き公開鍵（コピー済）', false);
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '新しい証明書付き公開鍵をユウタへ送った！',
        detail: s.oldRevoked
          ? 'イヴ「ぐぬぬ…俺の旧証明書はもう失効リストに載っちまったし、新証明書は偽造できねえ！」'
          : 'おっと、まだ旧証明書が失効していない！イヴも横から旧証明書をユウタへ見せつけてきているぞ…！',
        status: s.oldRevoked ? 'blocked' : 'warn',
        sound: s.oldRevoked ? 'copy' : 'stepTick',
        packetFrom: 'santa',
        packetPos: 'child',
        packetLabel: '📜 新証明書到着',
      });
    } else if (id === 'check_expiry_only') {
      s.childTrickedOld = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: '失効リストを見ずに有効期限だけ確認…イヴの旧証明書にダマされた！',
        detail: 'イヴ「へへっ、有効期限は来年まであるからな！俺が拾った旧秘密鍵で手紙を開け放題だぜ！」',
        status: 'evil',
        sound: 'evil',
        packetPos: 'child',
        packetLabel: '💀 旧鍵にダマされた！',
      });
      return {
        solved: false,
        beats,
        failTitle: '有効期限だけの確認では失効した証明書を見抜けません！',
        failReason: '「失効確認し新公開鍵で暗号化（CRL/OCSP確認）」を使って、有効な本物の新証明書か確かめよう！',
      };
    } else if (id === 'check_crl_and_encrypt') {
      if (!s.oldRevoked) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'まだ旧証明書が失効登録されていないため、イヴの偽サンタを弾けない！',
          detail: 'サンタ協会の失効リストに旧証明書が載っていないため、イヴのなりすましが有効なまま残っているぞ！',
          status: 'evil',
          sound: 'evil',
          packetPos: 'child',
          packetLabel: '⚠️ 旧証明書がまだ有効！',
        });
        return {
          solved: false,
          beats,
          failTitle: '旧証明書がまだ失効されていません！',
          failReason: 'ユウタが確認する前に、サンタ側から「旧証明書の失効を届け出る」を実行しておこう！',
        };
      }
      if (!s.newMailed) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'ユウタ',
          headline: 'イヴの旧証明書は失効で見抜いたが、新しい公開鍵がまだ届いていない！',
          detail: '先に「新しい証明書付き公開鍵を送る」を実行しよう！',
          status: 'warn',
          sound: 'wrong',
          packetPos: 'child',
          packetLabel: '❓ 新公開鍵未着',
        });
        return {
          solved: false,
          beats,
          failTitle: '新しい公開鍵がまだ届いていません！',
          failReason: '新鍵＆新証明書を発行してユウタへ送ってから、失効確認＆暗号化をしよう！',
        };
      }
      s.childEncryptedNew = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'ユウタ',
        headline: 'CRL/OCSPでイヴの旧証明書を却下！本物の新公開鍵で暗号化！',
        detail: 'ユウタ「イヴの証明書は失効リストに載ってたよ！新しい本物の公開鍵で手紙をロックしたよ！」',
        status: 'ok',
        sound: 'equip',
        packetPos: 'child',
        packetLabel: '🔎🔒 失効確認＆暗号化',
      });
    } else if (id === 'send_letter') {
      s.sent = true;
      if (!s.childEncryptedNew) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: '雪道',
          headline: '新公開鍵で暗号化せずに送ってしまい、イヴに盗聴・改竄された！',
          detail: '失効確認をして本物の新公開鍵で暗号化してから送ろう！',
          status: 'evil',
          sound: 'evil',
          packetFrom: 'child',
          packetPos: 'mid',
          packetLabel: '😈 盗聴被害',
        });
        return {
          solved: false,
          beats,
          failTitle: '安全に暗号化されずに送られてしまいました！',
          failReason: '旧証明書を失効させ、新証明書をCRL/OCSP確認して暗号化してから送ろう！',
        };
      }
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: '雪道',
        headline: '新公開鍵で守られた手紙が通過！イヴ完全敗北！！',
        detail: 'イヴ「くそー！拾った旧秘密鍵はゴミくずになっちまった…完敗だ〜！！」',
        status: 'blocked',
        sound: 'blocked',
        packetFrom: 'child',
        packetPos: 'santa',
        packetLabel: '🏆 最終防衛突破！',
      });
    } else if (id === 'dec_new_priv') {
      if (!s.sent) {
        pushBeat({
          stepIndex: i,
          cardId: id,
          actor: 'サンタ',
          headline: 'まだ手紙が届いていない！',
          detail: '手紙を雪道で送ってから復号しよう。',
          status: 'warn',
          sound: 'wrong',
        });
        return {
          solved: false,
          beats,
          failTitle: '手紙が届く前に復号しようとしています！',
          failReason: '手紙を送ったあとに「新しい秘密鍵で復号する」を置こう！',
        };
      }
      s.decrypted = true;
      pushBeat({
        stepIndex: i,
        cardId: id,
        actor: 'サンタ',
        headline: 'サンタが新しい秘密鍵で完全復号！全9問のグランドフィナーレ！！',
        detail: 'サンタ「ほっほっほ！鍵漏洩の危機まで完璧に乗り越えたな！メリークリスマス！！」',
        status: 'win',
        sound: 'solved',
        packetPos: 'santa',
        packetLabel: '👑 完全制覇！！',
      });
    }
  }

  if (s.decrypted && s.oldRevoked) return { solved: true, beats };
  return {
    solved: false,
    beats,
    failTitle: 'まだ緊急対応が完了していません！',
    failReason: '旧証明書の失効 → 新鍵＆新証明書発行 → 送付 → 失効確認＆暗号化 → 送信 → 新秘密鍵で復号 の6手を組もう！',
  };
}
