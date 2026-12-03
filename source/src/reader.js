import { categories, profile } from './content.js';
import academic from './academic.json' with { type: 'json' };
import { escapeHTML as e } from './schema.js';
import { moduleBody, backMatter, paragraphs, assetUrl, setupMedia } from './formal.js';
import './reader.css';
import works from './works.json' with { type: 'json' };
const worksHTML=()=>`<section id="selected-works"><h2>Selected Works · 独立项目</h2><p>案例与正式论述分开展示；Future of Work Island 是综合展示项目之一。</p><div class="works-grid">${works.map(w=>`<article><img src="${e(assetUrl('/assets/'+w.image))}" alt="${e(w.title)}证据" loading="lazy"><h3>${e(w.title)}</h3><p>${e(w.background)}</p><p>${e(w.modules)}</p><a href="${e(assetUrl('/projects/'+w.id+'/index.html'))}">查看完整案例与演示 ↗</a></article>`).join('')}</div></section>`;
export function setupReader({ onOpen }) {
 const reader=document.getElementById('reader'),entry=document.getElementById('open-reader'),app=document.getElementById('app');
 reader.innerHTML=`<div class="reader-tools"><button id="return-island">返回三维漫游</button><a class="archive-download" href="${e(assetUrl(academic.archive))}" download>下载归档 PDF</a><button id="print-portfolio">打印作品集</button></div><article class="reading-paper"><header><p class="reading-kicker">INT6140 · REFLECTIVE EPORTFOLIO</p><h1 data-word-index="0">${e(profile.title)}</h1><p class="formal-subtitle" data-word-index="1">${e(profile.subtitle)}</p>${paragraphs(profile.documentMeta)}</header><nav aria-label="阅读目录">${categories.map(c=>`<a href="#read-${e(c.id)}">${c.number} ${e(c.name)}</a>`).join('')}<a href="#selected-works">Selected Works</a><a href="#read-evidence">参考文献与课程讲义</a><a href="#read-ai">生成式AI使用声明</a></nav>${categories.map((c,i)=>`<section id="read-${e(c.id)}"><h2>${c.number} ${e(c.name)}</h2><p class="module-english">${e(c.english)}</p><h3 class="word-heading" data-word-index="${[4,7,12,17][i]}">${e(c.wordHeading)}</h3>${moduleBody(c)}</section>`).join('')}${worksHTML()}${backMatter(academic)}<footer>界面基于 island-portfolio · Copyright © 2026 panggungunvibe · MIT License。证据图注与界面提示不属于论文正文。</footer></article>`;
 const open=()=>{onOpen();app.inert=true;app.hidden=true;reader.hidden=false;document.body.classList.add('reading-mode');window.scrollTo(0,0);document.getElementById('return-island').focus();};
 entry.addEventListener('click',open);
 document.getElementById('welcome-reader')?.addEventListener('click',open);
 document.getElementById('return-island').addEventListener('click',()=>{reader.hidden=true;app.hidden=false;app.inert=false;document.body.classList.remove('reading-mode');window.scrollTo(0,0);entry.focus();});
 document.getElementById('print-portfolio').addEventListener('click',()=>window.print());setupMedia();
}
