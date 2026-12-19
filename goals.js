(() => {
  const goal = (id, ...args) => window.ym(115188431, 'reachGoal', id, ...args);
  function trackLink(event) {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button > 1) return;
    const bot = link.href === 'https://t.me/desicion_map_bot';
    if (!bot && link.href !== 'https://t.me/+lQ9pXR_W-Tk1ODEy') return;
    const id = bot ? 'tr_bot_click' : 'tr_channel_click';
    const params = { 'Ссылка Telegram': link.textContent.trim() };
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target) {
      goal(id, params);
      return;
    }
    // Даём счётчику время отправить событие, даже если открывается приложение.
    event.preventDefault();
    let sent = false;
    const follow = () => {
      if (sent) return;
      sent = true;
      location.assign(link.href);
    };
    setTimeout(follow, 300);
    goal(id, params, follow);
  }
  document.addEventListener('click', trackLink);
  document.addEventListener('auxclick', trackLink);

  const levels = [25, 50, 75, 100];
  function depth() {
    if (document.hidden) return;
    const height = document.documentElement.scrollHeight;
    const bottom = window.scrollY + window.innerHeight;
    while (levels.length && bottom + 1 >= height * levels[0] / 100) {
      goal('tr_scroll_' + levels.shift());
    }
  }
  window.addEventListener('scroll', depth, {passive: true});
  window.addEventListener('resize', depth);
  window.addEventListener('load', depth);

  let remaining = 30000, start, timer;
  function visibility() {
    if (document.hidden) {
      clearTimeout(timer);
      if (start !== undefined) remaining -= performance.now() - start;
      start = undefined;
      return;
    }
    depth();
    start = performance.now();
    timer = setTimeout(() => {
      document.removeEventListener('visibilitychange', visibility);
      goal('tr_active_30s');
    }, Math.max(0, remaining));
  }
  document.addEventListener('visibilitychange', visibility);
  visibility();

  const card = document.querySelector('#card .journal .entry');
  if (card && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5 && !document.hidden) {
        observer.disconnect();
        document.removeEventListener('visibilitychange', observeCard);
        goal('tr_card_view');
      }
    }, {threshold: 0.5});
    function observeCard() {
      observer.disconnect();
      if (!document.hidden) observer.observe(card);
    }
    document.addEventListener('visibilitychange', observeCard);
    observeCard();
  }
})();
