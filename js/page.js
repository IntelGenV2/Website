(function () {
  /* Mark session so returning to home never re-plays boot */
  try {
    sessionStorage.setItem('intelgen-session-booted', '1');
  } catch (e) { /* ignore */ }

  /* Inner pages: no boot — show site immediately */
  var site = document.getElementById('site');
  if (site) {
    site.classList.remove('hidden');
    site.setAttribute('aria-hidden', 'false');
    site.classList.add('site-ready');
  }
  document.body.classList.remove('boot-active');
  document.body.classList.add('page-mode');

  /* Wire download buttons to the newest GitHub release asset */
  (function bindLatestGithubDownloads() {
    var links = document.querySelectorAll('.js-gh-latest-download[data-repo]');
    if (!links.length) return;

    var byRepo = {};
    links.forEach(function (a) {
      var repo = a.getAttribute('data-repo');
      if (!repo) return;
      if (!byRepo[repo]) byRepo[repo] = [];
      byRepo[repo].push(a);
    });

    Object.keys(byRepo).forEach(function (repo) {
      fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
        headers: { Accept: 'application/vnd.github+json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('release fetch failed');
          return res.json();
        })
        .then(function (data) {
          var assets = data.assets || [];
          var rawTag = String(data.tag_name || data.name || '').trim();
          var tag = rawTag.replace(/^(?:(?:CartSlot(?:ter)?|(?:Studio 256|Intel ?Gen(?: ?V3)?) Game Launcher)\s*)?v?/i, '');
          var label = tag ? ('v' + tag) : '';
          var installer = null;
          byRepo[repo].forEach(function (a) {
            var suffix = (a.getAttribute('data-asset') || 'setup.exe').toLowerCase();
            var match = assets.find(function (asset) {
              return asset.browser_download_url && String(asset.name || '').toLowerCase().endsWith(suffix);
            });
            if (!match) return;
            a.href = match.browser_download_url;
            a.removeAttribute('target');
            a.setAttribute('download', match.name);
            if (suffix.endsWith('setup.exe')) installer = match.browser_download_url;
          });
          if (label) {
            document.querySelectorAll('.js-gh-latest-meta').forEach(function (meta) {
              meta.textContent = label + ' · Windows x64';
            });
            document.querySelectorAll('script[type="application/ld+json"]').forEach(function (el) {
              try {
                var json = JSON.parse(el.textContent);
                if (json && json['@type'] === 'SoftwareApplication' && json.downloadUrl === 'https://github.com/' + repo + '/releases/latest') {
                  json.softwareVersion = tag;
                  if (installer) json.downloadUrl = installer;
                  el.textContent = JSON.stringify(json, null, 2);
                }
              } catch (err) { /* ignore */ }
            });
          }
        })
        .catch(function () {
          /* keep fallback href to /releases/latest */
        });
    });
  })();

  /* Reuse home behaviors when main.js already loaded; otherwise light init */
  if (window.IntelGenSite && typeof window.IntelGenSite.onReady === 'function') {
    window.IntelGenSite.onReady();
  }
})();
