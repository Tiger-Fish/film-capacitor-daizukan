/**
 * フィルムコンデンサ大図鑑 - ナビゲーション制御
 * ・パンくずリスト自動生成
 * ・目次（TOC）自動生成
 * ・サイドバーのアクティブ状態管理
 * ・ハンバーガーメニュー（モバイル）
 * ・スクロールによるヘッダー表示制御
 */

'use strict';

/* ============================================================
   パスからカテゴリ・ページ名を解決するマップ
   ============================================================ */
const PATH_META = {
  '01_basics':         { label: '基礎知識',           icon: '📖' },
  '02_film_types':     { label: 'フィルム材料',       icon: '🧪' },
  '03_manufacturing':  { label: '製造工程',           icon: '🏭' },
  '04_types':          { label: '種類・用途別',       icon: '🗂️' },
  '05_circuits':       { label: '回路・接続',         icon: '⚡' },
  '06_applications':   { label: '用途・アプリケーション', icon: '🚗' },
  '07_manufacturers':  { label: 'メーカー',           icon: '🏢' },
  '08_standards':      { label: '規格・標準',         icon: '📋' },
  '09_selection':      { label: '選定・設計ガイド',   icon: '🔍' },
  '10_reference':      { label: 'リファレンス',       icon: '📚' },
};

const FILE_LABELS = {
  // 01
  'what_is_film_capacitor': 'フィルムコンデンサとは',
  'history':                'フィルムコンデンサの歴史',
  'comparison_with_others': '他のコンデンサとの比較',
  // 02
  'pp_film':        'ポリプロピレン（PP）フィルム',
  'pet_film':       'ポリエチレンテレフタレート（PET）フィルム',
  'pps_film':       'ポリフェニレンサルファイド（PPS）フィルム',
  'pen_film':       'ポリエチレンナフタレート（PEN）フィルム',
  'film_thickness': 'フィルム厚みと特性の関係',
  // 03
  'overview':           '製造工程全体像',
  'deposition':         '蒸着（メタライゼーション）工程',
  'deposition_pattern': '蒸着パターン（ヘビーエッジ・セグメント）',
  'slitting':           'スリット工程',
  'winding':            '巻取り工程（巻回型）',
  'stacking':           '積層工程（積層型）',
  'metallikon':         'メタリコン（端面電極形成）',
  'resin_filling':      '樹脂充填・封止工程',
  'vacuum_drying':      '真空乾燥工程',
  'impregnation':       '含浸処理工程',
  'inspection':         '検査工程',
  'packaging':          '梱包・出荷工程',
  // 04
  'electronic_general': '電子機器用（一般）',
  'hv_power_factor':    '高圧力率改善用コンデンサ',
  'lv_power_factor':    '低圧力率改善用コンデンサ',
  'grounding_capacitor':'接地コンデンサ',
  'surge_absorption':   'サージ吸収用コンデンサ',
  'commutation':        '転流コンデンサ',
  'water_cooled':       '水冷式コンデンサ',
  // 05
  'motor_running':       'モーターランニング用',
  'filter':              'フィルタ用',
  'snubber':             'スナバコンデンサ',
  'surge':               'サージ吸収回路',
  'dc_link':             'DCリンクコンデンサ',
  'star_delta':          'スター結線とデルタ結線',
  'capacity_selection':  'コンデンサ容量選定基準',
  // 06
  'automotive':      '自動車（EV・HV）向け用途',
  'air_conditioner': 'エアコン向け用途',
  'rice_cooker':     '炊飯器向け用途',
  'shinkansen':      '新幹線・鉄道向け用途',
  'ups':             '無停電電源装置（UPS）向け用途',
  'pcs':             'パワーコンディショナー（PCS）向け用途',
  'dc_transmission': '直流送電（HVDC）向け用途',
  'industrial':      '産業機器向け用途',
  // 07
  'panasonic':        'パナソニック',
  'nichicon':         'ニチコン',
  'nippon_chemi_con': '日本ケミコン',
  'rubicon':          'ルビコン',
  'taitsuu':          'タイツウ',
  'aictic':           'エーアイシーテック',
  'shizuki':          '指月電機製作所',
  'murata':           '村田製作所',
  'matsuo':           '松尾電機',
  'soshin':           '双信電機',
  'farah':            '法拉電子（Farad）',
  'kemet':            'KEMET（YAGEO傘下）',
  'vishay':           'Vishay',
  'nissay':           '日精電機',
  'nisshin':          '日新電機',
  // 08
  'jis':      'JIS規格',
  'iec':      'IEC規格',
  'ul':       'UL規格',
  'aec_q200': 'AEC-Q200（車載）',
  // 09
  'guide':           '選定ガイド（インタラクティブ）',
  'parameter_table': 'パラメータ早見表',
  // 10
  'glossary':     '用語集（グロッサリー）',
  'formula':      '計算式集',
  'bibliography': '参考文献・出典',
};


/* ============================================================
   パンくずリスト自動生成
   ============================================================ */
function buildBreadcrumb() {
  const container = document.getElementById('breadcrumb');
  if (!container) return;

  const parts = location.pathname.replace(/\/+$/, '').split('/');
  // index.html か pages 配下かを判定
  const pageIdx = parts.indexOf('pages');

  const items = [{ label: 'ホーム', href: getRootPath() + 'index.html' }];

  if (pageIdx >= 0 && pageIdx + 1 < parts.length) {
    const catDir  = parts[pageIdx + 1];
    const catMeta = PATH_META[catDir];
    if (catMeta) {
      items.push({
        label: catMeta.label,
        href:  getRootPath() + 'index.html#' + catDir
      });
    }

    if (pageIdx + 2 < parts.length) {
      const file  = parts[pageIdx + 2].replace('.html', '');
      const label = FILE_LABELS[file] || file;
      items.push({ label, href: null });
    }
  }

  const html = items.map((item, i) => {
    if (i === items.length - 1 || !item.href) {
      return `<span class="current">${esc(item.label)}</span>`;
    }
    return `<a href="${esc(item.href)}">${esc(item.label)}</a><span class="sep">/</span>`;
  }).join('');

  container.innerHTML = html;
}


/* ============================================================
   目次（TOC）自動生成
   ============================================================ */
function buildTOC() {
  const tocContainer = document.getElementById('toc-auto');
  if (!tocContainer) return;

  const contentBody = document.querySelector('.content-body');
  if (!contentBody) return;

  const headings = contentBody.querySelectorAll('h2, h3');
  if (headings.length < 2) {
    tocContainer.style.display = 'none';
    return;
  }

  // アンカーIDを付与
  headings.forEach((h, i) => {
    if (!h.id) {
      h.id = 'heading-' + i;
    }
  });

  let html = '<nav class="toc" aria-label="目次">';
  html += '<div class="toc-title">目次</div>';
  html += '<ol>';

  let inH3List = false;

  headings.forEach(h => {
    const level = parseInt(h.tagName[1]);
    const href  = '#' + h.id;
    const text  = h.textContent.trim();

    if (level === 2) {
      if (inH3List) {
        html += '</ol></li>';
        inH3List = false;
      }
      html += `<li><a href="${esc(href)}">${esc(text)}</a>`;
      inH3List = false;
    } else if (level === 3) {
      if (!inH3List) {
        html += '<ol>';
        inH3List = true;
      }
      html += `<li><a href="${esc(href)}">${esc(text)}</a></li>`;
    }
  });

  if (inH3List) html += '</ol>';
  html += '</li></ol></nav>';

  tocContainer.innerHTML = html;
}


/* ============================================================
   サイドバーのアクティブリンク管理
   ============================================================ */
function setActiveSidebarItem() {
  const currentPath = location.pathname;
  const links = document.querySelectorAll('.sidebar-item');

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    // href の末尾部分が現在のパスに含まれるか
    const linkFile = href.split('/').pop();
    if (currentPath.endsWith(linkFile) || currentPath.endsWith(href)) {
      link.classList.add('active');
      // 親要素を展開（アコーディオン対応）
      const parent = link.closest('.sidebar-group');
      if (parent) parent.classList.add('open');
    }
  });
}


/* ============================================================
   ハンバーガーメニュー（モバイル）
   ============================================================ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const sidebar   = document.querySelector('.sidebar');
  const overlay   = document.getElementById('sidebar-overlay');

  if (!hamburger || !sidebar) return;

  function openSidebar() {
    sidebar.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    if (overlay) overlay.style.display = 'block';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.style.display = 'none';
  }

  hamburger.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) closeSidebar();
    else openSidebar();
  });

  if (overlay) overlay.addEventListener('click', closeSidebar);

  // ESCキーで閉じる
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSidebar();
  });

  // リサイズで PC 幅になったら閉じる
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeSidebar();
  });
}


/* ============================================================
   スクロール連動：ヘッダーのシャドウ
   ============================================================ */
function initScrollHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 16) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}


/* ============================================================
   スムーズスクロール（アンカーリンク）
   ============================================================ */
function initSmoothScroll() {
  const HEADER_OFFSET = 80; // fixed header の高さ + 余白

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href').slice(1);
      const target   = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}


/* ============================================================
   読了プログレスバー
   ============================================================ */
function initProgressBar() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
    bar.style.width = pct + '%';
  });
}


/* ============================================================
   セクション折りたたみ（.section-toggle 要素）
   ============================================================ */
function initSectionToggle() {
  document.querySelectorAll('.section-toggle').forEach(toggle => {
    const targetId = toggle.dataset.target;
    const target   = targetId ? document.getElementById(targetId) : toggle.nextElementSibling;

    if (!target) return;

    toggle.addEventListener('click', () => {
      const isCollapsed = toggle.classList.toggle('collapsed');
      target.style.display = isCollapsed ? 'none' : '';
    });
  });
}


/* ============================================================
   スクロールスパイ（目次の現在位置ハイライト）
   ============================================================ */
function initScrollSpy() {
  const toc = document.querySelector('.toc');
  if (!toc) return;

  const headings = Array.from(document.querySelectorAll('.content-body h2, .content-body h3'));
  if (!headings.length) return;

  const tocLinks = toc.querySelectorAll('a');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tocLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + entry.target.id
            );
          });
        }
      });
    },
    { rootMargin: '-20% 0px -70% 0px' }
  );

  headings.forEach(h => observer.observe(h));
}


/* ============================================================
   ユーティリティ
   ============================================================ */
function getRootPath() {
  const depth = location.pathname.split('/').filter(Boolean).length;
  if (depth <= 1) return '';
  return '../'.repeat(depth - 1);
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


/* ============================================================
   初期化
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  buildBreadcrumb();
  buildTOC();
  setActiveSidebarItem();
  initHamburger();
  initScrollHeader();
  initSmoothScroll();
  initProgressBar();
  initSectionToggle();
  initScrollSpy();
});
