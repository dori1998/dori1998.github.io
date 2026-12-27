function initPage(){
  document.querySelectorAll('a[href^="https:"]').forEach(a=>{
    a.target='_blank'; a.rel='noopener noreferrer'
    if(!a.textContent.startsWith('원본 그림 열기')) return
    let btn=document.createElement('button')
    btn.className='photo'; btn.textContent='원문 그림 펼쳐 보기'
    a.before(btn)
    btn.onclick=()=>{
      let img=new Image();img.alt=a.textContent;img.referrerPolicy='no-referrer'
      btn.disabled=true; btn.textContent='원문 사이트에서 가져오는 중…'
      img.onload=()=>btn.replaceWith(img)
      img.onerror=()=>{btn.textContent='그림을 불러올 수 없습니다. 아래 원문 링크를 확인해 주세요.'}
      img.src=a.href
    }
  })
  const page=document.querySelector('[data-note]')
  if(!page) return
  const kind=page.dataset.note
  const labels=['가정한 예시','가상 문제','계산 과정','숫자로 확인','내가 따로 적어 둔 점']
  page.querySelectorAll('article p > strong:first-child').forEach(s=>{if(labels.includes(s.textContent))s.classList.add('mark')})
  page.querySelector('#print').onclick=()=>window.print()
  page.querySelectorAll('article table').forEach(t=>{
    const el=document.createElement('div');el.className='table';el.tabIndex=0
    t.before(el);el.append(t)
  })
  const side=page.querySelector('aside'), mobile=page.querySelector('.mobiletoc div')
  side.innerHTML='<b>이 글의 목차</b>'
  page.querySelectorAll('article h2').forEach((h,i)=>{
    const a=document.createElement('a')
    h.id=kind+'-'+i
    a.href='#'+h.id; a.textContent=h.textContent
    side.append(a);mobile.append(a.cloneNode(true))
  })
  mobile.onclick=e=>{if(e.target.closest('a'))mobile.parentElement.open=false}
  function place(node,k,replace){
    if(!node)return
    const block=document.createElement('div')
    block.className='lab '+k
    if(replace)node.replaceWith(block);else node.after(block)
    addLab(k)
  }
  place([...page.querySelectorAll('blockquote')].find(b=>b.textContent.includes('교육용 계산')),kind,true)
  if(kind==='two')place([...page.querySelectorAll('article p')].find(p=>p.textContent.startsWith('두 번째 단계는 이 점')),'cup',false)
}
function alignPage(){
  const dest=document.getElementById(location.hash.slice(1))
  if(dest)dest.scrollIntoView()
}
window.addEventListener('scroll',()=>{
  let bar=document.getElementById('readbar')
  const span=document.documentElement.scrollHeight-innerHeight
  bar.style.width=(span>0?100*scrollY/span:0)+'%'
},{passive:true})
initPage()
alignPage()
