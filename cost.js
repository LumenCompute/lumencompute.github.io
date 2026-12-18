const fields=[...document.querySelectorAll('#calc input')],ko=document.documentElement.lang==='ko';
function update(){
const [n,w,h,p]=fields.map(x=>x.valueAsNumber),box=document.querySelector('output');
if(fields.some(x=>!x.checkValidity()||!Number.isFinite(x.valueAsNumber))){box.textContent=ko?'입력 범위를 확인해 주세요.':'Check the input limits.';return}
const k=n*w*h/1000,fmt=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
box.textContent=k.toLocaleString('en-US',{maximumFractionDigits:3})+' kWh · '+fmt.format(k*p)+(ko?' / 일':' / day')+' · '+fmt.format(k*p*30)+(ko?' / 30일':' / 30 days')}
fields.forEach(x=>x.addEventListener('input',update));update()