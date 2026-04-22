/**
 * マルコ: 半円キャラクターの案内ロジック
 * - セクション入域時にセリフを切り替え
 * - クリックで目線・セリフが変化、連打で困り顔
 * - カーソル/タッチ位置を追って瞳が動く
 */

const marco = document.querySelector('.marco');
if (marco) {
  initMarco(marco);
}

function initMarco(root) {
  const body = root.querySelector('.marco-body');
  const bubble = root.querySelector('.marco-bubble');
  const message = root.querySelector('.marco-message');
  const closeBtn = root.querySelector('.marco-close');
  const pupils = root.querySelector('.marco-pupils');

  if (!body || !bubble || !message || !pupils) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // セクション ID ごとのセリフ
  const sectionLines = {
    home: [
      'ようこそ、神山まるごと高専の紹介ページへ！',
      '案内役のマルコだよ。気になるところをのぞいてみて！',
    ],
    news: [
      '最新のお知らせをチェック！オープンキャンパスもあるよ。',
      'ニュースはこのあたりから更新されていくよ〜。',
    ],
    philosophy: [
      'テクノロジー × デザイン × 起業家精神。これが3本柱！',
      'どれも単独じゃなくて、ぜんぶ同時に学べるのが特徴だよ。',
    ],
    curriculum: [
      '5年かけて、学ぶ → つくる → 実装する、を繰り返すよ。',
      '学年ごとにテーマが変わるの、わくわくするよね。',
    ],
    campus: [
      '神山町は、自然もテクノロジーも濃いおもしろい町だよ！',
      '寮生活で、学びも暮らしも仲間と共有できるよ。',
    ],
    admission: [
      '入試情報はここ。気になる人は早めにチェック！',
      '書類・面接・課題の3ステップが基本だよ。',
    ],
    contact: [
      'お問い合わせはここから！一緒に未来つくろう。',
      '住所や連絡先はページ下のほうにあるよ〜。',
    ],
  };

  // クリック時のランダムな豆知識
  const funFacts = [
    '豆知識: 神山町は徳島県の山あいにある、芸術と起業で有名な町だよ。',
    '豆知識: このページはビルドレスで作られた静的サイトなんだ。',
    '豆知識: 神山まるごと高専は2023年に開校した私立高専だよ。',
    '豆知識: マルコの「マル」は「まるごと」の「まる」だよ。よろしくね！',
    '豆知識: 目を動かすとき、マウスやタッチの位置を追いかけるようにしてみたよ。',
  ];

  const dizzyLines = [
    'おーい、ちょっとクラクラしてきたよ…！',
    'そんなに押さないで〜！',
  ];

  // --- 吹き出し制御 -------------------------------------------------
  let currentLineKey = null;
  let clickBurst = 0;
  let clickResetTimer = null;
  let autoHideTimer = null;

  function showBubble(text, { hint, autoHide = 6000 } = {}) {
    message.textContent = text;
    const hintEl = bubble.querySelector('.marco-bubble-hint');
    if (hintEl) {
      hintEl.textContent = hint || '';
      hintEl.style.display = hint ? 'block' : 'none';
    }
    root.dataset.bubble = 'visible';
    bubble.setAttribute('aria-hidden', 'false');
    if (autoHideTimer) {
      clearTimeout(autoHideTimer);
      autoHideTimer = null;
    }
    if (autoHide) {
      autoHideTimer = setTimeout(hideBubble, autoHide);
    }
  }

  function hideBubble() {
    root.dataset.bubble = 'hidden';
    bubble.setAttribute('aria-hidden', 'true');
  }

  function pickLineForSection(key) {
    const lines = sectionLines[key];
    if (!lines || lines.length === 0) {
      return null;
    }
    return lines[Math.floor(Math.random() * lines.length)];
  }

  function setSectionLine(key) {
    if (key === currentLineKey) {
      return;
    }
    currentLineKey = key;
    const line = pickLineForSection(key);
    if (line) {
      showBubble(line, { hint: 'クリックでおしゃべり' });
      triggerHop();
    }
  }

  function triggerHop() {
    if (prefersReducedMotion) {
      return;
    }
    if (root.dataset.state === 'dizzy') {
      return;
    }
    root.dataset.state = 'hopping';
    setTimeout(() => {
      if (root.dataset.state === 'hopping') {
        root.dataset.state = 'idle';
      }
    }, 600);
  }

  // --- クリック反応 -------------------------------------------------
  body.addEventListener('click', () => {
    clickBurst += 1;
    if (clickResetTimer) {
      clearTimeout(clickResetTimer);
    }
    clickResetTimer = setTimeout(() => {
      clickBurst = 0;
    }, 1800);

    if (clickBurst >= 4) {
      root.dataset.state = 'dizzy';
      const line = dizzyLines[Math.floor(Math.random() * dizzyLines.length)];
      showBubble(line, { hint: 'ちょっと休憩…' });
      setTimeout(() => {
        if (root.dataset.state === 'dizzy') {
          root.dataset.state = 'idle';
        }
      }, 900);
      clickBurst = 0;
      return;
    }

    const fact = funFacts[Math.floor(Math.random() * funFacts.length)];
    showBubble(fact, { hint: 'もう一回クリックで別の話題' });
    triggerHop();
  });

  // キーボード対応（Enter/Space）
  body.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      body.click();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      hideBubble();
    });
  }

  // --- 瞳の追従 -----------------------------------------------------
  function movePupils(clientX, clientY) {
    const rect = body.getBoundingClientRect();
    const faceCx = rect.left + rect.width / 2;
    const faceCy = rect.top + rect.height * 0.55;
    const dx = clientX - faceCx;
    const dy = clientY - faceCy;
    const distance = Math.hypot(dx, dy) || 1;
    const maxOffset = 3.2; // SVG 座標単位
    const nx = (dx / distance) * maxOffset;
    const ny = (dy / distance) * maxOffset * 0.8;
    pupils.setAttribute('transform', `translate(${nx.toFixed(2)} ${ny.toFixed(2)})`);
  }

  if (!prefersReducedMotion) {
    window.addEventListener(
      'pointermove',
      (event) => {
        movePupils(event.clientX, event.clientY);
      },
      { passive: true }
    );
  }

  // --- セクション監視 ------------------------------------------------
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        // 画面中央に最も近いセクションを採用
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setSectionLine(id);
        }
      },
      {
        threshold: [0.3, 0.6],
        rootMargin: '-20% 0px -35% 0px',
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // 初期セリフ
  setTimeout(() => {
    if (!currentLineKey) {
      setSectionLine('home');
    }
  }, 600);
}
