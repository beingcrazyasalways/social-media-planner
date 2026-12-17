'use strict';

/* ============================================================
   Social Media Content Planner — front-end demo
   Pure logic first (unit-testable in Node), DOM wiring after.
   No external APIs. Data persists in localStorage only.
   ============================================================ */

var PLATFORMS = {
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    limit: 2200,
    limitLabel: 'Caption 2,200',
    bestTimes: ['11:00', '19:00'],
    bestTimeHint: '11:00–13:00 & 19:00–21:00 IST — lunch scroll and evening peak.'
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    limit: 3000,
    limitLabel: 'Post 3,000',
    bestTimes: ['09:00', '12:00'],
    bestTimeHint: '08:00–10:00 & 12:00–13:00 IST on weekdays — before meetings and at lunch.'
  },
  x: {
    id: 'x',
    name: 'X (Twitter)',
    limit: 280,
    limitLabel: 'Post 280',
    bestTimes: ['09:00', '18:00'],
    bestTimeHint: '09:00–11:00 & 18:00–20:00 IST — morning news check and evening commute.'
  },
  youtube: {
    id: 'youtube',
    name: 'YouTube',
    limit: 5000,
    titleLimit: 100,
    limitLabel: 'Title 100 / Description 5,000',
    bestTimes: ['19:00', '14:00'],
    bestTimeHint: '14:00–16:00 & 19:00–21:00 IST — afternoon breaks and prime evening viewing.'
  }
};

var PILLARS = ['Educational', 'Promotional', 'Behind-the-Scenes', 'Engagement', 'Testimonial'];
var STATUSES = ['Draft', 'Scheduled', 'Published'];

var PILLAR_HASHTAGS = {
  'Educational': ['#LearnInPublic', '#TechTips', '#WebDev', '#HowTo', '#BuildInPublic'],
  'Promotional': ['#NewLaunch', '#Portfolio', '#OpenToWork', '#WebDeveloper', '#DelhiNCR'],
  'Behind-the-Scenes': ['#BehindTheScenes', '#DevLife', '#DayInTheLife', '#WorkInProgress'],
  'Engagement': ['#QuestionOfTheDay', '#Community', '#LetsConnect', '#Poll'],
  'Testimonial': ['#ClientLove', '#Testimonial', '#Results', '#ThankYou']
};

var PLATFORM_HASHTAGS = {
  instagram: ['#Reels', '#InstaDev'],
  linkedin: ['#CareerGrowth', '#TechCommunity'],
  x: ['#TechTwitter'],
  youtube: ['#Tutorial', '#WatchNow']
};

var STOPWORDS = {
  the: 1, and: 1, for: 1, with: 1, that: 1, this: 1, from: 1, your: 1, you: 1,
  are: 1, how: 1, what: 1, when: 1, into: 1, over: 1, after: 1, before: 1,
  have: 1, will: 1, just: 1, more: 1, most: 1, than: 1, then: 1, them: 1,
  they: 1, been: 1, were: 1, about: 1, today: 1, week: 1, post: 1, share: 1
};

/* ---------- Character limits ---------- */

function getCharLimit(platform, field) {
  var p = PLATFORMS[platform] || PLATFORMS.instagram;
  if (platform === 'youtube' && field === 'title') return p.titleLimit;
  return p.limit;
}

function countChars(text) {
  return String(text == null ? '' : text).length;
}

function checkCharLimit(text, platform, field) {
  var limit = getCharLimit(platform, field);
  var count = countChars(text);
  var remaining = limit - count;
  return {
    count: count,
    limit: limit,
    remaining: remaining,
    over: count > limit,
    near: count <= limit && remaining <= Math.max(10, Math.round(limit * 0.1)),
    ok: count <= limit
  };
}

function validatePost(post) {
  var errors = [];
  if (!post || !PLATFORMS[post.platform]) errors.push('Choose a platform.');
  if (!post || PILLARS.indexOf(post.pillar) === -1) errors.push('Choose a content pillar.');
  if (!post || !post.date) errors.push('Pick a date.');
  if (!post || !post.time) errors.push('Pick a time.');
  if (post && post.platform === 'youtube') {
    if (!String(post.title || '').trim()) errors.push('YouTube posts need a title.');
    var t = checkCharLimit(post.title || '', 'youtube', 'title');
    if (t.over) errors.push('YouTube title is ' + t.count + ' characters — limit is ' + t.limit + '.');
  }
  if (!post || !String(post.text || '').trim()) errors.push('Write some post text.');
  if (post) {
    var c = checkCharLimit(post.text || '', post.platform, 'caption');
    if (c.over) errors.push('Post text is ' + c.count + ' characters — limit is ' + c.limit + ' for ' + PLATFORMS[post.platform].name + '.');
  }
  return { ok: errors.length === 0, errors: errors };
}

/* ---------- Week / date math (local time, Monday-start weeks) ---------- */

function startOfDay(d) {
  var x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function getWeekStart(date) {
  var d = startOfDay(date || new Date());
  var day = d.getDay(); // 0 Sun … 6 Sat
  var diff = day === 0 ? -6 : 1 - day; // back to Monday
  d.setDate(d.getDate() + diff);
  return d;
}

function addDays(date, n) {
  var d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function getWeekDates(weekStart) {
  var out = [];
  for (var i = 0; i < 7; i++) out.push(addDays(weekStart, i));
  return out;
}

function formatDateKey(date) {
  var d = new Date(date);
  var m = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day;
}

function parseDateKey(key) {
  var parts = String(key || '').split('-');
  if (parts.length !== 3) return null;
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function isSameDay(a, b) {
  return formatDateKey(a) === formatDateKey(b);
}

function isInWeek(dateKey, weekStart) {
  var d = parseDateKey(dateKey);
  if (!d) return false;
  var start = startOfDay(weekStart);
  var end = addDays(start, 7);
  return d >= start && d < end;
}

function formatDayLabel(date) {
  var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var d = new Date(date);
  return days[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()];
}

function formatWeekLabel(weekStart) {
  var dates = getWeekDates(weekStart);
  return formatDayLabel(dates[0]) + ' – ' + formatDayLabel(dates[6]) + ' ' + dates[6].getFullYear();
}

/* ---------- Hashtag suggestions ---------- */

function extractKeywords(text, max) {
  var limit = typeof max === 'number' ? max : 5;
  var words = String(text || '')
    .toLowerCase()
    .replace(/#[a-z0-9_]+/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(function (w) { return w.length >= 4 && !STOPWORDS[w]; });
  var freq = {};
  var order = [];
  words.forEach(function (w) {
    if (!freq[w]) order.push(w);
    freq[w] = (freq[w] || 0) + 1;
  });
  order.sort(function (a, b) { return freq[b] - freq[a]; });
  return order.slice(0, limit);
}

function toHashtag(word) {
  var clean = String(word || '').replace(/[^a-z0-9]/gi, '');
  if (!clean) return '';
  return '#' + clean.charAt(0).toUpperCase() + clean.slice(1);
}

function suggestHashtags(text, pillar, platform) {
  var out = [];
  function push(tag) {
    if (tag && out.indexOf(tag) === -1) out.push(tag);
  }
  // Keyword-derived first — they are the most specific to this post.
  extractKeywords(text, 4).forEach(function (w) { push(toHashtag(w)); });
  (PILLAR_HASHTAGS[pillar] || []).forEach(push);
  (PLATFORM_HASHTAGS[platform] || []).forEach(push);
  // Never suggest a tag already present in the text.
  var existing = String(text || '').toLowerCase();
  return out.filter(function (tag) { return existing.indexOf(tag.toLowerCase()) === -1; }).slice(0, 10);
}

function appendHashtag(text, tag) {
  var base = String(text || '').trimEnd();
  if (base.toLowerCase().indexOf(String(tag).toLowerCase()) !== -1) return String(text || '');
  return base ? base + ' ' + tag : tag;
}

/* ---------- Stats, filtering, export ---------- */

function computeStats(posts, weekStart) {
  var list = Array.isArray(posts) ? posts : [];
  var perPlatform = { instagram: 0, linkedin: 0, x: 0, youtube: 0 };
  var perPillar = {};
  var perStatus = { Draft: 0, Scheduled: 0, Published: 0 };
  PILLARS.forEach(function (p) { perPillar[p] = 0; });

  var weekPosts = list.filter(function (p) { return isInWeek(p.date, weekStart); });
  weekPosts.forEach(function (p) {
    if (perPlatform.hasOwnProperty(p.platform)) perPlatform[p.platform] += 1;
    if (perPillar.hasOwnProperty(p.pillar)) perPillar[p.pillar] += 1;
    if (perStatus.hasOwnProperty(p.status)) perStatus[p.status] += 1;
  });

  var pillarBalance = PILLARS.map(function (p) {
    return {
      pillar: p,
      count: perPillar[p],
      percent: weekPosts.length ? Math.round((perPillar[p] / weekPosts.length) * 100) : 0
    };
  });

  return {
    totalThisWeek: weekPosts.length,
    totalAll: list.length,
    perPlatform: perPlatform,
    perPillar: perPillar,
    perStatus: perStatus,
    pillarBalance: pillarBalance,
    weekPosts: weekPosts
  };
}

function filterPosts(posts, platformFilter, statusFilter) {
  return (Array.isArray(posts) ? posts : []).filter(function (p) {
    if (platformFilter && platformFilter !== 'all' && p.platform !== platformFilter) return false;
    if (statusFilter && statusFilter !== 'all' && p.status !== statusFilter) return false;
    return true;
  });
}

function sortPosts(posts) {
  return (Array.isArray(posts) ? posts.slice() : []).sort(function (a, b) {
    var ka = (a.date || '') + 'T' + (a.time || '00:00');
    var kb = (b.date || '') + 'T' + (b.time || '00:00');
    return ka < kb ? -1 : ka > kb ? 1 : 0;
  });
}

function buildWeeklySummary(posts, weekStart) {
  var stats = computeStats(posts, weekStart);
  var lines = [];
  lines.push('Social Media Content Plan — ' + formatWeekLabel(weekStart));
  lines.push(stats.totalThisWeek + ' post(s) planned this week.');
  lines.push('');
  var dates = getWeekDates(weekStart);
  dates.forEach(function (d) {
    var key = formatDateKey(d);
    var dayPosts = sortPosts(stats.weekPosts.filter(function (p) { return p.date === key; }));
    lines.push(formatDayLabel(d) + ':');
    if (!dayPosts.length) {
      lines.push('  (no posts)');
    } else {
      dayPosts.forEach(function (p) {
        var name = PLATFORMS[p.platform] ? PLATFORMS[p.platform].name : p.platform;
        var head = p.platform === 'youtube' && p.title ? p.title + ' — ' : '';
        lines.push('  • ' + p.time + ' · ' + name + ' · ' + p.pillar + ' · ' + p.status + ' — ' + head + String(p.text || '').replace(/\s+/g, ' ').slice(0, 140));
      });
    }
  });
  lines.push('');
  lines.push('Pillar balance: ' + stats.pillarBalance.map(function (b) { return b.pillar + ' ' + b.count; }).join(' · '));
  lines.push('Planned with Social Media Content Planner (front-end demo).');
  return lines.join('\n');
}

function exportToText(posts) {
  var sorted = sortPosts(posts);
  var lines = ['Social Media Content Plan — exported posts', ''];
  sorted.forEach(function (p, i) {
    var name = PLATFORMS[p.platform] ? PLATFORMS[p.platform].name : p.platform;
    lines.push((i + 1) + '. ' + p.date + ' ' + p.time + ' · ' + name + ' · ' + p.pillar + ' · ' + p.status);
    if (p.platform === 'youtube' && p.title) lines.push('   Title: ' + p.title);
    lines.push('   ' + String(p.text || '').replace(/\n/g, '\n   '));
    lines.push('');
  });
  if (!sorted.length) lines.push('(no posts)');
  return lines.join('\n');
}

function getBestTime(platform) {
  var p = PLATFORMS[platform] || PLATFORMS.instagram;
  return p.bestTimes[0];
}

function makeId() {
  return 'post-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}

/* ---------- Sample seed (current week, first load only) ---------- */

function buildSeedPosts(today) {
  var monday = getWeekStart(today || new Date());
  function day(offset) { return formatDateKey(addDays(monday, offset)); }
  return [
    { id: 'seed-1', platform: 'instagram', pillar: 'Educational', date: day(0), time: '11:00', status: 'Published', title: '', text: '3 CSS tricks I use on every project: clamp() for fluid type, aspect-ratio for media boxes, and :focus-visible for honest keyboard states. Save this for your next build. #WebDev #TechTips' },
    { id: 'seed-2', platform: 'linkedin', pillar: 'Behind-the-Scenes', date: day(1), time: '09:00', status: 'Scheduled', title: '', text: 'Behind the scenes: rebuilding my portfolio this week meant cutting three sections, not adding them. Clarity beats volume — here is what I kept and why.' },
    { id: 'seed-3', platform: 'x', pillar: 'Engagement', date: day(1), time: '18:00', status: 'Scheduled', title: '', text: 'Quick poll for developers: do you plan your content week on Sunday or wing it daily? I switched to Sunday planning and it stuck. #BuildInPublic' },
    { id: 'seed-4', platform: 'youtube', pillar: 'Educational', date: day(2), time: '19:00', status: 'Scheduled', title: 'Plan a week of social content in 20 minutes', text: 'In this video I walk through my weekly planning routine: pick pillars, batch captions, check character limits per platform, then export the plan. Timestamps in the description.' },
    { id: 'seed-5', platform: 'instagram', pillar: 'Promotional', date: day(3), time: '19:00', status: 'Draft', title: '', text: 'New demo live: a social media content planner built with vanilla JavaScript — weekly calendar, live character counters, and one-click export. Link in bio. #Portfolio #WebDeveloper' },
    { id: 'seed-6', platform: 'linkedin', pillar: 'Testimonial', date: day(3), time: '12:00', status: 'Scheduled', title: '', text: 'Grateful for this feedback from a recent WordPress project: faster pages, clearer structure, and a handover doc the team actually uses. Good process is a feature.' },
    { id: 'seed-7', platform: 'x', pillar: 'Educational', date: day(4), time: '09:00', status: 'Draft', title: '', text: 'X tip: 280 characters is a feature, not a limit. One idea, one line break, one question. That structure outperforms thread-dumping for reach.' },
    { id: 'seed-8', platform: 'instagram', pillar: 'Engagement', date: day(5), time: '11:00', status: 'Scheduled', title: '', text: 'Saturday question: what is the one tool you open first every morning? Mine is a plain weekly calendar — everything else hangs off it. Tell me yours below.' }
  ];
}

/* ============================================================
   DOM wiring (browser only)
   ============================================================ */

if (typeof document !== 'undefined') {
  var STORAGE_KEY = 'social-media-planner-v1';

  var state = {
    posts: [],
    weekStart: getWeekStart(new Date()),
    editingId: null
  };

  var els = {};
  function $(id) { return document.getElementById(id); }

  function loadPosts() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) { /* fall through to seed */ }
    var seed = buildSeedPosts(new Date());
    savePosts(seed);
    return seed;
  }

  function savePosts(posts) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); } catch (e) { /* storage unavailable */ }
  }

  function persist() { savePosts(state.posts); }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ----- Composer helpers ----- */

  function currentPlatform() { return els.platformSelect.value; }

  function updateCounters() {
    var platform = currentPlatform();
    var isYt = platform === 'youtube';
    els.ytTitleField.classList.toggle('hidden', !isYt);
    els.captionLabel.textContent = isYt ? 'YouTube description' : 'Caption / post text';

    var c = checkCharLimit(els.textInput.value, platform, 'caption');
    els.charCounter.textContent = c.count.toLocaleString('en-IN') + ' / ' + c.limit.toLocaleString('en-IN') + (c.over ? ' — over limit' : ' · ' + c.remaining + ' left');
    els.charCounter.className = 'counter-inline' + (c.over ? ' over' : c.near ? ' near' : '');
    var pct = Math.min(100, c.limit ? (c.count / c.limit) * 100 : 0);
    els.charMeter.style.width = pct + '%';
    els.charMeter.className = 'meter-fill' + (c.over ? ' over' : c.near ? ' near' : '');

    var titleOver = false;
    if (isYt) {
      var t = checkCharLimit(els.titleInput.value, 'youtube', 'title');
      titleOver = t.over;
      els.titleCounter.textContent = t.count + ' / ' + t.limit + (t.over ? ' — over limit' : '');
      els.titleCounter.className = 'counter-inline' + (t.over ? ' over' : t.near ? ' near' : '');
    }

    if (c.over || titleOver) {
      els.charWarning.textContent = c.over
        ? 'Over the ' + PLATFORMS[platform].name + ' limit by ' + Math.abs(c.remaining) + ' character(s). Shorten the text to save.'
        : 'YouTube title is over 100 characters. Shorten the title to save.';
      els.charWarning.classList.remove('hidden');
    } else if (c.near) {
      els.charWarning.textContent = 'Close to the limit — ' + c.remaining + ' character(s) left.';
      els.charWarning.classList.remove('hidden');
    } else {
      els.charWarning.classList.add('hidden');
    }
    els.saveBtn.disabled = c.over || titleOver;
    return { caption: c, titleOver: titleOver };
  }

  function updateBestTime() {
    var p = PLATFORMS[currentPlatform()];
    els.bestTimeHint.textContent = p.name + ': ' + p.bestTimeHint;
  }

  function updateHashtags() {
    var tags = suggestHashtags(els.textInput.value, els.pillarSelect.value, currentPlatform());
    els.hashtagList.innerHTML = '';
    if (!tags.length) {
      els.hashtagList.innerHTML = '<span class="muted">Start typing — suggestions will appear here.</span>';
      return;
    }
    tags.forEach(function (tag) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = tag;
      b.addEventListener('click', function () {
        els.textInput.value = appendHashtag(els.textInput.value, tag);
        updateCounters();
        updateHashtags();
        els.textInput.focus();
      });
      els.hashtagList.appendChild(b);
    });
  }

  function refreshComposer() {
    updateBestTime();
    updateCounters();
    updateHashtags();
  }

  function readForm() {
    return {
      id: state.editingId || makeId(),
      platform: currentPlatform(),
      pillar: els.pillarSelect.value,
      date: els.dateInput.value,
      time: els.timeInput.value,
      status: els.statusSelect.value,
      title: currentPlatform() === 'youtube' ? els.titleInput.value.trim() : '',
      text: els.textInput.value.trim()
    };
  }

  function resetForm(keepDate) {
    state.editingId = null;
    els.composerTitle.textContent = 'Compose a post';
    els.saveBtn.textContent = 'Add to calendar';
    els.editingBadge.classList.add('hidden');
    els.cancelEdit.classList.add('hidden');
    els.textInput.value = '';
    els.titleInput.value = '';
    els.statusSelect.value = 'Scheduled';
    if (!keepDate) {
      els.dateInput.value = formatDateKey(new Date());
      els.timeInput.value = getBestTime(currentPlatform());
    }
    els.formMessage.textContent = '';
    els.formMessage.classList.remove('error');
    refreshComposer();
  }

  function startEdit(post) {
    state.editingId = post.id;
    els.platformSelect.value = post.platform;
    els.pillarSelect.value = post.pillar;
    els.dateInput.value = post.date;
    els.timeInput.value = post.time;
    els.statusSelect.value = post.status;
    els.titleInput.value = post.title || '';
    els.textInput.value = post.text || '';
    els.composerTitle.textContent = 'Edit post';
    els.saveBtn.textContent = 'Save changes';
    els.editingBadge.classList.remove('hidden');
    els.cancelEdit.classList.remove('hidden');
    els.formMessage.textContent = '';
    refreshComposer();
    document.querySelector('[aria-label="Post composer"]').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ----- Rendering ----- */

  function renderStats() {
    var stats = computeStats(state.posts, state.weekStart);
    els.statWeekTotal.textContent = stats.totalThisWeek;
    els.statWeekRange.textContent = formatWeekLabel(state.weekStart);
    els.statPlatforms.innerHTML = Object.keys(PLATFORMS).map(function (key) {
      return '<li><span><span class="dot dot-' + key + '"></span>' + PLATFORMS[key].name + '</span><b>' + stats.perPlatform[key] + '</b></li>';
    }).join('');
    els.statStatus.innerHTML = STATUSES.map(function (s) {
      return '<li><span>' + s + '</span><b>' + stats.perStatus[s] + '</b></li>';
    }).join('');
    els.statPillars.innerHTML = stats.pillarBalance.map(function (b) {
      return '<div class="pillar-row"><div class="pillar-top"><span>' + escapeHtml(b.pillar) + '</span><b>' + b.count + ' · ' + b.percent + '%</b></div>' +
        '<div class="bar"><div class="bar-fill" style="width:' + b.percent + '%"></div></div></div>';
    }).join('');
  }

  function renderCalendar() {
    var today = new Date();
    var dates = getWeekDates(state.weekStart);
    els.weekLabel.textContent = formatWeekLabel(state.weekStart);
    els.calendar.innerHTML = '';
    dates.forEach(function (d) {
      var key = formatDateKey(d);
      var dayPosts = sortPosts(state.posts.filter(function (p) { return p.date === key; }));
      var col = document.createElement('div');
      col.className = 'day' + (isSameDay(d, today) ? ' today' : '');
      var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      col.innerHTML = '<div class="day-head"><span class="day-name">' + names[d.getDay()].slice(0, 3) + '</span>' +
        '<span class="day-date">' + formatDayLabel(d).split(' ').slice(1).join(' ') + '</span></div>' +
        (isSameDay(d, today) ? '<span class="today-tag">Today</span><div style="height:8px"></div>' : '');
      if (!dayPosts.length) {
        col.innerHTML += '<div class="day-empty">No posts</div>';
      } else {
        dayPosts.forEach(function (p) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'cal-post';
          b.title = 'Click to edit';
          var head = p.platform === 'youtube' && p.title ? p.title : p.text;
          b.innerHTML = '<span class="cp-top"><span><span class="dot dot-' + p.platform + '"></span>' + PLATFORMS[p.platform].name + '</span><span>' + escapeHtml(p.time) + '</span></span>' +
            '<span class="cp-text">' + escapeHtml(head) + '</span>' +
            '<span class="cp-top"><span>' + escapeHtml(p.pillar) + '</span><span>' + escapeHtml(p.status) + '</span></span>';
          b.addEventListener('click', function () { startEdit(p); });
          col.appendChild(b);
        });
      }
      els.calendar.appendChild(col);
    });
  }

  function renderPosts() {
    var filtered = sortPosts(filterPosts(state.posts, els.filterPlatform.value, els.filterStatus.value));
    els.postsCount.textContent = filtered.length + ' of ' + state.posts.length + ' post(s)';
    els.emptyState.classList.toggle('hidden', filtered.length > 0);
    els.postsList.innerHTML = '';
    filtered.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'post-card';
      var c = checkCharLimit(p.text, p.platform, 'caption');
      var html = '<div class="post-top"><span class="post-meta"><span class="dot dot-' + p.platform + '"></span><b style="color:var(--text)">' + PLATFORMS[p.platform].name + '</b> · ' + escapeHtml(p.pillar) + ' · ' + escapeHtml(p.date) + ' ' + escapeHtml(p.time) + ' · ' + c.count + '/' + c.limit + ' chars</span>' +
        '<span class="pill pill-' + escapeHtml(p.status) + '">' + escapeHtml(p.status) + '</span></div>';
      if (p.platform === 'youtube' && p.title) html += '<p class="post-title">' + escapeHtml(p.title) + '</p>';
      html += '<p class="post-text">' + escapeHtml(p.text) + '</p>';
      card.innerHTML = html;

      var statusRow = document.createElement('div');
      statusRow.className = 'status-actions';
      STATUSES.forEach(function (s) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-small' + (p.status === s ? ' active' : '');
        b.textContent = s === 'Published' ? 'Mark Published' : s;
        b.addEventListener('click', function () {
          p.status = s;
          persist();
          renderAll();
        });
        statusRow.appendChild(b);
      });
      card.appendChild(statusRow);

      var actions = document.createElement('div');
      actions.className = 'post-actions';
      var editBtn = document.createElement('button');
      editBtn.type = 'button'; editBtn.className = 'btn btn-small btn-soft'; editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', function () { startEdit(p); });
      var delBtn = document.createElement('button');
      delBtn.type = 'button'; delBtn.className = 'btn btn-small btn-danger'; delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', function () {
        state.posts = state.posts.filter(function (x) { return x.id !== p.id; });
        if (state.editingId === p.id) resetForm(true);
        persist();
        renderAll();
      });
      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      card.appendChild(actions);
      els.postsList.appendChild(card);
    });
  }

  function renderAll() {
    renderStats();
    renderCalendar();
    renderPosts();
  }

  /* ----- Export ----- */

  function download(filename, content, type) {
    var blob = new Blob([content], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
  }

  function exportMessage(msg, isError) {
    els.exportMessage.textContent = msg;
    els.exportMessage.classList.toggle('error', !!isError);
  }

  /* ----- Init ----- */

  function init() {
    ['platformSelect', 'pillarSelect', 'dateInput', 'timeInput', 'statusSelect', 'titleInput', 'textInput',
     'charCounter', 'titleCounter', 'charMeter', 'charWarning', 'ytTitleField', 'captionLabel',
     'bestTimeHint', 'useBestTime', 'hashtagList', 'composerForm', 'saveBtn', 'cancelEdit', 'clearBtn',
     'composerTitle', 'editingBadge', 'formMessage', 'calendar', 'weekLabel', 'prevWeek', 'nextWeek', 'thisWeek',
     'statWeekTotal', 'statWeekRange', 'statPlatforms', 'statPillars', 'statStatus',
     'postsList', 'postsCount', 'emptyState', 'filterPlatform', 'filterStatus',
     'exportTxt', 'exportJson', 'copySummary', 'exportMessage', 'resetDemo'
    ].forEach(function (id) { els[id] = $(id); });

    state.posts = loadPosts();

    els.platformSelect.addEventListener('change', refreshComposer);
    els.pillarSelect.addEventListener('change', updateHashtags);
    els.textInput.addEventListener('input', function () { updateCounters(); updateHashtags(); });
    els.titleInput.addEventListener('input', updateCounters);

    els.useBestTime.addEventListener('click', function () {
      els.timeInput.value = getBestTime(currentPlatform());
      if (!els.dateInput.value) els.dateInput.value = formatDateKey(new Date());
      els.formMessage.textContent = 'Best time applied: ' + els.timeInput.value + ' (' + PLATFORMS[currentPlatform()].bestTimeHint + ')';
      els.formMessage.classList.remove('error');
    });

    els.composerForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var post = readForm();
      var result = validatePost(post);
      if (!result.ok) {
        els.formMessage.textContent = result.errors.join(' ');
        els.formMessage.classList.add('error');
        return;
      }
      if (state.editingId) {
        state.posts = state.posts.map(function (p) { return p.id === state.editingId ? post : p; });
        els.formMessage.textContent = 'Post updated.';
      } else {
        state.posts.push(post);
        els.formMessage.textContent = 'Post added to the calendar.';
      }
      els.formMessage.classList.remove('error');
      persist();
      // Jump the calendar to the week containing the saved post.
      state.weekStart = getWeekStart(parseDateKey(post.date) || new Date());
      renderAll();
      resetForm(true);
      els.formMessage.textContent = 'Saved. The calendar is showing the week of ' + post.date + '.';
    });

    els.cancelEdit.addEventListener('click', function () { resetForm(true); });
    els.clearBtn.addEventListener('click', function () { resetForm(false); });

    els.prevWeek.addEventListener('click', function () { state.weekStart = addDays(state.weekStart, -7); renderAll(); });
    els.nextWeek.addEventListener('click', function () { state.weekStart = addDays(state.weekStart, 7); renderAll(); });
    els.thisWeek.addEventListener('click', function () { state.weekStart = getWeekStart(new Date()); renderAll(); });

    els.filterPlatform.addEventListener('change', renderPosts);
    els.filterStatus.addEventListener('change', renderPosts);

    els.exportTxt.addEventListener('click', function () {
      download('content-plan.txt', exportToText(sortPosts(state.posts)), 'text/plain');
      exportMessage('Downloaded content-plan.txt (' + state.posts.length + ' post(s)).');
    });
    els.exportJson.addEventListener('click', function () {
      download('content-plan.json', JSON.stringify(sortPosts(state.posts), null, 2), 'application/json');
      exportMessage('Downloaded content-plan.json (' + state.posts.length + ' post(s)).');
    });
    els.copySummary.addEventListener('click', function () {
      var summary = buildWeeklySummary(state.posts, state.weekStart);
      function done() { exportMessage('Weekly summary copied to clipboard.'); }
      function fail() { exportMessage('Copy failed — your browser blocked clipboard access. Use Download .txt instead.', true); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(done, fail);
      } else {
        var ta = document.createElement('textarea');
        ta.value = summary;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy') ? done() : fail(); } catch (e) { fail(); }
        ta.remove();
      }
    });

    els.resetDemo.addEventListener('click', function () {
      state.posts = buildSeedPosts(new Date());
      state.weekStart = getWeekStart(new Date());
      persist();
      resetForm(false);
      renderAll();
      exportMessage('Demo data reset — 8 sample posts seeded for this week.');
    });

    resetForm(false);
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

/* Node export guard — lets the pure logic be unit-tested outside the browser. */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PLATFORMS: PLATFORMS,
    PILLARS: PILLARS,
    STATUSES: STATUSES,
    getCharLimit: getCharLimit,
    countChars: countChars,
    checkCharLimit: checkCharLimit,
    validatePost: validatePost,
    getWeekStart: getWeekStart,
    addDays: addDays,
    getWeekDates: getWeekDates,
    formatDateKey: formatDateKey,
    parseDateKey: parseDateKey,
    isSameDay: isSameDay,
    isInWeek: isInWeek,
    formatDayLabel: formatDayLabel,
    formatWeekLabel: formatWeekLabel,
    extractKeywords: extractKeywords,
    toHashtag: toHashtag,
    suggestHashtags: suggestHashtags,
    appendHashtag: appendHashtag,
    computeStats: computeStats,
    filterPosts: filterPosts,
    sortPosts: sortPosts,
    buildWeeklySummary: buildWeeklySummary,
    exportToText: exportToText,
    getBestTime: getBestTime,
    buildSeedPosts: buildSeedPosts
  };
}
