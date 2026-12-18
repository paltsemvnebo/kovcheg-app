(function () {
  var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzsUXBSHQY9mI65l6hHK92ODLSsPzSGceVr6y1Php7qC9qMfsxNwSvkMsahttiieIf4/exec";
  var cfg = window.KOVCHEG_REDIRECT || {};
  var bot = cfg.bot || "kovchegbvk_bot";
  var startCode = cfg.start || "ZGw6MzUwMTE0";
  var sourceLabel = cfg.sourceLabel || "Ковчег Свободы";

  var params = new URLSearchParams(window.location.search || "");
  var postRef = params.get("p") || params.get("ref") || params.get("utm_content") || "profile";

  var tgWebUrl = "https://t.me/" + bot + "?start=" + encodeURIComponent(startCode);
  var tgAppUrl = "tg://resolve?domain=" + bot + "&start=" + encodeURIComponent(startCode);

  function detectDevice_() {
    var ua = navigator.userAgent || "";
    var app = "Browser";
    if (/Barcelona/i.test(ua)) app = "Threads App";
    else if (/Instagram/i.test(ua)) app = "Instagram App";
    else if (/FBAN|FBAV/i.test(ua)) app = "Meta App";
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
      start: startCode,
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
    ".note { margin-top: 16px; font-size: 12px; color: #64748b; }"
  ].join("\n");
  document.head.appendChild(style);

  var root = document.getElementById("app");
  if (root) {
    root.innerHTML =
      '<div class="card">' +
        '<div class="badge">⛵ Ковчег Свободы</div>' +
        '<h1>Открываем калькулятор и план переезда в Telegram</h1>' +
        '<p>Если переход не сработал автоматически через секунду — нажми кнопку ниже (' + sourceLabel + ').</p>' +
        '<a class="btn" id="openBtn" href="' + tgWebUrl + '">🚀 Открыть план в Telegram</a>' +
        '<a class="sub" id="appBtn" href="' + tgAppUrl + '">Открыть сразу в приложении Telegram</a>' +
        '<div class="note">Индия · Вьетнам · Непал · Бесплатный расчёт за 1 мин</div>' +
      '</div>';
  }

  var redirected = false;
  function go_() {
    if (redirected) return;
    redirected = true;
    window.location.replace(tgWebUrl);
  }

  var timer = setTimeout(go_, 1200);
  sendClick_().then(function () {
    clearTimeout(timer);
    go_();
  });
})();
