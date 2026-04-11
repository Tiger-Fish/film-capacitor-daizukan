/**
 * フィルムコンデンサ大図鑑 - 全文検索エンジン
 * 全ページのメタデータ・コンテンツインデックスを保持し、
 * インクリメンタル検索を提供する。
 */

'use strict';

/* ============================================================
   ページインデックス（実在するページのみ登録）
   ============================================================ */
const SEARCH_INDEX = [
  // 01 基礎知識
  {
    title: 'フィルムコンデンサとは',
    path: 'pages/01_basics/what_is_film_capacitor.html',
    category: '基礎知識',
    tags: ['概要', '構造', '原理', 'コンデンサ', 'キャパシタ', '誘電体'],
    excerpt: 'フィルムコンデンサの基本的な構造・動作原理・特徴を解説。誘電体にプラスチックフィルムを用いたコンデンサで、自己回復性・低損失・高絶縁などの特長を持つ。'
  },
  {
    title: 'フィルムコンデンサの歴史',
    path: 'pages/01_basics/history.html',
    category: '基礎知識',
    tags: ['歴史', '発展', 'PET', 'PP', 'メタライズド'],
    excerpt: '1940年代の紙コンデンサから始まり、1950年代のPETフィルム導入、1970年代のメタライズド技術、現代の車載・パワエレ用途まで、フィルムコンデンサの技術的変遷を追う。'
  },
  {
    title: '他のコンデンサとの比較',
    path: 'pages/01_basics/comparison_with_others.html',
    category: '基礎知識',
    tags: ['比較', '電解コンデンサ', 'セラミックコンデンサ', 'タンタル', 'MLCC', 'ESR', '寿命'],
    excerpt: '電解コンデンサ・MLCCセラミック・タンタルコンデンサとの特性比較。容量範囲・耐電圧・ESR・温度特性・自己回復性・寿命の観点で比較表付きで解説。'
  },

  // 02 フィルム材料
  {
    title: 'ポリプロピレン（PP）フィルム',
    path: 'pages/02_film_types/pp_film.html',
    category: 'フィルム材料',
    tags: ['PP', 'ポリプロピレン', '低損失', '耐高周波', 'パワエレ', '誘電率', 'MKP'],
    excerpt: 'ポリプロピレン（PP）フィルムの誘電特性・温度係数・用途を詳解。低誘電損失（tanδ<0.0002）・優れた高周波特性により、スナバ・DCリンク・インバータに多用される。'
  },
  {
    title: 'ポリエチレンテレフタレート（PET）フィルム',
    path: 'pages/02_film_types/pet_film.html',
    category: 'フィルム材料',
    tags: ['PET', 'ポリエステル', 'Mylar', '汎用', '耐湿性', 'MKT'],
    excerpt: 'PET（ポリエステル）フィルムの特性解説。高誘電率（ε≈3.3）・耐湿性・コスト優位により汎用電子機器に広く採用。'
  },
  {
    title: 'ポリフェニレンサルファイド（PPS）フィルム',
    path: 'pages/02_film_types/pps_film.html',
    category: 'フィルム材料',
    tags: ['PPS', 'ポリフェニレンサルファイド', '耐熱', '車載', 'AEC-Q200', '150°C'],
    excerpt: 'PPSフィルムの耐熱特性（連続使用温度105〜150℃）と車載向け用途を解説。高温環境での容量安定性に優れ、AEC-Q200グレードの車載コンデンサに採用。'
  },
  {
    title: 'ポリエチレンナフタレート（PEN）フィルム',
    path: 'pages/02_film_types/pen_film.html',
    category: 'フィルム材料',
    tags: ['PEN', 'ポリエチレンナフタレート', '高耐熱', '薄膜化'],
    excerpt: 'PENフィルムはPETを上回る耐熱性とバリア性を持つ次世代フィルム材料。耐熱温度・誘電率・機械強度などPET・PPとの比較解説。'
  },
  {
    title: 'フィルム厚みと特性の関係',
    path: 'pages/02_film_types/film_thickness.html',
    category: 'フィルム材料',
    tags: ['フィルム厚み', '耐電圧', '容量', '小型化', '薄膜化'],
    excerpt: 'フィルム厚みが耐電圧・容量密度・自己回復性に与える影響を解説。1〜15μmの厚み範囲別特性データと、薄膜化技術の限界・課題も掲載。'
  },

  // 03 製造工程
  {
    title: '製造工程全体像',
    path: 'pages/03_manufacturing/overview.html',
    category: '製造工程',
    tags: ['製造', '工程', '蒸着', '巻取り', 'メタリコン', '検査'],
    excerpt: 'フィルムコンデンサの製造工程を蒸着→スリット→巻取り/積層→メタリコン→樹脂封止→検査の流れで概説。'
  },
  {
    title: '蒸着（メタライゼーション）工程',
    path: 'pages/03_manufacturing/deposition.html',
    category: '製造工程',
    tags: ['蒸着', 'メタライゼーション', 'アルミニウム', '亜鉛', '蒸着膜', '電極'],
    excerpt: '真空蒸着でフィルム表面に金属薄膜（Al・Zn）を形成するメタライゼーション工程の詳細。膜厚・蒸着材料・マージン形成の技術を解説。'
  },
  {
    title: '蒸着パターン（ヘビーエッジ・セグメント）',
    path: 'pages/03_manufacturing/deposition_pattern.html',
    category: '製造工程',
    tags: ['ヘビーエッジ', 'セグメント', '蒸着パターン', '自己回復', 'セーフティマージン'],
    excerpt: 'ヘビーエッジパターンによる電流集中抑制と、セグメント構造による自己回復性向上の仕組みを図解。'
  },
  {
    title: 'スリット工程',
    path: 'pages/03_manufacturing/slitting.html',
    category: '製造工程',
    tags: ['スリット', 'スリッター', '幅精度', '裁断'],
    excerpt: 'マザーロールから製品幅に裁断するスリット工程の精度要求と管理ポイント。'
  },
  {
    title: '巻取り工程（巻回型）',
    path: 'pages/03_manufacturing/winding.html',
    category: '製造工程',
    tags: ['巻取り', '巻回型', 'ワインディング', '芯なし', 'フラット'],
    excerpt: '2枚の金属化フィルムを重ねて巻き取る巻回型コンデンサの製造工程。芯なし巻回・フラット化プレス・テンション管理などの技術的要点を解説。'
  },
  {
    title: '積層工程（積層型）',
    path: 'pages/03_manufacturing/stacking.html',
    category: '製造工程',
    tags: ['積層型', 'スタック型', '積層', 'チップ型', 'SMD'],
    excerpt: 'フィルムを短冊状に切断して積み重ねる積層型（スタック型）の製造工程。巻回型との構造・特性・用途の違いを解説。'
  },
  {
    title: 'メタリコン（端面電極形成）',
    path: 'pages/03_manufacturing/metallikon.html',
    category: '製造工程',
    tags: ['メタリコン', '端面電極', '溶射', '亜鉛', '接触抵抗'],
    excerpt: '亜鉛溶射（メタリコン）によるコンデンサ端面への電極形成技術を解説。接触抵抗・密着性・リード線溶接への影響など、信頼性に直結するキープロセス。'
  },
  {
    title: '樹脂充填・封止工程',
    path: 'pages/03_manufacturing/resin_filling.html',
    category: '製造工程',
    tags: ['樹脂封止', 'エポキシ', 'ポッティング', '耐湿性', '耐候性'],
    excerpt: 'エポキシ樹脂等による素子封止工程と、封止材料が耐湿性・耐熱性・絶縁性に与える影響。'
  },
  {
    title: '真空乾燥工程',
    path: 'pages/03_manufacturing/vacuum_drying.html',
    category: '製造工程',
    tags: ['真空乾燥', '脱湿', '吸湿', '信頼性'],
    excerpt: '巻取り後の素子から水分を除去する真空乾燥工程の目的・条件・効果を解説。'
  },
  {
    title: '含浸処理工程',
    path: 'pages/03_manufacturing/impregnation.html',
    category: '製造工程',
    tags: ['含浸', 'オイル', '乾式', '湿式', '耐電圧向上'],
    excerpt: '絶縁油等を素子に含浸させる処理の目的（耐電圧向上・コロナ放電抑制）と、乾式・湿式の違いを解説。'
  },
  {
    title: '検査工程',
    path: 'pages/03_manufacturing/inspection.html',
    category: '製造工程',
    tags: ['検査', '全数検査', '抜取検査', '容量測定', '耐電圧試験', 'LCR'],
    excerpt: '製造ラインでの全数検査（容量・tanδ・絶縁抵抗・耐電圧）と出荷抜取検査の方法・基準を解説。'
  },
  {
    title: '梱包・出荷工程',
    path: 'pages/03_manufacturing/packaging.html',
    category: '製造工程',
    tags: ['梱包', 'テーピング', 'バルク', '出荷', 'トレーサビリティ'],
    excerpt: 'バルク・テープ＆リール・トレイ梱包の種類と選定基準。テーピングコンデンサのJIS/EIA規格、静電気対策を解説。'
  },

  // 04 種類・用途別
  {
    title: 'コンデンサ種類概要',
    path: 'pages/04_types/overview.html',
    category: '種類・用途別',
    tags: ['種類', '分類', '巻回型', '積層型', 'SMD', '電力用', '安全'],
    excerpt: 'フィルムコンデンサの種類・分類を構造別・用途別に概観。巻回型・積層型・SMD・安全コンデンサ・電力用の各カテゴリを紹介。'
  },
  {
    title: '巻回型フィルムコンデンサ',
    path: 'pages/04_types/wound_type.html',
    category: '種類・用途別',
    tags: ['巻回型', 'リード品', 'ラジアル', 'アキシャル', '汎用'],
    excerpt: '最も一般的な巻回型（ラジアル・アキシャルリード）フィルムコンデンサの構造・特性・選定方法を解説。'
  },
  {
    title: '積層型フィルムコンデンサ',
    path: 'pages/04_types/stacked_type.html',
    category: '種類・用途別',
    tags: ['積層型', 'スタック型', '低ESL', 'チップ', 'パワエレ'],
    excerpt: '積層（スタック）構造による低ESL・高周波特性を活かしたフィルムコンデンサ。パワーエレクトロニクス・高周波回路向け。'
  },
  {
    title: 'SMD（表面実装）フィルムコンデンサ',
    path: 'pages/04_types/smd_type.html',
    category: '種類・用途別',
    tags: ['SMD', '表面実装', 'チップ', '車載', 'AEC-Q200', 'PPS'],
    excerpt: '表面実装対応フィルムコンデンサの特徴・実装上の注意・リフロー耐性。PPS（150℃対応）を中心とした車載SMD品を解説。'
  },
  {
    title: '安全コンデンサ（X/Yクラス）',
    path: 'pages/04_types/safety_type.html',
    category: '種類・用途別',
    tags: ['安全コンデンサ', 'Xコンデンサ', 'Yコンデンサ', 'X1', 'X2', 'Y1', 'Y2', 'EMIフィルタ'],
    excerpt: '電源ラインのEMIフィルタに用いるX/Y安全コンデンサ（X1/X2/Y1/Y2クラス）の規格・選定・回路接続方法を解説。'
  },
  {
    title: '電力用フィルムコンデンサ',
    path: 'pages/04_types/power_type.html',
    category: '種類・用途別',
    tags: ['電力用', 'DCリンク', 'インバータ', '大容量', '高電圧', 'バスバー'],
    excerpt: 'インバータDCバスリンク・電力変換用の大容量・高電圧フィルムコンデンサ。アルミケース・バスバー端子・低ESL設計を解説。'
  },
  {
    title: '特殊用途フィルムコンデンサ',
    path: 'pages/04_types/special_type.html',
    category: '種類・用途別',
    tags: ['特殊', 'パルス', 'PTFE', '耐放射線', '宇宙', 'MIL規格'],
    excerpt: 'パルス放電・宇宙・医療・高温（200°C）など特殊用途フィルムコンデンサ。PTFE（テフロン）・MIL-PRF-19978対応品を解説。'
  },

  // 05 回路・接続
  {
    title: '回路・接続 概要',
    path: 'pages/05_circuits/overview.html',
    category: '回路・接続',
    tags: ['回路', '接続', 'EMIフィルタ', 'スナバ', '共振', '等価回路'],
    excerpt: 'フィルムコンデンサの回路応用を概観。フィルタ・スナバ・共振・結合・力率改善など主要回路での役割と選定ポイントを整理。'
  },
  {
    title: '等価回路と特性',
    path: 'pages/05_circuits/equivalent_circuit.html',
    category: '回路・接続',
    tags: ['等価回路', 'ESR', 'ESL', 'tanδ', 'インピーダンス', '共振'],
    excerpt: 'コンデンサの直列RLC等価回路、ESR・ESL・自己共振周波数（SRF）の意味と測定法。高周波でのインピーダンス特性グラフ付き解説。'
  },
  {
    title: 'フィルタ用フィルムコンデンサ',
    path: 'pages/05_circuits/filter.html',
    category: '回路・接続',
    tags: ['フィルタ', 'EMIフィルタ', 'Xコンデンサ', 'Yコンデンサ', 'ノイズ', 'CISPR'],
    excerpt: 'EMIフィルタ回路におけるXコンデンサ・Yコンデンサの役割・規格・選定方法。ライン間・ライン-アース間のフィルタ設計基礎と法規制対応。'
  },
  {
    title: 'スナバコンデンサ',
    path: 'pages/05_circuits/snubber.html',
    category: '回路・接続',
    tags: ['スナバ', 'スイッチング', 'IGBTサージ', 'dv/dt', 'ターンオフ', 'ESL'],
    excerpt: 'パワー半導体（IGBT・MOSFET）のスイッチングサージを吸収するスナバ回路の設計。RC・RCD・Cスナバの種類、コンデンサへの要求特性（低ESL・低ESR）を解説。'
  },
  {
    title: '共振回路用フィルムコンデンサ',
    path: 'pages/05_circuits/resonance.html',
    category: '回路・接続',
    tags: ['共振回路', 'LC共振', 'IH', '誘導加熱', 'LLC', 'Q値'],
    excerpt: 'LC共振回路（誘導加熱・LLC コンバータ・無線充電）に使うフィルムコンデンサ。Q値・低ESR・周波数安定性の重要性と選定基準を解説。'
  },
  {
    title: '力率改善（PFC）回路',
    path: 'pages/05_circuits/power_factor.html',
    category: '回路・接続',
    tags: ['力率改善', 'PFC', '進相コンデンサ', '無効電力', '電力系統'],
    excerpt: '力率改善（PFC）回路に用いるフィルムコンデンサの選定。アクティブPFC・進相コンデンサバンクの設計と、高調波環境での注意点。'
  },
  {
    title: '結合・デカップリング用途',
    path: 'pages/05_circuits/coupling.html',
    category: '回路・接続',
    tags: ['結合', 'デカップリング', 'バイパス', 'DC除去', 'オーディオ'],
    excerpt: 'AC結合・DC除去・バイパス（デカップリング）用途でのフィルムコンデンサ。誘電吸収（DA）の低さがオーディオ・精密回路で有利な理由を解説。'
  },

  // 06 用途・アプリケーション
  {
    title: '用途・アプリケーション 概要',
    path: 'pages/06_applications/overview.html',
    category: '用途・アプリケーション',
    tags: ['用途', '応用', 'EV', '再生可能エネルギー', '産業', '医療', 'オーディオ'],
    excerpt: 'フィルムコンデンサの主要応用分野を概観。EV/HEV・太陽光・産業機器・医療・オーディオなど分野別の要求特性と代表製品を紹介。'
  },
  {
    title: 'EV・HEVインバータ用途',
    path: 'pages/06_applications/ev_inverter.html',
    category: '用途・アプリケーション',
    tags: ['EV', 'HEV', '電動車', '車載', 'インバータ', 'AEC-Q200', 'SiC', 'DCリンク'],
    excerpt: 'EV・HEV向けパワートレインインバータのDCリンクコンデンサ設計。400V/800Vアーキテクチャ、SiC対応、AEC-Q200要件と主要採用製品。'
  },
  {
    title: '太陽光インバータ（PV）用途',
    path: 'pages/06_applications/solar_inverter.html',
    category: '用途・アプリケーション',
    tags: ['太陽光', '太陽光発電', 'PV', 'ソーラー', 'インバータ', 'PCS', '長寿命'],
    excerpt: '太陽光発電パワーコンディショナーのDCリンク・フィルタ用フィルムコンデンサ。屋外環境・長寿命20年設計・IEC 62109対応を解説。'
  },
  {
    title: '風力発電用途',
    path: 'pages/06_applications/wind_power.html',
    category: '用途・アプリケーション',
    tags: ['風力発電', 'ウィンドタービン', '電力変換', 'コンバータ', '大容量'],
    excerpt: '風力発電の電力変換システム（バックツーバックコンバータ）に用いるフィルムコンデンサ。大容量・高電圧・低温環境対応を解説。'
  },
  {
    title: 'オーディオ用途',
    path: 'pages/06_applications/audio.html',
    category: '用途・アプリケーション',
    tags: ['オーディオ', '音響', 'DA', '誘電吸収', 'PP箔', 'ハイエンド', 'Mundorf'],
    excerpt: 'ハイエンドオーディオ回路向けフィルムコンデンサの選定。誘電吸収（DA）・tanδ・PP箔の優位性、Mundorf・WIMA・Vishayの音響グレード品を解説。'
  },
  {
    title: '照明・LED用途',
    path: 'pages/06_applications/lighting.html',
    category: '用途・アプリケーション',
    tags: ['LED', '照明', '電源', 'PFC', 'EMIフィルタ', '長寿命', '電解コンデンサ不要'],
    excerpt: 'LED照明電源のEMIフィルタ・力率改善（PFC）・デカップリング用途。電解コンデンサ不要設計によるLED寿命との整合、X2/Y2品の選定。'
  },
  {
    title: '産業機器用途',
    path: 'pages/06_applications/industrial.html',
    category: '用途・アプリケーション',
    tags: ['産業機器', 'インバータ', 'サーボ', '溶接機', '誘導加熱', 'IH', 'UPS', 'ロボット'],
    excerpt: '工場設備（インバータ・サーボドライブ・溶接機・誘導加熱装置・UPS・産業ロボット）へのフィルムコンデンサ適用。用途別選定チェックリスト付き。'
  },
  {
    title: '医療機器用途',
    path: 'pages/06_applications/medical.html',
    category: '用途・アプリケーション',
    tags: ['医療', 'AED', 'ICD', '除細動', 'MRI', 'X線', '超音波', '植込み型'],
    excerpt: '医療機器（AED除細動器・MRI・X線装置・超音波診断・植込み型デバイス）へのフィルムコンデンサ適用。高信頼性・トレーサビリティ要求を解説。'
  },
  {
    title: '家電モーターランニングコンデンサ',
    path: 'pages/06_applications/motor_running.html',
    category: '用途・アプリケーション',
    tags: ['モーターランニング', '進相コンデンサ', '単相誘導電動機', 'エアコン', '洗濯機', '換気扇', 'IEC 60252'],
    excerpt: 'エアコン・洗濯機・換気扇などの単相誘導電動機に搭載されるランニングコンデンサ。AC定格品の選定・交換・故障モードを解説。'
  },
  {
    title: '鉄道用コンデンサ',
    path: 'pages/06_applications/railway.html',
    category: '用途・アプリケーション',
    tags: ['鉄道', '新幹線', '在来線', 'DCリンク', 'フィルタコンデンサ', 'スナバ', '指月電機', 'JIS E 4031'],
    excerpt: '新幹線・在来線のインバータ主回路・DCフィルタ・スナバに使われるフィルムコンデンサ。電圧クラス・設計寿命・振動規格の違いを解説。'
  },

  // 07 メーカー
  {
    title: 'メーカー一覧・比較',
    path: 'pages/07_manufacturers/overview.html',
    category: 'メーカー',
    tags: ['メーカー', '比較', 'ラインナップ', 'グローバル', '市場シェア', '調達'],
    excerpt: '国内外13社の主要フィルムコンデンサメーカー比較。得意分野・製品ラインナップ・認証取得状況・用途別推奨メーカーをマトリクス表で整理。'
  },
  {
    title: 'Vishay',
    path: 'pages/07_manufacturers/vishay.html',
    category: 'メーカー',
    tags: ['Vishay', 'ビシェイ', 'MKP1848', 'MKT368', 'MKP338', 'AEC-Q200', 'DCリンク'],
    excerpt: 'VishayのMKP1848（DCリンク）・MKT368（汎用）・MKP338（X2安全）シリーズ。車載AEC-Q200品、型番デコード方法、主要競合比較。'
  },
  {
    title: 'TDK（EPCOS）',
    path: 'pages/07_manufacturers/tdk.html',
    category: 'メーカー',
    tags: ['TDK', 'EPCOS', 'B32', 'B25', 'B32778', 'MKT', 'MKP', '車載', 'DCリンク'],
    excerpt: 'TDK（旧EPCOS）のB32xxx（MKT/MKP）・B25xxx（電力用）・B32778（車載）シリーズ。ドイツ設計・高温対応105°C〜125°Cラインナップ解説。'
  },
  {
    title: 'KEMET（Yageo傘下）',
    path: 'pages/07_manufacturers/kemet.html',
    category: 'メーカー',
    tags: ['KEMET', 'ケメット', 'Yageo', 'C4A', 'R46', 'PHE450', 'C41', 'AEC-Q200', 'SiC'],
    excerpt: 'KEMETのC4A（SiC DCリンク）・R46（X2安全）・PHE450（PPS SMD）・C41（パルス）シリーズ。Yageo傘下で幅広い認証（AEC/IATF/MIL/ISO13485）を網羅。'
  },
  {
    title: 'Panasonic（パナソニック）',
    path: 'pages/07_manufacturers/panasonic.html',
    category: 'メーカー',
    tags: ['パナソニック', 'Panasonic', 'ECW-F', 'ECHU', 'ECPU', 'ECW-U', 'オーディオ'],
    excerpt: 'パナソニックのECW-F（電解コンデンサ代替PP）・ECHU（PPS SMD）・ECPU（PP SMD）・ECW-U（オーディオ箔）シリーズ。日本製の信頼性と長期供給体制。'
  },
  {
    title: 'Murata（村田製作所）',
    path: 'pages/07_manufacturers/murata.html',
    category: 'メーカー',
    tags: ['村田', 'Murata', 'ECPU', 'PPS', 'SMD', 'AEC-Q200', '車載'],
    excerpt: '村田製作所のECPU PPSフィルムSMDシリーズ（0402〜1210、DC 16〜630V）。MLCC世界最大手によるフィルムコンデンサ戦略とMLCCとの棲み分けを解説。'
  },
  {
    title: 'Cornell Dubilier（CDE）',
    path: 'pages/07_manufacturers/cornell_dubilier.html',
    category: 'メーカー',
    tags: ['Cornell Dubilier', 'CDE', '940C', 'SCD', '975D', 'SiC', '低ESL', 'パルス', '米国'],
    excerpt: 'Cornell Dubilier（CDE）の940C（SiC DCリンク、ESL<10nH）・SCD（超低ESL）・975D（パルス放電）シリーズ。1909年創業の米国専門メーカー。'
  },
  {
    title: 'WIMA',
    path: 'pages/07_manufacturers/wima.html',
    category: 'メーカー',
    tags: ['WIMA', 'ヴィマ', 'MKP10', 'MKS2', 'MKP-X2', 'オーディオ', 'ベルリン'],
    excerpt: 'WIMAのMKP10（高品位PP）・MKS2（PET）・MKP-X2（安全）シリーズ。赤い筐体で有名なドイツのフィルムコンデンサ専業メーカー、オーディオ市場での地位。'
  },
  {
    title: 'Electronicon',
    path: 'pages/07_manufacturers/electronicon.html',
    category: 'メーカー',
    tags: ['Electronicon', 'E62', 'E50', 'E53', 'DCリンク', '誘導加熱', '力率改善', 'ドイツ'],
    excerpt: 'ElectroniconのE62（DC600〜1600V DCリンク）・E50（IH共振、最大500kVar）・E53（PFC）シリーズ。旧東ドイツVEB工場を母体とする大型電力用専門メーカー。'
  },
  {
    title: 'Nichicon（ニチコン）',
    path: 'pages/07_manufacturers/nichicon.html',
    category: 'メーカー',
    tags: ['ニチコン', 'Nichicon', 'ECQ-B', 'ECQ-E', 'ECQ-P', 'X2', 'MKT', 'MKP'],
    excerpt: 'ニチコンのECQ-B（MKT）・ECQ-E/ECQ-U（X2安全）・ECQ-P（MKP高品位）シリーズ。電解コンデンサ市場リーダーとフィルム品の組み合わせ設計を解説。'
  },
  {
    title: 'AVX（Kyocera AVX）',
    path: 'pages/07_manufacturers/avx.html',
    category: 'メーカー',
    tags: ['AVX', 'Kyocera', 'FFB', 'FFBB', 'PTFE', 'MIL', '医療', '高精度'],
    excerpt: 'AVX（京セラグループ）のFFB（医療グレードPP）・FFBB（PP箔超低ESR）・PTFE（200°C、MIL対応）・HC（±0.5%高精度）シリーズ。'
  },
  {
    title: 'Würth Elektronik（ヴュルト）',
    path: 'pages/07_manufacturers/wurth.html',
    category: 'メーカー',
    tags: ['Würth', 'ヴュルト', 'WCAP', 'REDEXPERT', '無料サンプル', 'MKP', 'X2'],
    excerpt: 'Würth ElektronikのWCAP-FTXX（MKP）・WCAP-FTYY（Y2）・WCAP-FTX2（X2）シリーズ。REDEXPERTシミュレーションツールと無料サンプルで設計をサポート。'
  },
  {
    title: 'EPCOS（TDK）',
    path: 'pages/07_manufacturers/epcos.html',
    category: 'メーカー',
    tags: ['EPCOS', 'TDK', 'B32921', 'B32922', '型番', '歴史', 'シーメンス', 'ECPA'],
    excerpt: 'EPCOSブランドの歴史（1969年シーメンス松下JV → 2009年TDK買収）とB32xxx型番デコード方法。TDK Electronics移行後の現在の製品体系を解説。'
  },
  {
    title: 'Mundorf（ムンドルフ）',
    path: 'pages/07_manufacturers/mundorf.html',
    category: 'メーカー',
    tags: ['Mundorf', 'ムンドルフ', 'Supreme', 'MCap', 'Silver', 'Gold', 'オーディオ', 'ケルン'],
    excerpt: 'MundorfのSupreme（銀・金電極PP箔）・MCap（メタライズドPP）シリーズ。1985年ケルン創業のハイエンドオーディオ専門メーカーの製品哲学を解説。'
  },
  {
    title: 'JB Capacitor',
    path: 'pages/07_manufacturers/jb_capacitor.html',
    category: 'メーカー',
    tags: ['JB Capacitor', 'JBコンデンサ', '中国', 'コスト', 'JFB', 'JFO', 'JFX'],
    excerpt: 'JB Capacitorの低コスト品（JFB/MKT、JFO/MKP、JFX/X2）の特徴。民生用途での活用と、車載・医療では採用不可な理由、中国メーカー市場概観。'
  },
  {
    title: 'メーカー比較マトリクス',
    path: 'pages/07_manufacturers/comparison.html',
    category: 'メーカー',
    tags: ['比較', 'マトリクス', 'AEC-Q200', 'VDE', 'PSE', 'セカンドソース', '選定'],
    excerpt: '13社の認証取得状況・製品ポートフォリオ・用途適性を一括比較。アプリケーション別推奨メーカー、セカンドソース戦略、選定10項目チェックリスト。'
  },

  // 08 規格
  {
    title: '規格概要',
    path: 'pages/08_standards/overview.html',
    category: '規格・標準',
    tags: ['規格', 'IEC', 'AEC-Q200', 'VDE', 'RoHS', 'REACH', 'IATF', '安全規格'],
    excerpt: 'フィルムコンデンサに関わる規格の全体像。IEC 60384・安全認証（VDE/UL/PSE）・車載AEC-Q200・環境規制（RoHS/REACH）を4カテゴリで体系整理。'
  },
  {
    title: 'IEC 60384',
    path: 'pages/08_standards/iec60384.html',
    category: '規格・標準',
    tags: ['IEC 60384', 'IEC 60384-11', 'IEC 60384-13', 'IEC 60384-14', '品質グレード', '容量コード', '温度係数'],
    excerpt: 'IEC 60384シリーズ（Part1通則/Part11 MKT/Part13 MKP/Part14 X・Yクラス）の構成と主要試験条件。容量コード・精度コード・温度係数記号の読み方。'
  },
  {
    title: '安全規格（X/Yクラス）',
    path: 'pages/08_standards/safety.html',
    category: '規格・標準',
    tags: ['安全規格', 'X1', 'X2', 'X3', 'Y1', 'Y2', 'Y4', 'VDE', 'ENEC', 'UL', 'PSE', 'CQC'],
    excerpt: 'X1/X2/Y1/Y2クラス安全コンデンサの回路接続位置・耐インパルス電圧・安全試験要件。VDE・ENEC・UL・PSE・CQC認証の違いと選定の注意点。'
  },
  {
    title: '車載規格（AEC-Q200）',
    path: 'pages/08_standards/automotive.html',
    category: '規格・標準',
    tags: ['AEC-Q200', 'IATF 16949', 'PPAP', 'APQP', 'HTOL', '熱衝撃', 'THB', '車載', 'EV'],
    excerpt: 'AEC-Q200 Rev D全試験項目（HTOL/TC/THB/振動/衝撃）・サンプルサイズ・IATF 16949・PPAPレベル1〜5・EV/HEV特別要求事項を詳述。'
  },

  // 09 選定
  {
    title: '選定ガイド（6ステップ）',
    path: 'pages/09_selection/guide.html',
    category: '選定・設計ガイド',
    tags: ['選定', 'ガイド', '用途', '誘電体', '電圧', '容量', 'デレーティング', 'フローチャート'],
    excerpt: '用途→誘電体→電圧→容量→温度/認証→調達の6ステップ選定フロー。電圧デレーティング計算、容量計算式、用途別クイックリファレンス表付き。'
  },
  {
    title: 'デレーティング設計',
    path: 'pages/09_selection/derating.html',
    category: '選定・設計ガイド',
    tags: ['デレーティング', '電圧デレーティング', 'Dakin則', 'Arrhenius', '寿命推定', 'リプル電流', '安全率'],
    excerpt: '電圧・温度・電流デレーティングの計算方法。逆べき乗則（n=9）・Arrhenius温度加速モデル・複合加速モデルによる実務寿命推定を実例つきで解説。'
  },

  // 10 参考
  {
    title: '用語集',
    path: 'pages/10_reference/glossary.html',
    category: 'リファレンス',
    tags: ['用語', 'グロッサリー', 'ESR', 'ESL', 'tanδ', '自己回復', 'AEC-Q200', 'PPAP', 'Dakin則'],
    excerpt: 'フィルムコンデンサの電気特性・材料・構造・規格・信頼性・回路用語を和英対照で解説。ESR・ESL・tanδ・DA・自己回復・FIT・HTOL など100語以上収録。'
  },
  {
    title: '公式集',
    path: 'pages/10_reference/formulas.html',
    category: 'リファレンス',
    tags: ['公式', '計算式', 'インピーダンス', '共振周波数', 'エネルギー', 'スナバ', '寿命推定', 'デレーティング'],
    excerpt: 'コンデンサ設計・選定に必要な計算式を網羅。容量リアクタンス・SRF・エネルギー蓄積・自己発熱・スナバ設計・寿命推定・デレーティングの公式と計算例。'
  },
  {
    title: 'FAQ（よくある質問）',
    path: 'pages/10_reference/faq.html',
    category: 'リファレンス',
    tags: ['FAQ', '質問', '電解コンデンサ比較', '極性', 'X2', 'Y2', 'セルフヒーリング', '寿命', 'PSE', '調達'],
    excerpt: 'フィルムコンデンサの選定・設計・調達でよく聞かれる質問に回答。電解コンデンサとの違い・極性・X/Y選択・AEC-Q200認定と準拠の違い・リード→SMD変更など。'
  }
];


/* ============================================================
   検索エンジンクラス
   ============================================================ */
class FilmCapacitorSearch {
  constructor(options = {}) {
    // 文字列引数（旧呼び出し形式）を無視し、URLからbasePath自動算出
    if (typeof options === 'string') options = {};

    this.index = SEARCH_INDEX;
    this.maxResults = options.maxResults || 8;
    this.minQueryLen = options.minQueryLen || 2;

    // basePath: 指定があればそれを使用、なければ現在のURLから自動計算
    if (options.basePath !== undefined) {
      this.basePath = options.basePath;
    } else {
      const depth = document.location.pathname.split('/').length - 2;
      this.basePath = depth > 1 ? '../'.repeat(depth - 1) : '';
    }

    this._bindInputs();
  }

  /**
   * クエリに対してインデックスを検索し、スコア順に結果を返す
   * @param {string} query
   * @returns {Array}
   */
  search(query) {
    if (!query || query.trim().length < this.minQueryLen) return [];

    const terms = query.trim().toLowerCase().split(/[\s　]+/).filter(Boolean);

    const scored = this.index.map(entry => {
      let score = 0;
      const titleLower   = entry.title.toLowerCase();
      const excerptLower = entry.excerpt.toLowerCase();
      const tagsLower    = entry.tags.map(t => t.toLowerCase());
      const catLower     = entry.category.toLowerCase();

      terms.forEach(term => {
        if (titleLower === term) score += 100;
        if (titleLower.includes(term)) score += 40;
        tagsLower.forEach(tag => {
          if (tag === term)           score += 30;
          if (tag.includes(term))     score += 15;
        });
        if (catLower.includes(term))  score += 10;
        if (excerptLower.includes(term)) score += 5;
      });

      return { entry, score };
    });

    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, this.maxResults)
      .map(item => ({
        ...item.entry,
        snippet: this._highlight(item.entry.excerpt, terms)
      }));
  }

  _highlight(text, terms) {
    let result = text.slice(0, 120);
    terms.forEach(term => {
      const re = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      result = result.replace(re, match => `<mark>${match}</mark>`);
    });
    return result + (text.length > 120 ? '…' : '');
  }

  _bindInputs() {
    const headerInput = document.getElementById('header-search-input');
    if (headerInput && !headerInput._filmCapSearchBound) {
      headerInput._filmCapSearchBound = true;
      this._setupInput(headerInput, document.getElementById('header-search-results'), false);
    }

    const heroInput = document.getElementById('hero-search-input');
    if (heroInput && !heroInput._filmCapSearchBound) {
      heroInput._filmCapSearchBound = true;
      this._setupInput(heroInput, document.getElementById('hero-search-results'), true);
    }
  }

  // ヒーロー検索結果をfixed配置で位置合わせする
  _positionHeroResults(input, resultsEl) {
    const rect = input.getBoundingClientRect();
    const dropW = Math.min(720, window.innerWidth * 0.92);
    const left = rect.left + rect.width / 2 - dropW / 2;
    const clampedLeft = Math.max(8, Math.min(left, window.innerWidth - dropW - 8));
    resultsEl.style.position = 'fixed';
    resultsEl.style.top = (rect.bottom + 8) + 'px';
    resultsEl.style.left = clampedLeft + 'px';
    resultsEl.style.width = dropW + 'px';
    resultsEl.style.maxHeight = (window.innerHeight - rect.bottom - 24) + 'px';
  }

  _setupInput(input, resultsEl, isHero) {
    if (!resultsEl) return;

    if (isHero) {
      resultsEl.style.position = 'fixed';
      resultsEl.style.zIndex = '9999';
    }

    let debounceTimer;

    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const results = this.search(input.value);
        if (isHero) this._positionHeroResults(input, resultsEl);
        this._renderResults(results, resultsEl, input.value);
      }, 200);
    });

    input.addEventListener('focus', () => {
      if (input.value.trim().length >= this.minQueryLen) {
        if (isHero) this._positionHeroResults(input, resultsEl);
        resultsEl.classList.add('visible');
      }
    });

    window.addEventListener('resize', () => {
      if (isHero && resultsEl.classList.contains('visible')) {
        this._positionHeroResults(input, resultsEl);
      }
    });

    window.addEventListener('scroll', () => {
      if (isHero && resultsEl.classList.contains('visible')) {
        this._positionHeroResults(input, resultsEl);
      }
    }, { passive: true });

    document.addEventListener('click', e => {
      if (!input.contains(e.target) && !resultsEl.contains(e.target)) {
        resultsEl.classList.remove('visible');
      }
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        resultsEl.classList.remove('visible');
        input.blur();
      }
    });
  }

  _renderResults(results, container, query) {
    if (!results.length) {
      container.innerHTML = `<div class="search-no-result">「${this._esc(query)}」に一致するページが見つかりませんでした</div>`;
      container.classList.add('visible');
      return;
    }

    const html = results.map(r => `
      <a class="search-result-item" href="${this.basePath}${r.path}">
        <div class="result-title">${this._esc(r.title)}</div>
        <div class="result-path">${this._esc(r.category)} › ${this._esc(r.path.split('/').pop().replace('.html', ''))}</div>
        <div class="result-snippet">${r.snippet}</div>
      </a>
    `).join('');

    container.innerHTML = html;
    container.classList.add('visible');
  }

  _esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}


/* ============================================================
   インデックスページ用：全件カテゴリフィルタ
   ============================================================ */
function initCategoryFilter() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}


/* ============================================================
   初期化
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  window.filmCapSearch = new FilmCapacitorSearch();
  initCategoryFilter();
});
