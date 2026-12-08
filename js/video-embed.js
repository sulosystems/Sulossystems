// Click-to-load YouTube embeds. Each .vid__play is a normal link to the video, so it still
// works without JavaScript. With JS, pressing play swaps the thumbnail for the player.
document.addEventListener('click', function (ev) {
  var a = ev.target.closest && ev.target.closest('.vid__play');
  if (!a) return;
  var fig = a.closest('.vid');
  var id = fig && fig.getAttribute('data-yt');
  if (!id) return;
  ev.preventDefault();
  var frame = a.parentNode;
  var iframe = document.createElement('iframe');
  iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1';
  iframe.title = fig.getAttribute('data-title') || 'Video';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  frame.replaceChild(iframe, a);
  iframe.focus();
});
