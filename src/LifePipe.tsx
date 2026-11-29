import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";

const scenes = [
  ["07:00", "朝", "起きた瞬間から、", "頭の中は忙しい。", "服。予定。持ち物。帰りの用事。夕飯。", "まだ、ベッドの中なのに。", "#f5c98e"],
  ["07:10", "クローゼット", "今日は何を着よう。", "青いシャツにしよう。", "手持ちの服 × 今日の気温", "午後は暖かい。洗濯済みの一枚で出かけよう。", "#b9d5ed"],
  ["07:40", "玄関", "充電器、どこだっけ。", "玄関の、上から二段目。", "持ち物 × 登録した保管場所", "引き出しをひとつ開けて、そのままバッグへ。", "#f2b99c"],
  ["12:15", "昼休み", "次の予定、何時だっけ。", "打ち合わせは14時。", "今日のカレンダー", "13時半までは空いている。お昼はあの店へ。", "#b8daca"],
  ["17:40", "帰り道", "何か忘れてる気がする。", "今日は、本の返却日。", "登録した用事 × 期限", "駅前の返却ポストに寄れば、今日の用事はおしまい。", "#e3c5e2"],
  ["18:30", "キッチン", "今日、何食べよう。", "今夜は親子丼。", "冷蔵庫の在庫 × 食材の期限", "今日までの鶏肉と、残っている卵が使える。", "#f5cf80"],
  ["19:00", "食卓", "夕飯が決まった分だけ、", "話のつづきを、ゆっくり。", "暮らしの記録を、今日の答えに。", "LifePipe", "#bcd9c5"],
] as const;

// Each miniature is drawn in the same 300-unit coordinate system.
const pictures = [
  <><path d="M34 210h232v30H34z M47 211v-74h42q23 0 23 31v11h135v32" fill="#fcf4dd"/><circle cx="212" cy="89" r="34" fill="#f29844"/><path d="M155 138h111 M165 151h93"/></>,
  <><path d="M110 70l-42 19-39 63 40 24 24-34-6 110h127l-6-110 23 34 40-24-39-63-43-19-39 13z" fill="#739dbd"/><path d="M110 70l18 42 22-29 24 29 15-42 M150 89v161 M166 137h30v26l-15 8-15-8z"/></>,
  <><path d="M51 69h199v161H51z" fill="#ba8163"/><path d="M61 80h179v58H61z M43 148h215v61H43z" fill="#fff0d5"/><path d="M133 107h34 M132 177h34 M64 231v13 M236 231v13"/></>,
  <><circle cx="150" cy="151" r="97" fill="#fff8e9"/><circle cx="150" cy="151" r="84" strokeDasharray="3 41" /><path d="M150 84v67l45-27" strokeWidth="8"/><circle cx="150" cy="151" r="6" fill="#28483d"/></>,
  <><path d="M61 84l135-28 46 151-139 37z" fill="#9678a3"/><path d="M100 229l137-34 5 12-139 37z" fill="#fff4da"/><path d="M81 82l41 141 M121 113l58-13 M125 128l42-10"/><path d="M187 60l9 34 10-12 13 5-10-32" fill="#f1ae64"/></>,
  <><ellipse cx="150" cy="155" rx="111" ry="33" fill="#ebbd75"/><path d="M40 157q17 82 110 84 93-2 110-84-108 42-220 0z" fill="#fdf2d7"/><path d="M116 240v7h68v-7 M110 109q-15-13 0-28 M149 105q-15-13 0-28 M189 111q-15-13 0-28"/><path d="M63 151q19-24 42-10 20-30 52-13 26-20 52 6l27 18" fill="#eea14c"/></>,
  <><path d="M42 130h82v51q-4 40-41 40-37 0-41-40z M164 112h78v48q-3 37-39 37-36 0-39-37z" fill="#fff1d7"/><path d="M124 140q46-9 24 31l-23 9 M242 123q40-6 22 27l-21 8 M54 235h86 M175 211h78 M78 110q-15-19 0-38 M194 93q-14-16 0-31"/></>,
];

const Panel: React.FC<{index:number}> = ({index}) => {
  const f=useCurrentFrame();
  const [time,place,question,answer,source,detail,color]=scenes[index];
  const reveal=interpolate(f,[60,76],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const end=index===6;
  return <AbsoluteFill style={{backgroundColor:"#faf6ec",color:"#203d34",fontFamily:"Hiragino Sans, sans-serif",padding:"46px 64px"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"2px solid #28483d",paddingBottom:15}}><b style={{fontSize:32,letterSpacing:-1}}>LifePipe</b><span style={{fontSize:21}}>暮らしのなかの、ある一日</span></div>
    <div style={{display:"flex",alignItems:"center",gap:38,flex:1}}>
      <div style={{width:390,height:420,borderRadius:"185px 185px 12px 12px",background:color,display:"grid",placeItems:"center",position:"relative",flexShrink:0}}>
        <svg viewBox="0 0 300 300" width="310" fill="none" stroke="#28483d" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" style={{transform:"translateY("+Math.sin(f/41)*4+"px)"}}>{pictures[index]}</svg>
        <span style={{position:"absolute",bottom:22,fontSize:22,letterSpacing:2}}>{time}　{place}</span>
      </div>
      <div><div style={{fontSize:28,marginBottom:22}}>{question}</div><div style={{opacity:reveal,transform:"translateY("+((1-reveal)*16)+"px)"}}><strong style={{fontFamily:"Hiragino Mincho ProN, serif",fontSize:48,letterSpacing:-2}}>{answer}</strong><div style={{marginTop:32,fontSize:21,lineHeight:1.8}}>{end?source:detail}</div>{end&&<b style={{fontSize:56}}>LifePipe</b>}</div></div>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:"1px solid #9ba79d",paddingTop:18,fontSize:20}}><span>{end?"LifePipe のある一日":source}</span><div style={{display:"flex",gap:7}}>{scenes.map((_,i)=><i key={i} style={{width:30,height:5,background:i<=index?"#28483d":"#d8d8ca"}}/>)}</div></div>
  </AbsoluteFill>;
};
export const LifePipe:React.FC=()=> <AbsoluteFill>{scenes.map((_,i)=><Sequence key={i} from={i*240} durationInFrames={240}><Panel index={i}/></Sequence>)}<Audio src={staticFile("lifepipe-voice.m4a")}/></AbsoluteFill>;
