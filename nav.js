// Бічне меню уроку: підсвічує розділ, який зараз на екрані
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".side a[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var current = null;
  function activate(id) {
    if (id === current || !byId[id]) return;
    if (current && byId[current]) byId[current].classList.remove("active");
    byId[id].classList.add("active");
    current = id;
    var side = byId[id].parentElement;
    var a = byId[id];
    // тримати активний пункт видимим у самому меню (і на телефоні, де меню горизонтальне)
    if (side.scrollHeight > side.clientHeight || side.scrollWidth > side.clientWidth) {
      side.scrollTo({ top: a.offsetTop - side.clientHeight / 3, left: a.offsetLeft - side.clientWidth / 3, behavior: "smooth" });
    }
  }
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) activate(e.target.id); });
  }, { rootMargin: "-35% 0px -60% 0px" });
  Object.keys(byId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) obs.observe(el);
  });
  links.forEach(function (a) {
    a.addEventListener("click", function () { activate(a.getAttribute("href").slice(1)); });
  });
})();
