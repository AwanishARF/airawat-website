const VID = (src, poster, cls = '', title = 'Airawat product video') => {
  const yt = typeof src === 'string' && src.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  if (yt) {
    return `<div class="vbox vbox-yt ${cls}"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  }
  return `<div class="vbox ${cls}"><video poster="${poster}" controls playsinline preload="none"><source src="${src}" type="video/mp4"></video></div>`;
};
