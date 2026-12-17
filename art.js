const c=document.querySelector('canvas'),g=c.getContext('2d')
c.width=1400;c.height=1300
let seed=23
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
g.translate(710,640);g.rotate(-.52)
for(let j=0;j<165;j++){
let v=j/165*6.283
for(let i=0;i<350;i++){
let u=i/350*6.283,r=418+132*Math.cos(v+2*u)+36*Math.sin(3*u),x=r*Math.cos(u),z=167*Math.sin(v+2*u)+93*Math.sin(u*2+.7),y=r*Math.sin(u)*.58+z*.78
let t=.5+.5*Math.sin(u+v+.4),a=.14+.76*Math.pow(t,3)
if(j%11===0)a=.97
let spread=18*Math.pow(1-t,4)
g.fillStyle='rgba('+Math.round(55+155*t)+','+Math.round(160+92*t)+','+Math.round(193+40*t)+','+a+')'
g.fillRect(x+spread*(rnd()-.5),y+spread*(rnd()-.5),j%11?2:3.3,2)
}}
for(let i=0;i<1000;i++){let a=rnd()*6.28,r=400+290*rnd();g.fillStyle='rgba(151,251,210,'+rnd()*.62+')';g.fillRect(r*Math.cos(a),r*Math.sin(a)*.8,2,2)}

