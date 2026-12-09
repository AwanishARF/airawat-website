const VID = (src,poster,cls='') => `<div class="vbox ${cls}"><video poster="${poster}" controls playsinline preload="metadata"><source src="${src}" type="video/mp4"></video></div>`;
