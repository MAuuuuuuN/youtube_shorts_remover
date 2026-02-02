(function() {
  'use strict';

  // 非表示にしたい要素のセレクタ
  const selectorsToHide = [
    // title="ショート" を持つ要素
    '[title="ショート"]',
    'a[title="ショート"]',
    // ytd-rich-shelf-renderer
    'ytd-rich-shelf-renderer',
    // その他のショート関連要素
    'ytd-reel-shelf-renderer',
    'ytd-shorts-shelf-renderer'
  ];

  // 要素を非表示にする関数
  function hideElements() {
    selectorsToHide.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(element => {
        if (element.style.display !== 'none') {
          element.style.display = 'none';
        }
      });
    });
  }

  // ページ読み込み時に実行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideElements);
  } else {
    hideElements();
  }

  // YouTubeはSPAなので、DOM変更を監視して新しい要素も非表示にする
  const observer = new MutationObserver((mutations) => {
    hideElements();
  });

  // body要素が存在する場合に監視を開始
  function startObserver() {
    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
      // 初回実行
      hideElements();
    } else {
      setTimeout(startObserver, 10);
    }
  }

  startObserver();
})();
