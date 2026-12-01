// Підсвітка Luau-коду і кнопки «Копіювати»
(function () {
  var KW = /\b(local|while|true|false|do|end|if|then|and|or|not|function|return|for|in|else|elseif|nil)\b/g;
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function line(l) {
    var ci = l.indexOf("--");
    var code = ci >= 0 ? l.slice(0, ci) : l;
    var com = ci >= 0 ? l.slice(ci) : "";
    var html = code.split(/("[^"]*")/).map(function (p) {
      if (/^"[^"]*"$/.test(p)) return '<span class="str">' + esc(p) + "</span>";
      return esc(p).replace(KW, '<span class="kw">$1</span>').replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="num">$1</span>');
    }).join("");
    return html + (com ? '<span class="com">' + esc(com) + "</span>" : "");
  }
  document.querySelectorAll(".code pre code").forEach(function (el) {
    var raw = el.textContent;
    el.dataset.raw = raw;
    el.innerHTML = raw.split("\n").map(line).join("\n");
  });
  function selectText(el) {
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.closest(".code").querySelector("code");
      var text = code.dataset.raw;
      function done(label) {
        btn.textContent = label; btn.classList.add("done");
        setTimeout(function () { btn.textContent = "Копіювати"; btn.classList.remove("done"); }, 1800);
      }
      function fallback() {
        // Older way: copy through a hidden text field; if even that is blocked, leave the code selected.
        var ok = false;
        try {
          var ta = document.createElement("textarea");
          ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          ok = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) { ok = false; }
        if (ok) { done("Скопійовано"); } else { selectText(code); done("Виділено: Ctrl + C"); }
      }
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () { done("Скопійовано"); }, fallback);
        } else { fallback(); }
      } catch (e) { fallback(); }
    });
  });
})();
