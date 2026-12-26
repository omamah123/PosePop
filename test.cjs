const vm=require('node:vm'),assert=require('node:assert/strict')
const src=require('fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const html=require('fs').readFileSync(__dirname+'/index.html','utf8')
assert.ok(!/caption|<dialog|dialog.open/i.test(html))
assert.ok(html.includes('rel="icon"'))
const nodes={}
function el(){return {children:[],append(x){this.children.push(x)},style:{setProperty(k,v){this[k]=v}},setAttribute(k,v){this[k]=v},getContext(){return {}},close(){}}}
const document={querySelector:k=>nodes[k]??=el(),createElement:el}
assert.ok(!src.includes('#choices'))
vm.runInNewContext(src+`
const keys=['Thumb_Up','Victory','Open_Palm','Closed_Fist','Pointing_Up','ILoveYou','Thumb_Down']
for(const [i,key] of keys.entries()){
const other=(i+1)%7
onkeydown({key:String(other+1)})
assert.equal(selected,other)
for(let j=0;j<3;j++)react({categoryName:key,score:.3})
assert.equal(selected,other)
for(let j=0;j<2;j++)react({categoryName:key,score:.9})
assert.equal(selected,other)
react({categoryName:key,score:.9})
assert.equal(selected,i)
assert.ok($('#drawing').innerHTML.includes('Hamster: '+poses[i][1]))

assert.ok(!$('#drawing').innerHTML.includes('undefined'))
}
onkeydown({key:'5'});assert.equal(selected,4)
function sample(bits,wide=false){
const p=Array.from({length:21},()=>({x:.5,y:.8}))
for(let j=0;j<4;j++){
for(let k=0;k<4;k++)p[5+j*4+k]={x:.41+j*.08,y:(bits[j]==='1'?[.55,.44,.37,.29]:[.55,.44,.53,.6])[k]}
}
p[4]={x:wide?.18:.55,y:.56}
return p
}
const ok=sample('0111');ok[4]=ok[8]
const examples=[ok,sample('1001'),sample('0001',true),sample('1110'),sample('1111')]
function check(result,index){
const g=detect(result,1)
assert.equal(g.categoryName,poses[index][0])
for(let k=0;k<3;k++)react(g)
assert.equal(selected,index)
assert.ok(!reading.textContent.includes('NaN'))
}
examples.forEach((points,j)=>{
for(const mirror of [false,true])check({landmarks:[points.map(p=>({x:mirror?1-p.x:p.x,y:p.y}))],gestures:[[]]},7+j)
})
assert.equal(fingerPose(sample('1111',true)),null)
assert.equal(fingerPose(sample('1001',true)),null)
assert.equal(detect({landmarks:[],gestures:[]},1),undefined)
doubles.forEach((v,j)=>{
const g=[{categoryName:keys[v],score:.93}]
check({landmarks:[sample('0000'),sample('0000')],gestures:[g,g]},j+12)
})
assert.equal(poses.length,18)
show(0)
const seen=new Set()
for(let i=0;i<18;i++){
assert.equal(selected,i)
const svg=$('#drawing').innerHTML
assert.ok(!/undefined|NaN/.test(svg))
assert.ok(!svg.includes('@keyframes')&&!svg.includes('var(--'))
seen.add(svg.replace(/aria-label="[^"]*"/,''))
$('#drawing').onclick()
}
assert.equal(seen.size,18)
assert.equal(selected,0)
onkeydown({key:'ArrowLeft'});assert.equal(selected,17)
onkeydown({key:'ArrowRight'});assert.equal(selected,0)
const style=$('#drawing').style
trackPalm([[...sample('0000')].map(()=>({x:0,y:1}))],640,480)
assert.equal(style['--lookX'],'9px')
assert.equal(style['--pawY'],'24px')
trackPalm([sample('0000'),sample('1111').map(p=>({x:1-p.x,y:p.y}))],640,480)
assert.equal(style['--lookX'],'0px')
trackPalm([],640,480)
assert.ok($('#drawing').innerHTML.includes('id="snout"'))
console.log("Passed palm tracking and motion bounds")
console.log("Passed 18 simulated reactions, mirrored fingers, paired hands, confidence filtering, keyboard and tap")

;(async()=>{
let ops=[],download,warning,encoded
globalThis.Image=class{async decode(){}}
globalThis.XMLSerializer=class{serializeToString(node){return node===$('#drawing svg')?'art':'logo'}}
globalThis.URL={createObjectURL:()=> 'blob:test'}
globalThis.setTimeout=()=>{}
globalThis.alert=message=>{warning=message}
const pen={
save(){ops.push('save')},restore(){ops.push('restore')},
translate(...a){ops.push(a)},scale(...a){ops.push(a)},
drawImage(img,...a){ops.push([img===video?'video':img.src.split(',').pop(),...a])}
}
document.createElement=tag=>tag==='canvas'?{getContext:()=>pen,toBlob(fn,type){encoded=[this.width,this.height,type];fn({})}}:{click(){download=this.download}}
assert.equal($('#saveLabel').textContent,'Save')
await saveButton.onclick()
assert.equal(download,'PosePop-Thumb_Up.png')
assert.equal(JSON.stringify(encoded),'[1500,1500,"image/png"]')
assert.equal(ops.length,2)
stream={}
setCaptureMode(true)
assert.equal($('#saveLabel').textContent,'Save')
await saveButton.onclick()
assert.ok(warning.includes('not ready'))
for(const [w,h,x,y] of [[640,480,80,0],[480,640,0,80],[480,480,0,0]]){
  ops=[];download=null;warning=null
  Object.assign(video,{videoWidth:w,videoHeight:h,readyState:2})
  const saving=saveButton.onclick()
  assert.equal(ops[3][0],'video')
  await saving
  assert.equal(warning,null)
  assert.equal(download,'PosePop-Thumb_Up-together.png')
  assert.equal(JSON.stringify(encoded),'[3000,1500,"image/png"]')
  assert.equal(JSON.stringify(ops),JSON.stringify(['save',[3000,0],[-1,1],['video',x,y,480,480,0,0,1500,1500],'restore',['art',0,0,1500,1500],['logo',2858,1358,108,108]]))
}
stream=null
$('.cam').classList={remove(){}}
stop()
assert.equal($('#saveLabel').textContent,'Save')
assert.equal(saveButton.disabled,false)
globalThis.window={scrollTo(){}}
let landing=false,stopped=false
$('main').classList={toggle(name,on){assert.equal(name,'landing');landing=on}}
start.focus=()=>{}
stream={getTracks:()=>[{stop(){stopped=true}}]}
setCaptureMode(true)
show(5)
$('#home').onclick()
assert.ok(landing&&stopped&&!cameraLive)
assert.equal(selected,2)
$('#enter').onclick()
assert.ok(!landing&&!cameraLive)
assert.equal(selected,5)
console.log('Passed welcome navigation, camera shutdown and pose restoration')
console.log('Passed simulated solo and paired PNG exports, mirroring, cropping, watermark and labels')
})()
`,{document,addEventListener(){},console,assert,performance:{now:()=>1000}})
