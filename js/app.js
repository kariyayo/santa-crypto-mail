import { CHAPTERS, PROLOGUE_SCENES, PUZZLE_ORDER, PUZZLES, simulateStrategy } from './puzzles.js';
import { sfx } from './sfx.js';
import { bgm } from './bgm.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ==========================================================================
   Character SVG Portraits (Cozy Storybook Style)
   ========================================================================== */

const PORTRAITS = {
  child: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="62" r="52" fill="#2c4569"/>
      <path d="M26 112 C28 86, 92 86, 94 112 Z" fill="#3b75a8"/>
      <rect x="38" y="80" width="44" height="12" rx="6" fill="#b8242e"/>
      <rect x="67" y="86" width="11" height="22" rx="4" fill="#941821"/>
      <circle cx="60" cy="56" r="24" fill="#ffddb8"/>
      <circle cx="46" cy="61" r="4" fill="#e5988e" opacity="0.7"/>
      <circle cx="74" cy="61" r="4" fill="#e5988e" opacity="0.7"/>
      <circle cx="51" cy="54" r="3" fill="#241a15"/>
      <circle cx="69" cy="54" r="3" fill="#241a15"/>
      <path d="M53 65 Q60 70 67 65" fill="none" stroke="#7d4a26" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M35 48 C36 23, 84 23, 85 48 Z" fill="#1f6d4c"/>
      <rect x="32" y="43" width="56" height="9" rx="4.5" fill="#e2b95b"/>
      <circle cx="60" cy="21" r="7" fill="#fff7e6"/>
    </svg>
  `,
  santa: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="62" r="52" fill="#5e1d24"/>
      <path d="M24 112 C28 84, 92 84, 96 112 Z" fill="#9f1d27"/>
      <rect x="55" y="86" width="10" height="26" fill="#fbf2df"/>
      <circle cx="60" cy="56" r="22" fill="#ffddb8"/>
      <path d="M36 60 C34 88, 86 88, 84 60 C76 68, 44 68, 36 60 Z" fill="#fbf7ef"/>
      <path d="M44 64 Q52 59 60 65 Q68 59 76 64 Q68 71 60 68 Q52 71 44 64 Z" fill="#f3ebd9"/>
      <circle cx="60" cy="60" r="4.2" fill="#d96b52"/>
      <circle cx="51" cy="52" r="2.8" fill="#241a15"/>
      <circle cx="69" cy="52" r="2.8" fill="#241a15"/>
      <!-- Warm Festive Santa Hat -->
      <path d="M35 44 C38 16, 82 14, 94 37 L86 45 Z" fill="#b8242e"/>
      <rect x="33" y="40" width="54" height="9" rx="4.5" fill="#fbf7ef"/>
      <circle cx="95" cy="36" r="7" fill="#fbf7ef"/>
    </svg>
  `,
  eve: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="62" r="52" fill="#3a1630"/>
      <path d="M24 112 C28 84, 92 84, 96 112 Z" fill="#232133"/>
      <path d="M42 84 L60 98 L78 84" fill="#9f1d27"/>
      <circle cx="60" cy="58" r="22" fill="#e6d3c2"/>
      <path d="M38 52 Q49 48 60 53 Q71 48 82 52 L80 62 Q70 65 60 59 Q50 65 40 62 Z" fill="#181526"/>
      <ellipse cx="50" cy="57" rx="4.2" ry="2.6" fill="#f6c453"/>
      <ellipse cx="70" cy="57" rx="4.2" ry="2.6" fill="#f6c453"/>
      <circle cx="51" cy="57" r="1.5" fill="#181526"/>
      <circle cx="71" cy="57" r="1.5" fill="#181526"/>
      <path d="M51 69 Q61 74 71 65" fill="none" stroke="#3c1518" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M34 46 L60 12 L86 46 Z" fill="#3b1538"/>
      <rect x="31" y="42" width="58" height="7" rx="3.5" fill="#9f1d27"/>
    </svg>
  `,
};

/* ==========================================================================
   Application State
   ========================================================================== */

const state = {
  activeGroup: 'ch1', // 'ch1' | 'ch2'
  chapter: 'prologue', // 'prologue' | 'p1'..'p9'
  view: 'story', // 'story' | 'intro-banner' | 'desk' | 'theater'

  // Story playback cursor
  storyQueue: [],
  storyIndex: 0,
  storyOnFinish: null,

  // Global earned coins
  totalCoins: 0,

  // Per-puzzle persistent progress (p1..p9)
  solvedPuzzles: new Set(),
  puzzleCoins: Object.fromEntries(PUZZLE_ORDER.map((id) => [id, PUZZLES[id].maxCoins])),
  unlockedHints: Object.fromEntries(PUZZLE_ORDER.map((id) => [id, new Set()])),
  activeHintIdx: null,
  pendingHintIdx: null,

  // Current puzzle timeline slots: Array<cardId | null>
  timeline: [],
  // Track which dynamically-unlockable cards have been seen so newly unlocked cards animate ✨ NEW!
  seenUnlockedCards: new Set(),

  // Active drag state: { from: 'hand', cardId } | { from: 'slot', slotIndex, cardId } | null
  dragged: null,

  // Manual step-by-step verification theater state
  theaterSim: null,
  theaterIndex: 0,
  packetAnimToken: 0,
};

/* ==========================================================================
   DOM References
   ========================================================================== */

const dom = {
  announcer: document.getElementById('sr-announcer'),
  snowCanvas: document.getElementById('snow-canvas'),
  chapterGroupBtns: document.querySelectorAll('.chapter-group-btn[data-group]'),
  chapterList: document.getElementById('chapter-list'),
  countCh1: document.getElementById('count-ch1'),
  countCh2: document.getElementById('count-ch2'),
  totalCoins: document.getElementById('total-coins'),
  btnBgm: document.getElementById('btn-bgm'),
  btnSfx: document.getElementById('btn-sfx'),

  viewStory: document.getElementById('view-story'),
  storyChapterTag: document.getElementById('story-chapter-tag'),
  storyChapterTitle: document.getElementById('story-chapter-title'),
  storyProgressDots: document.getElementById('story-progress-dots'),
  storyPortrait: document.getElementById('story-portrait'),
  storySpeaker: document.getElementById('story-speaker'),
  storyText: document.getElementById('story-text'),
  btnStorySkip: document.getElementById('btn-story-skip'),
  btnStoryNext: document.getElementById('btn-story-next'),

  viewIntroBanner: document.getElementById('view-intro-banner'),
  bannerNumber: document.getElementById('banner-number'),
  bannerTitle: document.getElementById('banner-title'),
  bannerSubtitle: document.getElementById('banner-subtitle'),
  bannerCoins: document.getElementById('banner-coins'),
  btnStartPuzzle: document.getElementById('btn-start-puzzle'),

  viewDesk: document.getElementById('view-desk'),
  deskNumber: document.getElementById('desk-number'),
  deskTitle: document.getElementById('desk-title'),
  deskCoinMeter: document.getElementById('desk-coin-meter'),
  deskCoins: document.getElementById('desk-coins'),
  deskMaxCoins: document.getElementById('desk-max-coins'),
  btnRereadStory: document.getElementById('btn-reread-story'),
  deskPrompt: document.getElementById('desk-prompt'),
  deskConstraints: document.getElementById('desk-constraints'),
  eveLevelBadge: document.getElementById('eve-level-badge'),
  eveLevelNum: document.getElementById('eve-level-num'),
  eveLevelTitle: document.getElementById('eve-level-title'),
  eveMiniPortrait: document.getElementById('eve-mini-portrait'),
  eveQuoteText: document.getElementById('eve-quote-text'),
  eveSkillsList: document.getElementById('eve-skills-list'),
  hintCoinBtns: document.querySelectorAll('.hint-coin-btn[data-hint-idx]'),
  hintDrawer: document.getElementById('hint-drawer'),
  hintDrawerText: document.getElementById('hint-drawer-text'),
  btnHintClose: document.getElementById('btn-hint-close'),
  timelineSlots: document.getElementById('timeline-slots'),
  btnClearTimeline: document.getElementById('btn-clear-timeline'),
  judgeReadiness: document.getElementById('judge-readiness'),
  btnJudge: document.getElementById('btn-judge'),
  handChildKeys: document.getElementById('hand-child-keys'),
  handChildCards: document.getElementById('hand-child-cards'),
  handSantaKeys: document.getElementById('hand-santa-keys'),
  handSantaCards: document.getElementById('hand-santa-cards'),

  viewTheater: document.getElementById('view-theater'),
  theaterPortraitChild: document.getElementById('theater-portrait-child'),
  theaterPortraitEve: document.getElementById('theater-portrait-eve'),
  theaterPortraitSanta: document.getElementById('theater-portrait-santa'),
  theaterEve: document.getElementById('theater-eve'),
  theaterEveItems: document.getElementById('theater-eve-items'),
  theaterPacket: document.getElementById('theater-packet'),
  theaterTimeline: document.getElementById('theater-timeline'),
  theaterSpotlight: document.getElementById('theater-spotlight'),
  spotlightStepBadge: document.getElementById('spotlight-step-badge'),
  spotlightActor: document.getElementById('spotlight-actor'),
  spotlightHeadline: document.getElementById('spotlight-headline'),
  spotlightDetail: document.getElementById('spotlight-detail'),
  theaterLog: document.getElementById('theater-log'),
  theaterDots: document.getElementById('theater-dots'),
  btnTheaterPrev: document.getElementById('btn-theater-prev'),
  btnTheaterNext: document.getElementById('btn-theater-next'),
  btnTheaterNextLabel: document.getElementById('btn-theater-next-label'),
  btnTheaterNextArrow: document.getElementById('btn-theater-next-arrow'),
  btnTheaterBack: document.getElementById('btn-theater-back'),

  resultDialog: document.getElementById('result-dialog'),
  resultDialogInner: document.getElementById('result-dialog-inner'),
  resultBurst: document.getElementById('result-burst'),
  resultStamp: document.getElementById('result-stamp'),
  resultDialogTitle: document.getElementById('result-dialog-title'),
  resultCoinBox: document.getElementById('result-coin-box'),
  resultCoinGain: document.getElementById('result-coin-gain'),
  resultExplanation: document.getElementById('result-explanation'),
  resultTeaser: document.getElementById('result-teaser'),
  resultDialogActions: document.getElementById('result-dialog-actions'),

  hintConfirmDialog: document.getElementById('hint-confirm-dialog'),
  hintConfirmTitle: document.getElementById('hint-confirm-title'),
  hintConfirmText: document.getElementById('hint-confirm-text'),
};

/* ==========================================================================
   Helpers & View Switching
   ========================================================================== */

function announce(text) {
  dom.announcer.textContent = '';
  requestAnimationFrame(() => {
    dom.announcer.textContent = text;
  });
}

function getCurrentPuzzle() {
  return PUZZLES[state.chapter] || null;
}

function showView(viewName) {
  state.view = viewName;
  dom.viewStory.hidden = viewName !== 'story';
  dom.viewIntroBanner.hidden = viewName !== 'intro-banner';
  dom.viewDesk.hidden = viewName !== 'desk';
  dom.viewTheater.hidden = viewName !== 'theater';
}

function getGroupForItem(itemId) {
  const found = CHAPTERS.find((g) => g.items.some((it) => it.id === itemId));
  return found ? found.id : 'ch1';
}

function renderHeaderStats() {
  dom.totalCoins.textContent = String(state.totalCoins);

  CHAPTERS.forEach((group) => {
    const solvedCount = group.puzzleIds.filter((id) => state.solvedPuzzles.has(id)).length;
    const totalCount = group.puzzleIds.length;
    const countEl = group.id === 'ch1' ? dom.countCh1 : dom.countCh2;
    if (countEl) countEl.textContent = `${solvedCount}/${totalCount}`;

    const btn = Array.from(dom.chapterGroupBtns).find((b) => b.dataset.group === group.id);
    if (btn) {
      btn.setAttribute('aria-selected', String(group.id === state.activeGroup));
      btn.classList.toggle('is-complete', solvedCount === totalCount);
    }
  });

  const activeChapterDef = CHAPTERS.find((g) => g.id === state.activeGroup) || CHAPTERS[0];
  dom.chapterList.replaceChildren();
  activeChapterDef.items.forEach((item) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chapter-tab${state.solvedPuzzles.has(item.id) ? ' is-solved' : ''}`;
    btn.dataset.chapter = item.id;
    if (item.id === state.chapter) btn.setAttribute('aria-current', 'step');
    btn.innerHTML = `<span class="chapter-num">${item.num}</span><span class="chapter-name">${item.name}</span>`;
    btn.addEventListener('click', () => {
      sfx.click();
      if (item.id === 'prologue') openPrologue();
      else enterPuzzle(item.id, { showStory: true, showBanner: true });
    });
    li.append(btn);
    dom.chapterList.append(li);
  });
}

/* ==========================================================================
   Scene 1: Story Dialogue
   ========================================================================== */

function openStory({ tag, title, lines, onFinish }) {
  state.storyQueue = lines;
  state.storyIndex = 0;
  state.storyOnFinish = onFinish;

  dom.storyChapterTag.textContent = tag;
  dom.storyChapterTitle.textContent = title;
  showView('story');
  renderStoryLine();
}

function renderStoryLine() {
  const line = state.storyQueue[state.storyIndex];
  if (!line) {
    if (state.storyOnFinish) state.storyOnFinish();
    return;
  }

  dom.storyPortrait.innerHTML = PORTRAITS[line.avatar] || PORTRAITS.santa;
  dom.storySpeaker.textContent = line.speaker;
  dom.storyText.textContent = line.text;

  const isLast = state.storyIndex === state.storyQueue.length - 1;
  dom.btnStoryNext.textContent = isLast ? '進む ▶' : '次へ ▶';

  dom.storyProgressDots.replaceChildren();
  state.storyQueue.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.className = `story-dot${idx === state.storyIndex ? ' is-active' : ''}`;
    dom.storyProgressDots.append(dot);
  });

  announce(`${line.speaker}：${line.text}`);
}

function openPrologue() {
  state.activeGroup = 'ch1';
  state.chapter = 'prologue';
  renderHeaderStats();
  openStory({
    tag: 'プロローグ',
    title: 'まっくろな石炭の怪事件',
    lines: PROLOGUE_SCENES,
    onFinish: () => enterPuzzle('p1', { showStory: true }),
  });
}

/* ==========================================================================
   Scene 2 & 3: Puzzle Intro Banner & Strategy Timeline Desk
   ========================================================================== */

function enterPuzzle(puzzleId, { showStory = true, showBanner = true } = {}) {
  const puzzle = PUZZLES[puzzleId];
  if (!puzzle) return;

  state.activeGroup = getGroupForItem(puzzleId);
  state.chapter = puzzleId;
  state.activeHintIdx = null;
  state.timeline = Array(puzzle.slots).fill(null);
  state.seenUnlockedCards = new Set(
    puzzle.cards.filter((c) => !c.requiresAny || c.requiresAny.length === 0).map((c) => c.id)
  );
  state.dragged = null;
  renderHeaderStats();

  const proceedToBanner = () => {
    if (showBanner) {
      dom.bannerNumber.textContent = puzzle.number;
      dom.bannerTitle.textContent = puzzle.title;
      dom.bannerSubtitle.textContent = puzzle.subtitle;
      dom.bannerCoins.textContent = String(state.puzzleCoins[puzzleId]);
      showView('intro-banner');
      sfx.puzzleIntro();
      dom.btnStartPuzzle.focus();
      announce(`${puzzle.number}、${puzzle.title}`);
    } else {
      openPuzzleDesk();
    }
  };

  if (showStory && puzzle.storyIntro?.length) {
    openStory({
      tag: puzzle.number,
      title: puzzle.title,
      lines: puzzle.storyIntro,
      onFinish: proceedToBanner,
    });
  } else {
    proceedToBanner();
  }
}

function openPuzzleDesk() {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;

  document.title = `${puzzle.number} ${puzzle.title} | サンタへの暗号ミステリー`;
  dom.deskNumber.textContent = puzzle.number;
  dom.deskTitle.textContent = puzzle.title;
  dom.deskCoins.textContent = String(state.puzzleCoins[puzzle.id]);
  dom.deskMaxCoins.textContent = String(puzzle.maxCoins);
  dom.deskPrompt.textContent = puzzle.prompt;

  dom.deskConstraints.replaceChildren();
  puzzle.constraints.forEach((c) => {
    const li = document.createElement('li');
    li.textContent = c;
    dom.deskConstraints.append(li);
  });

  // Populate Top-Right Eve Dossier (Prominent Level Badge + Level-Specific Special Skills!)
  dom.eveMiniPortrait.innerHTML = PORTRAITS.eve;
  dom.eveLevelBadge.className = `eve-level-badge eve-level-badge--${puzzle.eveLevelTier || 1}`;
  dom.eveLevelNum.textContent = puzzle.eveLevelNum;
  dom.eveLevelTitle.textContent = puzzle.eveLevelTitle;
  dom.eveQuoteText.textContent = puzzle.eveQuote || puzzle.initialMap.eveNote;

  dom.eveSkillsList.replaceChildren();
  (puzzle.eveSkills || []).forEach((skill) => {
    const li = document.createElement('li');
    li.className = `eve-skill-chip${skill.signature ? ' eve-skill-chip--signature' : ''}`;
    li.textContent = `${skill.icon} ${skill.name}`;
    dom.eveSkillsList.append(li);
  });

  showView('desk');
  renderHints();
  renderTimeline();
  renderCardHand();
}

function isCardUnlocked(card, placedSet) {
  if (!card.requiresAny || card.requiresAny.length === 0) return true;
  return card.requiresAny.some((reqId) => placedSet.has(reqId));
}

function pruneDependentTimelineCards() {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;
  let changed = true;
  while (changed) {
    changed = false;
    const placedSet = new Set(state.timeline.filter(Boolean));
    for (let i = 0; i < state.timeline.length; i += 1) {
      const cardId = state.timeline[i];
      if (!cardId) continue;
      const card = getCardDef(cardId);
      if (card && !isCardUnlocked(card, placedSet)) {
        state.timeline[i] = null;
        changed = true;
      }
    }
  }
}

function renderDynamicHouseKeys(puzzle, placedSet) {
  const childAdded = [];
  const santaAdded = [];

  if (puzzle.id === 'p1') {
    if (placedSet.has('hand_shared_santa') || placedSet.has('mail_shared_santa')) {
      santaAdded.push('+ 🔑 共通鍵 #A');
    }
  } else if (puzzle.id === 'p2') {
    if (placedSet.has('mail_santa_pub')) childAdded.push('+ 🔒 サンタの公開鍵');
    if (placedSet.has('mail_shared_to_santa')) santaAdded.push('+ 🔑 共通鍵 #A');
  } else if (puzzle.id === 'p3') {
    if (placedSet.has('mail_yuta_pub')) santaAdded.push('+ 🔍 ユウタの公開鍵');
    if (placedSet.has('mail_yuta_priv')) santaAdded.push('+ 🖋️ ユウタの秘密鍵');
  } else if (puzzle.id === 'p4') {
    if (placedSet.has('ca_cert_pub')) santaAdded.push('+ 📜 証明書付き公開鍵');
    if (placedSet.has('mail_cert_pub')) childAdded.push('+ 📜 証明書付き公開鍵');
    else if (placedSet.has('mail_raw_pub')) childAdded.push('+ 🔒 届いた公開鍵');
  } else if (puzzle.id === 'p5') {
    if (placedSet.has('gen_session_key')) childAdded.push('+ 🎲 セッション鍵');
    if (placedSet.has('dec_session_priv')) santaAdded.push('+ 🎲 セッション鍵');
  } else if (puzzle.id === 'p6') {
    if (placedSet.has('add_nonce_inside')) childAdded.push('+ 🎲 ノンス #8391');
  } else if (puzzle.id === 'p7') {
    if (placedSet.has('ecdhe_exchange')) {
      childAdded.push('+ 🔄 一時共通鍵');
      santaAdded.push('+ 🔄 一時共通鍵');
    }
  } else if (puzzle.id === 'p8') {
    if (placedSet.has('ca_client_cert')) childAdded.push('+ 📜 クライアント証明書');
    if (placedSet.has('send_client_cert')) santaAdded.push('+ 📜 クライアント証明書');
  } else if (puzzle.id === 'p9') {
    if (placedSet.has('revoke_old_cert')) santaAdded.push('+ 🚫 旧証明書失効済');
    if (placedSet.has('issue_new_cert')) santaAdded.push('+ ✨ 新鍵ペア＆新証明書');
    if (placedSet.has('mail_new_cert')) childAdded.push('+ 📜 新証明書付き公開鍵');
  }

  renderMapKeyTags(dom.handChildKeys, puzzle.initialMap.childKeys, childAdded);
  renderMapKeyTags(dom.handSantaKeys, puzzle.initialMap.santaKeys, santaAdded);
}

function renderMapKeyTags(container, keys, addedKeys = []) {
  container.replaceChildren();
  const hasAny = (keys && keys.length > 0) || addedKeys.length > 0;
  if (!hasAny) {
    const span = document.createElement('span');
    span.className = 'map-key-tag map-key-tag--empty';
    span.textContent = 'カギなし';
    container.append(span);
    return;
  }
  (keys || []).forEach((label) => {
    const span = document.createElement('span');
    span.className = 'map-key-tag';
    span.textContent = label;
    container.append(span);
  });
  addedKeys.forEach((label) => {
    const span = document.createElement('span');
    span.className = 'map-key-tag map-key-tag--added';
    span.textContent = label;
    container.append(span);
  });
}

function renderHints() {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;
  const unlocked = state.unlockedHints[puzzle.id];

  dom.hintCoinBtns.forEach((btn) => {
    const idx = Number(btn.dataset.hintIdx);
    const isUnlocked = unlocked.has(idx);
    btn.classList.toggle('is-unlocked', isUnlocked);
    btn.textContent = isUnlocked ? `ヒント${idx + 1} ✓` : `💡 ヒント${idx + 1}`;
    btn.setAttribute(
      'aria-label',
      isUnlocked ? `ヒント${idx + 1}を表示` : `ヒント${idx + 1}を開く`
    );
  });

  if (state.activeHintIdx !== null && unlocked.has(state.activeHintIdx)) {
    dom.hintDrawerText.textContent = puzzle.hints[state.activeHintIdx];
    dom.hintDrawer.hidden = false;
  } else {
    dom.hintDrawer.hidden = true;
  }
}

function unlockHint(idx) {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;
  const unlocked = state.unlockedHints[puzzle.id];
  if (unlocked.has(idx)) return;

  if (!state.solvedPuzzles.has(puzzle.id) && state.puzzleCoins[puzzle.id] > 5) {
    state.puzzleCoins[puzzle.id] = Math.max(5, state.puzzleCoins[puzzle.id] - 5);
    dom.deskCoins.textContent = String(state.puzzleCoins[puzzle.id]);
    dom.deskCoinMeter.classList.remove('is-deducted');
    void dom.deskCoinMeter.offsetWidth;
    dom.deskCoinMeter.classList.add('is-deducted');
  }

  unlocked.add(idx);
  state.activeHintIdx = idx;
  sfx.hintCoin();
  renderHints();
  announce(puzzle.hints[idx]);
}

function handleHintClick(idx) {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;
  const unlocked = state.unlockedHints[puzzle.id];

  if (unlocked.has(idx)) {
    // Toggle visibility of already unlocked hint (free!)
    state.activeHintIdx = state.activeHintIdx === idx ? null : idx;
    sfx.click();
    renderHints();
    return;
  }

  // Unlock hints sequentially (1 -> 2 -> 3)
  if (idx > 0 && !unlocked.has(idx - 1)) {
    sfx.click();
    dom.hintDrawerText.textContent = `先に「ヒント${idx}」から開いてみよう！`;
    dom.hintDrawer.hidden = false;
    return;
  }

  // Already solved puzzle -> open freely without coin prompt
  if (state.solvedPuzzles.has(puzzle.id)) {
    unlockHint(idx);
    return;
  }

  // Confirm spending 5 coins from this puzzle's reward pool
  const currentCoins = state.puzzleCoins[puzzle.id];
  const afterCoins = Math.max(5, currentCoins - 5);
  state.pendingHintIdx = idx;
  dom.hintConfirmTitle.textContent = `ヒント${idx + 1} を開きますか？`;
  dom.hintConfirmText.textContent =
    currentCoins > 5
      ? `コインを 5 枚使ってヒントを開きます。（このナゾの獲得コイン：${currentCoins} → ${afterCoins} コイン）`
      : `ヒント${idx + 1} を開きますか？（獲得コインは最低 ${currentCoins} コインのまま変わりません）`;
  sfx.click();
  dom.hintConfirmDialog.showModal();
}

function getCardDef(cardId) {
  const puzzle = getCurrentPuzzle();
  return puzzle ? puzzle.cards.find((c) => c.id === cardId) || null : null;
}

function renderTimeline() {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;

  dom.timelineSlots.replaceChildren();
  const nextEmptyIdx = state.timeline.indexOf(null);

  state.timeline.forEach((cardId, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'timeline-slot-wrap';
    wrap.setAttribute('role', 'listitem');

    if (idx > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'timeline-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '➜';
      wrap.append(arrow);
    }

    const slot = document.createElement('div');
    slot.className = `timeline-slot${cardId ? ' is-filled' : ''}${idx === nextEmptyIdx ? ' is-next-empty' : ''}`;
    slot.dataset.slotIndex = String(idx);

    const stepNum = document.createElement('span');
    stepNum.className = 'slot-step-num';
    stepNum.textContent = `第${idx + 1}手`;
    slot.append(stepNum);

    if (cardId) {
      const card = getCardDef(cardId);
      slot.draggable = true;
      slot.tabIndex = 0;
      slot.setAttribute('role', 'button');
      slot.setAttribute('aria-label', `第${idx + 1}手：${card.title}。クリックで外す、ドラッグで順番入替`);

      slot.innerHTML += `
        <div class="slot-card-top">
          <span class="slot-card-actor actor-badge--${card.theme}">${card.actor}</span>
          <span class="slot-remove-x" aria-hidden="true">✕</span>
        </div>
        <div class="slot-card-title">${card.icon} ${card.title}</div>
        <div class="slot-card-desc">${card.desc}</div>
      `;

      slot.addEventListener('click', () => {
        removeCardFromSlot(idx);
      });
      slot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          removeCardFromSlot(idx);
        }
      });
      slot.addEventListener('dragstart', (e) => {
        state.dragged = { from: 'slot', slotIndex: idx, cardId };
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', cardId);
        requestAnimationFrame(() => {
          if (state.dragged) document.body.classList.add('is-dragging-card');
        });
      });
      slot.addEventListener('dragend', () => {
        document.body.classList.remove('is-dragging-card');
        state.dragged = null;
        clearSlotDragStyles();
      });
    } else {
      const empty = document.createElement('span');
      empty.className = 'slot-empty-text';
      empty.textContent = idx === nextEmptyIdx ? 'カードを選択' : '空きスロット';
      slot.append(empty);
    }

    // Every slot accepts drops from hand OR from another slot (swap/move!)
    slot.addEventListener('dragover', (e) => {
      if (!state.dragged) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (!slot.classList.contains('is-drag-over')) slot.classList.add('is-drag-over');
    });
    slot.addEventListener('dragleave', (e) => {
      if (!slot.contains(e.relatedTarget)) slot.classList.remove('is-drag-over');
    });
    slot.addEventListener('drop', (e) => {
      if (!state.dragged) return;
      e.preventDefault();
      document.body.classList.remove('is-dragging-card');
      clearSlotDragStyles();
      const src = state.dragged;
      state.dragged = null;
      handleDropOnSlot(src, idx);
    });

    wrap.append(slot);
    dom.timelineSlots.append(wrap);
  });

  const remaining = state.timeline.filter((x) => x === null).length;
  const allFilled = remaining === 0;
  dom.btnJudge.disabled = !allFilled;
  dom.judgeReadiness.classList.toggle('is-ready', allFilled);
  dom.judgeReadiness.textContent = allFilled
    ? '✨ 作戦完成！「解明！」を押して答え合わせしよう！'
    : `あと ${remaining} 手、カードを選んで並べよう`;
}

function renderCardHand() {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;

  dom.handChildCards.replaceChildren();
  dom.handSantaCards.replaceChildren();
  const placedSet = new Set(state.timeline.filter(Boolean));
  renderDynamicHouseKeys(puzzle, placedSet);

  let hasLockedChild = false;
  let hasLockedSanta = false;

  puzzle.cards.forEach((card) => {
    const unlocked = isCardUnlocked(card, placedSet);
    if (!unlocked) {
      // Allow re-animating ✨ NEW! if player unlocks it again later
      state.seenUnlockedCards.delete(card.id);
      if (card.house === 'santa') hasLockedSanta = true;
      else hasLockedChild = true;
      return;
    }

    const isNewlyUnlocked = !state.seenUnlockedCards.has(card.id);
    if (isNewlyUnlocked) {
      state.seenUnlockedCards.add(card.id);
    }

    const isPlaced = placedSet.has(card.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `action-card action-card--${card.theme}${isPlaced ? ' is-placed' : ''}${isNewlyUnlocked ? ' is-newly-unlocked' : ''}`;
    btn.draggable = !isPlaced;
    btn.dataset.cardId = card.id;
    btn.setAttribute('aria-disabled', String(isPlaced));

    const badgeHtml = isPlaced
      ? '<span class="card-placed-badge">✓ 配置済み</span>'
      : isNewlyUnlocked
        ? '<span class="card-new-badge">✨ NEW!</span>'
        : '';

    btn.innerHTML = `
      <div class="card-top-row">
        <span class="card-actor-tag">${card.actor}</span>
        ${badgeHtml}
      </div>
      <div class="card-title-row">
        <span aria-hidden="true">${card.icon}</span>
        <span>${card.title}</span>
      </div>
      <p class="card-desc">${card.desc}</p>
    `;

    btn.addEventListener('click', () => {
      if (isPlaced) {
        const idx = state.timeline.indexOf(card.id);
        if (idx !== -1) removeCardFromSlot(idx);
        return;
      }
      placeCardInNextEmptySlot(card.id);
    });

    btn.addEventListener('dragstart', (e) => {
      if (isPlaced) {
        e.preventDefault();
        return;
      }
      state.dragged = { from: 'hand', cardId: card.id };
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.id);
      requestAnimationFrame(() => {
        if (state.dragged) document.body.classList.add('is-dragging-card');
      });
    });

    btn.addEventListener('dragend', () => {
      document.body.classList.remove('is-dragging-card');
      state.dragged = null;
      clearSlotDragStyles();
    });

    if (card.house === 'santa') {
      dom.handSantaCards.append(btn);
    } else {
      dom.handChildCards.append(btn);
    }
  });

  if (hasLockedChild) {
    const hint = document.createElement('p');
    hint.className = 'hand-locked-hint';
    hint.textContent = '※ 作戦を進めると新しい行動カードが増えます';
    dom.handChildCards.append(hint);
  }
  if (hasLockedSanta) {
    const hint = document.createElement('p');
    hint.className = 'hand-locked-hint';
    hint.textContent = '※ 作戦を進めると新しい行動カードが増えます';
    dom.handSantaCards.append(hint);
  }
}

function clearSlotDragStyles() {
  dom.timelineSlots.querySelectorAll('.is-drag-over').forEach((el) => {
    el.classList.remove('is-drag-over');
  });
}

function placeCardInNextEmptySlot(cardId) {
  const idx = state.timeline.indexOf(null);
  if (idx === -1) {
    sfx.click();
    return;
  }
  state.timeline[idx] = cardId;
  sfx.cardPlace();
  renderTimeline();
  renderCardHand();
}

function removeCardFromSlot(slotIdx) {
  if (!state.timeline[slotIdx]) return;
  state.timeline[slotIdx] = null;
  pruneDependentTimelineCards();
  sfx.cardRemove();
  renderTimeline();
  renderCardHand();
}

function handleDropOnSlot(src, targetIdx) {
  if (src.from === 'hand') {
    if (state.timeline.includes(src.cardId)) return;
    state.timeline[targetIdx] = src.cardId;
    pruneDependentTimelineCards();
    sfx.cardPlace();
  } else if (src.from === 'slot') {
    if (src.slotIndex === targetIdx) return;
    const prevTarget = state.timeline[targetIdx];
    state.timeline[targetIdx] = src.cardId;
    state.timeline[src.slotIndex] = prevTarget;
    sfx.cardPlace();
  }
  renderTimeline();
  renderCardHand();
}

/* ==========================================================================
   Scene 4: Manual Step-by-Step Verification Theater & Mystery Verdict!
   ========================================================================== */

function startJudgeTheater() {
  const puzzle = getCurrentPuzzle();
  if (!puzzle || state.timeline.includes(null)) return;

  const sim = simulateStrategy(puzzle.id, state.timeline);
  state.theaterSim = sim;
  state.theaterIndex = 0;

  showView('theater');
  sfx.judgeStart();
  renderTheaterStep(0, true);
  dom.btnTheaterNext.focus();
}

function renderTheaterTimeline(sim, safeIdx) {
  dom.theaterTimeline.replaceChildren();
  const beatIndexByStep = new Map();
  sim.beats.forEach((b, bIdx) => beatIndexByStep.set(b.stepIndex, bIdx));

  const statusGlyph = {
    ok: '✓',
    blocked: '🛡️',
    win: '🏆',
    evil: '😈',
    warn: '⚠️',
  };

  state.timeline.forEach((cardId, stepIdx) => {
    const card = getCardDef(cardId);
    if (!card) return;

    const wrap = document.createElement('div');
    wrap.className = 'theater-tl-wrap';
    wrap.setAttribute('role', 'listitem');

    if (stepIdx > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'theater-tl-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '➜';
      wrap.append(arrow);
    }

    const bIdx = beatIndexByStep.has(stepIdx) ? beatIndexByStep.get(stepIdx) : -1;
    const btn = document.createElement('button');
    btn.type = 'button';

    let stateClass = 'is-unreached';
    let badgeText = '未実行';

    if (bIdx === safeIdx) {
      const curBeat = sim.beats[bIdx];
      stateClass = `is-active is-done-${curBeat.status}`;
      badgeText = `▶ ${statusGlyph[curBeat.status] || ''}`.trim();
    } else if (bIdx !== -1 && bIdx < safeIdx) {
      const doneBeat = sim.beats[bIdx];
      stateClass = `is-done-${doneBeat.status}`;
      badgeText = statusGlyph[doneBeat.status] || '✓';
    } else if (bIdx !== -1 && bIdx > safeIdx) {
      stateClass = 'is-pending';
      badgeText = '待機中';
    }

    btn.className = `theater-tl-card ${stateClass}`;
    if (bIdx !== -1) {
      btn.dataset.clickable = 'true';
      btn.addEventListener('click', () => {
        sfx.click();
        renderTheaterStep(bIdx, false);
      });
    } else {
      btn.disabled = true;
    }

    btn.innerHTML = `
      <span class="theater-tl-top">
        <span>第${stepIdx + 1}手</span>
        <span>${badgeText}</span>
      </span>
      <span class="theater-tl-title">${card.icon} ${card.title}</span>
    `;

    wrap.append(btn);
    dom.theaterTimeline.append(wrap);
  });
}

function renderTheaterStep(idx, playSound = true) {
  const puzzle = getCurrentPuzzle();
  const sim = state.theaterSim;
  if (!puzzle || !sim || !sim.beats.length) return;

  const safeIdx = Math.max(0, Math.min(idx, sim.beats.length - 1));
  state.theaterIndex = safeIdx;
  const beat = sim.beats[safeIdx];

  renderTheaterTimeline(sim, safeIdx);

  dom.theaterSpotlight.className = `theater-spotlight status-${beat.status}`;
  dom.spotlightStepBadge.textContent = `第${beat.stepIndex + 1}手 / ${puzzle.slots}手`;
  dom.spotlightActor.textContent = beat.actor;
  dom.spotlightHeadline.textContent = beat.headline;
  dom.spotlightDetail.textContent = beat.detail;

  const token = ++state.packetAnimToken;
  if (beat.packetPos) {
    const fromPos = beat.packetFrom || beat.packetPos;
    const toPos = beat.packetPos;
    dom.theaterPacket.hidden = false;
    dom.theaterPacket.textContent = beat.packetLabel;

    if (fromPos !== toPos && !prefersReducedMotion.matches) {
      // Snap instantaneously to the sender position, commit layout, then glide smoothly to receiver!
      dom.theaterPacket.className = `theater-packet no-transition pos-${fromPos} status-${beat.status}`;
      void dom.theaterPacket.offsetWidth;
      requestAnimationFrame(() => {
        if (state.packetAnimToken !== token) return;
        dom.theaterPacket.classList.remove('no-transition');
        void dom.theaterPacket.offsetWidth;
        requestAnimationFrame(() => {
          if (state.packetAnimToken !== token) return;
          dom.theaterPacket.classList.remove(`pos-${fromPos}`);
          dom.theaterPacket.classList.add(`pos-${toPos}`);
        });
      });
    } else {
      dom.theaterPacket.className = `theater-packet no-transition pos-${toPos} status-${beat.status}`;
      void dom.theaterPacket.offsetWidth;
      dom.theaterPacket.classList.remove('no-transition');
      dom.theaterPacket.classList.add('is-packet-pop');
    }
  } else {
    dom.theaterPacket.hidden = true;
  }

  dom.theaterEve.classList.toggle('is-attacking', beat.status === 'evil');
  dom.theaterEve.classList.toggle('is-blocked', beat.status === 'blocked' || beat.status === 'win');

  // Show keys currently copied/held by Eve at this exact step (cleanly rewinds on ◀ 戻る!)
  dom.theaterEveItems.replaceChildren();
  const eveItems = beat.eveItems || [];
  if (eveItems.length > 0) {
    eveItems.forEach((item) => {
      const span = document.createElement('span');
      span.className = `theater-eve-chip${item.danger ? ' theater-eve-chip--danger' : ''}`;
      span.textContent = item.label;
      dom.theaterEveItems.append(span);
    });
    dom.theaterEveItems.hidden = false;
  } else {
    dom.theaterEveItems.hidden = true;
  }

  // Rebuild log cleanly up to current step so stepping backward rewinds accurately
  dom.theaterLog.replaceChildren();
  for (let i = 0; i <= safeIdx; i += 1) {
    const b = sim.beats[i];
    const li = document.createElement('li');
    li.className = `theater-log-item status-${b.status}`;
    li.textContent = `第${b.stepIndex + 1}手：${b.headline}`;
    dom.theaterLog.append(li);
  }

  // Update step indicator dots
  dom.theaterDots.replaceChildren();
  sim.beats.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'theater-dot';
    if (i < safeIdx) dot.classList.add('is-done');
    if (i === safeIdx) dot.classList.add('is-current');
    dom.theaterDots.append(dot);
  });

  const isFirst = safeIdx === 0;
  const isLast = safeIdx === sim.beats.length - 1;
  dom.btnTheaterPrev.disabled = isFirst;
  dom.btnTheaterNextLabel.textContent = isLast ? (sim.solved ? '結果を見る' : '判定を見る') : '次へ';
  dom.btnTheaterNextArrow.textContent = '▶';

  if (playSound && beat.sound && typeof sfx[beat.sound] === 'function') {
    sfx[beat.sound]();
  }
  announce(`第${beat.stepIndex + 1}手、${beat.headline}`);
}

function theaterNext() {
  const sim = state.theaterSim;
  if (!sim) return;
  if (state.theaterIndex < sim.beats.length - 1) {
    renderTheaterStep(state.theaterIndex + 1, true);
  } else {
    openVerdictDialog(sim);
  }
}

function theaterPrev() {
  if (!state.theaterSim) return;
  if (state.theaterIndex > 0) {
    sfx.click();
    renderTheaterStep(state.theaterIndex - 1, false);
  }
}

function openVerdictDialog(sim) {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;

  dom.resultDialogActions.replaceChildren();

  if (sim.solved) {
    const firstSolve = !state.solvedPuzzles.has(puzzle.id);
    const earned = state.puzzleCoins[puzzle.id];
    if (firstSolve) {
      state.solvedPuzzles.add(puzzle.id);
      state.totalCoins += earned;
      renderHeaderStats();
    }

    dom.resultDialogInner.className = 'result-dialog-inner is-solved';
    dom.resultBurst.textContent = '✨🎅🎄✨';
    dom.resultStamp.textContent = 'ナゾ解明！！';
    dom.resultDialogTitle.textContent = puzzle.solvedExplanation.headline;

    dom.resultCoinBox.hidden = false;
    dom.resultCoinGain.textContent = firstSolve ? `+${earned} コイン` : `解明済み (${earned} コイン)`;

    const pointsHtml = puzzle.solvedExplanation.keyPoints.map((pt) => `<li>${pt}</li>`).join('');
    dom.resultExplanation.innerHTML = `
      <p><strong>🎅 サンタさんの種明かし：</strong></p>
      <p>${puzzle.solvedExplanation.summary}</p>
      <ul>${pointsHtml}</ul>
    `;

    dom.resultTeaser.textContent = puzzle.solvedExplanation.nextTeaser;
    dom.resultTeaser.hidden = false;

    const currentIdx = PUZZLE_ORDER.indexOf(puzzle.id);
    const nextPuzzleId = PUZZLE_ORDER[currentIdx + 1] || null;

    if (nextPuzzleId) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'submit';
      nextBtn.value = 'next';
      nextBtn.className = 'btn-wax';
      nextBtn.autofocus = true;
      nextBtn.textContent = `▶ ${PUZZLES[nextPuzzleId].number} へ進む`;
      dom.resultDialogActions.append(nextBtn);
    }

    const backBtn = document.createElement('button');
    backBtn.type = 'submit';
    backBtn.value = 'desk';
    backBtn.className = 'btn-sepia';
    backBtn.textContent = '盤面に戻る';
    dom.resultDialogActions.append(backBtn);

    sfx.solved();
    announce(`ナゾ解明！${puzzle.solvedExplanation.headline}`);
  } else {
    // Gentle coin deduction (min 5 so players always earn coins on solve)
    const alreadySolved = state.solvedPuzzles.has(puzzle.id);
    let lostText = '';
    if (!alreadySolved && state.puzzleCoins[puzzle.id] > 5) {
      state.puzzleCoins[puzzle.id] = Math.max(5, state.puzzleCoins[puzzle.id] - 5);
      lostText = `（残り ${state.puzzleCoins[puzzle.id]} コイン）`;
    }

    dom.resultDialogInner.className = 'result-dialog-inner is-wrong';
    dom.resultBurst.textContent = '❄️🕯️❄️';
    dom.resultStamp.textContent = 'ざんねん…';
    dom.resultDialogTitle.textContent = sim.failTitle || '作戦がうまくいかなかったようだ…';

    dom.resultCoinBox.hidden = true;
    dom.resultExplanation.innerHTML = `
      <p><strong>🎅 振り返りメモ：</strong></p>
      <p>${sim.failReason || 'カードの順番や組み合わせを見直してみよう！'}</p>
      ${lostText ? `<p style="color:#7c604a;font-size:0.8rem;">※ 不正解のため獲得コインが少し減りました ${lostText}</p>` : ''}
    `;

    dom.resultTeaser.hidden = true;

    const retryBtn = document.createElement('button');
    retryBtn.type = 'submit';
    retryBtn.value = 'retry';
    retryBtn.className = 'btn-wax';
    retryBtn.autofocus = true;
    retryBtn.textContent = '↺ 作戦を組み直す';
    dom.resultDialogActions.append(retryBtn);

    sfx.wrong();
    announce(`ざんねん。${sim.failTitle}`);
  }

  if (!dom.resultDialog.open) {
    dom.resultDialog.showModal();
  }
}

/* ==========================================================================
   Lightweight 1x 24fps Background Snowfall (Pauses on Drag & Tab Hide)
   ========================================================================== */

function initSnowfall() {
  const canvas = dom.snowCanvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let flakes = [];
  let rafId = null;
  let lastFrame = 0;
  let width = 0;
  let height = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    const count = Math.min(30, Math.max(12, Math.floor(width / 46)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.3 + Math.random() * 1.9,
      vy: 0.65 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.45,
      warm: Math.random() > 0.5,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255, 244, 214, 0.3)';
    ctx.beginPath();
    for (let i = 0; i < flakes.length; i += 1) {
      const f = flakes[i];
      if (!f.warm) {
        ctx.moveTo(f.x + f.r, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
    }
    ctx.fill();

    ctx.fillStyle = 'rgba(239, 208, 126, 0.45)';
    ctx.beginPath();
    for (let i = 0; i < flakes.length; i += 1) {
      const f = flakes[i];
      if (f.warm) {
        ctx.moveTo(f.x + f.r, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (document.hidden || state.dragged) return;
    if (now - lastFrame < 42) return;
    lastFrame = now;
    for (let i = 0; i < flakes.length; i += 1) {
      const f = flakes[i];
      f.y += f.vy;
      f.x += f.vx;
      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x < -6) f.x = width + 6;
      else if (f.x > width + 6) f.x = -6;
    }
    draw();
  }

  function syncMotion() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (prefersReducedMotion.matches) draw();
    else {
      lastFrame = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  resize();
  syncMotion();
  let t = null;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      resize();
      if (prefersReducedMotion.matches) draw();
    }, 120);
  });
  prefersReducedMotion.addEventListener('change', syncMotion);
}

/* ==========================================================================
   Event Binding & Boot
   ========================================================================== */

function bindEvents() {
  // Auto-start gentle Christmas bell BGM on first user gesture
  const unlockBgmOnce = (e) => {
    if (e.target && typeof e.target.closest === 'function' && e.target.closest('#btn-bgm')) return;
    bgm.unlockAndStart();
    window.removeEventListener('pointerdown', unlockBgmOnce);
    window.removeEventListener('keydown', unlockBgmOnce);
  };
  window.addEventListener('pointerdown', unlockBgmOnce);
  window.addEventListener('keydown', unlockBgmOnce);

  dom.btnBgm.addEventListener('click', () => {
    const next = !bgm.isEnabled();
    bgm.setEnabled(next);
    dom.btnBgm.setAttribute('aria-pressed', String(next));
    dom.btnBgm.setAttribute('aria-label', next ? 'BGMオン' : 'BGMオフ');
    dom.btnBgm.querySelector('.audio-glyph').textContent = next ? '🔔' : '🔕';
    sfx.click();
  });

  dom.btnSfx.addEventListener('click', () => {
    const next = !sfx.isEnabled();
    sfx.setEnabled(next);
    dom.btnSfx.setAttribute('aria-pressed', String(next));
    dom.btnSfx.setAttribute('aria-label', next ? '効果音オン' : '効果音オフ');
    dom.btnSfx.querySelector('.audio-glyph').textContent = next ? '🔊' : '🔇';
    if (next) sfx.click();
  });

  // Chapter group switcher (第1章 / 第2章)
  dom.chapterGroupBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const groupId = btn.dataset.group;
      if (!groupId || groupId === state.activeGroup) return;
      sfx.click();
      state.activeGroup = groupId;
      const group = CHAPTERS.find((g) => g.id === groupId);
      const firstUnsolved = group?.puzzleIds.find((id) => !state.solvedPuzzles.has(id));
      const targetId = firstUnsolved || group?.puzzleIds[0] || 'p1';
      enterPuzzle(targetId, { showStory: true, showBanner: true });
    });
  });

  // Story buttons
  dom.btnStoryNext.addEventListener('click', () => {
    sfx.click();
    state.storyIndex += 1;
    renderStoryLine();
  });

  dom.btnStorySkip.addEventListener('click', () => {
    sfx.click();
    if (state.storyOnFinish) state.storyOnFinish();
  });

  // Puzzle Intro Banner -> Desk
  dom.btnStartPuzzle.addEventListener('click', () => {
    sfx.click();
    openPuzzleDesk();
  });

  // Desk buttons
  dom.btnRereadStory.addEventListener('click', () => {
    sfx.click();
    const p = getCurrentPuzzle();
    if (!p) return;
    openStory({
      tag: p.number,
      title: p.title,
      lines: p.storyIntro,
      onFinish: () => openPuzzleDesk(),
    });
  });

  dom.hintCoinBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      handleHintClick(Number(btn.dataset.hintIdx));
    });
  });

  dom.btnHintClose.addEventListener('click', () => {
    sfx.click();
    state.activeHintIdx = null;
    dom.hintDrawer.hidden = true;
  });

  dom.btnClearTimeline.addEventListener('click', () => {
    const p = getCurrentPuzzle();
    if (!p) return;
    state.timeline = Array(p.slots).fill(null);
    sfx.cardRemove();
    renderTimeline();
    renderCardHand();
  });

  // Render real illustrated character portraits inside the Verification Theater map
  dom.theaterPortraitChild.innerHTML = PORTRAITS.child;
  dom.theaterPortraitEve.innerHTML = PORTRAITS.eve;
  dom.theaterPortraitSanta.innerHTML = PORTRAITS.santa;

  dom.btnJudge.addEventListener('click', () => {
    startJudgeTheater();
  });

  dom.btnTheaterNext.addEventListener('click', () => {
    theaterNext();
  });

  dom.btnTheaterPrev.addEventListener('click', () => {
    theaterPrev();
  });

  dom.btnTheaterBack.addEventListener('click', () => {
    sfx.click();
    openPuzzleDesk();
  });

  document.addEventListener('keydown', (e) => {
    if (state.view !== 'theater' || dom.resultDialog.open) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      theaterNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      theaterPrev();
    }
  });

  // Result Dialog close action routing
  dom.resultDialog.addEventListener('close', () => {
    const val = dom.resultDialog.returnValue;
    dom.resultDialog.returnValue = '';
    const puzzle = getCurrentPuzzle();
    if (val === 'next' && puzzle) {
      const idx = PUZZLE_ORDER.indexOf(puzzle.id);
      const nextId = PUZZLE_ORDER[idx + 1];
      if (nextId) {
        sfx.click();
        enterPuzzle(nextId, { showStory: true, showBanner: true });
        return;
      }
    }
    // 'retry' or 'desk' or backdrop dismiss -> return to desk preserving player's timeline!
    openPuzzleDesk();
  });

  // Hint confirmation dialog routing
  dom.hintConfirmDialog.addEventListener('close', () => {
    const val = dom.hintConfirmDialog.returnValue;
    dom.hintConfirmDialog.returnValue = '';
    const idx = state.pendingHintIdx;
    state.pendingHintIdx = null;
    if (val === 'confirm' && idx !== null) {
      unlockHint(idx);
    }
  });

  // Fallback light-dismiss for browsers without closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    [dom.resultDialog, dom.hintConfirmDialog].forEach((dlg) => {
      const outside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let downOutside = false;
      dlg.addEventListener('pointerdown', (e) => {
        downOutside = outside(e);
      });
      dlg.addEventListener('pointerup', (e) => {
        if (downOutside && outside(e)) dlg.close();
      });
    });
  }
}

initSnowfall();
bindEvents();
openPrologue();
