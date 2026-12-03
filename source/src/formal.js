import { escapeHTML as e } from './schema.js';
export const assetUrl = path => (import.meta.env?.BASE_URL || './') + String(path).replace(/^\//, '');
export function rich(p) {
 return (p.runs || [{text:p.text}]).map(r => {const text=e(r.text).replace(/https?:\/\/[^\s<>]+/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);return r.italic ? `<em>${text}</em>` : text;}).join('');
}
export function paragraphs(items) {return items.map(p=>`<p class="formal-paragraph" data-word-index="${p.wordIndex}">${rich(p)}</p>`).join('');}
export function evidence(items=[]) {
 return items.map(m=>`<figure class="formal-evidence">${m.kind==='gif'?`<img class="gif-poster" src="${e(assetUrl(m.poster))}" alt="${e(m.alt)}" data-animation="${e(assetUrl(m.image))}" data-poster="${e(assetUrl(m.poster))}" loading="lazy"><button type="button" data-toggle-gif aria-pressed="false">播放仿真动画</button>`:`<button class="evidence" data-photo="${e(assetUrl(m.image))}" data-caption="${e(m.alt)}" aria-label="放大：${e(m.alt)}"><img src="${e(assetUrl(m.image))}" alt="${e(m.alt)}" loading="lazy"><span>查看细节 ↗</span></button>`}<figcaption>${e(m.caption)}<small>${e(m.source)}</small></figcaption><span class="media-error" hidden>素材暂不可用，请参考图注或稍后重试。</span></figure>`).join('');
}
export function moduleBody(c) {return c.items.map(i=>paragraphs(i.paragraphs||[])+evidence(i.evidence)).join('');}
export function backMatter(a) {
 return `<section id="read-evidence"><h2 data-word-index="21">${e(a.headings.references)}</h2><ol class="apa-references">${a.references.filter(r=>r.group==='research').map(r=>`<li data-word-index="${r.wordIndex}">${rich(r)}</li>`).join('')}</ol><h3 data-word-index="29">${e(a.headings.course)}</h3><ol class="apa-references">${a.references.filter(r=>r.group==='course').map(r=>`<li data-word-index="${r.wordIndex}">${rich(r)}</li>`).join('')}</ol></section><section id="read-ai"><h2 data-word-index="36">${e(a.headings.ai)}</h2>${paragraphs([a.aiParagraph])}</section>`;
}
export function setupMedia(){
 document.addEventListener('click',ev=>{const b=ev.target.closest('[data-toggle-gif]');if(!b)return;const img=b.parentElement.querySelector('img');const playing=b.getAttribute('aria-pressed')==='true';img.src=playing?img.dataset.poster:img.dataset.animation;b.setAttribute('aria-pressed',String(!playing));b.textContent=playing?'播放仿真动画':'暂停仿真动画';});
 document.addEventListener('error',ev=>{if(ev.target.tagName==='IMG'){const f=ev.target.closest('figure');if(f)f.querySelector('.media-error')?.removeAttribute('hidden');}},true);
}
