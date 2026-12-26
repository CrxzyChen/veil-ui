// Four rounded glass plates, projected from object-space vertices.
function paintPrism(svg,state) {
  const rad=state.angle*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad)
  const point=(x,z,y)=>[+(320+(x*c-z*s)*state.zoom+state.x).toFixed(2),+(211+((x*s+z*c)*.435+y)*state.zoom+state.y).toFixed(2)]
  const plate=(y,r=120,b=18)=>{
    const points=[]
    for(let n=0;n<4;n++){
      const x=n===0||n===3?r-b:b-r,z=n<2?r-b:b-r
      for(let j=0;j<=12;j++){
        const a=(n+j/12)*Math.PI/2
        points.push(point(x+Math.cos(a)*b,z+Math.sin(a)*b,y))
      }
    }
    return 'M'+points.join('L')+'Z'
  }
  const colors={
    ice:['#5AF4FF','#2777FE','#1429C1','#93B4FF'],
    iris:['#B7A6FF','#7047FF','#2A168F','#DAA0FF'],
    jade:['#7BFFED','#04AAAA','#005873','#51CBF6'],
    honey:['#FFE1A9','#F2873C','#9F3644','#F79D87']
  }[state.material]
  const [a,b,d,e]=colors
  const opacity=Number(state.opacity)/100
  let out=`<defs>
  <radialGradient id="cast"><stop stop-color="`+d+`" stop-opacity=".54"/><stop offset="1" stop-color="`+b+`" stop-opacity="0"/></radialGradient>
  <linearGradient id="side"><stop stop-color="`+a+`"/><stop offset=".11" stop-color="`+b+`"/><stop offset=".42" stop-color="`+d+`"/><stop offset=".54" stop-color="`+b+`"/><stop offset=".81" stop-color="`+a+`"/><stop offset="1" stop-color="`+d+`"/></linearGradient>
  <linearGradient id="face" x2=".86" y2="1"><stop stop-color="#FFFFFF"/><stop offset=".28" stop-color="`+a+`"/><stop offset=".64" stop-color="`+b+`"/><stop offset="1" stop-color="`+e+`"/></linearGradient>
  <linearGradient id="top" x2=".7" y2=".94"><stop stop-color="#fff"/><stop offset=".46" stop-color="`+e+`"/><stop offset=".47" stop-color="#ffffff"/><stop offset=".77" stop-color="`+a+`"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
  <linearGradient id="seal"><stop stop-color="#ffffff"/><stop offset=".33" stop-color="`+a+`"/><stop offset=".61" stop-color="#FFFFFF"/><stop offset=".94" stop-color="`+e+`"/><stop offset="1" stop-color="#fff"/></linearGradient>
  </defs>`
  if(state.grid){
    let lines=''
    for(let i=-26;i<=26;i++){
      for(const flip of [-1,1])lines+='M-80 '+(i*34+210-180*flip)+'l800 '+(360*flip)
    }
    out+='<path d="'+lines+'" stroke="var(--v-link)" stroke-width=".72" opacity=".16" fill="none"/>'
  }
  const pos=point(0,0,119)
  out+='<ellipse cx="'+pos[0]+'" cy="'+pos[1]+'" rx="'+228*state.zoom+'" ry="'+80*state.zoom+'" fill="url(#cast)"/>'
  const draw=(path,fill,op=1,edge='none',width=1)=>'<path d="'+path+'" fill="'+fill+'" opacity="'+op+'" stroke="'+edge+'" stroke-width="'+width+'" stroke-linejoin="round"/>'
  for(let i=0;i<4;i++){
    const y=(1.5-i)*state.gap-7,h=i===3?18:22
    out+='<g opacity="'+(.23+.77*opacity)+'">'
    out+=draw(plate(y+h+1),d,.28,'url(#seal)',1.8)
    for(let j=h;j>=1;j-=2)out+=draw(plate(y+j),'url(#side)',i===3?.24:.42,'url(#seal)',.16)
    out+=draw(plate(y+h),'none',.72,'url(#seal)',1.2)
    out+=draw(plate(y),i===3?'url(#top)':'url(#face)',i===3?.76:.92,'url(#seal)',2.1)
    out+=draw(plate(y,114,15),'none',.49,'#ffffff',1)
    out+=draw(plate(y+2,108,13),i===3?'url(#top)':'url(#side)',i===3?.19:.25,'#ffffff',.6)
    if(i===3){
      // inset V mark follows the same rotation and projection as its glass surface
      const mark=[[-48,-37],[-19,-37],[0,7],[19,-37],[49,-37],[12,36],[-11,36]]
      const logo='M'+mark.map(([x,z])=>point(x,z,y-2)).join('L')+'Z'
      out+=draw(logo,'white',.91,'#ffffff',1.6)
    }
    out+='</g>'
  }
  svg.innerHTML=out
}
