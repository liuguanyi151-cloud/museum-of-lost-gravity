import sharp from 'sharp'
import fs from 'node:fs'
globalThis.window={}
await import('../review/notes.js')
const d=window.critique
const banner='# 倒悬的地层　｜　第二版审片记录\n\n[逐帧与同机位审片](../review/index.html)　[成片](../captures/Museum-of-Lost-Gravity.mp4)　[实拍选集](../captures/overview.jpg)\n\n'
let report=banner+'## 评分口径\n\n先在原工程的独立副本走完全程，再沿固定的 108 个机位复拍。每格左侧为原片，右侧为定稿，十分制。1 至 3 分为技术验证，4 至 5 分为原型，6 分普通，7 分完整仍粗，8 分达到专业公开展示水平，9 分要求各方向及动态都出色，10 分保留给标杆作品。整体项是综合判断，不按均值换算。\n\n'
report+='|空间|'+d.labels.join('|')+'|\n|---|'+'---|'.repeat(d.labels.length)+'\n'
for(let i=0;i<9;i++){
 const r=d.rooms[i]
 report+='|'+d.titles[i]+'|'+r.pre.map((v,k)=>v+'→'+r.post[k]).join('|')+'|\n'
}
report+='\n## 三次全局判断与复审\n\n1. 先看彼此不同的实景试镜。序石与白室共用几何，银群看负形，悬海看水底，白塔看动线，银树看枝端，雨庭看半圆，雕像看姿态，终厅看视差。各方案是制作过程中的低分辨率记录。\n2. 将入厅、回头、墙脚和门洞加入同一次审片。调光、反射、侧向漏光和通道遮挡。保留 [第一次门洞试验](../review/jamb/room0.jpg)，它会从走廊里挡住下一厅，已按视线所处的一侧修正。\n3. 调整断层、银群和返程节奏，调整色调和颗粒。重编八条摄影路径和配乐，检查近距穿行与遮挡。\n4. 邀请未读历史、评分和源码的评审者，仅看 rhythm 九组静帧和 rushes 九段抽帧。按序给出 '+d.jury.join('、')+' 分。这是中间版本的盲评。复审提出手指、披巾、背塔、亮雨横带、穿环巨石和缺少白室等问题。随后实改倒置阶梯、扭转连桥、银树梢、面部、指节、月面遮挡、光斑和电影剪辑。原有过亮表圈、发泡岩石和满屏轨道银珠都不再沿用。\n\n[参考与美术取舍](DIRECTION.md)　[岸、内塔、半圆](SHORE.md)　[雕像细化](FIGURE.md)　[动态和技术边界](QA_REPORT.md)\n'
const heroes=[]
const contact=[]
for(let i=0;i<9;i++){
 const r=d.rooms[i],key=i+'-'+r.focus+'.jpg', pair=i+'-pair.jpg'
 report+='\n## '+d.titles[i]+'\n\n'+r.problem+'\n\n'+r.choice+'\n\n'+r.cost+'\n\n'+r.note+'\n\n'
 report+='[原版十二机位](../review/source/room'+i+'.jpg)　[光色](../review/light/room'+i+'.jpg)　[节奏](../review/rhythm/room'+i+'.jpg)　[定稿十二机位](../review/final/room'+i+'.jpg)　[步行抽帧](../review/final/walk'+i+'.jpg)\n\n'
 report+=r.variants.map((t,k)=>'['+t+'](../review/'+r.dirs[k]+'/'+key+')').join('　')+'\n\n![原片在左，定稿在右](../review/final/'+pair+')\n'
 heroes.push({input:await sharp('captures/'+d.ids[i]+'/hero.jpg').resize(800,450).toBuffer(),top:Math.floor(i/3)*454,left:i%3*804})
 const entries=[]
 for(let k=0;k<2;k++){
   const file='review/'+['source','final'][k]+'/'+key
   entries.push({input:fs.readFileSync(file),top:0,left:k*1444})
   contact.push({input:await sharp(file).resize(480,270).toBuffer(),top:i*274,left:k*484})
 }
 await sharp({create:{width:2884,height:810,channels:3,background:'#141414'}}).composite(entries).jpeg({quality:96}).toFile('review/final/'+pair)
}
await sharp({create:{width:2408,height:1358,channels:3,background:'#141414'}}).composite(heroes).jpeg({quality:94}).toFile('captures/overview.jpg')
await sharp({create:{width:964,height:2462,channels:3,background:'#141414'}}).composite(contact).jpeg({quality:93}).toFile('review/before-after.jpg')
fs.writeFileSync('docs/CRITIQUE.md',report)
