export async function inspectLayouts() {
  const app=window.experience;const results=[];
  for(let i=0;i<7;i++) {
    if(app.manager.currentIndex!==i)await app.manager.goTo(i);
    if(i===1&&!app.state.letterOpened){document.querySelector('#letter-seal').click();document.querySelector('#skip-letter').click();}
    const scene=app.manager.scenes[i];
    const outside=[...scene.querySelectorAll('button')].filter(b => {if(!b.getClientRects().length||b.disabled)return false;const r=b.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5;}).map(b=>b.getAttribute('aria-label')||b.textContent);
    const small=[...scene.querySelectorAll('button')].filter(b=>{if(!b.getClientRects().length)return false;const r=b.getBoundingClientRect();return r.width<43.9||r.height<43.9;}).map(b=>b.getAttribute('aria-label')||b.textContent);
    results.push({scene:i,width:innerWidth,height:innerHeight,overflow:document.documentElement.scrollWidth>innerWidth,outside,small});
  }
  await app.manager.goTo(0);return results;
}
