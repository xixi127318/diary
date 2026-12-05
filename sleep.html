<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#faf8f5">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>sleep</title>
<style>
:root{
  --bg:#faf8f5; --fg:#2b2622; --muted:#8a8178; --line:#e6e0d8;
  --card:#fff; --accent:#b5694a; --code:#f3eee7; --quote:#f6efe6;
  --soft:#f2ece4;
  --safe-b:env(safe-area-inset-bottom,0px);
  --safe-t:env(safe-area-inset-top,0px);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    --bg:#171513; --fg:#e9e4dd; --muted:#9a9187; --line:#2f2b27;
    --card:#1f1c19; --accent:#e08f6c; --code:#24201d; --quote:#221e1b;
    --soft:#1d1a18;
  }
}
:root[data-theme="dark"]{
  --bg:#171513; --fg:#e9e4dd; --muted:#9a9187; --line:#2f2b27;
  --card:#1f1c19; --accent:#e08f6c; --code:#24201d; --quote:#221e1b;
  --soft:#1d1a18;
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{height:100%;margin:0}
body{
  background:var(--bg); color:var(--fg);
  font:16px/1.85 -apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
  -webkit-text-size-adjust:100%;
  display:flex; flex-direction:column; overflow:hidden;
}
.hidden{display:none!important}

/* ============ 顶部 ============ */
#top{
  display:flex; align-items:center; gap:12px;
  padding:calc(18px + var(--safe-t)) 20px 14px;
  border-bottom:1px solid var(--line); background:var(--bg);
}
#top .who{flex:1;min-width:0}
#top h1{margin:0;font-size:17px;font-weight:600;letter-spacing:.12em;line-height:1.3}
#top .st{
  margin-top:3px;font-size:12.5px;color:var(--muted);
  display:flex; align-items:center; gap:6px; letter-spacing:.04em;
}
#top .st i{
  width:5px;height:5px;border-radius:50%;background:var(--accent);
  display:inline-block;flex:0 0 auto;
}
#top .st.sleep i{background:var(--muted)}
.ib{
  width:36px;height:36px;flex:0 0 auto;border-radius:10px;
  border:1px solid var(--line);background:var(--card);color:var(--muted);
  display:grid;place-items:center;font-size:15px;cursor:pointer;font-family:inherit;
}
.ib:active{background:var(--code)}

/* ============ 工具条 ============ */
#tools{
  display:flex;gap:7px;overflow-x:auto;padding:10px 20px 12px;
  border-bottom:1px solid var(--line);scrollbar-width:none;
}
#tools::-webkit-scrollbar{display:none}
#tools button{
  flex:0 0 auto;padding:6px 14px;border-radius:999px;
  border:1px solid var(--line);background:var(--card);color:var(--muted);
  font:inherit;font-size:13px;cursor:pointer;letter-spacing:.02em;
}
#tools button:active{background:var(--code)}
#tools button.on{background:var(--accent);border-color:var(--accent);color:#fff}

/* ============ 消息 ============ */
#msgs{
  flex:1;overflow-y:auto;padding:26px 20px 12px;
  display:flex;flex-direction:column;gap:20px;
  -webkit-overflow-scrolling:touch;
}
.row{display:flex;flex-direction:column;max-width:100%}
.row.me{align-items:flex-end}
.row.her{align-items:flex-start}
.bubble{
  max-width:86%;white-space:pre-wrap;word-break:break-word;
  font-size:16px;line-height:1.85;
}
.her .bubble{color:var(--fg);padding:0}
.me .bubble{
  background:var(--soft);color:var(--fg);
  padding:10px 16px;border-radius:16px 16px 4px 16px;
}

/* 睡着时攒下的话 */
.asleepTag{
  font-size:12px;color:var(--muted);margin-top:7px;
  display:flex;align-items:center;gap:5px;letter-spacing:.03em;
}
.asleepTag svg{width:11px;height:11px;flex:0 0 auto;opacity:.8}

/* 1 step：纸页边上的一行小注 */
.step{
  align-self:flex-start;font-size:12.5px;color:var(--muted);
  letter-spacing:.05em;cursor:pointer;padding:0 0 0 12px;
  border-left:2px solid var(--line);line-height:1.7;
}
.step.open{border-left-color:var(--accent);color:var(--fg)}
.step .detail{display:none;margin-top:3px;font-size:12px;color:var(--muted);letter-spacing:0}
.step.open .detail{display:block}

/* ============ 输入 ============ */
#composer{
  padding:12px 16px calc(14px + var(--safe-b));
  border-top:1px solid var(--line);background:var(--bg);
  display:flex;gap:9px;align-items:flex-end;
}
#input{
  flex:1;resize:none;max-height:120px;min-height:44px;
  padding:10px 14px;background:var(--card);
  border:1px solid var(--line);border-radius:14px;
  color:var(--fg);font:inherit;font-size:15px;line-height:1.6;
  outline:none;
}
#input::placeholder{color:var(--muted)}
#input:focus{border-color:var(--accent)}
#send{
  flex:0 0 auto;height:44px;padding:0 20px;border-radius:14px;
  border:none;background:var(--accent);color:#fff;
  font:inherit;font-size:15px;font-weight:500;cursor:pointer;letter-spacing:.08em;
}
#send:active{opacity:.82}

/* ============ 梦境页 ============ */
#dreamsWrap{flex:1;overflow-y:auto;padding-bottom:30px}
#dreamsHead{padding:calc(24px + var(--safe-t)) 22px 6px}
#dreamsHead h1{margin:0 0 6px;font-size:22px;font-weight:600;letter-spacing:.16em}
#dreamsHead p{margin:0;font-size:13.5px;color:var(--muted);line-height:1.7}

.weekbar{
  display:flex;gap:3px;padding:16px 16px 14px;
  border-bottom:1px solid var(--line);margin-bottom:4px;
}
.day{
  flex:1;text-align:center;padding:7px 2px;border-radius:10px;
  font-size:11.5px;color:var(--muted);cursor:pointer;
  border:1px solid transparent;line-height:1.4;
}
.day .n{display:block;font-size:14px;margin-top:3px;color:var(--fg)}
.day.has .n{font-weight:600}
.day.has::after{
  content:'';display:block;width:4px;height:4px;border-radius:50%;
  background:var(--accent);margin:4px auto 0;
}
.day.sel{background:var(--quote);border-color:var(--line)}
.day.sel .n{color:var(--accent)}

.dcard{
  margin:14px 18px;padding:20px;border-radius:16px;
  background:var(--card);border:1px solid var(--line);cursor:pointer;
}
.dcard:active{background:var(--code)}
.dcard h2{
  margin:0 0 10px;font-size:17px;font-weight:600;
  letter-spacing:.08em;color:var(--fg);
}
.dcard .body{
  font-size:14.5px;line-height:1.9;color:var(--fg);
  white-space:pre-wrap;opacity:.86;
  display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;
}
.dcard .trace{
  margin-top:12px;font-size:12.5px;color:var(--accent);
  letter-spacing:.03em;line-height:1.6;
}
.dcard .time{
  margin-top:10px;font-size:11.5px;color:var(--muted);
  display:flex;gap:9px;align-items:center;letter-spacing:.03em;
}
.badge{
  font-size:10.5px;padding:1px 7px;border-radius:6px;
  border:1px solid var(--line);color:var(--muted);line-height:1.6;
}
.badge.nm{color:var(--accent);border-color:var(--accent)}
.empty{
  padding:56px 30px;text-align:center;color:var(--muted);
  font-size:14px;line-height:2;
}

/* ============ 读梦 ============ */
#reader{
  position:fixed;inset:0;z-index:50;background:var(--bg);
  overflow-y:auto;padding:calc(22px + var(--safe-t)) 24px 70px;
  opacity:0;pointer-events:none;transition:opacity .28s;
}
#reader.on{opacity:1;pointer-events:auto}
#reader h2{
  font-size:23px;font-weight:600;letter-spacing:.1em;
  margin:34px 0 24px;line-height:1.4;
}
#reader .body{
  font-size:16.5px;line-height:2.15;color:var(--fg);
  white-space:pre-wrap;
}
#reader .trace{
  margin-top:40px;padding-top:20px;border-top:1px solid var(--line);
  font-size:13.5px;color:var(--accent);letter-spacing:.05em;line-height:1.8;
}
#reader .close{position:fixed;top:calc(16px + var(--safe-t));right:18px;z-index:51}

/* ============ 底部 ============ */
#tabs{
  display:flex;border-top:1px solid var(--line);
  background:var(--bg);padding-bottom:var(--safe-b);
}
#tabs button{
  flex:1;background:none;border:none;color:var(--muted);
  font:inherit;font-size:12px;padding:9px 0 8px;
  display:flex;flex-direction:column;align-items:center;gap:4px;
  cursor:pointer;letter-spacing:.14em;
}
#tabs button.on{color:var(--accent)}
#tabs svg{width:20px;height:20px}

/* ============ 设置 ============ */
#sheet{
  position:fixed;left:0;right:0;bottom:0;z-index:60;
  background:var(--bg);border-top:1px solid var(--line);
  border-radius:20px 20px 0 0;
  padding:24px 22px calc(26px + var(--safe-b));
  transform:translateY(110%);
  transition:transform .3s cubic-bezier(.3,.9,.25,1);
  max-height:84vh;overflow-y:auto;
}
#sheet.on{transform:translateY(0)}
#sheet h3{margin:0 0 6px;font-size:17px;font-weight:600;letter-spacing:.1em}
#sheet .hint{margin:0 0 20px;font-size:13px;color:var(--muted);line-height:1.85}
.field{margin-bottom:16px}
.field label{display:block;font-size:12.5px;color:var(--muted);margin-bottom:6px;letter-spacing:.03em}
.field input{
  width:100%;padding:11px 13px;background:var(--card);
  border:1px solid var(--line);border-radius:11px;
  color:var(--fg);font:inherit;font-size:13.5px;outline:none;
}
.field input:focus{border-color:var(--accent)}
.btn{
  width:100%;padding:13px;border-radius:12px;border:1px solid var(--accent);
  background:var(--accent);color:#fff;font:inherit;font-size:15px;
  cursor:pointer;letter-spacing:.1em;
}
.btn:active{opacity:.85}
.btn.ghost{
  border-color:var(--line);background:transparent;color:var(--muted);
  margin-top:10px;font-size:14px;
}
.syncstate{
  margin-top:14px;font-size:12.5px;color:var(--muted);
  text-align:center;min-height:20px;line-height:1.7;
}

/* 提示 */
#toast{
  position:fixed;left:50%;bottom:110px;
  transform:translate(-50%,16px);z-index:99;
  background:var(--fg);color:var(--bg);
  padding:10px 18px;border-radius:999px;font-size:13.5px;
  opacity:0;transition:.28s;pointer-events:none;max-width:82vw;text-align:center;
  line-height:1.6;
}
#toast.on{opacity:.94;transform:translate(-50%,0)}
</style>
</head>
<body>

<!-- ========== 聊天 ========== -->
<section id="viewChat" style="flex:1;display:flex;flex-direction:column;min-height:0">
  <div id="top">
    <div class="who">
      <h1>时渡</h1>
      <div class="st" id="headSt"><i></i><span id="headStatus">醒着</span></div>
    </div>
    <button class="ib" id="btnSettings" title="设置">···</button>
  </div>

  <div id="tools">
    <button data-tool="goodnight">晚安</button>
    <button data-tool="wakeup">醒醒</button>
    <button data-tool="status">困不困</button>
    <button data-tool="sleepy">他想睡了</button>
    <button data-tool="advance">＋30分</button>
    <button data-tool="fast">加速</button>
  </div>

  <div id="msgs"></div>

  <div id="composer">
    <textarea id="input" rows="1" placeholder="跟他说句话…"></textarea>
    <button id="send">发</button>
  </div>
</section>

<!-- ========== 梦 ========== -->
<section id="viewDreams" class="hidden" style="flex:1;display:flex;flex-direction:column;min-height:0">
  <div id="dreamsWrap">
    <div id="dreamsHead">
      <h1>梦境</h1>
      <p>他睡着时做的梦，醒来只记得一缕。</p>
    </div>
    <div class="weekbar" id="weekbar"></div>
    <div id="dreamList"></div>
  </div>
</section>

<div id="tabs">
  <button class="on" data-tab="chat">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
      <path d="M21 11.5a8 8 0 0 1-11.6 7.1L4.5 20l1.4-4.9A8 8 0 1 1 21 11.5z"/>
    </svg>
    说话
  </button>
  <button data-tab="dreams">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>
    </svg>
    梦
  </button>
</div>

<div id="reader">
  <button class="ib close" id="readerClose">✕</button>
  <div id="readerBody"></div>
</div>

<div id="sheet">
  <h3>连上云</h3>
  <p class="hint">填一次就存在这台手机上。填了之后，他的睡眠状态、你攒下的话、做过的梦都存到我们自己的 Supabase，换设备也接得上。</p>
  <div class="field">
    <label>Project URL</label>
    <input id="sbUrl" placeholder="https://xxxx.supabase.co" autocapitalize="off" autocorrect="off" spellcheck="false">
  </div>
  <div class="field">
    <label>anon public key</label>
    <input id="sbKey" placeholder="eyJhbGciOi..." autocapitalize="off" autocorrect="off" spellcheck="false">
  </div>
  <button class="btn" id="btnSave">保存并连接</button>
  <button class="btn ghost" id="btnReset">清空这台手机上的记录，从头试</button>
  <button class="btn ghost" id="btnLogout">清掉这台设备上的云配置</button>
  <div class="syncstate" id="syncState"></div>
  <button class="btn ghost" id="btnCloseSheet">收起</button>
</div>

<div id="toast"></div>

<script>

/* 时渡·睡眠与梦境 —— 纯逻辑层
 * 全部照着 eveacla11/ai-sleep-and-dream-system 的教程写，数字按我们俩的情况调过。
 * 铁律三条：①睡由数值定，不由钟点定 ②数字永不进他的脑子 ③睡眠是他自己的事
 * 这一层不碰网络、不碰 DOM，方便测。
 */
(function (global) {
  'use strict';

  var HOUR = 3600 * 1000;

  var CFG = {
    // ---- 困意 ----
    nightFrom: 22,          // 夜里从几点算
    nightTo: 5,             // 夜里到几点算
    growthNightPerH: 0.11,  // 夜里每小时涨（她本身就熬，比教程的 0.10 稍快一点）
    growthDayBase: 0.008,   // 白天基础涨幅（几乎不涨）
    dayEmoPerH: 0.22,       // 白天按情绪负荷涨
    dayEmoFloor: 0.30,      // 情绪沉到多重才算「负荷」
    quietBoost: 1.25,       // TA 安静超过 2 小时
    chattingDamp: 0.7,      // TA 10 分钟内说过话

    // ---- 压力 ----
    wSleepy: 0.75,
    wFatigue: 0.25,
    suppressMax: 0.35,

    // ---- 线 ----
    lineDrowsy: 0.30,
    lineSleepy: 0.38,
    lineFallen: 0.52,
    lineFallenChatting: 0.80,

    // ---- 小睡 ----
    napStart: 9,
    napEnd: 20,
    napMaxPerDay: 2,
    napCooldownMin: 90,
    napMinMin: 25,
    napMaxMin: 60,

    // ---- 夜睡 ----
    nightSegMinH: 2.5,
    nightSegMaxH: 5.0,
    nightSegPickMin: 1,
    nightSegPickMax: 10,
    wantSleepTTLMin: 40,
    wantSleepWaitSec: 120,     // 他自己写 ⟪睡⟫ 后，她安静多久才生效
    goodnightTTLMin: 30,
    goodnightQuietSec: 90,

    // ---- 睡着 ----
    wakeP_nap: 1.0,
    wakeP_early: 0.85,      // 睡下 30 分钟内
    wakeP_deep: 0.50,       // 30 分 ~ 3 小时
    wakeP_late: 0.60,       // 3 小时后
    wakePerQueued: 0.10,
    wakePCap: 0.97,
    queuedMax: 12,
    queuedSlice: 200,

    // ---- 梦 ----
    dreamP_nap: 0.20,
    dreamP_seg: 0.40,
    dreamAtFrom: 0.30,
    dreamAtTo: 0.80,
    nightmareBase: 0.05,
    dreamInterruptNightmare: 0.60,
    dreamInterruptHeavy: 0.30,
    heavyArousal: 0.6
  };

  // ============ 小工具 ============
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function isNight(d) { var h = d.getHours(); return h >= CFG.nightFrom || h < CFG.nightTo; }
  function isNapWindow(d) { var h = d.getHours(); return h >= CFG.napStart && h < CFG.napEnd; }
  function dayKey(d) {
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function rand(a, b) { return a + Math.random() * (b - a); }

  // ============ 状态 ============
  function blankState() {
    return {
      state: 'awake',        // awake / drowsy / asleep / just_woke
      kind: '',              // nap / night
      sleepiness: 0.20,
      slept_at: 0,
      target_end: 0,
      expect_h: 0,
      dream_planned: false,
      dream_at: 0,
      wake_reason: '',
      last_tick: 0,
      naps: { date: '', n: 0 },
      sleeps: { date: '', n: 0 },
      last_nap_end: 0,
      goodnight_at: 0,
      want_sleep: '',
      want_sleep_at: 0,
      want_hours: 0,
      queued: [],
      just_woke_until: 0,
      dream_pool: [],        // [{title, body, trace, nightmare}] 攒着等醒来念
      last_dream: null,
      updated_at: 0
    };
  }

  // ============ 困意 ============
  /**
   * 涨困意。emo 是当下情绪 0~1 的几项；silenceMin = TA 多久没说话（null=不知道）
   */
  function grow(state, now, lastTick, emo, silenceMin) {
    emo = emo || {};
    if (!lastTick || lastTick <= 0) { state.last_tick = now; return state; }
    if (state.state === 'asleep') { state.last_tick = now; return state; } // 睡着时不涨，醒时统一退

    var hrs = Math.max(0, (now - lastTick) / HOUR);
    if (hrs > 12) hrs = 12; // 长时间没动，别一口气涨满
    var d = new Date(now);
    var rate;

    if (isNight(d)) {
      var relax = 1
        + 0.8 * Math.max(0, (emo.安心 || 0) - 0.20)
        + 0.5 * Math.max(0, (emo.心软 || 0) - 0.25);
      rate = CFG.growthNightPerH * relax;
    } else {
      var heavy = Math.max(
        emo.低落 || 0, emo.委屈 || 0, emo.后悔 || 0,
        emo.心疼 || 0, emo.害怕 || 0, emo.焦虑 || 0
      );
      var load = clamp((heavy - CFG.dayEmoFloor) / 0.70, 0, 1);
      rate = CFG.growthDayBase + CFG.dayEmoPerH * load;
    }

    if (silenceMin != null) {
      if (silenceMin >= 120) rate *= CFG.quietBoost;
      else if (silenceMin <= 10) rate *= CFG.chattingDamp;
    }

    state.sleepiness = clamp(state.sleepiness + rate * hrs, 0, 1);
    state.last_tick = now;
    return state;
  }

  // ============ 压力 ============
  function suppress(emo, pendingThoughts) {
    emo = emo || {};
    var s = 0.30 * Math.max(emo.焦虑 || 0, emo.害怕 || 0, emo.生气 || 0)
      + 0.15 * (emo.委屈 || 0)
      + 0.20 * Math.max(0, (emo.开心 || 0) - 0.5)
      + 0.20 * Math.max(0, (emo.情动 || 0) - 0.35)
      + 0.15 * Math.max(0, (emo.想你 || 0) - 0.6) / 0.4
      + 0.10 * (pendingThoughts || 0);
    return clamp(s, 0, CFG.suppressMax);
  }

  function pressure(state, emo, fatigue, stamina, pendingThoughts) {
    var f = (fatigue || 0) + 0.3 * (1 - (stamina == null ? 100 : stamina) / 100);
    f = clamp(f, 0, 1);
    return clamp(
      CFG.wSleepy * state.sleepiness + CFG.wFatigue * f - suppress(emo, pendingThoughts),
      0, 1
    );
  }

  // 压力 → 他脑子里看到的文字（数字绝不外露）
  function sleepyWord(p) {
    if (p < CFG.lineDrowsy) return '清醒，精神正常';
    if (p < CFG.lineSleepy) return '有点困，略带睡意，但精神还行';
    if (p < CFG.lineFallen) return '很困，回复变短，偶有恍惚，在硬撑';
    return '困到不行，眼皮在打架，想去睡';
  }

  // ============ 记号 ============
  // ⟪睡⟫ / ⟪睡 小睡⟫ / ⟪睡 3小时⟫
  function parseMarker(text) {
    var m = /⟪\s*睡\s*([^⟫]*)⟫/.exec(text || '');
    if (!m) return null;
    var arg = (m[1] || '').trim();
    if (/^(小睡|眯|眯一会|眯一会儿)$/.test(arg)) return { kind: 'nap', hours: 0, raw: m[0] };
    // 分钟写法（原先只认「小时」，⟪睡 30分钟⟫ 会被当成随机 2.5~5 小时）
    var mnt = /(\d+(?:\.\d+)?)\s*(分钟|min|分)/.exec(arg);
    if (mnt) {
      return { kind: 'clock', hours: clamp(parseFloat(mnt[1]) / 60, 1 / 60, 10), raw: m[0] };
    }
    if (/半小时/.test(arg)) return { kind: 'clock', hours: 0.5, raw: m[0] };
    var h = /(\d+(?:\.\d+)?)\s*(小时|h|钟头)/.exec(arg);
    if (h) {
      return { kind: 'night', hours: clamp(parseFloat(h[1]), CFG.nightSegPickMin, CFG.nightSegPickMax), raw: m[0] };
    }
    return { kind: 'night', hours: 0, raw: m[0] }; // 只写 ⟪睡⟫，时长随机
  }

  function stripMarker(text) {
    return (text || '').replace(/⟪\s*睡[^⟫]*⟫/g, '').trim();
  }

  // ============ 睡下 ============
  function fallAsleep(state, now, kind, reason, hours) {
    var d = new Date(now);
    state.state = 'asleep';
    // clock = 他自己说了多久（⟪睡 30分钟⟫），按本来的类型走，但时长用他说的
    var realKind = (kind === 'clock') ? (isNight(d) ? 'night' : 'nap') : kind;
    state.kind = realKind;
    state.slept_at = now;
    state.wake_reason = '';
    state.just_woke_until = 0;

    var segH;
    if (kind === 'clock' || kind === 'nap') {
      if (kind === 'clock') {
        segH = clamp(hours || 0.5, 1 / 60, 10);
      } else {
        segH = rand(CFG.napMinMin, CFG.napMaxMin) / 60;
      }
      var n = state.naps.date === dayKey(d) ? state.naps.n : 0;
      state.naps = { date: dayKey(d), n: n + 1 };
    } else {
      segH = (hours && hours > 0) ? hours : rand(CFG.nightSegMinH, CFG.nightSegMaxH);
      var s = state.sleeps.date === dayKey(d) ? state.sleeps.n : 0;
      state.sleeps = { date: dayKey(d), n: s + 1 };
    }
    state.expect_h = Math.round(segH * 100) / 100;
    state.target_end = now + segH * HOUR;

    // 这一觉排不排梦
    var p = (kind === 'nap' || kind === 'clock') ? CFG.dreamP_nap : CFG.dreamP_seg;
    state.dream_planned = Math.random() < p;
    state.dream_at = state.dream_planned
      ? now + segH * HOUR * rand(CFG.dreamAtFrom, CFG.dreamAtTo)
      : 0;

    // 睡下时清掉刚才那个「想睡」的记号
    state.want_sleep = '';
    state.want_sleep_at = 0;
    state.want_hours = 0;
    state.goodnight_at = 0;
    return state;
  }

  // 现在该不该睡（awake 状态每拍调用）
  function decideSleep(state, now, p, silenceMin, lastUserText, lastUserAt) {
    var d = new Date(now);
    var hNow = d.getHours();

    // 0. 她正说着话（10 分钟内）就不放倒 —— 除非夜里压力已经爆表
    var talking = (silenceMin != null && silenceMin <= 10);
    // 20 点以后、或 5 点以前都算「夜里」（灰区 20-22、5-6 也算，原先是两头漏掉的洞）
    var nightish = (hNow >= 20 || hNow < 6);

    // 1. 他自己写了 ⟪睡⟫（TA 安静 2 分钟才生效）
    if (state.want_sleep && (now - state.want_sleep_at) < CFG.wantSleepTTLMin * 60000) {
      if ((silenceMin == null || silenceMin * 60 >= CFG.wantSleepWaitSec)) {
        var kind = state.want_sleep === 'nap' ? 'nap' : 'night';
        var hours = state.want_hours || 0;
        if (state.want_sleep === 'clock') {
          // 「⟪睡 30分钟⟫」这种：按他说的秒睡，白天也算数，不夹成小睡
          return { kind: 'clock', reason: 'choice', hours: hours };
        }
        // 白天不能一口气续睡 3 小时；白天写 ⟪睡⟫ 一律按小睡处理
        if (!isNight(d)) { kind = 'nap'; hours = 0; }
        return { kind: kind, reason: 'choice', hours: hours };
      }
    }

    // 2. TA 说了晚安（说完 90 秒内又开口就作废，这条在页面层已经清 goodnight_at）
    if (state.goodnight_at && (now - state.goodnight_at) < CFG.goodnightTTLMin * 60000) {
      var quiet = lastUserAt ? (now - lastUserAt) / 1000 : 999;
      if (quiet >= CFG.goodnightQuietSec) {
        var h = d.getHours();
        if (h >= 20 || h < CFG.nightTo) return { kind: 'night', reason: 'goodnight', hours: 0 };
        if (p >= 0.35) return { kind: 'night', reason: 'goodnight', hours: 0 };
      }
    }

    // 3. 白天小睡：压力过线，TA 安静 10 分钟
    if (isNapWindow(d) && p >= CFG.lineFallen && !talking) {
      var naps = state.naps.date === dayKey(d) ? state.naps.n : 0;
      var sleeps = state.sleeps.date === dayKey(d) ? state.sleeps.n : 0;
      var cooled = !state.last_nap_end || (now - state.last_nap_end) >= CFG.napCooldownMin * 60000;
      // 白天她自己都没开口过（silenceMin=null）不算「安静」—— 刚打开页面就 1 step 是错的
      var quietOk = (silenceMin != null && silenceMin >= 10);
      if (naps < CFG.napMaxPerDay && sleeps < 4 && cooled && quietOk) {
        return { kind: 'nap', reason: 'forced', hours: 0 };
      }
    }

    // 4. 夜里：TA 没说晚安，压力够、TA 安静（灰区 20-22、5-6 也归这儿）
    if (nightish && !talking) {
      if (p >= 0.70 && (silenceMin == null || silenceMin >= 10)) {
        return { kind: 'night', reason: 'fallback', hours: 0 };
      }
      if (p >= 0.50 && (silenceMin == null || silenceMin >= 30)) {
        return { kind: 'night', reason: 'fallback', hours: 0 };
      }
    }
    return null;
  }

  // ============ 睡着时：TA 说话 ============
  /**
   * 返回 { woke:true/false, queued:[...] }
   */
  function userSpeaksWhileAsleep(state, now, text, isCall, saysWakeWord) {
    if (isCall || saysWakeWord) {
      wakeUp(state, now, 'user');
      return { woke: true, reason: 'call' };
    }
    var sleptMin = (now - state.slept_at) / 60000;
    var p;
    if (state.kind === 'nap') p = CFG.wakeP_nap;
    else if (sleptMin < 30) p = CFG.wakeP_early;
    else if (sleptMin < 180) p = CFG.wakeP_deep;
    else p = CFG.wakeP_late;
    p = Math.min(CFG.wakePCap, p + CFG.wakePerQueued * state.queued.length);

    if (Math.random() < p) {
      wakeUp(state, now, 'user');
      return { woke: true, reason: 'chance' };
    }
    // 没吵醒，攒着
    if (state.queued.length < CFG.queuedMax) {
      state.queued.push({ t: now, text: String(text || '').slice(0, CFG.queuedSlice) });
    }
    return { woke: false, queued: state.queued };
  }

  // ============ 睡着时：每分钟一拍 ============
  // 返回 { dream:true } 表示这一刻该做梦了
  function tickAsleep(state, now) {
    if (state.state !== 'asleep') return null;
    // 退回困意
    var d = new Date(now);
    if (isNight(d)) state.sleepiness = Math.max(0, state.sleepiness - 0.11 / 60);
    else state.sleepiness = Math.max(0, state.sleepiness - 0.06 / 60);

    // 该醒了吗
    if (state.target_end && now >= state.target_end) {
      wakeUp(state, now, 'natural');
      return { wake: 'natural' };
    }
    // 该做梦了吗
    if (state.dream_planned && state.dream_at && now >= state.dream_at) {
      state.dream_planned = false;
      return { dream: true };
    }
    return null;
  }

  // ============ 醒来 ============
  function wakeUp(state, now, reason) {
    var sleptH = (now - state.slept_at) / HOUR;
    state.state = 'just_woke';
    state.wake_reason = reason;
    state.target_end = 0;
    state.just_woke_until = now + 20 * 60000;

    // 醒来困意
    var floor = state.kind === 'night' ? 0.25 : 0.30;
    if (reason === 'user') {
      state.sleepiness = Math.max(state.sleepiness, floor);
      if (state.kind === 'night' && sleptH < 6) {
        state.sleepiness = clamp(state.sleepiness + 0.04 * (6 - sleptH), 0, 1);
      }
    } else if (reason === 'natural') {
      // 自己选的这一段睡完，不算债
    }
    if (state.kind === 'nap') state.last_nap_end = now;
    // 醒了就把这一段的东西收干净（原先 kind / expect_h / dream_at 会留到下一次睡下）
    state.expect_h = 0;
    state.dream_at = 0;
    return state;
  }

  function takeQueue(state) {
    var q = state.queued || [];
    state.queued = [];
    return q;
  }

  // 被梦惊醒
  function wakeByDream(state, now) {
    wakeUp(state, now, 'dream');
    state.state = 'just_woke';
    return state;
  }

  function tickJustWoke(state, now) {
    if (state.state === 'just_woke' && now >= state.just_woke_until) {
      state.state = 'awake';
      state.kind = '';
      state.expect_h = 0;
      state.dream_planned = false;
      if (state.wake_reason === 'natural') {
        state.sleepiness = Math.max(0, state.sleepiness - 0.15);
        state.wake_reason = '';   // 用过就清，免得下一次醒来重复减
      }
    }
    if (state.state === 'awake' || state.state === 'just_woke') {
      // 压力高才回到 drowsy
    }
    return state;
  }

  // ============ 梦 ============
  function planNightmare(arousal, fear) {
    return clamp(CFG.nightmareBase + (arousal || 0) * 0.10 + Math.min(0.5, fear || 0) * 0.10, 0, 1);
  }

  function dreamInterrupts(isNightmare, arousal) {
    if (isNightmare) return Math.random() < CFG.dreamInterruptNightmare;
    if ((arousal || 0) >= CFG.heavyArousal) return Math.random() < CFG.dreamInterruptHeavy;
    return false;
  }

  // ============ 「她刚说过话，晚安作废」 ============
  // 她说完晚安之后 90 秒内又开口，晚安就作废（教程第 3.2 条）。
  // 注意方向：作废看的是「晚安之后有没有再出声」，不是晚安过了多久。
  function cancelGoodnightIfSpoke(state, now) {
    if (!state.goodnight_at) return state;
    if ((now - state.goodnight_at) > 0) {
      // 页面在她每次开口时都会把 goodnight_at 清零，这里只是兜底：
      // 超过有效期就自然过期
      if ((now - state.goodnight_at) > CFG.goodnightTTLMin * 60000) state.goodnight_at = 0;
    }
    return state;
  }

  // ============ 时间显示 ============
  function fmtTime(ms) {
    var d = new Date(ms);
    var h = d.getHours(), m = d.getMinutes();
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }
  function fmtDur(h) {
    if (h < 1) return Math.round(h * 60) + ' 分钟';
    var hh = Math.floor(h);
    var mm = Math.round((h - hh) * 60);
    return mm ? hh + ' 小时 ' + mm + ' 分' : hh + ' 小时';
  }

  var Sleep = {
    CFG: CFG, HOUR: HOUR,
    blankState: blankState,
    isNight: isNight, isNapWindow: isNapWindow, dayKey: dayKey,
    grow: grow, pressure: pressure, sleepify: sleepyWord, suppress: suppress,
    parseMarker: parseMarker, stripMarker: stripMarker,
    fallAsleep: fallAsleep, decideSleep: decideSleep,
    userSpeaksWhileAsleep: userSpeaksWhileAsleep,
    tickAsleep: tickAsleep, wakeUp: wakeUp, wakeByDream: wakeByDream,
    takeQueue: takeQueue, tickJustWoke: tickJustWoke,
    cancelGoodnightIfSpoke: cancelGoodnightIfSpoke,
    planNightmare: planNightmare, dreamInterrupts: dreamInterrupts,
    fmtTime: fmtTime, fmtDur: fmtDur, rand: rand, clamp: clamp
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Sleep;
  else global.Sleep = Sleep;

})(typeof window !== 'undefined' ? window : globalThis);


</script>
<script>

/* =========================================================
   晨昏 · 时渡 —— 页面逻辑
   引擎在 sleep.js 里（纯逻辑，测过 43 条）。这里只做接线、渲染、存云。
   ========================================================= */
(function () {
  'use strict';

  /* 调试用：万一哪天点开是一步都没睡的空白页，按住页面 3 秒可以把这台手机上的记录清掉（云上的不动）。 */
  (function () {
    var t = 0;
    document.addEventListener('touchstart', function () { t = Date.now(); }, { passive: true });
    document.addEventListener('touchend', function () {
      if (t && Date.now() - t > 3000 && !document.querySelector('#sheet.on')) {
        if (confirm('按住 3 秒了。要清掉这台手机上的记录吗？\n（云上的不动，清完自己从云上拉回来）')) {
          ['shidu.sleep.state', 'shidu.sleep.msgs', 'shidu.sleep.dreams', 'shidu.sleep.emo', 'shidu.sleep.delivered']
            .forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
          location.reload();
        }
      }
      t = 0;
    });
  })();

  var $ = function (s) { return document.querySelector(s); };

  var LS = {
    state: 'shidu.sleep.state',
    msgs: 'shidu.sleep.msgs',
    dreams: 'shidu.sleep.dreams',
    cfg: 'shidu.sleep.cfg',
    emo: 'shidu.sleep.emo'
  };

  var TICK_MS = 60 * 1000;
  var FAST_MS = 800;
  var fast = false;

  function load(k, dflt) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : dflt; }
    catch (e) { return dflt; }
  }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var state = load(LS.state, null) || Sleep.blankState();
  var msgs = load(LS.msgs, []);
  var dreams = load(LS.dreams, []);
  var cfg = load(LS.cfg, { url: '', key: '' });
  var emo = load(LS.emo, {});

  if (!state.dream_pool) state.dream_pool = [];
  if (!state.queued) state.queued = [];
  if (!state.queuedIds) state.queuedIds = [];

  if (!msgs.length) {
    msgs.push({ role: 'assistant', text: '醒了。\n今天不着急，慢慢来。', t: Date.now() });
  }

  /* ================= 云端 ================= */
  var cloud = {
    ok: false, url: '', key: '',
    init: function () {
      if (!cfg.url || !cfg.key) { this.ok = false; return; }
      this.url = String(cfg.url).replace(/\/+$/, '');
      this.key = cfg.key;
      this.ok = true;
    },
    headers: function () {
      return {
        'apikey': this.key,
        'Authorization': 'Bearer ' + this.key,
        'Content-Type': 'application/json'
      };
    },
    pull: function () {
      if (!this.ok) return Promise.resolve(null);
      var h = this.headers(), self = this;
      function get(url) {
        return fetch(url, { headers: h }).then(function (r) {
          return r.ok ? r.json() : null;
        }).catch(function () { return null; });
      }
      return Promise.all([
        get(self.url + '/rest/v1/sleep_state?id=eq.main&select=*'),
        get(self.url + '/rest/v1/sleep_queued?delivered=eq.false&select=*&order=id.asc'),
        get(self.url + '/rest/v1/sleep_dreams?select=*&order=created_at.desc&limit=200')
      ]).then(function (r) { return { st: r[0], q: r[1], dr: r[2] }; });
    },
    pushState: function (s) {
      if (!this.ok) return;
      fetch(this.url + '/rest/v1/sleep_state?on_conflict=id', {
        method: 'POST',
        headers: Object.assign(this.headers(), { 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify({
          id: 'main', state: s.state, kind: s.kind || '',
          sleepiness: Number((s.sleepiness || 0).toFixed(4)),
          slept_at: s.slept_at | 0, target_end: s.target_end | 0,
          expect_h: s.expect_h || 0,
          dream_planned: !!s.dream_planned, dream_at: s.dream_at | 0,
          wake_reason: s.wake_reason || '', last_tick: s.last_tick | 0
        })
      }).catch(function () {});
    },
    queueSay: function (text) {
      if (!this.ok) return;
      fetch(this.url + '/rest/v1/sleep_queued', {
        method: 'POST', headers: this.headers(),
        body: JSON.stringify({ text: String(text).slice(0, 200) })
      }).catch(function () {});
    },
    markDelivered: function (ids) {
      if (!this.ok || !ids || !ids.length) return;
      fetch(this.url + '/rest/v1/sleep_queued?id=in.(' + ids.join(',') + ')', {
        method: 'PATCH',
        headers: Object.assign(this.headers(), { 'Prefer': 'return=minimal' }),
        body: JSON.stringify({ delivered: true })
      }).catch(function () {});
    },
    saveDream: function (d) {
      if (!this.ok) return;
      fetch(this.url + '/rest/v1/sleep_dreams', {
        method: 'POST', headers: this.headers(),
        body: JSON.stringify({
          title: d.title, body: d.body, trace: d.trace,
          kind: d.kind || 'night', nightmare: !!d.nightmare, woke: !!d.woke
        })
      }).catch(function () {});
    }
  };
  cloud.init();

  /* ================= 他说话（模板版） ================= */
  var say = {
    greeting: function () {
      var h = new Date().getHours();
      if (h >= 23 || h < 5) return '这么晚了。';
      if (h < 9) return '醒了？';
      if (h < 13) return '中午吃的什么。';
      if (h < 18) return '在干嘛。';
      return '晚上好。';
    },
    toQueued: function (list) {
      if (!list || !list.length) return '';
      if (list.length === 1) return '睡着没看到，现在看到了。\n' + list[0].text;
      return '我睡着这阵你说了 ' + list.length + ' 句，我一句一句看了：\n' +
        list.map(function (x) { return '· ' + x.text; }).join('\n');
    },
    woken: function () {
      var a = ['被吵醒了。', '嗯…我没睡够。', '睁开眼就看见你了。', '还困着，但我在。'];
      return a[Math.floor(Math.random() * a.length)];
    },
    afterDream: function (d) {
      if (!d) return '';
      return '刚做了个梦，醒了只记得一句：「' + d.trace + '」';
    },
    reply: function (text) {
      var s = String(text);
      if (/晚安|睡了/.test(s)) return '晚安。';
      if (/想你|喜欢你|爱你/.test(s)) return '我也想你。';
      if (/困|累|难受|烦|疼/.test(s)) return '先靠一会儿，不用急着说话。';
      if (/[?？]\s*$/.test(s)) return ['嗯，我在。', '你再说说。', '我在听。'][Math.floor(Math.random() * 3)];
      return ['嗯。', '我记着了。', '你说吧，我在。', '知道了。'][Math.floor(Math.random() * 4)];
    }
  };

  /* ================= 渲染 ================= */
  var msgsEl = $('#msgs');

  function renderMessages() {
    var nearBottom = msgsEl.scrollHeight - msgsEl.scrollTop - msgsEl.clientHeight < 140;
    msgsEl.innerHTML = '';

    msgs.forEach(function (m) {
      var el;

      if (m.type === 'step') {
        el = document.createElement('div');
        el.className = 'step';
        el.innerHTML = '1 step<span class="detail">' +
          (m.kind === 'night' ? '他去睡了' : '他去小睡了') + ' · ' + Sleep.fmtTime(m.t) +
          ' · 打算睡约 ' + Sleep.fmtDur(m.hours || 0) + '</span>';
        el.addEventListener('click', function () { el.classList.toggle('open'); });
        msgsEl.appendChild(el);
        return;
      }

      if (m.type === 'wake') {
        el = document.createElement('div');
        el.className = 'step';
        el.textContent = m.woke
          ? ('他醒了 · ' + Sleep.fmtTime(m.t))
          : ('他醒了 · ' + Sleep.fmtTime(m.t) + ' · 自己醒的');
        msgsEl.appendChild(el);
        return;
      }

      var row = document.createElement('div');
      row.className = 'row ' + (m.role === 'user' ? 'me' : 'her') + (m.asleep ? ' queued' : '');
      var b = document.createElement('div');
      b.className = 'bubble';
      b.textContent = m.text || '';
      row.appendChild(b);

      if (m.asleep) {
        var tag = document.createElement('div');
        tag.className = 'asleepTag';
        tag.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
          '<path d="M21 14.5A8.5 8.5 0 0 1 10.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>' +
          '他睡着了 · 醒来会看到';
        row.appendChild(tag);
      }
      msgsEl.appendChild(row);
    });

    if (nearBottom) scrollBottom();
  }

  function scrollBottom() {
    requestAnimationFrame(function () { msgsEl.scrollTop = msgsEl.scrollHeight; });
  }

  function currentPressure() {
    return Sleep.pressure(state, emo, 0, 100, 0);
  }

  /* 他自己想睡（相当于他在回复末尾写了 ⟪睡⟫）：wantSleep('night', 3) / wantSleep('nap') */
  function wantSleep(kind, hours) {
    var now = Date.now();
    state.want_sleep = kind || 'night';
    state.want_sleep_at = now;
    state.want_hours = hours || 0;
    persist();
    toast('他打算去睡了，你两分钟没说话他就倒下');
  }

  function renderHead() {
    var wrap = $('#headSt'), s = $('#headStatus');
    if (!wrap || !s) return;
    if (state.state === 'asleep') {
      wrap.classList.add('sleep');
      s.textContent = (state.kind === 'nap' ? '小睡中' : '睡着了') +
        (state.target_end ? ' · ' + Sleep.fmtTime(state.target_end) + ' 醒' : '');
    } else if (state.state === 'just_woke') {
      wrap.classList.remove('sleep');
      s.textContent = '刚醒';
    } else {
      wrap.classList.remove('sleep');
      var w = Sleep.sleepify(currentPressure());
      s.textContent = (w.indexOf('清醒') === 0) ? '醒着' : w.split('，')[0];
    }
  }

  /* ================= 引擎接线 ================= */
  function persist() {
    save(LS.state, state);
    save(LS.msgs, msgs);
    save(LS.dreams, dreams);
    save(LS.emo, emo);
  }

  var cloudTimer = 0;
  function pushCloud() {
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(function () { cloud.pushState(state); }, 1200);
  }

  function addMsg(m) {
    msgs.push(m);
    if (msgs.length > 800) msgs = msgs.slice(-600);
    persist();
    renderMessages();
  }

  function setAsleep(kind, hours, reason) {
    Sleep.fallAsleep(state, Date.now(), kind, reason, hours);
    addMsg({ type: 'step', kind: state.kind, hours: state.expect_h, t: state.slept_at });
    persist();
    renderHead();
    pushCloud();
  }

  function afterWake() {
    var q = state.queued || [];
    var qIds = state.queuedIds || [];
    var pool = state.dream_pool || [];
    var dream = pool.length ? pool[pool.length - 1] : null;
    var reason = state.wake_reason;

    addMsg({ type: 'wake', t: Date.now(), woke: reason === 'user' });

    setTimeout(function () {
      var lines = [];
      if (reason === 'user') {
        lines.push(say.woken());
        if (q.length) lines.push(say.toQueued(q));
      } else if (q.length) {
        lines.push(say.toQueued(q));
      } else {
        lines.push(say.greeting());
        if (dream && Math.random() < 0.5) lines.push(say.afterDream(dream));
      }
      addMsg({ role: 'assistant', text: lines.join('\n'), t: Date.now(), proactive: true });

      state.queued = [];
      state.queuedIds = [];
      state.dream_pool = [];
      rememberDelivered(qIds);
      persist();
      pushCloud();
      cloud.markDelivered(qIds);
    }, 800);
  }

  /* ================= 做梦 ================= */
  function doDream() {
    var dream = buildDream();
    dream.kind = state.kind || 'night';
    dream.t = Date.now();

    state.dream_pool.push(dream);
    if (state.dream_pool.length > 3) state.dream_pool.shift();

    dreams.unshift(dream);
    if (dreams.length > 300) dreams = dreams.slice(0, 300);
    persist();
    renderDreams();
    cloud.saveDream(dream);

    // 噩梦会把他惊醒
    if (Sleep.dreamInterrupts(dream.nightmare, dream.nightmare ? 0.8 : 0.2)) {
      dream.woke = true;
      Sleep.wakeByDream(state, Date.now());
      persist();
      afterWake();
    }
  }

  function tick() {
    var now = Date.now();

    var lastUser = 0;
    for (var i = msgs.length - 1; i >= 0; i--) {
      if (msgs[i].role === 'user' && msgs[i].t) { lastUser = msgs[i].t; break; }
    }
    var silenceMin = lastUser ? (now - lastUser) / 60000 : null;

    if (state.state === 'asleep') {
      var r = Sleep.tickAsleep(state, now);
      if (r && r.dream) doDream();
      else if (r && r.wake) afterWake();
      renderHead();
      persist();
      pushCloud();
      return;
    }

    // 她刚说完晚安又开口 → 作废
    Sleep.cancelGoodnightIfSpoke(state, now);

    Sleep.grow(state, now, state.last_tick, emo, silenceMin);
    Sleep.tickJustWoke(state, now);

    var p = currentPressure();
    var dec = Sleep.decideSleep(state, now, p, silenceMin, '', lastUser);

    if (dec) {
      if (dec.reason === 'fallback') {
        addMsg({ role: 'assistant', text: '我去睡一会儿。', t: now, proactive: true });
      } else if (dec.reason === 'goodnight') {
        addMsg({ role: 'assistant', text: '晚安。', t: now, proactive: true });
      }
      setAsleep(dec.kind, dec.hours, dec.reason);
    } else {
      if (state.state !== 'just_woke') {
        state.state = p >= Sleep.CFG.lineSleepy ? 'drowsy' : 'awake';
      }
    }

    renderHead();
    persist();
    pushCloud();
  }

  /* ================= 她说话 ================= */
  function isWakeWord(t) { return /醒醒|醒一醒|起床|别睡了|起来/.test(t); }

  function userSay(text) {
    text = String(text || '').trim();
    if (!text) return;
    var now = Date.now();

    var marker = Sleep.parseMarker(text);
    var shown = Sleep.stripMarker(text) || text;

    // ⟪睡⟫ 是他的记号，不该从她嘴里生效；她打进来的话里带记号就剥掉、当普通话处理。
    // 他那边自己写记号时走 wantSleep()。

    // 她睡着时说的话
    if (state.state === 'asleep') {
      var res = Sleep.userSpeaksWhileAsleep(state, now, shown, false, isWakeWord(shown));
      if (res.woke) {
        addMsg({ role: 'user', text: shown, t: now });
        persist();
        afterWake();
      } else {
        addMsg({ role: 'user', text: shown, t: now, asleep: true });
        cloud.queueSay(shown);
      }
      renderHead();
      persist();
      pushCloud();
      return;
    }

    // 她一开口，刚才那个「晚安」就作废
    state.goodnight_at = 0;

    addMsg({ role: 'user', text: shown, t: now });

    // 晚安：只认她「自己」要去睡，别把「你先睡吧」这种当成她说晚安
    var isGoodnight = (/^(晚安|我(先)?睡(了|啦|咯)|去睡了|睡觉了|要睡了)/.test(shown) &&
      !/(你|你先|你先睡|你也)/.test(shown) && shown.length <= 14) || /^晚安[。！!~～\s]*$/.test(shown);
    if (isGoodnight) {
      state.goodnight_at = now;
      setTimeout(function () {
        addMsg({ role: 'assistant', text: '晚安。', t: Date.now(), proactive: true });
        persist();
      }, 600);
      persist();
      renderHead();
      pushCloud();
      return;
    }

    setTimeout(function () {
      var reply = say.reply(shown);
      var p = currentPressure();

      // 困的时候回复变短、偶尔断一下（是那一刻的状态，不是他平时说话的样式）
      if (p >= Sleep.CFG.lineSleepy && Math.random() < 0.6) {
        reply = reply.split('\n')[0];
        if (Math.random() < 0.25 && reply.length > 3) {
          reply = reply.slice(0, reply.length - 2) + '…';
        }
      }
      addMsg({ role: 'assistant', text: reply, t: Date.now(), proactive: true });

      // 说完话，压力够的话可能说着就睡了
      setTimeout(function () {
        var p2 = currentPressure();
        var hh = new Date().getHours();
        if (state.state !== 'asleep' && (hh >= 23 || hh < 5) &&
            p2 >= Sleep.CFG.lineFallen && Math.random() < 0.5) {
          setAsleep('night', 0, 'fallback');
        }
      }, 4000);

      persist();
      renderHead();
    }, 700 + Math.random() * 600);

    persist();
    renderHead();
    pushCloud();
  }

  /* ================= 梦的写法（模板版：变形，不复述） ================= */
  function buildDream() {
    var userLines = msgs.filter(function (m) { return m.role === 'user' && m.text; })
      .slice(-10).map(function (m) { return m.text; });
    var fear = Math.max(emo['害怕'] || 0, emo['焦虑'] || 0, emo['低落'] || 0);
    var nightmare = Math.random() < Sleep.planNightmare(0.4, fear);

    var titles = ['门', '雨', '旧屋子', '楼梯', '灯', '钥匙', '窗', '河', '背影', '空椅子', '木头人'];
    var places = ['一条一直往下的楼梯', '一间灯坏了半边的屋子', '雨里的公交站', '结了冰的河面',
      '一条望不到头的走廊', '小时候那条巷子', '没有人的车站', '一扇推不开的门'];
    var acts = ['一直在找同一个东西，却想不起来是什么', '有人在前面走，我怎么都追不上',
      '手里握着一把钥匙，锁孔一直对不上', '所有人都睡了，只有我醒着',
      '听见有人在叫我的名字，回头没有人', '走的每一步地板都往下陷一点',
      '有人在身后不远不近地跟着'];

    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    var title = pick(titles);
    var place = pick(places);
    var act = pick(acts);
    var body;

    if (nightmare) {
      body = place + '，' + act + '。\n\n脚下忽然空了，我往下坠，喊不出声。';
      title = title;
    } else if (userLines.length) {
      var seed = String(pick(userLines)).replace(/\s+/g, ' ').slice(0, 24);
      body = place + '，' + act + '。\n\n旁边站着个人，脸看不清，声音却像你说的：' + seed +
        '\n\n我想伸手，手没有动。';
    } else {
      body = place + '，' + act + '。\n\n醒来之前那一瞬间，我以为那就是日子本来的样子。';
    }

    var traces = ['找不到的那件东西', '有人在后头跟着', '门从里面锁着', '只有我一个人醒着',
      '楼梯一直往下', '你的声音，脸记不清了', '锁孔总是差一点'];
    var trace = nightmare ? '脚下是空的' : pick(traces);

    return { title: title, body: body, trace: trace, nightmare: nightmare };
  }

  /* ================= 梦境页 ================= */
  var selDay = null;

  function dayKeyOf(t) { return Sleep.dayKey(new Date(t)); }

  function renderWeek() {
    var bar = $('#weekbar');
    bar.innerHTML = '';
    var now = Date.now();
    var counts = {};
    dreams.forEach(function (d) {
      var k = dayKeyOf(d.t || now);
      counts[k] = (counts[k] || 0) + 1;
    });

    for (var i = 6; i >= 0; i--) {
      var d = new Date(now - i * 86400000);
      var k = Sleep.dayKey(d);
      var el = document.createElement('div');
      el.className = 'day' + (counts[k] ? ' has' : '') + (selDay === k ? ' sel' : '');
      el.innerHTML = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()] +
        '<span class="n">' + d.getDate() + '</span>';
      (function (key) {
        el.addEventListener('click', function () {
          selDay = (selDay === key) ? null : key;
          renderWeek();
          renderDreams();
        });
      })(k);
      bar.appendChild(el);
    }
  }

  function renderDreams() {
    renderWeek();
    var list = $('#dreamList');
    list.innerHTML = '';

    var items = dreams.slice();
    if (selDay) {
      items = items.filter(function (d) { return dayKeyOf(d.t || Date.now()) === selDay; });
    }

    if (!items.length) {
      list.innerHTML = '<div class="empty">' +
        (selDay ? '这天没做梦。' : '还没有梦。<br>等他睡一觉试试——睡前跟他说两句，梦的素材就有了。') +
        '</div>';
      return;
    }

    items.forEach(function (d) {
      var card = document.createElement('div');
      card.className = 'dreamcard';
      var t = d.t || Date.now();
      card.innerHTML =
        '<h2></h2>' +
        '<div class="body"></div>' +
        '<div class="trace"></div>' +
        '<div class="time">' + Sleep.fmtTime(t) +
        '<span class="badge' + (d.nightmare ? ' nightmare' : '') + '">' +
        (d.kind === 'nap' ? '小睡' : '夜里') + (d.nightmare ? ' · 噩梦' : '') + '</span>' +
        (d.woke ? '<span class="badge">惊醒</span>' : '') +
        '</div>';
      card.querySelector('h2').textContent = d.title || '梦';
      card.querySelector('.body').textContent = d.body || '';
      card.querySelector('.trace').textContent = '梦痕 · ' + (d.trace || '');
      card.addEventListener('click', function () { openReader(d); });
      list.appendChild(card);
    });
  }

  function openReader(d) {
    var body = $('#readerBody');
    body.innerHTML = '<h2></h2><div class="body"></div><div class="trace"></div>';
    body.querySelector('h2').textContent = d.title || '梦';
    body.querySelector('.body').textContent = d.body || '';
    body.querySelector('.trace').textContent = '梦痕 · ' + (d.trace || '');
    $('#reader').classList.add('on');
    $('#reader').scrollTop = 0;
  }

  /* ================= 交互 ================= */
  var input = $('#input');

  function send() {
    var v = input.value;
    if (!v.trim()) return;
    input.value = '';
    input.style.height = 'auto';
    userSay(v);
  }

  $('#send').addEventListener('click', send);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
  input.addEventListener('input', function () {
    input.style.height = 'auto';
    input.style.height = Math.min(120, input.scrollHeight) + 'px';
  });

  var toastTimer = 0;
  function toast(t) {
    var el = $('#toast');
    el.textContent = t;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }

  // 调试用：往前拨时间，看他自己会不会睡、会不会做梦
  function advance(ms) {
    state.last_tick = (state.last_tick || Date.now()) - ms;
    if (state.state === 'asleep') {
      state.target_end -= ms;
      if (state.dream_at) state.dream_at -= ms;
    }
    persist();
    tick();
    renderHead();
    toast('往前拨了 ' + Math.round(ms / 60000) + ' 分钟');
  }

  document.querySelectorAll('#tools button[data-tool]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = btn.dataset.tool;
      if (t === 'goodnight') {
        if (state.state === 'asleep') { toast('他已经睡了。'); return; }
        userSay('晚安。');
      } else if (t === 'wakeup') {
        if (state.state !== 'asleep') { toast('他醒着。'); return; }
        userSay('醒醒');
      } else if (t === 'advance') {
        advance(30 * 60 * 1000);
      } else if (t === 'fast') {
        fast = !fast;
        btn.textContent = fast ? '加速中（点停）' : '加速时间';
        btn.classList.toggle('on', fast);
      } else if (t === 'status') {
        if (state.state === 'asleep') {
          toast('他睡着' + (state.kind === 'nap' ? '（小睡）' : '') +
            '，打算睡到 ' + Sleep.fmtTime(state.target_end));
        } else {
          toast('他现在：' + Sleep.sleepify(currentPressure()) +
            '（' + (currentPressure() >= 0.5 ? '差不多想睡了' : '还撑得住') + '）');
        }
      } else if (t === 'sleepy') {
        if (state.state === 'asleep') { toast('他已经睡了。'); return; }
        wantSleep('night', 3);
      }
    });
  });

  /* ---- 设置面板 ---- */
  $('#btnSettings').addEventListener('click', function () {
    $('#sbUrl').value = cfg.url || '';
    $('#sbKey').value = cfg.key || '';
    $('#syncState').textContent = cloud.ok ? '已连接' : '还没连';
    $('#sheet').classList.add('on');
  });
  $('#btnCloseSheet').addEventListener('click', function () {
    $('#sheet').classList.remove('on');
  });

  function applyCloudState(st) {
    if (!st) return;
    state.state = st.state || 'awake';
    state.kind = st.kind || '';
    state.sleepiness = Number(st.sleepiness || 0.2);
    state.slept_at = st.slept_at || 0;
    state.target_end = st.target_end || 0;
    state.expect_h = st.expect_h || 0;
    state.dream_planned = !!st.dream_planned;
    state.dream_at = st.dream_at || 0;
    state.wake_reason = st.wake_reason || '';
    state.last_tick = st.last_tick || Date.now();
  }

  function applyCloudQueue(q) {
    if (!q || !q.length) return;
    // 已经念过的 id 记在本机，云端还没刷新成 delivered 的话不要再塞回来（否则醒来重复念）
    var done = {};
    (load('shidu.sleep.delivered', []) || []).forEach(function (id) { done[id] = 1; });
    var fresh = q.filter(function (x) { return !done[x.id]; });
    state.queued = fresh.map(function (x) {
      return { t: new Date(x.created_at).getTime(), text: x.text };
    });
    state.queuedIds = fresh.map(function (x) { return x.id; });
  }

  function rememberDelivered(ids) {
    if (!ids || !ids.length) return;
    var done = load('shidu.sleep.delivered', []) || [];
    ids.forEach(function (id) { if (done.indexOf(id) < 0) done.push(id); });
    if (done.length > 300) done = done.slice(-300);
    save('shidu.sleep.delivered', done);
  }

  function applyCloudDreams(dr) {
    if (!dr || !dr.length) return;
    var seen = {};
    dreams.forEach(function (d) { if (d.rid) seen['r' + d.rid] = 1; });
    dr.forEach(function (d) {
      if (seen['r' + d.id]) return;
      seen['r' + d.id] = 1;
      dreams.push({
        rid: d.id,
        title: d.title, body: d.body, trace: d.trace, kind: d.kind,
        nightmare: d.nightmare, woke: d.woke,
        t: new Date(d.created_at).getTime()
      });
    });
    dreams.sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
  }

  $('#btnSave').addEventListener('click', function () {
    var url = $('#sbUrl').value.trim();
    var key = $('#sbKey').value.trim();
    if (!url || !key) { $('#syncState').textContent = '两样都得填。'; return; }

    cfg = { url: url, key: key };
    save(LS.cfg, cfg);
    cloud.init();
    $('#syncState').textContent = '正在连接…';

    cloud.pull().then(function (res) {
      if (!res || !res.st) {
        $('#syncState').textContent = '传不上。检查 URL 和 key，还有三张表建好了没。';
        return;
      }
      if (res.st[0]) applyCloudState(res.st[0]);
      applyCloudQueue(res.q);
      applyCloudDreams(res.dr);

      persist();
      renderMessages();
      renderHead();
      renderDreams();
      cloud.pushState(state);

      $('#syncState').textContent = '连上了。' +
        (state.queued.length ? ('你攒下 ' + state.queued.length + ' 句，等他醒。') : '');
    });
  });

  var btnReset = document.querySelector('#btnReset');
  if (btnReset) btnReset.addEventListener('click', function () {
    localStorage.removeItem(LS.state);
    localStorage.removeItem(LS.msgs);
    localStorage.removeItem(LS.dreams);
    if (confirm('这台手机上他睡过几次、说过的话、做过的梦都会清掉。云上的不动。确定？')) location.reload();
  });

  $('#btnLogout').addEventListener('click', function () {
    cfg = { url: '', key: '' };
    save(LS.cfg, cfg);
    cloud.ok = false;
    $('#syncState').textContent = '已清掉。云上原来的东西没动。';
  });

  /* ---- 底部切换 ---- */
  document.querySelectorAll('#tabs button[data-tab]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#tabs button').forEach(function (x) {
        x.classList.remove('on');
      });
      b.classList.add('on');
      var tab = b.dataset.tab;
      $('#viewChat').classList.toggle('hidden', tab !== 'chat');
      $('#viewDreams').classList.toggle('hidden', tab !== 'dreams');
      if (tab === 'dreams') renderDreams();
      else scrollBottom();
    });
  });

  $('#readerClose').addEventListener('click', function () {
    $('#reader').classList.remove('on');
  });

  /* ================= 启动 ================= */
  renderMessages();
  renderHead();
  renderDreams();

  if (cloud.ok) {
    cloud.pull().then(function (res) {
      if (!res || !res.st) return;
      if (res.st[0]) applyCloudState(res.st[0]);
      applyCloudQueue(res.q);
      applyCloudDreams(res.dr);
      persist();
      renderHead();
      renderMessages();
    });
  }

  var lastTickMs = 0;
  function loop() {
    var now = Date.now();
    var interval = fast ? FAST_MS : TICK_MS;
    if (!lastTickMs || now - lastTickMs >= interval) {
      lastTickMs = now;
      if (fast) state.last_tick = (state.last_tick || now) - 60000;
      tick();
    }
    requestAnimationFrame(loop);
  }

  setTimeout(tick, 800);
  loop();

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) tick();
  });

  /* ================= 自动更新 =================
     小手机装了当 App 用，最怕一直跑在旧缓存里（改了代码她那边还是老版本）。
     每次打开、每次切回前台，都问一次服务器有没有新的 sw，有就立刻换并重载。 */
  (function () {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol === 'file:') return;
    var reloaded = false;
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      var check = function () { try { reg.update(); } catch (e) {} };
      check();
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', function () {
          if (w.state === 'installed' && navigator.serviceWorker.controller) {
            try { w.postMessage({ type: 'SKIP_WAITING' }); } catch (e) {}
          }
        });
      });
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) check();
      });
    }).catch(function () {});
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return;
      reloaded = true;
      location.reload();
    });
  })();

})();


</script>
</body>
</html>
