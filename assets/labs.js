const fmt=(v,d=2)=>Number(v.toFixed(d)).toLocaleString('ko-KR',{maximumFractionDigits:d})
const labDefs={
cup:['손잡이가 가려지면 답도 달라질까?', '손잡이 단서 z₁',0,1,.05,.8,'',v=>['컵 '+fmt(2*v-.6)+'점 · 그릇 0.6점','입구 단서 z₂를 0.6에 고정한다. 컵 점수는 2 × '+v+' − 0.6이다. '+(v>.6?'컵이 앞선다. 손잡이 단서를 0.6 아래로 내려 보자.':v===.6?'동점이다. 두 점수가 같은 경계 위에 있다.':'그릇이 앞선다. 같은 컵이라도 단서가 달라지면 오답이 생긴다.')]],
one:['배경만 외운 모델의 성적표','익숙한 배경의 비중',0,100,1,95,'%',v=>['가중 정확도 '+v+'%','익숙한 조합을 전부 맞히고 낯선 조합은 모두 틀린다고 하자. '+v+'% × 1 + '+(100-v)+'% × 0 = '+v+'%다. 두 집단의 성능을 고정하고 섞는 비율만 바꿨다.']],
two:['학습률이 크면 반드시 빨리 배울까?','학습률 η',0,.35,.005,.1,'',v=>{let w=1+16*v,y=2*w;return ['새 손실 '+fmt((y-6)**2,5),'입력 2, 정답 6, 시작 가중치 1이다. 손실은 (2w−6)², 시작 기울기는 4×(2−6)＝−16이다. 새 가중치 1−η×(−16)＝'+fmt(w)+'을 쓰면 예측은 '+fmt(y)+'이다. 시작 손실 16과 비교하자. 학습률 0.125와 0.30을 각각 시험해 보자.']}],
three:['시험 장면이 학습에도 들어갔다면?','시험 100건 중 겹치는 장면',0,90,5,30,'건',v=>['전체 '+fmt(v+.6*(100-v))+'% · 새 장면 60%','겹친 '+v+'건은 모두 맞고, 나머지 '+(100-v)+'건 중 '+fmt(.6*(100-v))+'건을 맞혔다. 구분 없이 보고하면 겹치는 장면이 많아질수록 유리해진다.']],
four:['가중치만 메모리에 넣어도 얼마나 클까?','가중치 한 개에 쓰는 비트 수',4,16,4,16,'비트',v=>[fmt(7*v/8)+' GB','70억 개 × '+v+'비트 ÷ 8 = '+fmt(70*v/8)+'억 바이트다. 1GB를 10억 바이트로 두었다. 중간 결과, 양자화에 쓰는 추가 정보와 대화 기록의 저장 비용은 빠져 있다.']],
}
function graph(k,v){
let a='<svg viewBox="0 0 420 200" role="img" aria-label="설명용 수치 변화 도식"><g font-size="13" fill="#f2f5e6" stroke="none">'
const line=(x,y,X,Y,col='#739f90',w=1)=>a+='<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+col+'" stroke-width="'+w+'"/>'
const dot=(x,y,r=7)=>a+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ffa271" stroke="#fff"/>'
const txt=(x,y,s)=>a+='<text x="'+x+'" y="'+y+'">'+s+'</text>'
if(k==='cup'){for(let i=0;i<=5;i++){line(48+i*68,18,48+i*68,163);line(48,18+i*29,388,18+i*29)}
line(48,163,388,18,'#ffd8a8',2);txt(58,40,'그릇 우세');txt(289,127,'컵 우세');txt(44,181,'0');txt(382,181,'1');txt(168,191,'손잡이 단서 →');txt(6,13,'입구');txt(17,80,'0.6');dot(48+340*v,76)}
else if(k==='two'){let path='';for(let i=0;i<=350;i++){let z=(32*i/1000-4)**2;path+=(i?'L':'M')+(i+35)+' '+(167-z*2.75)}a+='<path d="'+path+'" fill="none" stroke="#9adebc" stroke-width="2.5"/>';line(35,167,385,167);line(35,123,385,123);txt(35,106,'시작 손실 16');txt(35,186,'0');txt(142,186,'0.125');txt(346,186,'0.35');txt(210,186,'학습률 →');dot(35+v*1000,167-(32*v-4)**2*2.75)}
else return ''
return a+'</g></svg>'}
function addLab(k){
let el=document.querySelector('.text .lab.'+k);if(!el)return
let [title,lab,min,max,step,def,unit,calc]=labDefs[k]
el.innerHTML='<div class="labtop">숫자를 바꿔 보기　/　가상 예시</div><h3>'+title+'</h3><div class="graph"></div><label for="knob-'+k+'">'+lab+'<b></b></label><input id="knob-'+k+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+def+'"><output aria-live="polite"></output><p></p><button>처음 값으로</button>'
let knob=el.querySelector('input')
function update(){let v=Number(knob.value),[out,p]=calc(v);el.querySelector('b').textContent=v+unit;el.querySelector('output').textContent=out;el.querySelector('p').textContent=p;el.querySelector('.graph').innerHTML=graph(k,v)}
knob.oninput=update;el.querySelector('button').onclick=()=>{knob.value=def;update()};update()}
