const VID = (src,poster,cls='') => `<div class="vbox ${cls}"><video data-src="${src}" poster="${poster}" controls playsinline preload="none"><source src="${src}" type="video/mp4"></video></div>`;
