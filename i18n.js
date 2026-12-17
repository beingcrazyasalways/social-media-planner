/* AtlasI18n runtime — canonical contract for The Builder's Atlas family.
   API: window.AtlasI18n = { lang, t(key, vars), setLang(lang), apply(root?), onChange(fn) }
   Event: document CustomEvent('atlas:langchange', {detail:{lang}})
   Static: data-i18n (textContent), data-i18n-html (trusted dict HTML),
           data-i18n-attr="aria-label:key;placeholder:key;title:key;alt:key",
           data-i18n-meta="key" on <title>/meta (title textContent, meta content).
   Switcher: .lang-switch > .lang-btn[data-lang="en"|"ja"], aria-pressed synced.
   Storage: localStorage 'atlas-lang'. Canonical IDs (platforms/pillars/statuses/seeds) stay English. */
(function(){
"use strict";
var DICT = {
en:{
"meta.title":"The Sticker Studio — Social Media Content Planner | Suryansh Thakur",
"meta.description":"Workshop No. 4 of The Builder's Atlas: a front-end demo content planner for Instagram, LinkedIn, X and YouTube. Plan a week, check character limits, and export your schedule — all in your browser.",
"meta.ogTitle":"The Sticker Studio — Social Media Content Planner",
"meta.ogDescription":"Front-end demo: plan a week across Instagram, LinkedIn, X and YouTube, check character limits, and export the plan. Runs entirely in your browser.",
"common.langEnAria":"Switch language to English",
"common.langJaAria":"言語を日本語に切り替える",
"common.themeAria":"Toggle light and dark theme",
"common.theme":"Theme",
"common.brandAria":"The Builder's Atlas — portfolio projects",
"common.stripText":"Workshop No. 4 — a Suryansh Thakur build · Part of The Builder's Atlas",
"common.backToAtlas":"← Back to the Atlas",
"common.footerBuilt":"Built by Suryansh Thakur — front-end demo, runs entirely in your browser. Part of The Builder's Atlas.",
"common.footerPortfolio":"Portfolio — The Builder's Atlas",
"common.paletteAria":"Demo palette: coral accent on the Midnight Atlas base",
"common.sampleNote":"Sample data: on first load, 8 example posts are seeded across the current week so you can explore the calendar. Everything is stored only in your browser (localStorage) — edit or delete the samples freely.",
"common.resetDemo":"Reset demo data",
"header.eyebrow":"Workshop No. 4 · The Sticker Studio — Content planning",
"header.title":"Social Media <span class=\"grad\">Content Planner</span>",
"header.sub":"Plan a week across Instagram, LinkedIn, X and YouTube — check limits, balance pillars, and export the plan.",
"header.demoNote":"Front-end demo — sample data, runs locally in your browser. Not connected to real social accounts.",
"stats.aria":"Weekly stats",
"stats.postsThisWeek":"Posts this week",
"stats.perPlatform":"Per platform",
"stats.pillarBalance":"Pillar balance",
"stats.status":"Status",
"calendar.aria":"Weekly calendar",
"calendar.title":"Weekly calendar",
"calendar.prev":"← Prev",
"calendar.prevAria":"Previous week",
"calendar.thisWeek":"This week",
"calendar.next":"Next →",
"calendar.nextAria":"Next week",
"calendar.gridAria":"Posts by day",
"calendar.hint":"Click a post in the calendar to edit it. Times are shown as entered (IST hints in the composer).",
"calendar.today":"Today",
"calendar.noPosts":"No posts",
"calendar.clickToEdit":"Click to edit",
"composer.aria":"Post composer",
"composer.title":"Compose a post",
"composer.editTitle":"Edit post",
"composer.editing":"Editing",
"composer.platform":"Platform",
"composer.pillar":"Content pillar",
"composer.date":"Date",
"composer.time":"Time",
"composer.status":"Status",
"composer.bestTime":"Best time hint",
"composer.useBestTime":"Use best time",
"composer.ytTitle":"YouTube title",
"composer.captionLabel":"Caption / post text",
"composer.ytDescLabel":"YouTube description",
"composer.titlePlaceholder":"e.g. How I plan a week of content in 20 minutes",
"composer.textPlaceholder":"Write your post… Mention a topic and hashtag suggestions will appear below.",
"composer.hashtags":"Hashtag suggestions",
"composer.hashtagsHint":"Click to append · based on pillar + keywords in your text",
"composer.addToCalendar":"Add to calendar",
"composer.saveChanges":"Save changes",
"composer.cancelEdit":"Cancel edit",
"composer.clear":"Clear",
"opt.instagram":"Instagram — caption 2,200",
"opt.linkedin":"LinkedIn — 3,000",
"opt.x":"X (Twitter) — 280",
"opt.youtube":"YouTube — title 100 / description 5,000",
"opt.allPlatforms":"All platforms",
"opt.allStatuses":"All statuses",
"pillar.Educational":"Educational",
"pillar.Promotional":"Promotional",
"pillar.Behind-the-Scenes":"Behind-the-Scenes",
"pillar.Engagement":"Engagement",
"pillar.Testimonial":"Testimonial",
"status.Draft":"Draft",
"status.Scheduled":"Scheduled",
"status.Published":"Published",
"posts.aria":"Posts list",
"posts.title":"Posts",
"posts.count":"{shown} of {total} post(s)",
"posts.filterPlatform":"Filter platform",
"posts.filterStatus":"Filter status",
"posts.exportTxt":"Download .txt",
"posts.exportJson":"Download .json",
"posts.copySummary":"Copy weekly summary",
"posts.empty":"No posts match these filters. Compose one on the left, or clear the filters.",
"posts.edit":"Edit",
"posts.delete":"Delete",
"posts.markPublished":"Mark Published",
"posts.chars":"{count}/{limit} chars",
"limits.aria":"Character limits reference",
"limits.title":"Character limits used in this demo",
"limits.instagram":"Caption 2,200",
"limits.linkedin":"Post 3,000",
"limits.x":"Post 280",
"limits.youtube":"Title 100 · Description 5,000",
"limits.note":"The composer warns as you approach a limit and blocks saving when you go over it.",
"counter.over":"— over limit",
"counter.left":"· {n} left",
"counter.warningOver":"Over the {platform} limit by {n} character(s). Shorten the text to save.",
"counter.warningTitleOver":"YouTube title is over 100 characters. Shorten the title to save.",
"counter.warningNear":"Close to the limit — {n} character(s) left.",
"bestTime.instagram":"11:00–13:00 & 19:00–21:00 IST — lunch scroll and evening peak.",
"bestTime.linkedin":"08:00–10:00 & 12:00–13:00 IST on weekdays — before meetings and at lunch.",
"bestTime.x":"09:00–11:00 & 18:00–20:00 IST — morning news check and evening commute.",
"bestTime.youtube":"14:00–16:00 & 19:00–21:00 IST — afternoon breaks and prime evening viewing.",
"bestTime.applied":"Best time applied: {time} ({hint})",
"hashtags.empty":"Start typing — suggestions will appear here.",
"msg.postUpdated":"Post updated.",
"msg.postAdded":"Post added to the calendar.",
"msg.savedWeek":"Saved. The calendar is showing the week of {date}.",
"msg.downloadedTxt":"Downloaded content-plan.txt ({n} post(s)).",
"msg.downloadedJson":"Downloaded content-plan.json ({n} post(s)).",
"msg.copied":"Weekly summary copied to clipboard.",
"msg.copyFailed":"Copy failed — your browser blocked clipboard access. Use Download .txt instead.",
"msg.resetDone":"Demo data reset — 8 sample posts seeded for this week.",
"err.platform":"Choose a platform.",
"err.pillar":"Choose a content pillar.",
"err.date":"Pick a date.",
"err.time":"Pick a time.",
"err.ytTitleNeeded":"YouTube posts need a title.",
"err.ytTitleOver":"YouTube title is {count} characters — limit is {limit}.",
"err.textNeeded":"Write some post text.",
"err.textOver":"Post text is {count} characters — limit is {limit} for {platform}.",
"export.title":"Social Media Content Plan — exported posts",
"export.none":"(no posts)",
"export.titleLabel":"Title: ",
"summary.title":"Social Media Content Plan — {range}",
"summary.planned":"{n} post(s) planned this week.",
"summary.noPosts":"(no posts)",
"summary.pillarBalance":"Pillar balance: ",
"summary.footer":"Planned with Social Media Content Planner (front-end demo).",
"seed.seed-1.text":"3 CSS tricks I use on every project: clamp() for fluid type, aspect-ratio for media boxes, and :focus-visible for honest keyboard states. Save this for your next build. #WebDev #TechTips",
"seed.seed-2.text":"Behind the scenes: rebuilding my portfolio this week meant cutting three sections, not adding them. Clarity beats volume — here is what I kept and why.",
"seed.seed-3.text":"Quick poll for developers: do you plan your content week on Sunday or wing it daily? I switched to Sunday planning and it stuck. #BuildInPublic",
"seed.seed-4.title":"Plan a week of social content in 20 minutes",
"seed.seed-4.text":"In this video I walk through my weekly planning routine: pick pillars, batch captions, check character limits per platform, then export the plan. Timestamps in the description.",
"seed.seed-5.text":"New demo live: a social media content planner built with vanilla JavaScript — weekly calendar, live character counters, and one-click export. Link in bio. #Portfolio #WebDeveloper",
"seed.seed-6.text":"Grateful for this feedback from a recent WordPress project: faster pages, clearer structure, and a handover doc the team actually uses. Good process is a feature.",
"seed.seed-7.text":"X tip: 280 characters is a feature, not a limit. One idea, one line break, one question. That structure outperforms thread-dumping for reach.",
"seed.seed-8.text":"Saturday question: what is the one tool you open first every morning? Mine is a plain weekly calendar — everything else hangs off it. Tell me yours below."
},
ja:{
"meta.title":"ステッカースタジオ — SNSコンテンツプランナー | スーリヤンシュ・タークル",
"meta.description":"ビルダーズ・アトラスのワークショップ No. 4：Instagram、LinkedIn、X、YouTube向けのフロントエンドデモ・コンテンツプランナーです。1週間の計画、文字数制限のチェック、予定のエクスポートをブラウザ内だけで行えます。",
"meta.ogTitle":"ステッカースタジオ — SNSコンテンツプランナー",
"meta.ogDescription":"フロントエンドデモ：Instagram、LinkedIn、X、YouTubeの1週間分を計画し、文字数制限をチェックしてエクスポートできます。ブラウザ内だけで動作します。",
"common.langEnAria":"Switch language to English",
"common.langJaAria":"言語を日本語に切り替える",
"common.themeAria":"テーマを切り替える",
"common.theme":"テーマ",
"common.brandAria":"ビルダーズ・アトラス — ポートフォリオのプロジェクト",
"common.stripText":"ワークショップ No. 4 — スーリヤンシュ・タークル制作 · ビルダーズ・アトラスの一部",
"common.backToAtlas":"← アトラスへ戻る",
"common.footerBuilt":"スーリヤンシュ・タークル制作 — フロントエンドデモです。ブラウザ内だけで動作します。ビルダーズ・アトラスの一部です。",
"common.footerPortfolio":"ポートフォリオ — ビルダーズ・アトラス",
"common.paletteAria":"デモの配色：ミッドナイト・アトラスの地色にコーラルのアクセント",
"common.sampleNote":"サンプルデータ：初回読み込み時に、今週分のサンプル投稿8件が登録されます。カレンダーを自由にお試しください。データはブラウザ内（localStorage）にのみ保存されます。サンプルは自由に編集・削除できます。",
"common.resetDemo":"デモデータをリセット",
"header.eyebrow":"ワークショップ No. 4 · ステッカースタジオ — コンテンツ計画",
"header.title":"SNS<span class=\"grad\">コンテンツプランナー</span>",
"header.sub":"Instagram、LinkedIn、X、YouTubeの1週間分を計画しましょう。文字数制限のチェック、コンテンツ柱のバランス確認、計画のエクスポートができます。",
"header.demoNote":"フロントエンドデモ — サンプルデータで、ブラウザ内で動作します。実際のSNSアカウントには接続されていません。",
"stats.aria":"週次統計",
"stats.postsThisWeek":"今週の投稿数",
"stats.perPlatform":"プラットフォーム別",
"stats.pillarBalance":"コンテンツ柱のバランス",
"stats.status":"ステータス",
"calendar.aria":"週次カレンダー",
"calendar.title":"週次カレンダー",
"calendar.prev":"← 前週",
"calendar.prevAria":"前の週",
"calendar.thisWeek":"今週",
"calendar.next":"次週 →",
"calendar.nextAria":"次の週",
"calendar.gridAria":"日別の投稿",
"calendar.hint":"カレンダーの投稿をクリックすると編集できます。時刻は入力どおりに表示されます（投稿作成欄にインド時間＝ISTのヒントがあります）。",
"calendar.today":"今日",
"calendar.noPosts":"投稿なし",
"calendar.clickToEdit":"クリックして編集",
"composer.aria":"投稿作成",
"composer.title":"投稿を作成",
"composer.editTitle":"投稿を編集",
"composer.editing":"編集中",
"composer.platform":"プラットフォーム",
"composer.pillar":"コンテンツ柱",
"composer.date":"日付",
"composer.time":"時刻",
"composer.status":"ステータス",
"composer.bestTime":"最適な投稿時間のヒント",
"composer.useBestTime":"最適な時間を使う",
"composer.ytTitle":"YouTubeタイトル",
"composer.captionLabel":"キャプション／投稿文",
"composer.ytDescLabel":"YouTube説明文",
"composer.titlePlaceholder":"例：1週間分のコンテンツを20分で計画する方法",
"composer.textPlaceholder":"投稿文を入力してください…トピックに触れると、下にハッシュタグの提案が表示されます。",
"composer.hashtags":"ハッシュタグの提案",
"composer.hashtagsHint":"クリックで追加 · コンテンツ柱と本文のキーワードに基づきます",
"composer.addToCalendar":"カレンダーに追加",
"composer.saveChanges":"変更を保存",
"composer.cancelEdit":"編集をキャンセル",
"composer.clear":"クリア",
"opt.instagram":"Instagram — キャプション 2,200文字",
"opt.linkedin":"LinkedIn — 3,000文字",
"opt.x":"X (Twitter) — 280文字",
"opt.youtube":"YouTube — タイトル100文字／説明文5,000文字",
"opt.allPlatforms":"すべてのプラットフォーム",
"opt.allStatuses":"すべてのステータス",
"pillar.Educational":"教育",
"pillar.Promotional":"宣伝",
"pillar.Behind-the-Scenes":"舞台裏",
"pillar.Engagement":"エンゲージメント",
"pillar.Testimonial":"お客様の声",
"status.Draft":"下書き",
"status.Scheduled":"予約済み",
"status.Published":"公開済み",
"posts.aria":"投稿リスト",
"posts.title":"投稿",
"posts.count":"全{total}件中 {shown}件を表示",
"posts.filterPlatform":"プラットフォームで絞り込み",
"posts.filterStatus":"ステータスで絞り込み",
"posts.exportTxt":".txtをダウンロード",
"posts.exportJson":".jsonをダウンロード",
"posts.copySummary":"週次サマリーをコピー",
"posts.empty":"この条件に一致する投稿がありません。左側で作成するか、フィルターを解除してください。",
"posts.edit":"編集",
"posts.delete":"削除",
"posts.markPublished":"公開済みにする",
"posts.chars":"{count}/{limit}文字",
"limits.aria":"文字数制限の参考情報",
"limits.title":"このデモで使う文字数制限",
"limits.instagram":"キャプション 2,200文字",
"limits.linkedin":"投稿 3,000文字",
"limits.x":"投稿 280文字",
"limits.youtube":"タイトル100文字 · 説明文5,000文字",
"limits.note":"投稿作成欄では、制限に近づくと警告し、超過すると保存できなくなります。",
"counter.over":"— 制限超過",
"counter.left":"· 残り{n}文字",
"counter.warningOver":"{platform}の制限を{n}文字超過しています。保存するには本文を短くしてください。",
"counter.warningTitleOver":"YouTubeタイトルが100文字を超えています。保存するにはタイトルを短くしてください。",
"counter.warningNear":"制限に近づいています — 残り{n}文字です。",
"bestTime.instagram":"11:00–13:00 & 19:00–21:00（IST）— 昼休みの閲覧と夜のピークです。",
"bestTime.linkedin":"平日 08:00–10:00 & 12:00–13:00（IST）— 会議前と昼休みです。",
"bestTime.x":"09:00–11:00 & 18:00–20:00（IST）— 朝のニュース確認と帰宅時間です。",
"bestTime.youtube":"14:00–16:00 & 19:00–21:00（IST）— 午後の休憩と夜のゴールデンタイムです。",
"bestTime.applied":"最適な時間を設定しました：{time}（{hint}）",
"hashtags.empty":"入力を始めると、ここに提案が表示されます。",
"msg.postUpdated":"投稿を更新しました。",
"msg.postAdded":"投稿をカレンダーに追加しました。",
"msg.savedWeek":"保存しました。カレンダーには{date}を含む週が表示されています。",
"msg.downloadedTxt":"content-plan.txtをダウンロードしました（{n}件）。",
"msg.downloadedJson":"content-plan.jsonをダウンロードしました（{n}件）。",
"msg.copied":"週次サマリーをクリップボードにコピーしました。",
"msg.copyFailed":"コピーに失敗しました — ブラウザがクリップボードへのアクセスをブロックしました。.txtのダウンロードをお使いください。",
"msg.resetDone":"デモデータをリセットしました — 今週分のサンプル投稿8件を登録しました。",
"err.platform":"プラットフォームを選択してください。",
"err.pillar":"コンテンツ柱を選択してください。",
"err.date":"日付を選択してください。",
"err.time":"時刻を選択してください。",
"err.ytTitleNeeded":"YouTubeの投稿にはタイトルが必要です。",
"err.ytTitleOver":"YouTubeタイトルは{count}文字です — 制限は{limit}文字です。",
"err.textNeeded":"投稿文を入力してください。",
"err.textOver":"投稿文は{count}文字です — {platform}の制限は{limit}文字です。",
"export.title":"SNSコンテンツ計画 — エクスポートした投稿",
"export.none":"（投稿なし）",
"export.titleLabel":"タイトル：",
"summary.title":"SNSコンテンツ計画 — {range}",
"summary.planned":"今週は{n}件の投稿が予定されています。",
"summary.noPosts":"（投稿なし）",
"summary.pillarBalance":"コンテンツ柱のバランス：",
"summary.footer":"SNSコンテンツプランナー（フロントエンドデモ）で作成しました。",
"seed.seed-1.text":"すべてのプロジェクトで使うCSSのテクニック3選：流動的な文字サイズにclamp()、メディア枠にaspect-ratio、正直なキーボード状態に:focus-visible。次の制作のために保存してください。 #WebDev #TechTips",
"seed.seed-2.text":"舞台裏：今週ポートフォリオを作り直すにあたり、セクションを増やすのではなく3つ削りました。量より明瞭さ — 何を残し、なぜ残したかをご紹介します。",
"seed.seed-3.text":"開発者向けの簡単なアンケート：コンテンツの週計画は日曜日に立てますか、それとも毎日その場で決めますか？私は日曜計画に切り替えて定着しました。 #BuildInPublic",
"seed.seed-4.title":"1週間分のSNSコンテンツを20分で計画する",
"seed.seed-4.text":"この動画では、私の週次計画の手順をご紹介します：コンテンツ柱を選び、キャプションをまとめて書き、各プラットフォームの文字数制限を確認して、計画をエクスポートします。タイムスタンプは説明文にあります。",
"seed.seed-5.text":"新しいデモ公開：バニラJavaScriptで作ったSNSコンテンツプランナーです。週次カレンダー、リアルタイムの文字カウンター、ワンクリックのエクスポート付き。リンクはプロフィールにあります。 #Portfolio #WebDeveloper",
"seed.seed-6.text":"最近のWordPressプロジェクトでいただいたフィードバックに感謝しています：ページが速くなり、構成が分かりやすくなり、チームが実際に使う引き継ぎドキュメントができました。良いプロセスは機能です。",
"seed.seed-7.text":"Xのヒント：280文字は制限ではなく機能です。アイデア1つ、改行1つ、質問1つ。この構成は、スレッドを連投するよりリーチで勝ります。",
"seed.seed-8.text":"土曜日の質問：毎朝最初に開くツールは何ですか？私の場合はシンプルな週次カレンダーです。他のすべてはそこからぶら下がっています。あなたの答えをコメントで教えてください。"
}
};
var LD_JA = {};
var listeners = [];
var ldEn = {};
var hasDOM = (typeof document !== 'undefined' && typeof window !== 'undefined');
function resolveLang(){
  try{
    var q = new URLSearchParams(location.search).get('lang');
    if(q==='ja'||q==='en'){ try{localStorage.setItem('atlas-lang',q);}catch(e){} return q; }
    var s = null; try{ s = localStorage.getItem('atlas-lang'); }catch(e){}
    if(s==='ja'||s==='en') return s;
    var nav = (navigator.language||'').toLowerCase();
    if(nav.indexOf('ja')===0) return 'ja';
  }catch(e){}
  return 'en';
}
var lang = 'en';
if(hasDOM){
  lang = document.documentElement.getAttribute('data-lang');
  if(lang!=='ja'&&lang!=='en') lang = resolveLang();
}
function t(key, vars){
  var d = DICT[lang]||{};
  var s = (key in d) ? d[key] : (DICT.en[key]!==undefined ? DICT.en[key] : key);
  if(vars){ s = s.replace(/\{(\w+)\}/g, function(m,n){ return vars[n]!==undefined?String(vars[n]):m; }); }
  return s;
}
function applyAttrs(el){
  var spec = el.getAttribute('data-i18n-attr'); if(!spec) return;
  spec.split(';').forEach(function(pair){
    var i = pair.indexOf(':'); if(i<0) return;
    var attr = pair.slice(0,i).trim(), key = pair.slice(i+1).trim();
    if(attr&&key) el.setAttribute(attr, t(key));
  });
}
function applyMeta(root){
  root.querySelectorAll('[data-i18n-meta]').forEach(function(el){
    var key = el.getAttribute('data-i18n-meta');
    if(el.tagName==='TITLE'){ el.textContent = t(key); }
    else { el.setAttribute('content', t(key)); }
  });
}
function applyJsonLd(){
  Object.keys(LD_JA).forEach(function(id){
    var el = document.getElementById(id); if(!el) return;
    if(!(id in ldEn)) ldEn[id] = el.textContent;
    el.textContent = (lang==='ja') ? JSON.stringify(LD_JA[id]) : ldEn[id];
  });
}
function syncSwitcher(){
  document.querySelectorAll('.lang-btn').forEach(function(b){
    var bl = b.getAttribute('data-lang');
    b.setAttribute('aria-pressed', bl===lang ? 'true' : 'false');
    b.setAttribute('aria-label', t(bl==='ja' ? 'common.langJaAria' : 'common.langEnAria'));
  });
}
function apply(root){
  if(!hasDOM) return;
  root = root || document;
  try{
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    root.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = t(el.getAttribute('data-i18n')); });
    root.querySelectorAll('[data-i18n-html]').forEach(function(el){ el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    root.querySelectorAll('[data-i18n-attr]').forEach(applyAttrs);
    applyMeta(root);
    applyJsonLd();
    syncSwitcher();
  }catch(e){ /* never leave page broken: English static HTML remains */ }
}
function captureView(){
  var focus=null;
  try{
    var ae=document.activeElement;
    if(ae && ae!==document.body){
      focus={id:ae.id||'', selStart:null, selEnd:null};
      try{ focus.selStart=ae.selectionStart; focus.selEnd=ae.selectionEnd; }catch(e){}
    }
  }catch(e){}
  return {x:window.scrollX||0, y:window.scrollY||0, focus:focus};
}
function restoreView(v){
  if(!v) return;
  var f=v.focus;
  if(f && f.id){
    var el=document.getElementById(f.id);
    if(el && document.activeElement!==el){
      try{ el.focus({preventScroll:true}); }catch(e){ try{ el.focus(); }catch(e2){} }
      try{ if(f.selStart!==null && f.selStart!==undefined && el.setSelectionRange) el.setSelectionRange(f.selStart, f.selEnd); }catch(e){}
    }
  }
  try{ window.scrollTo(v.x, v.y); }catch(e){}
  if(window.requestAnimationFrame) requestAnimationFrame(function(){ try{ window.scrollTo(v.x, v.y); }catch(e){} });
}
function setLang(next){
  if(next!=='ja'&&next!=='en') return;
  var view = hasDOM ? captureView() : null;
  lang = next;
  if(hasDOM){
    try{ localStorage.setItem('atlas-lang', lang); }catch(e){}
    try{
      var u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.toString());
    }catch(e){}
    apply(document);
    var ev; try{ ev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ ev = document.createEvent('CustomEvent'); ev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
    document.dispatchEvent(ev);
    var wev; try{ wev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ wev = document.createEvent('CustomEvent'); wev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
    window.dispatchEvent(wev);
  }
  listeners.slice().forEach(function(fn){ try{ fn(lang); }catch(e){} });
  if(hasDOM) restoreView(view);
}
function onChange(fn){ if(typeof fn==='function') listeners.push(fn); }
if(hasDOM){
  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if(b) setLang(b.getAttribute('data-lang'));
  });
  window.AtlasI18n = { get lang(){ return lang; }, t:t, setLang:setLang, apply:apply, onChange:onChange };
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', function(){ apply(document); }); }
  else { apply(document); }
}
if(typeof module!=='undefined' && module.exports){ module.exports = { DICT:DICT, LD_JA:LD_JA, t:t, setLang:setLang, getLang:function(){ return lang; } }; }
})();
