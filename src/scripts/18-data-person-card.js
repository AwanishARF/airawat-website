function personCard(p){
  const photo = p.k && PHOTOS[p.k] ? `<img class="pphoto" src="${PHOTOS[p.k]}" alt="${esc(p.name)}" loading="lazy">` : ph({kind:'photo', desc:p.name, spec:'Headshot, square'});
  const li = p.li ? `<a class="li" href="${p.li}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on LinkedIn"><svg><use href="#i-li"/></svg></a>`
           : p.web ? `<a class="li" href="${p.web}" target="_blank" rel="noopener" aria-label="${esc(p.name)}, faculty page" title="Faculty page"><svg><use href="#i-arrow"/></svg></a>`
                  : `<span class="li off" title="LinkedIn link to add"><svg><use href="#i-li"/></svg></span>`;
  const work = p.work ? `<small class="pw">${esc(p.work)}</small>` : '';
  const bio = p.bio ? `<p class="pbio">${esc(p.bio)}</p>` : `<p class="pbio">${TBC('bio to add')}</p>`;
  return `<div class="person">${photo}<div class="pi"><div><b>${esc(p.name)}</b><small>${esc(p.role)}</small>${work}</div>${li}</div>${bio}</div>`;
}
