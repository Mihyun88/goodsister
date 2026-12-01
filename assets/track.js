/* 착한언니 사이트 이벤트 추적 (GA4)
   - GA_ID 가 비어 있으면 아무것도 보내지 않음 (측정 ID 받으면 아래 한 줄만 채우기)
   - 주소에 ?debug_track=1 을 붙이면 보내는 이벤트를 콘솔에 보여줌
   - 개인정보(이름·전화·카톡 내용)는 보내지 않음. 키워드·버튼 위치만 보냄 */
(function () {
  var GA_ID = ""; // 예: "G-XXXXXXXXXX"
  var DEBUG = /[?&]debug_track=1/.test(location.search);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  if (GA_ID) {
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID); // page_view + utm_* 은 GA4 가 자동으로 기록
  }
  function track(name, params) {
    params = params || {};
    if (DEBUG) console.log("[track]", name, params);
    if (GA_ID) try { window.gtag("event", name, params); } catch (e) {}
  }
  window.gsTrack = track;

  // 클릭: data-* 속성으로 이벤트 구분
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("a,button");
    if (!el) return;
    var d = el.dataset;
    if (d.kw) {
      var all = Array.prototype.slice.call(document.querySelectorAll("[data-kw]"));
      track("click_resource", { keyword: d.kw, position: all.indexOf(el) + 1 });
    }
    if (d.kakao) track("click_kakao_add", { location: d.kakao });
    if (d.consult) track("click_consult", { type: d.consult });
    if (d.tool) track("click_tool", { tool: d.tool });
    if (d.track) track("cta_click", { cta: d.track });
  }, true);

  // 스크롤 깊이 25/50/75/100 (페이지당 한 번씩)
  var sent = {};
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop || document.body.scrollTop) / max * 100 : 100;
    [25, 50, 75, 100].forEach(function (p) {
      if (pct >= p - 1 && !sent[p]) { sent[p] = 1; track("scroll_depth", { percent: p }); }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
})();
