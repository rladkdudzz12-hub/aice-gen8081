const main=document.querySelector('main');
document.querySelector('#teacher').textContent=classroom.teacher+' · AICE GEN';
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const key='wise-gen:'+location.pathname;
let done={};
try {done=JSON.parse(localStorage.getItem(key))||{}} catch {}
const id=(i,j)=>i===0?'prompt-v2-'+j:i+'-'+j;
const editor='<a class="editor" href="https://markdown.kr/" target="_blank" rel="noopener noreferrer">마크다운 실습 사이트 바로가기 ↗</a>';
const count=i=>lessons[i].tasks.filter((_,j)=>done[id(i,j)]).length;
const idx=i=>String(i+1).padStart(2,'0');
const upcoming=['생성형 AI 기반 콘텐츠 제작','정보 검색 및 수집','데이터 분석 및 시각화','AI 에이전트와 업무 자동화'];
function render(){
  const i=Number(location.hash.slice(1))-1;
  const l=lessons[i];
  const total=lessons.reduce((n,x)=>n+x.tasks.length,0);
  const finished=lessons.reduce((n,_,k)=>n+count(k),0);
  document.title=(l?l.title:classroom.title)+' · WISE EDU';
  main.innerHTML=!l?`
    <section class="hero"><small>WISE EDU &nbsp; / &nbsp; AICE GENERATIVE</small>
    <h1>${escapeText(classroom.title)}</h1><p>${escapeText(classroom.notice)}</p>
    <label>완료한 활동 &nbsp; ${finished} / ${total}<progress value="${finished}" max="${total}"></progress></label></section>
    <h2>실무 중심 학습과정</h2><div class="grid">${lessons.map((lesson,k)=>`
    <a class="card" href="#${k+1}"><small>과목 ${idx(k)}</small><h3>${escapeText(lesson.title)}</h3>
    <p>${escapeText(lesson.intro)}</p><strong>${count(k)} / ${lesson.tasks.length} 완료 <span>열기 →</span></strong></a>`).join('')}
    ${upcoming.slice(lessons.length-1).map((title,k)=>`
    <div class="card locked" aria-disabled="true"><small>과목 ${idx(lessons.length+k)}</small>
    <h3>${escapeText(title)}</h3><strong>공개 예정</strong></div>`).join('')}</div>`:`
    <a href="#home">← 전체 과목</a>
    <section class="hero"><small>과목 ${idx(i)}</small><h1>${escapeText(l.title)}</h1>
    <p>${escapeText(l.tip)}</p></section>
    ${i===3?'<a class="download" download href="./attendance.csv">가상 출석 자료 다운로드 ↓ CSV</a>':''}
    <p>예제를 복사한 뒤 새 탭에서 실행하세요. 직접 쓴 내용은 페이지를 이동하기 전에 따로 저장하세요.</p>
    ${l.tasks.map((t,j)=>`
    <article><small>활동 ${idx(j)}</small><h2>${escapeText(t.title)}</h2>
    <blockquote>${escapeText(t.source)}</blockquote><p>${escapeText(t.task)}</p>
    ${t.markdown?editor:''}
    ${j<2&&i===0?'':'<label>내 프롬프트<textarea rows="4" placeholder="나만의 요청을 작성해 보세요."></textarea></label><button data-copy="mine">내 요청 복사</button>'}
    ${(t.examples||[['예시 답안',t.example+'\n\n'+t.source]]).map(([title,body],n)=>`
      <details ${j===0&&n===0?'open':''}><summary>${escapeText(title)}</summary>
      <pre>${escapeText(body)}</pre><button data-copy="example" aria-label="${escapeText(title)} 복사">예시 복사</button></details>`).join('')}
    <label class="check"><input type="checkbox" data-id="${id(i,j)}" ${done[id(i,j)]?'checked':''}>${escapeText(t.check)}</label>
    </article>`).join('')}
    <nav><a href="#home">전체 과목</a>${lessons[i+1]?`<a href="#${i+2}">다음 과목 →</a>`:''}</nav>`;
  window.scrollTo(0,0);
}
main.onchange=e=>{
  if(!e.target.dataset.id)return;
  done[e.target.dataset.id]=e.target.checked;
  try{localStorage.setItem(key,JSON.stringify(done))}catch{document.querySelector('footer').textContent='저장소를 사용할 수 없어 완료 표시가 새로고침하면 사라집니다.'}
};
main.onclick=async e=>{
  const b=e.target;
  if(!b.dataset.copy)return;
  const field=b.dataset.copy==='mine'?b.closest('article').querySelector('textarea'):b.closest('details').querySelector('pre');
  const value=(field.value??field.textContent).trim();
  const original=b.dataset.copy==='mine'?'내 요청 복사':'예시 복사';
  if(!value){field.focus();return}
  try{await navigator.clipboard.writeText(value);b.textContent='복사 완료'}
  catch{
    if(field.select)field.select();
    else {const range=document.createRange();range.selectNodeContents(field);getSelection().removeAllRanges();getSelection().addRange(range)}
    b.textContent='선택된 내용을 직접 복사하세요';
  }
  setTimeout(()=>b.textContent=original,2300);
};
window.addEventListener('hashchange',render);
render();
