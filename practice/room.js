const draftsKey='wise-gen:'+location.pathname+':draft:';
const drafts={};
function getWork(k){
 try{return JSON.parse(localStorage.getItem(draftsKey+k))||{}}catch{return {}}
}
function keep(k){
 try{localStorage.setItem(draftsKey+k,JSON.stringify(drafts[k]));return true}
 catch{alert('저장 공간이 부족합니다. 이미지를 줄이거나 답안을 내려받으세요.');return false}
}
function plot(){
 const {points,x}=reference;
 const bounds=k=>[Math.min(...points.map(p=>p[k])),Math.max(...points.map(p=>p[k]))];
 const [a,b]=bounds(0),[c,d]=bounds(1);
 return '<svg role="img" aria-label="ROI 상관 산점도" viewBox="0 0 400 230"><path d="M45 10V190H385" stroke="#33557b" fill="none"/>'+
 points.map(([u,v])=>'<circle fill="#2165d2" opacity=".7" r="3" cx="'+(52+(u-a)*322/(b-a))+'" cy="'+(181-(v-c)*160/(d-c))+'"/>').join('')+
 '<g font-size="11"><text x="5" y="11">ROI</text><text x="4" y="28">'+d.toFixed(2)+'</text><text x="4" y="183">'+c.toFixed(2)+'</text><text x="45" y="205">'+a+'</text><text text-anchor="end" x="385" y="205">'+b+'</text><text x="215" y="221">'+x+'</text></g></svg>'
}
function room(i,j){
 const l=lessons[i],k=id(i,j),[num,title,task,rules,hint,file,pic]=l.tasks[j];
 const work=n=>drafts[id(i,n)]??=getWork(id(i,n));
 const w=work(j), image=t=>/^data:image\/jpeg;base64,[a-zA-Z0-9+\/=]+$/.test(t.img)?'<img class="sample" alt="첨부한 결과물" src="'+t.img+'">':'';

 const previous=l.tasks.slice(0,j).map(([n,t],m)=>{
 const v=work(m);return '<details><summary>'+n+' '+t+'</summary><pre>'+escapeText([v.prompt,v.answer].filter(Boolean).join('\n\n')||'기록 없음')+'</pre>'+image(v)+'</details>'}).reverse().join('');
 const button=(a,t)=>'<button type="button" data-room="'+a+'">'+t+'</button>';
 main.innerHTML='<div class="room"><nav><a href="#home">← 전체 과목</a><small>과목 '+idx(i)+'　·　'+count(i)+' / '+l.tasks.length+' 완료</small></nav>'+
 '<section class="hero"><small>WISE EDU　 /　 PRACTICE</small><h1>'+l.title+'</h1><p>'+l.tip+'</p></section>'+
 '<div class="tabs">'+l.tasks.map(([n,t],m)=>'<button data-room="goto" data-index="'+m+'" aria-current="'+(m===j)+'">'+(done[id(i,m)]?'✓ ':'')+n+'</button>').join('')+'</div>'+
 '<div class="desk"><article><small>문제 '+idx(j)+'　/　'+String(l.tasks.length).padStart(2,'0')+'</small><h2>'+title+'</h2><p>'+task+'</p>'+
 (typeof file==='string'?'<a class="editor" download href="./practice/'+file+'">↓ '+file+'</a><p>다운로드한 파일을 AI 대화에 직접 첨부하세요.</p>':'')+
 '<h3>제출 전 확인</h3>'+rules.map((r,n)=>'<label class="check"><input type="checkbox" data-rule="'+n+'" '+(w[n]?'checked':'')+'>'+r+'</label>').join('')+
 '<details><summary>막힐 때 힌트 보기</summary><p>'+hint+'</p></details>'+ (previous?'<h3>앞 문항 기록</h3>'+previous:'')+'</article>'+
 '<article><small>MY WORK　 /　 '+num+'</small><h2>나의 풀이</h2><p>요청을 복사해 새 탭에서 실행한 뒤 결과를 아래에 기록하세요.</p>'+
 '<label>내 프롬프트<textarea rows="6" id="prompt" placeholder="역할, 맥락, 명령, 형식, 어조를 생각하며 작성하세요.">'+escapeText(w.prompt||'')+'</textarea></label>'+
 '<div class="actions"><button data-copy="mine">내 요청 복사</button><a target="_blank" rel="noopener noreferrer" href="https://chatgpt.com/">ChatGPT 열기 ↗</a></div>'+
 '<label>답안 · 결과 기록<textarea id="answer" rows="6" placeholder="분석 결과, 출처, 이미지 설명이나 개선점을 적으세요.">'+escapeText(w.answer||'')+'</textarea></label>'+
 (file===true||pic?'<label>결과 이미지 첨부<input type="file" accept="image/png,image/jpeg,image/webp" id="upload"></label>'+image(w)+(w.img?button('remove','이미지 삭제'):''):'')+
 '<p class="status" role="status">'+(done[k]?'✓ 이 기기에 제출 완료':'작성 내용은 이 브라우저에 자동 저장됩니다.')+'</p>'+
 '<div class="actions">'+button('submit','답안 제출')+button('export','과목 답안 저장 ↓')+'</div>'+
 (done[k]?'<section class="review"><h3>제출 후 점검</h3><p>'+escapeText(i===3?reference.refs[j]:hint)+'</p>'+(i===3&&j===5?plot():'')+'</section>':'')+
 '</article></div><nav>'+(j?button('prev','← 이전 문제'):'<a href="#home">전체 과목</a>')+(j+1<l.tasks.length?button('next','다음 문제 →'):lessons[i+1]?'<a href="#'+(i+2)+'">다음 과목 →</a>':'<a href="#home">전체 과목 →</a>')+'</nav></div>';
 const status=t=>main.querySelector('.status').textContent=t;
 function change(){
 if(done[k]){delete done[k];main.querySelector('.review')?.remove();main.querySelector('.tabs [aria-current=true]').textContent=num;
 main.querySelector('.room nav small').textContent='과목 '+idx(i)+'　·　'+count(i)+' / '+l.tasks.length+' 완료'}
 try{localStorage.setItem(key,JSON.stringify(done))}catch{}
 if(keep(k))status('수정 중 · 이 기기에 저장됨. 작성 후 제출하세요.')
 }
 main.querySelectorAll('textarea,[data-rule]').forEach(el=>el.oninput=()=>{w[el.id||el.dataset.rule]=el.id?el.value:el.checked;change()});
 const upload=document.getElementById('upload');
 if(upload)upload.onchange=async()=>{
 const f=upload.files[0];if(!f)return;
 try{
 const im=await createImageBitmap(f),c=document.createElement('canvas'),r=Math.min(1,960/Math.max(im.width,im.height));
 c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close();
 if(!upload.isConnected)return;
 w.img=c.toDataURL('image/jpeg',.8);change();room(i,j)
 }catch{status('이미지 파일을 확인해 주세요.')}
 };
 main.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{
 const op=b.dataset.room;
 if(op==='export'){
 const body=l.tasks.map(([n,t],m)=>{const v=work(m);return '<h2>'+n+' '+t+(done[id(i,m)]?' · 제출':' · 작성 중')+'</h2><pre>'+escapeText('요청\n'+(v.prompt||'')+'\n\n답안\n'+(v.answer||''))+'</pre>'+image(v)}).join('');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!doctype html><meta charset="utf-8"><style>body{margin:5%;font:16px/1.6 sans-serif}pre{white-space:pre-wrap;overflow-wrap:anywhere}img{max-width:100%}</style><h1>'+l.title+'</h1>'+body],{type:'text/html'}));a.download='WISE-GEN-'+idx(i)+'-답안.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return
 }
 if(op==='remove'){delete w.img;change();room(i,j);return}
 if(op==='submit'){
 if(!w.answer?.trim()&&!w.img)return status('답안이나 결과 이미지를 먼저 남겨 주세요.');
 if(((i===1&&(j===0||j===3))||(i===2&&j===0)||(i===3&&j===6))&&!w.prompt?.trim())return status('이 문항은 프롬프트도 제출해 주세요.');
 if(!rules.every((_,n)=>w[n]))return status('제출 전 확인 항목을 모두 점검해 주세요.');
 if(!keep(k))return;
 done[k]=true;try{localStorage.setItem(key,JSON.stringify(done))}catch{delete done[k];return status('저장 공간을 확인하세요.')}
 room(i,j);main.querySelector('.review').scrollIntoView({block:'nearest'});return
 }
 room(i,op==='goto'?Number(b.dataset.index):j+(op==='prev'?-1:1));window.scrollTo(0,0)
 })
}
