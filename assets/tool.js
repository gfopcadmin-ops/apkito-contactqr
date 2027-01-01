(function(){
  const L = CFG.labels || {};
  const m = boot();
  const F = [['name','phName'],['phone','phPhone'],['email','phEmail'],['org','phOrg'],['title','phTitle'],['site','phSite'],['addr','phAddr']];
  const ltr = {phone:1, email:1, site:1};
  let fieldsHtml = '';
  F.forEach(function(f){
    fieldsHtml += '<div class="field"><label>' + esc(L[f[0]]||'') + '</label>'
      + '<input type="text" id="f_' + f[0] + '" placeholder="' + esc(L[f[1]]||'') + '" autocomplete="off"'
      + (ltr[f[0]] ? ' dir="ltr"' : '') + ' spellcheck="false"></div>';
  });
  m.innerHTML = `
  <div class="card">
    <h2>${esc(L.t1||'')}</h2>
    ${fieldsHtml}
  </div>
  <div class="card">
    <h2>${esc(L.t2||'')}</h2>
    <div class="qrbox"><canvas id="qr" width="320" height="320"></canvas></div>
    <div class="note" style="margin-top:10px">${esc(L.payload||'')}</div>
    <textarea id="vc" rows="6" readonly dir="ltr" style="font-size:11.5px;min-height:112px;margin-top:6px"></textarea>
    <div class="row" style="margin-top:10px">
      <button class="btn ghost" id="cp">${esc(T('copy'))}</button>
      <button class="btn grad" id="dl">${esc(T('download'))}</button>
    </div>
    <div class="err" id="err"></div>
    <div class="note">${esc(L.hint||'')}</div>
  </div>`;
  let value = '';
  function vEsc(s){ return String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n'); }
  function build(){
    const g = k => $('#f_' + k).value.trim();
    const name = g('name');
    if(!name) return '';
    const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'N:;' + vEsc(name) + ';;;', 'FN:' + vEsc(name)];
    if(g('org')) lines.push('ORG:' + vEsc(g('org')));
    if(g('title')) lines.push('TITLE:' + vEsc(g('title')));
    if(g('phone')) lines.push('TEL;TYPE=CELL:' + vEsc(g('phone')));
    if(g('email')) lines.push('EMAIL;TYPE=INTERNET:' + vEsc(g('email')));
    if(g('site')) lines.push('URL:' + vEsc(g('site')));
    if(g('addr')) lines.push('ADR;TYPE=WORK:;;' + vEsc(g('addr')) + ';;;;');
    lines.push('END:VCARD');
    return lines.join('\r\n');
  }
  function draw(payload){
    const cv = $('#qr'), ctx = cv.getContext('2d');
    if(!payload){ ctx.clearRect(0,0,cv.width,cv.height); return; }
    const qr = qrcode(0, 'M'); qr.addData(payload, 'Byte'); qr.make();
    const n = qr.getModuleCount(), quiet = 4, total = n + quiet*2;
    const cell = Math.max(2, Math.floor(320/total)), dim = cell*total;
    cv.width = dim; cv.height = dim;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,dim,dim);
    ctx.fillStyle = '#000000';
    for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(qr.isDark(r,c)) ctx.fillRect((c+quiet)*cell, (r+quiet)*cell, cell, cell);
  }
  function sync(){
    const err = $('#err');
    err.style.display = 'none';
    if(!$('#f_name').value.trim()){
      value = ''; $('#vc').value = ''; draw('');
      err.style.display = 'block'; err.textContent = L.empty || T('err');
      return;
    }
    try{
      const payload = build();
      value = payload;
      $('#vc').value = payload.replace(/\r\n/g, '\n');
      draw(payload);
    }catch(e){
      value = ''; $('#vc').value = '';
      const cv = $('#qr'); cv.getContext('2d').clearRect(0,0,cv.width,cv.height);
      err.style.display = 'block'; err.textContent = L.big || T('err');
    }
  }
  F.forEach(function(f){ $('#f_' + f[0]).addEventListener('input', sync); });
  $('#cp').onclick = function(){ if(value) copyText(value); else toast(T('err')); };
  $('#dl').onclick = function(){ if(!value){ toast(T('err')); return; } const cv = $('#qr'); cv.toBlob(function(b){ if(b) saveBlob(b, 'contact-qr.png'); }, 'image/png'); };
  const D = CFG.demo || {};
  if(isDemo()){
    F.forEach(function(f){ if(D[f[0]]) $('#f_' + f[0]).value = D[f[0]]; });
    if(!D.name && CFG.demoText) $('#f_name').value = CFG.demoText;
  }
  sync();
})();
