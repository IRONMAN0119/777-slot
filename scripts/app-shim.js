// 안드로이드 앱에서만 들어가는 연결 코드 (웹 버전에는 없음)
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var Haptics = C.registerPlugin('Haptics');
  var Share = C.registerPlugin('Share');
  var App = C.registerPlugin('App');

  // 진동: 게임은 navigator.vibrate(숫자 또는 [진동,쉼,진동...])를 부름 → 앱 진동으로 바꿔 줌
  navigator.vibrate = function (p) {
    try {
      var list = Array.isArray(p) ? p : [p];
      var t = 0;
      list.forEach(function (ms, i) {
        if (i % 2 === 0 && ms > 0) setTimeout(function () { Haptics.vibrate({ duration: Math.min(ms, 1000) }); }, t);
        t += ms || 0;
      });
    } catch (e) {}
    return true;
  };

  // 공유: 안드로이드 공유창(카카오톡 등)으로 열기
  navigator.share = function (d) {
    return Share.share({ title: d.title, text: d.text, url: d.url, dialogTitle: '친구에게 공유' });
  };

  // 뒤로가기 버튼: 열려 있는 창을 먼저 닫고, 아무것도 없으면 앱을 내림
  App.addListener('backButton', function () {
    var sheet = document.querySelector('.sheet.show');
    if (sheet) { sheet.classList.remove('show'); return; }
    var home = document.getElementById('home');
    if (home && !home.classList.contains('show')) {
      var btn = document.getElementById('setHome');
      if (btn) { btn.click(); return; }
    }
    App.minimizeApp();
  });

  // 앱이 백그라운드로 가면 자동 돌리기 멈춤 (배터리·코인 보호)
  App.addListener('pause', function () {
    var a = document.getElementById('auto');
    if (a && a.classList.contains('on')) a.click();
  });
})();
