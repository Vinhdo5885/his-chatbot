chrome.action.onClicked.addListener(async () => {
  const url = chrome.runtime.getURL('sidepanel.html');
  const wins = await chrome.windows.getAll({populate:true});
  for (const w of wins) { const t=(w.tabs||[]).find(t=>t.url===url); if(t){ await chrome.windows.update(w.id,{focused:true}); await chrome.tabs.update(t.id,{active:true}); return; } }
  await chrome.windows.create({url,type:'popup',width:460,height:860});
});
