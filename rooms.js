document.querySelectorAll('.rmslider').forEach(function (box) {
  if (!window.EmblaCarousel) return;
  var view = box.querySelector('.rmview'), ctl = box.querySelector('.rmctl'), prev = box.querySelector('.prev'), next = box.querySelector('.next'), dots = box.querySelector('.rmdots');
  var s = EmblaCarousel(view, { loop: false, duration: 30 });
  function build() {
    var n = s.scrollSnapList().length;
    ctl.hidden = n < 2; dots.replaceChildren();
    for (var i = 0; i < n; i++) (function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1));
      b.onclick = function () { s.scrollTo(i); }; dots.append(b);
    })(i);
    upd();
  }
  function upd() {
    prev.disabled = !s.canScrollPrev(); next.disabled = !s.canScrollNext();
    [].forEach.call(dots.children, function (b, i) { b.classList.toggle('on', i === s.selectedScrollSnap()); });
  }
  prev.onclick = function () { s.scrollPrev(); }; next.onclick = function () { s.scrollNext(); };
  s.on('select', upd).on('reInit', build); build();
  addEventListener('load', function () { s.reInit(); });
  addEventListener('resize', function () { s.reInit(); });
});
