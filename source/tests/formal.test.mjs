import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import p from '../src/portfolio.json' with {type:'json'};
import a from '../src/academic.json' with {type:'json'};
import {normalizePortfolio} from '../src/schema.js';
const word=JSON.parse(fs.readFileSync('tests/fixtures/formal-word-paragraphs.json','utf8'));
const publication=JSON.parse(fs.readFileSync('tests/fixtures/publication-url.json','utf8'));
test('All Word paragraphs are preserved, with only the authorised published URL metadata substituted',()=>{
 const parts=[{wordIndex:0,text:p.profile.title},{wordIndex:1,text:p.profile.subtitle},...p.profile.documentMeta];
 p.modules.forEach((m,i)=>{parts.push({wordIndex:[4,7,12,17][i],text:m.wordHeading},...m.items[0].paragraphs)});
 parts.push({wordIndex:21,text:a.headings.references},...a.references,{wordIndex:29,text:a.headings.course},{wordIndex:36,text:a.headings.ai},a.aiParagraph);
 assert.equal(parts.length,38);assert.equal(new Set(parts.map(x=>x.wordIndex)).size,38);
 assert.equal(publication.original,word[3].text);
 for(const part of parts)assert.equal(part.text,part.wordIndex===3?publication.replacement:word[part.wordIndex].text,`Word paragraph ${part.wordIndex}`);
});
test('Four scene modules validate; six lecture suffixes and unedited declaration remain',()=>{
 assert.equal(normalizePortfolio(p).categories.length,4);
 for(const suffix of 'abcdef')assert.ok(a.references.some(r=>r.text.includes(`2026${suffix}`)));
 assert.equal(a.aiStatement,word[37].text);assert.equal(a.charts.length,0);
});
test('Every supplied evidence file resolves locally and private Word is excluded from public',()=>{
 for(const m of p.modules)for(const item of m.items)for(const e of item.evidence||[])assert.ok(fs.existsSync('public'+e.image));
 assert.ok(!fs.readdirSync('public').some(n=>/docx|intake|正文/.test(n)));
});

test('Formal media cannot silently point at unstaged external assets',()=>{const d=structuredClone(p);d.modules[0].items[0].evidence[0].image='https://example.com/private.png';assert.throws(()=>normalizePortfolio(d),/staged/);});
