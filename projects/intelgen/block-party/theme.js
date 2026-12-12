// A copy served on its own uses the editor's built-in styles.
if (new URL('.', location.href).pathname === '/projects/intelgen/block-party/') {
 const theme = document.getElementById('site-theme');
 const assets = theme.content;
 const scripts = [...assets.querySelectorAll('script')];
 scripts.forEach(script => script.remove());
 theme.replaceWith(assets);
 document.addEventListener('DOMContentLoaded', () => {
  if (!getComputedStyle(document.documentElement).getPropertyValue('--font-display')) {
   document.documentElement.classList.add('portable');
   return;
  }
  for (const image of document.querySelectorAll('[data-site-src]')) image.src = image.dataset.siteSrc;
  for (const asset of scripts) {
   const script = document.createElement('script');
   script.async = false;
   script.src = asset.getAttribute('src');
   document.head.append(script);
  }
 });
} else {
 document.documentElement.classList.add('portable');
}
