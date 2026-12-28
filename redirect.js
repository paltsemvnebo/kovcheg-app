(function () {
  var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzsUXBSHQY9mI65l6hHK92ODLSsPzSGceVr6y1Php7qC9qMfsxNwSvkMsahttiieIf4/exec";
  var cfg = window.KOVCHEG_REDIRECT || {};
  var bot = cfg.bot || "kovchegbvk_bot";
  var startCode = cfg.start || "ZGw6MzUwMTE0";
  var sourceLabel = cfg.sourceLabel || "МАЯК | новый берег";

  var params = new URLSearchParams(window.location.search || "");
  var postRef = params.get("p") || params.get("ref") || params.get("utm_content") || "profile";

  // Метка поста (?p=) сейчас пишется только в лист «Переходы» и в бота не попадает.
  // Если SmartSender сохраняет произвольный хвост start-параметра (проверить!), можно включить:
  // start = <код deep link> + POST_REF_SEPARATOR + <метка>, например ZGw6MzUwNzcx__p-auto3.
  // По умолчанию ВЫКЛЮЧЕНО: неизвестный start-код может не запустить нужную воронку.
  var APPEND_POST_REF_TO_START = false;
  var POST_REF_SEPARATOR = "__p-";
  var startParam = startCode;
  if (APPEND_POST_REF_TO_START && postRef && postRef !== "profile") {
    var safeRef = String(postRef).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64 - startCode.length - POST_REF_SEPARATOR.length);
    if (safeRef) startParam = startCode + POST_REF_SEPARATOR + safeRef;
  }

  var tgWebUrl = "https://t.me/" + bot + "?start=" + encodeURIComponent(startParam);
  var tgAppUrl = "tg://resolve?domain=" + bot + "&start=" + encodeURIComponent(startParam);

  // Встроенные браузеры Instagram / Threads / Facebook часто не открывают tg:// и t.me,
  // а автопереход уводит человека со страницы вместе с кнопками и подсказкой.
  var uaStr = navigator.userAgent || "";
  var isMetaInApp = /Instagram|Barcelona|FBAN|FBAV|FB_IAB/i.test(uaStr);
  // Встроенные браузеры YouTube, TikTok и VK тоже часто не передают tg:// наружу.
  var isOtherInApp = /YouTube|TikTok|musical_ly|Bytedance|BytedanceWebview|trill|VKAndroidApp|VKClient|com\.vk\./i.test(uaStr);
  var isInApp = isMetaInApp || isOtherInApp;
  var isAndroid = /Android/i.test(uaStr);
  var tgIntentUrl = "intent://resolve?domain=" + bot + "&start=" + encodeURIComponent(startParam) +
    "#Intent;scheme=tg;package=org.telegram.messenger;S.browser_fallback_url=" +
    encodeURIComponent(tgWebUrl) + ";end";

  function detectDevice_() {
    var ua = navigator.userAgent || "";
    var app = "Browser";
    if (/Barcelona/i.test(ua)) app = "Threads App";
    else if (/Instagram/i.test(ua)) app = "Instagram App";
    else if (/FBAN|FBAV/i.test(ua)) app = "Meta App";
    else if (/YouTube/i.test(ua)) app = "YouTube App";
    else if (/TikTok|musical_ly|Bytedance|trill/i.test(ua)) app = "TikTok App";
    else if (/VKAndroidApp|VKClient|com\.vk\./i.test(ua)) app = "VK App";
    else if (/Telegram/i.test(ua)) app = "Telegram";

    var os = "Other";
    if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
    else if (/Android/i.test(ua)) os = "Android";
    else if (/Macintosh|Windows|Linux/i.test(ua)) os = "Desktop";
    return app + " / " + os;
  }

  var trackSent = false;
  function sendClick_() {
    if (trackSent) return Promise.resolve();
    trackSent = true;
    var body = JSON.stringify({
      type: "redirect_click",
      source: sourceLabel,
      start: startParam,
      postRef: postRef,
      page: window.location.pathname || "",
      referrer: document.referrer || "",
      device: detectDevice_()
    });
    try {
      return fetch(SCRIPT_URL, {
        method: "POST",
        keepalive: true,
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: body
      }).catch(function () {});
    } catch (ignore) {
      return Promise.resolve();
    }
  }

  var style = document.createElement("style");
  style.textContent = [
    "* { box-sizing: border-box; margin: 0; padding: 0; }",
    "body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Inter, sans-serif; background: #0e1318; color: #f1f5f9; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; }",
    ".card { width: 100%; max-width: 420px; background: #171f27; border: 1px solid rgba(148, 163, 184, 0.18); border-radius: 18px; padding: 26px 22px; text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,0.45); }",
    ".badge { display: inline-block; font-size: 12px; font-weight: 700; color: #f59e0b; background: rgba(245, 158, 11, 0.14); padding: 5px 12px; border-radius: 999px; margin-bottom: 14px; }",
    "h1 { font-size: 21px; line-height: 1.3; margin-bottom: 10px; }",
    "p { font-size: 14.5px; color: #94a3b8; line-height: 1.5; margin-bottom: 22px; }",
    ".btn { display: block; width: 100%; padding: 14px 18px; border-radius: 12px; background: #f59e0b; color: #0e1318; font-weight: 700; font-size: 15.5px; text-decoration: none; transition: opacity .15s; }",
    ".btn:active { opacity: 0.85; }",
    ".sub { display: inline-block; margin-top: 14px; font-size: 13px; color: #94a3b8; text-decoration: underline; }",
    ".note { margin-top: 16px; font-size: 12px; color: #64748b; }",
    ".fallback { margin-top: 12px; font-size: 12px; color: #94a3b8; line-height: 1.45; }"
  ].join("\n");
  document.head.appendChild(style);

  var root = document.getElementById("app");
  if (root) {
    root.innerHTML =
      '<div class="card">' +
        '<div class="badge">🔦 МАЯК | новый берег</div>' +
        '<h1>Открываем план переезда в Telegram</h1>' +
        '<p>' + (isInApp
          ? 'Нажми кнопку ниже. Если Telegram не открылся — открой эту страницу во внешнем браузере: меню «⋯»' + (isAndroid ? ' справа сверху' : ' или значок компаса') + ' → «Открыть во внешнем браузере» / «Открыть в Safari».'
          : 'Если переход не сработал автоматически через секунду — нажми кнопку ниже.') + ' (' + sourceLabel + ')</p>' +
        '<a class="btn" id="openBtn" href="' + ((isInApp && isAndroid) ? tgIntentUrl : tgWebUrl) + '">🚀 Открыть план в Telegram</a>' +
        '<a class="sub" id="appBtn" href="' + tgAppUrl + '">Открыть сразу в приложении Telegram</a>' +
        '<div class="fallback">Если Telegram не открывается: скопируй ссылку <b>t.me/' + bot + '?start=' + startParam + '</b> и вставь её в Telegram.</div>' +
        '<div class="note">Индия · Вьетнам · Непал · Бесплатный расчёт за 1 мин</div>' +
      '</div>';
  }

  var redirected = false;
  function go_() {
    if (redirected) return;
    redirected = true;
    window.location.replace(tgWebUrl);
  }

  if (!isInApp) {
    var timer = setTimeout(go_, 1200);
    sendClick_().then(function () {
      clearTimeout(timer);
      go_();
    });
  } else {
    sendClick_();
  }

  // Клик по кнопке тоже логируем, если автоклик ещё не ушёл (повторно не дублируем).
  ["openBtn", "appBtn"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", function () { sendClick_(); });
  });
})();
