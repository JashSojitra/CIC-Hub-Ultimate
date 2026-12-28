/* Loaded first. A browser from before the year 2023 can sign in and pay, but it cannot unpack the apps, and an even older
 * one shows an empty page. This says it before anybody pays. Written in old JavaScript, so that every browser can read it. */
(function () {
  try {
    if (typeof window.structuredClone === 'function' && new window.DecompressionStream('deflate-raw')) return;
  } catch (e) {
    // Said below
  }
  var note = document.createElement('div');
  note.setAttribute('role', 'alert');
  note.textContent =
    'This browser is too old to download the apps. Please update it (iPhone and iPad: iOS 16.4 or newer) or open CIC Hub on another device before you buy.';
  note.style.cssText =
    'position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:14px 20px;background:#b3180d;color:#fff;font:600 16px/1.4 sans-serif;text-align:center';
  document.body.style.paddingBottom = '96px';
  document.body.appendChild(note);
})();
