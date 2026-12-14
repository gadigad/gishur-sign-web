// Talks to the Apps Script JSON API (src/Api.gs). credentials: 'omit' sends no Google cookies, so the
// request is always anonymous: a browser signed in to several Google accounts cannot break it.
(function () {
  var FAIL = 'אין חיבור כרגע. נא לבדוק את החיבור לאינטרנט ולנסות שוב.';
  function get(params) {
    var u = new URL(window.GISHUR_EXEC_URL);
    Object.keys(params).forEach(function (k) { u.searchParams.set(k, params[k]); });
    return fetch(u.toString(), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .catch(function () { return { status: 'error', message: FAIL }; });
  }
  function post(body) {
    // text/plain: a "simple" request, so the browser sends no preflight (Apps Script cannot answer one).
    return fetch(window.GISHUR_EXEC_URL, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body)
    })
      .then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, message: FAIL }; });
  }
  function param(name) { return new URLSearchParams(location.search).get(name) || ''; }
  window.GishurApi = { get: get, post: post, param: param };
})();
