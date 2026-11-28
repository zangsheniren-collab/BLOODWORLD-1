const fs=require('fs'),vm=require('vm');
const p=process.argv[2],src=fs.readFileSync(p,'utf8'); const ctx={window:{}}; vm.runInNewContext(src,ctx); const d=ctx.window.BW_DATA;
const names={
 hanamori_suzune:['若葉の弧線','蔦絡みの交差','花粉星の輪','芽吹きの雨','緑陰の螺旋'],
 hanna_milly:['砂糖雲の小波','淡雪の環','蜜色の散開','お菓子の雨粒','ミルク色の交差'],
 hirai_souka_player:['雷閃の予告線','青電の交差','瞬雷の扇','残光の雨','電迅の螺旋'],
 kashiwabara_yuzuka_player:['鬼火ハートの輪','ギャルピース散弾','追いかけっこ交差','紫電の雨','テンポ乱しの波'],
 tsubomi_koharu_player:['残雷の斬線','雷刃の扇','交差する剣閃','石火の雨','迷い斬りの螺旋'],
 photo_candray:['飴細工の迷路','道化師の星屑','偽りのリボン','幻灯キャンディ雨','笑うハートの輪'],
 nitro:['整備ドローンの列','機械仕掛けの交差','補給物資の雨','偽装信号の波','幸運の歯車輪'],
 hanamori_suzune_enemy:['枯葉の追い風','根脈の交差','種子の星環','秋色の雨','朽葉の旋回'],
 merli_arl:['深海泡の輪','潮騒の交差','海月の雨','海流の螺旋','深淵の波紋'],
 nohr_solphonsh:['銀槍の扇','剣影の雨','烈風の交差','騎士の輪','終旅の螺旋'],
 hatter_wikiss:['黄衣の羽根雨','王冠の輪','嘴先の扇','異界舞台の波','黄金の交差'],
 tsubomi_koharu:['残雷の斬線','雷刃の扇','交差する剣閃','石火の雨','迷い斬りの螺旋'],
 kashiwabara_yuzuka:['鬼火ハートの輪','ギャルピース散弾','追いかけっこ交差','紫電の雨','テンポ乱しの波'],
 nagatsuki:['紫煙の輪','虫翅の雨','古雅な交差','羽音の螺旋','煙管の扇'],
 blitz_van_slosis:['凍潮の輪','七首の交差','氷華の雨','黒氷の螺旋','大司教の扇'],
 ogres_lily:['鬼百合の扇','刻印弾の交差','紅鉄の雨','武器庫の輪','狂い咲きの螺旋'],
 hirai_souka:['雷閃の予告線','青電の交差','瞬雷の扇','残光の雨','電迅の螺旋'],
 oracle_dice:['運命の目の輪','賽の目の交差','確率変動の雨','偶然の螺旋','天運の扇'],
 himeno_hime:['氷晶の輪','白狐の交差','雪華の雨','凍土の螺旋','吹雪の扇'],
 atago:['時針の扇','天使翼の交差','停止領域の輪','空間転位の雨','時空崩落の螺旋'],
 nagel_han:['小人の整列','群体のゆるやかな輪','分裂の小波','臆病な散開雨','340万の行進']
};
const types=['fan','cross','ring','rain','wave'];
let added=0;
for(const c of Object.values(d.characters)){
 const base=names[c.id]||names[c.sourceId]||['追加弾幕・一','追加弾幕・二','追加弾幕・三','追加弾幕・四','追加弾幕・五'];
 const color=c.color||'#cbd5e1'; const ids=[];
 for(let i=0;i<5;i++){
  const id=`u016_${c.id}_${i+1}`; ids.push(id);
  const type=types[(i+((c.id==='nagel_han')?1:0))%types.length];
  const count=c.id==='nagel_han' ? [5,7,6,7,8][i] : [7,8,10,9,11][i];
  d.patterns[id]={name:base[i],type,color,shape:c.id==='atago'?'angelFeather':c.id.includes('suzune')?'leaf':c.id.includes('hime')?'diamond':'orb',count,speed:c.id==='nagel_han'?1.35:1.65+i*0.08,damage:c.id==='nagel_han'?4:7+i%3,interval:c.id==='nagel_han'?1250:760+i*45,spread:0.16+i*0.025};
  if(c.id==='nagel_han') d.patterns[id].maxCount=count;
 }
 if(c.role==='player') c.patterns=[...(c.patterns||[]),...ids];
 else if(c.phasePatterns){ c.phasePatterns[0]=[...(c.phasePatterns[0]||[]),...ids.slice(0,2)]; c.phasePatterns[1]=[...(c.phasePatterns[1]||[]),...ids.slice(2,4)]; c.finalPatterns=[...(c.finalPatterns||[]),ids[4]]; }
 else { c.patterns=[...(c.patterns||[]),...ids.slice(0,2)]; c.patternsMid=[...(c.patternsMid||[]),...ids.slice(2,4)]; c.patternsFinal=[...(c.patternsFinal||[]),ids[4]]; }
 added+=5;
}
fs.writeFileSync(p,'window.BW_DATA = '+JSON.stringify(d,null,2)+';\n');
console.log(JSON.stringify({characters:Object.keys(d.characters).length,added,patterns:Object.keys(d.patterns).length}));