// ⓘ 提示氣泡:掛在 body 最上層,不受表格捲動容器裁切;滑過或點擊顯示。
(function(){
  var tip = document.createElement('div');
  tip.className = 'tip';
  tip.style.position = 'fixed';
  document.body.appendChild(tip);
  function show(el){
    tip.textContent = el.getAttribute('data-tip') || '';
    tip.style.opacity = 1;
    var r = el.getBoundingClientRect();
    tip.style.maxWidth = 'min(280px, 80vw)';
    tip.style.whiteSpace = 'normal';
    var top = r.top - tip.offsetHeight - 8;
    if (top < 8) top = r.bottom + 8;
    var left = Math.min(r.left, window.innerWidth - tip.offsetWidth - 12);
    tip.style.top = Math.max(4, top) + 'px';
    tip.style.left = Math.max(8, left) + 'px';
  }
  function hide(){ tip.style.opacity = 0; }
  document.addEventListener('mouseover', function(e){
    var el = e.target.closest && e.target.closest('.hint');
    if (el) show(el);
  });
  document.addEventListener('mouseout', function(e){
    if (e.target.closest && e.target.closest('.hint')) hide();
  });
  document.addEventListener('click', function(e){
    var el = e.target.closest && e.target.closest('.hint');
    if (el) { show(el); e.preventDefault(); } else hide();
  });
})();
