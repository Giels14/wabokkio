(function () {
  var hash = location.hash;
  var resort = new URLSearchParams(location.search).get('resort');
  if (hash !== '#aanvraag' && hash !== '#request' && !resort) return;
  var en = location.pathname.indexOf('/en') === 0;
  location.replace((en ? '/en/travel/' : '/travel/') + location.search + (en ? '#request' : '#aanvraag'));
})();
