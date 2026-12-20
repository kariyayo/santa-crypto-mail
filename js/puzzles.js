/**
 * 『サンタへの暗号ミステリー 〜雪夜の暗号書簡〜』
 * Mystery Puzzle Definitions & Real Step-by-Step Crypto Strategy Simulator.
 *
 * Players receive only the situation, constraints, and a hand of authentic
 * cryptographic action cards (including realistic traps!).
 * Pressing 「解明！」 runs the real state-machine simulation on the player's
 * exact timeline order, producing faithful animations for ANY valid solution or mistake.
 */

export const PUZZLE_ORDER = ['p1', 'p2', 'p3', 'p4'];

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
      headline: '全ナゾ完全解明！！これが現代の「HTTPS」の正体じゃ！',
      summary:
        '公開鍵のすり替え（中間者攻撃）を防ぐため、信頼できる第三者機関である「認証局（CA）」が公開鍵にデジタル証明書を発行します。ブラウザの🔒マーク（HTTPS）は、今日キミが解いた4つのナゾすべての結晶なのじゃ！',
      keyPoints: [
        '共通鍵暗号（高速な秘密のやり取り）＋ 公開鍵暗号（安全な鍵交換）',
        'デジタル署名（なりすまし・改竄の防止）＋ デジタル証明書（公開鍵が本物である保証）',
      ],
      nextTeaser: '🎄 メリークリスマス！すべてのクリスマス暗号ミステリーを見事に解き明かしました！',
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
