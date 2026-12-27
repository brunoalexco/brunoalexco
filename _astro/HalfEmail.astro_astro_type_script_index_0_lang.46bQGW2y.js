import{n as e}from"./core.Cm1q3J3r.js";var t=e=>e.textContent.replace(/\s+/g,` `).trim();e(({signal:e})=>{for(let n of document.querySelectorAll(`[data-he]`)){let{to:r,subject:i,hello:a,bye:o}=n.dataset,s=[...n.querySelectorAll(`[data-he-line]`)],c=[...n.querySelectorAll(`.he-blank`)],l=n.querySelector(`[data-he-open]`),u=n.querySelector(`[data-copy]`),d=()=>{let[e,n]=s.map(e=>[...e.childNodes].map(e=>c.includes(e)?t(e)||`______`:e.textContent).join(``).replace(/\s+/g,` `).replace(/([.?!…])\./g,`$1`).trim()),d=[a,e,o,n.replace(/, _*/,`,
`).trim()].join(`

`);u.dataset.copy=d,l.href=`mailto:${r}?subject=${encodeURIComponent(i)}&body=${encodeURIComponent(d.replaceAll(`
`,`\r
`))}`};c.forEach((n,r)=>{n.addEventListener(`input`,()=>{t(n)||(n.textContent=``),d()},{signal:e}),n.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.isComposing||(e.preventDefault(),(c[r+1]??l).focus())},{signal:e})}),d()}});