/* みちゃﾏﾙ HP 更新ページ: 匿名メッセージをXで共有する画像をつくる */
(function(){
  'use strict';
  var A='../assets/', W=1200, FONT='"Zen Maru Gothic","Hiragino Maru Gothic ProN","Yu Gothic",sans-serif';
  var SIZE={bear:[1,1],bear2:[1,1],bear3:[1,1],heart:[360,333],heart2:[360,333],'cloud-soft':[1,1],bubble:[1,1],sparkle:[148,204],sparkle2:[155,204],sparkle3:[148,204],balloon:[227,520],balloon2:[227,520]};
  var PAL={
    blue:{n:'水色',bg:['#e4f2ff','#cfe5fb','#e3d8f8'],line:'#b7d8f7',sh:'#a5cdf2',tx:'#3e5f86',ac:'#5b9bd5',sw:'#9fd0f7'},
    pink:{n:'ピンク',bg:['#fff0f7','#ffd9ea','#f6ddff'],line:'#ffc6de',sh:'#f2aacb',tx:'#7a4466',ac:'#ef75aa',sw:'#ffb2d3'},
    lav:{n:'ラベンダー',bg:['#f6edff','#e5d9fb','#d6e4ff'],line:'#d8c6f4',sh:'#c0a8ea',tx:'#5b4a86',ac:'#9b7fd6',sw:'#c9b2f0'},
    mint:{n:'ミント',bg:['#ebfbf4','#cff1e4','#d9edfb'],line:'#b5e7d2',sh:'#95d8be',tx:'#32635a',ac:'#4fb996',sw:'#9fe3c8'},
    yellow:{n:'レモン',bg:['#fffbe6','#fff2bd','#ffe4ef'],line:'#ffe28f',sh:'#f2c94c',tx:'#6b5524',ac:'#e0a22a',sw:'#ffe08a'}
  };
  var RPAL={
    pink:{n:'ピンク',a:'#ffb2d3',b:'#f78fbb',sh:'#e07aa6',l:'#ffe3ef',tx:'#d9628f'},
    blue:{n:'水色',a:'#a9d6fa',b:'#7ab6ee',sh:'#5a98d2',l:'#d7efff',tx:'#3d7fbf'},
    lav:{n:'ラベンダー',a:'#d9c9ff',b:'#b9a3f2',sh:'#9d86dc',l:'#ebe2ff',tx:'#7a5fc0'},
    mint:{n:'ミント',a:'#a9ecd3',b:'#6fd3b0',sh:'#4fb996',l:'#dcf7ec',tx:'#2f8f72'},
    yellow:{n:'レモン',a:'#ffe08a',b:'#f6c445',sh:'#d9a52a',l:'#fff1c2',tx:'#a67a12'}
  };
  var TPL=[['scrap','ステッカー風'],['letter','便箋風'],['dream','ゆめかわ風'],['note','ノート風']];
  var BEAR=[['bear','白'],['bear2','ベージュ'],['bear3','茶色'],['none','なし']];
  var BUB=[['normal','ふつう'],['heart','ハート'],['fluffy','ふわふわ']];
  var DEF={tpl:'scrap',pal:'blue',rpal:'pink',bear:'bear',heart:true,cloud:true,bubble:true,spark:true,balloon:true,bub:'normal'};
  var IM={};

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function loadImg(n,ext){
    if(IM[n]) return IM[n];
    IM[n]=new Promise(function(res){ var i=new Image(); i.onload=function(){ res(i); }; i.onerror=function(){ res(null); }; i.src=A+n+(ext||'.svg'); });
    return IM[n];
  }
  function loadAll(){
    var names=['bear','bear2','bear3','heart','heart2','cloud-soft','bubble','sparkle','sparkle2','sparkle3'];
    return Promise.all(names.map(function(n){ return loadImg(n).then(function(i){ return [n,i]; }); }).concat([loadImg('icon-512','.png').then(function(i){ return ['icon',i]; }), loadImg('balloon','.png').then(function(i){ return ['balloon',i]; }), loadImg('balloon2','.png').then(function(i){ return ['balloon2',i]; })])).then(function(a){
      var o={}; a.forEach(function(p){ o[p[0]]=p[1]; }); return o;
    });
  }

  /* ---------- 描画ヘルパー ---------- */
  function rr(c,x,y,w,h,r){
    var tl,tr,br,bl; if(typeof r==='number'){ tl=tr=br=bl=r; } else { tl=r[0]; tr=r[1]; br=r[2]; bl=r[3]; }
    c.beginPath(); c.moveTo(x+tl,y); c.lineTo(x+w-tr,y); c.arcTo(x+w,y,x+w,y+tr,tr); c.lineTo(x+w,y+h-br); c.arcTo(x+w,y+h,x+w-br,y+h,br);
    c.lineTo(x+bl,y+h); c.arcTo(x,y+h,x,y+h-bl,bl); c.lineTo(x,y+tl); c.arcTo(x,y,x+tl,y,tl); c.closePath();
  }
  function grow(r,d){ return typeof r==='number' ? r+d : r.map(function(v){ return v+d; }); }
  function box(c,x,y,w,h,r,fill,shColor,shDy,ring,ringW){
    ringW=ringW||0;
    if(shColor){ c.fillStyle=shColor; rr(c,x-ringW,y-ringW+shDy,w+ringW*2,h+ringW*2,grow(r,ringW)); c.fill(); }
    if(ring){ c.fillStyle=ring; rr(c,x-ringW,y-ringW,w+ringW*2,h+ringW*2,grow(r,ringW)); c.fill(); }
    c.fillStyle=fill; rr(c,x,y,w,h,r); c.fill();
  }
  function dash(c,x,y,w,h,r,color,lw,pat){
    c.save(); c.setLineDash(pat||[11,9]); c.lineWidth=lw||3; c.strokeStyle=color; rr(c,x,y,w,h,r); c.stroke(); c.restore();
  }
  function grad(c,x0,y0,x1,y1,stops){ var g=c.createLinearGradient(x0,y0,x1,y1); stops.forEach(function(s,i){ g.addColorStop(i/(stops.length-1),s); }); return g; }
  function dots(c,H,color,alpha){
    c.save(); c.fillStyle=color;
    c.globalAlpha=alpha==null?1:alpha; for(var y=18;y<H+36;y+=36) for(var x=18;x<W+36;x+=36){ c.beginPath(); c.arc(x,y,3.3,0,7); c.fill(); }
    c.globalAlpha=(alpha==null?1:alpha)*.55; for(var y2=36;y2<H+36;y2+=36) for(var x2=36;x2<W+36;x2+=36){ c.beginPath(); c.arc(x2-18,y2-18+18,3.3,0,7); c.fill(); }
    c.restore();
  }
  function scallop(c,x,y,w,fill,up,rad){
    rad=rad||22; c.fillStyle=fill; var n=Math.floor(w/(rad*2));
    var off=(w-n*rad*2)/2+rad;
    for(var i=0;i<n;i++){ c.beginPath(); c.arc(x+off+i*rad*2,y+(up?4:-4),rad,0,7); c.fill(); }
  }
  function stripes(c,x,y,w,h,col1,col2,rot){
    c.save(); c.translate(x+w/2,y+h/2); c.rotate((rot||0)*Math.PI/180); c.translate(-w/2,-h/2);
    c.beginPath(); c.rect(0,0,w,h); c.clip(); c.fillStyle=col2; c.fillRect(0,0,w,h); c.fillStyle=col1;
    for(var i=-h;i<w+h;i+=28){ c.beginPath(); c.moveTo(i,0); c.lineTo(i+14,0); c.lineTo(i+14-h,h); c.lineTo(i-h,h); c.closePath(); c.fill(); }
    c.restore();
  }
  function sticker(c,IMG,name,x,y,w,rot,plain){
    var im=IMG[name]; if(!im) return;
    var ar=SIZE[name]; var h=w*(ar[1]/ar[0]); var pad=12;
    var s=document.createElement('canvas'); s.width=Math.ceil(w+pad*2); s.height=Math.ceil(h+pad*2); var sc=s.getContext('2d');
    if(!plain){
      var m=document.createElement('canvas'); m.width=s.width; m.height=s.height; var mc=m.getContext('2d');
      mc.drawImage(im,pad,pad,w,h); mc.globalCompositeOperation='source-in'; mc.fillStyle='#fff'; mc.fillRect(0,0,m.width,m.height);
      for(var a=0;a<16;a++){ var t=a/16*Math.PI*2; sc.drawImage(m,Math.cos(t)*4.5,Math.sin(t)*4.5); }
    }
    sc.drawImage(im,pad,pad,w,h);
    c.save(); c.translate(x+w/2,y+h/2); c.rotate((rot||0)*Math.PI/180);
    if(!plain){ c.shadowColor='rgba(100,140,190,.32)'; c.shadowBlur=9; c.shadowOffsetY=5; }
    c.drawImage(s,-s.width/2,-s.height/2); c.restore();
  }
  function avatar(c,IMG,x,y,d,ring,ringSh){
    c.fillStyle=ringSh; c.beginPath(); c.arc(x+d/2,y+d/2+7,d/2+11,0,7); c.fill();
    c.fillStyle=ring; c.beginPath(); c.arc(x+d/2,y+d/2,d/2+11,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(x+d/2,y+d/2,d/2+5,0,7); c.fill();
    c.save(); c.beginPath(); c.arc(x+d/2,y+d/2,d/2-1,0,7); c.clip();
    if(IMG.icon) c.drawImage(IMG.icon,x,y,d,d); c.restore();
  }
  function nameTag(c,x,y,w,text,fill,sh){
    box(c,x,y,w,34,17,fill,sh,3); c.fillStyle='#fff'; c.font='700 23px '+FONT; c.textAlign='center'; c.textBaseline='middle'; c.fillText(text,x+w/2,y+18); c.textAlign='left';
  }
  function footer(c,IMG,rx,y,color){
    c.font='700 26px '+FONT; c.textBaseline='middle'; c.textAlign='right'; c.fillStyle=color;
    var t='みちゃﾏﾙ ♡ michamaru.github.io'; c.fillText(t,rx,y); var tw=c.measureText(t).width; c.textAlign='left';
    if(IMG.heart) c.drawImage(IMG.heart,rx-tw-42,y-14,30,28);
  }

  /* ---------- 返信の吹き出しの形(ハート・ふわふわ) ---------- */
  function heartPath(c,x,y,w,h){
    var cx=x+w/2; c.beginPath(); c.moveTo(cx,y+h);
    c.bezierCurveTo(x+w*.10,y+h*.80, x-w*.04,y+h*.40, x+w*.13,y+h*.15);
    c.bezierCurveTo(x+w*.26,y-h*.05, x+w*.46,y+h*.00, cx,y+h*.24);
    c.bezierCurveTo(x+w*.54,y+h*.00, x+w*.74,y-h*.05, x+w*.87,y+h*.15);
    c.bezierCurveTo(x+w*1.04,y+h*.40, x+w*.90,y+h*.80, cx,y+h); c.closePath();
  }
  function fluffyPaint(c,x,y,w,h,color,grow){
    var r=Math.max(26,Math.min(40,h*.2)), g=grow||0; c.fillStyle=color;
    var nx=Math.max(3,Math.round((w-2*r)/(r*1.5))), ny=Math.max(1,Math.round((h-2*r)/(r*1.5)));
    c.beginPath();
    for(var i=0;i<=nx;i++){ var px=x+r+(w-2*r)*i/nx; c.moveTo(px+r+g,y+r*.85); c.arc(px,y+r*.85,r+g,0,7); c.moveTo(px+r+g,y+h-r*.85); c.arc(px,y+h-r*.85,r+g,0,7); }
    for(var j=0;j<=ny;j++){ var py=y+r+(h-2*r)*j/ny; c.moveTo(x+r*.85+r+g,py); c.arc(x+r*.85,py,r+g,0,7); c.moveTo(x+w-r*.85+r+g,py); c.arc(x+w-r*.85,py,r+g,0,7); }
    c.rect(x+r*.8-g,y+r*.8-g,w-r*1.6+g*2,h-r*1.6+g*2); c.fill();
  }
  /* 通常以外の形で返信の吹き出しを描く。描いたら true */
  function rdraw(c,o,x,y,w,h,r,rlh,st){
    var shape=o.bub||'normal'; if(shape==='normal') return false;
    var bx=x, bw=w, cy;
    if(shape==='heart'){
      bw=HEART_W; bx=x+(w-bw)/2;
      c.save(); c.translate(0,8); c.fillStyle=st.sh; heartPath(c,bx,y,bw,h); c.fill(); c.restore();
      c.fillStyle='#fff'; heartPath(c,bx-6,y-6,bw+12,h+12); c.fill();
      c.fillStyle=st.fill; heartPath(c,bx,y,bw,h); c.fill();
      cy=y+h*.46;
    } else {
      bw=w-16; bx=x+8;
      fluffyPaint(c,bx,y+8,bw,h,st.sh,0); fluffyPaint(c,bx,y,bw,h,'#fff',5); fluffyPaint(c,bx,y,bw,h,st.fill,0);
      cy=y+h/2;
    }
    /* 中央ぞろえは textAlign に頼らず、幅を測って自分で位置を決める(絵文字を含む行で、スマホのブラウザだと2行目以降がずれるため) */
    c.font='700 '+r.fs+'px '+FONT; c.textBaseline='middle';
    var n=r.lines.length, top=cy-n*rlh/2;
    r.lines.forEach(function(l,i){
      c.textAlign='left';
      var ty=top+i*rlh+rlh/2, lx=bx+bw/2-c.measureText(l).width/2;
      if(st.txsh){ c.fillStyle=st.txsh; c.fillText(l,lx,ty+3); }
      c.fillStyle=st.tx; c.fillText(l,lx,ty);
    });
    c.textAlign='left'; return true;
  }
  var HEART_W=440;
  /* 返信の文字の大きさと吹き出しの高さ */
  function rcalc(c,o,rep){
    var s=o.bub||'normal', r, rlh, rh;
    if(s==='heart'){ r=fit(c,rep,290,[38,34,30,26],[2,3,4,99]); rlh=Math.round(r.fs*1.45); rh=Math.max(300,r.lines.length*rlh+176); }
    else if(s==='fluffy'){ r=fit(c,rep,replyW(o.tpl)-70,[44,40,36],[1,2,99]); rlh=Math.round(r.fs*1.5); rh=Math.max(150,r.lines.length*rlh+80); }
    else { r=fit(c,rep,replyW(o.tpl),[44,40,36],[1,2,99]); rlh=Math.round(r.fs*1.5); rh=Math.max(134,r.lines.length*rlh+56); }
    return {r:r,rlh:rlh,rh:rh};
  }

  /* ---------- 文章の折り返し ---------- */
  var NOHEAD='、。，．,.！？!?」』）)ー〜～…ぁぃぅぇぉゃゅょっァィゥェォャュョッ';
  function wrap(c,text,maxW){
    var out=[]; String(text).split('\n').forEach(function(p){
      var lines=[], cur=''; var chars=Array.from(p);
      for(var i=0;i<chars.length;i++){
        var ch=chars[i], t=cur+ch;
        if(cur && c.measureText(t).width>maxW){
          if(NOHEAD.indexOf(ch)<0){ lines.push(cur); cur=ch; }
          else {
            /* 行頭に来てはいけない文字: はみ出させず、直前の文字ごと次の行へ送る */
            var cs=Array.from(cur), mv=[];
            while(cs.length>1 && NOHEAD.indexOf(cs[cs.length-1])>=0){ mv.unshift(cs.pop()); }
            if(cs.length>1){ mv.unshift(cs.pop()); lines.push(cs.join('')); cur=mv.join('')+ch; } else cur=t;
          }
        } else cur=t;
      }
      lines.push(cur);
      var n=lines.length;
      if(n>1){ var last=Array.from(lines[n-1]), prev=Array.from(lines[n-2]);
        while((last.length<4 || NOHEAD.indexOf(last[0])>=0) && prev.length>5){ last.unshift(prev.pop()); }
        lines[n-1]=last.join(''); lines[n-2]=prev.join(''); }
      out=out.concat(lines);
    });
    return out;
  }
  /* 返信の吹き出しの文字幅(枠の内側に収まるよう、テンプレートごとに決める) */
  function replyW(t){ return t==='letter'?540: t==='dream'?540: t==='note'?530: 580; }
  function fit(c,text,maxW,sizes,maxLines){
    for(var i=0;i<sizes.length;i++){
      c.font='700 '+sizes[i]+'px '+FONT; var l=wrap(c,text,maxW);
      if(l.length<=maxLines[i]||i===sizes.length-1) return {fs:sizes[i],lines:l};
    }
  }
  function drawLines(c,lines,x,y,lh,color,shadow){
    c.textBaseline='middle'; c.textAlign='left';
    lines.forEach(function(l,i){
      if(shadow){ c.fillStyle=shadow; c.fillText(l,x,y+i*lh+lh/2+3); }
      c.fillStyle=color; c.fillText(l,x,y+i*lh+lh/2);
    });
  }

  /* ---------- 飾り(右側のステッカー) ---------- */
  function decor(c,IMG,o,H,topOk){
    if(o.cloud) sticker(c,IMG,'cloud-soft',W-215,24,125,-5);
    if(o.heart){ sticker(c,IMG,'heart',W-100,100,64,14); if(o.balloon) sticker(c,IMG,'heart2',W-86,H-112,40,-12); else sticker(c,IMG,'heart2',W-200,Math.max(210,H/2-120),42,-12); }
    if(o.bubble){ sticker(c,IMG,'bubble',W-285,56,64,0,true); sticker(c,IMG,'bubble',W-115,Math.max(190,H/2-170),58,0,true); }
    if(o.bear!=='none') sticker(c,IMG,o.bear,W-250,H-300,225,7);
    if(o.balloon){ sticker(c,IMG,'balloon',W-112,H-478,62,7); sticker(c,IMG,'balloon2',W-200,H-458,54,-8); }
    if(o.spark){
      sticker(c,IMG,'sparkle',W-262,Math.max(190,H/2-236),52,-10); sticker(c,IMG,'sparkle2',W-58,58,44,12); sticker(c,IMG,'sparkle3',W-150,H-520,34,8);
      sticker(c,IMG,'sparkle2',20,H-84,36,-12); sticker(c,IMG,'sparkle3',W-40,H-190,34,-8);
    }
  }

  /* ---------- テンプレート ---------- */
  function build(c,IMG,o,msg,rep){
    var P=PAL[o.pal]||PAL.blue, R=RPAL[o.rpal]||RPAL.pink;
    var m=fit(c,msg,740,[46,42,38,34],[4,5,6,99]);
    c.font='700 '+m.fs+'px '+FONT; /* keep */
    var lh=Math.round(m.fs*1.55);
    var rc=rcalc(c,o,rep), r=rc.r, rlh=rc.rlh, rh=rc.rh;
    var mh=m.lines.length*lh+68;
    var H, t=o.tpl;
    if(t==='scrap') return scrap(c,IMG,o,P,R,m,r,lh,rlh,mh,rh);
    if(t==='letter') return letter(c,IMG,o,P,R,m,r,lh,rlh,mh,rh);
    if(t==='dream') return dream(c,IMG,o,P,R,m,r,lh,rlh,mh,rh);
    return note(c,IMG,o,P,R,m,r,lh,rlh,mh,rh);
  }
  function height(o,msg,rep,c){
    /* 事前に高さを決める(キャンバス確保用) */
    var m=fit(c,msg,740,[46,42,38,34],[4,5,6,99]); var lh=Math.round(m.fs*1.55);
    var rc=rcalc(c,o,rep), rlh=rc.rlh, rh=rc.rh;
    var mh=m.lines.length*lh+68;
    var h;
    if(o.tpl==='scrap') h=92+mh+46+Math.max(rh,180)+96;
    else if(o.tpl==='letter') h=46+110+m.lines.length*lh+40+Math.max(rh,170)+60+70;
    else if(o.tpl==='dream') h=112+mh+50+Math.max(rh,150)+90;
    else h=40+150+m.lines.length*lh+60+Math.max(rh,180)+80;
    return Math.max(630,Math.round(h));
  }

  function scrap(c,IMG,o,P,R,m,r,lh,rlh,mh,rh){
    var H=c.canvas.height;
    c.fillStyle=grad(c,0,0,W*.45,H,P.bg); c.fillRect(0,0,W,H); dots(c,H,'#fff',1);
    decor(c,IMG,o,H);
    var cx=64,cy=92,cw=880;
    c.save(); c.shadowColor='rgba(100,140,190,.0)';
    box(c,cx,cy,cw,mh,34,'#fff',P.sh,9);
    scallop(c,cx+30,cy,cw-60,'#fff',true,22);
    c.restore();
    dash(c,cx+14,cy+14,cw-28,mh-28,24,P.line,3);
    c.font='700 '+m.fs+'px '+FONT; drawLines(c,m.lines,cx+60,cy+34,lh,P.tx);
    /* マステ */
    c.save(); c.translate(86,60); c.rotate(-3*Math.PI/180);
    var tw=250; stripes(c,0,-24,tw,56,'#ffe3ef','#fff6fa',0); c.fillStyle='rgba(242,191,213,.9)'; c.fillRect(0,32,tw,3);
    c.font='700 28px '+FONT; c.fillStyle='#e0719f'; c.textBaseline='middle'; c.textAlign='center'; c.fillText('匿名メッセージ',tw/2,5); c.textAlign='left'; c.restore();
    /* 返信 */
    var ry=cy+mh+46;
    avatar(c,IMG,70,ry,132,'#f8b4d2','#e99dc1'); nameTag(c,56,ry+158,160,'みちゃﾏﾙ','#f58db9','#e07aa6');
    var rx=240,rw=704;
    if(!rdraw(c,o,rx,ry,rw,rh,r,rlh,{fill:grad(c,0,ry,0,ry+rh,[R.a,R.b]),sh:R.sh,tx:'#fff',txsh:R.sh})){
    box(c,rx,ry,rw,rh,44,grad(c,0,ry,0,ry+rh,[R.a,R.b]),R.sh,8,'#fff',0);
    c.fillStyle=R.a; c.save(); c.translate(rx-4,ry+60); c.rotate(Math.PI/4); c.fillRect(-18,-18,36,36); c.restore();
    dash(c,rx+10,ry+10,rw-20,rh-20,34,'rgba(255,255,255,.85)',3);
    c.font='700 '+r.fs+'px '+FONT; drawLines(c,r.lines,rx+56,ry+(rh-r.lines.length*rlh)/2,rlh,'#fff',R.sh); }
    /* フッター帯 */
    c.fillStyle='#fff'; c.fillRect(0,H-46,W,46); scallop(c,0,H-46,W,'#fff',true,30);
    footer(c,IMG,W-60,H-23,'#e0719f');
  }

  function letter(c,IMG,o,P,R,m,r,lh,rlh,mh,rh){
    var H=c.canvas.height;
    c.fillStyle=P.bg[1]; c.fillRect(0,0,W,H);
    var px=70,py=46,pw=860,ph=H-py-96;
    c.fillStyle=P.sh; rr(c,px,py+10,pw,ph,14); c.fill();
    c.fillStyle='#fffdf8'; rr(c,px,py,pw,ph,14); c.fill();
    c.save(); rr(c,px,py,pw,ph,14); c.clip();
    c.fillStyle=P.line; var gl=lh; for(var y=py+110+gl;y<py+ph;y+=gl) c.fillRect(px,y-1,pw,2);
    c.fillRect(px,py+92,pw,2);
    c.restore();
    c.fillStyle=P.bg[1]; for(var x=px+18;x<px+pw;x+=36){ c.beginPath(); c.arc(x,py,11,0,7); c.fill(); }
    c.font='700 30px '+FONT; c.fillStyle=P.ac; c.textBaseline='middle'; c.fillText('みちゃﾏﾙさんへ ♡ 匿名メッセージ',px+60,py+62);
    c.font='700 '+m.fs+'px '+FONT; drawLines(c,m.lines,px+60,py+110,lh,P.tx);
    /* 切手 */
    c.save(); c.translate(W-250,py+14); c.fillStyle='#fff'; c.shadowColor='rgba(100,140,190,.3)'; c.shadowBlur=8; c.fillRect(0,0,104,124); c.shadowColor='transparent';
    c.fillStyle=P.bg[1]; c.fillRect(10,10,84,104); c.strokeStyle=P.line; c.lineWidth=3; c.strokeRect(10,10,84,104);
    if(IMG.heart) c.drawImage(IMG.heart,17,40,70,65); c.restore();
    var ny=py+110+m.lines.length*lh+40;
    avatar(c,IMG,126,ny+6,140,'#f8b4d2','#e99dc1');
    c.save(); c.translate(300+310,ny+rh/2); c.rotate(-2*Math.PI/180);
    if(!rdraw(c,o,-310,-rh/2,620,rh,r,rlh,{fill:R.l,sh:R.sh,tx:R.tx})){
    c.fillStyle=R.sh; c.fillRect(-310,-rh/2+7,620,rh); c.fillStyle=R.l; c.fillRect(-310,-rh/2,620,rh);
    stripes(c,-130,-rh/2-22,130,36,P.line,'#f2f8ff',3);
    c.font='700 '+r.fs+'px '+FONT; drawLines(c,r.lines,-310+40,-rh/2+(rh-r.lines.length*rlh)/2,rlh,R.tx); }
    c.restore();
    decor(c,IMG,{cloud:false,heart:o.heart,bubble:o.bubble,bear:o.bear,spark:o.spark,balloon:o.balloon},H);
    if(o.cloud) sticker(c,IMG,'cloud-soft',W-380,26,120,-5);
    footer(c,IMG,W-60,H-44,P.ac);
  }

  function dream(c,IMG,o,P,R,m,r,lh,rlh,mh,rh){
    var H=c.canvas.height;
    c.fillStyle=P.bg[0]; c.fillRect(0,0,W,H);
    [[.15,.2,P.bg[1]],[.85,.3,P.bg[2]],[.6,.95,P.bg[2]]].forEach(function(b){
      var g=c.createRadialGradient(W*b[0],H*b[1],0,W*b[0],H*b[1],560); g.addColorStop(0,b[2]); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fillRect(0,0,W,H); });
    if(o.bubble){ sticker(c,IMG,'bubble',W-340,56,170,0,true); sticker(c,IMG,'bubble',W-250,Math.max(300,H/2),80,0,true); }
    decor(c,IMG,{cloud:o.cloud,heart:o.heart,bubble:false,bear:o.bear,spark:o.spark,balloon:o.balloon},H);
    /* ラベル */
    c.font='700 30px '+FONT; var lw=c.measureText('匿名メッセージ').width+56;
    box(c,64,44,lw,56,28,'#fff',P.line,0,P.line,4); c.fillStyle=P.ac; c.textBaseline='middle'; c.fillText('匿名メッセージ',92,73);
    var qy=112; box(c,64,qy,840,mh,[44,44,44,10],'#fff',P.sh,12,P.line,6);
    c.font='700 '+m.fs+'px '+FONT; drawLines(c,m.lines,64+44,qy+34,lh,P.tx);
    var ry=qy+mh+58;
    c.font='700 24px '+FONT; c.fillStyle=P.ac; c.fillText('みちゃﾏﾙ',214,ry-24);
    avatar(c,IMG,66,ry+4,118,P.sw,P.ac);
    if(!rdraw(c,o,210,ry,640,rh,r,rlh,{fill:grad(c,0,ry,0,ry+rh,[R.a,R.b]),sh:R.sh,tx:'#fff',txsh:R.sh})){
    box(c,210,ry,640,rh,[44,44,10,44],grad(c,210,ry,850,ry+rh,[R.a,P.sw]),R.sh,12,'#fff',6);
    c.font='700 '+r.fs+'px '+FONT; drawLines(c,r.lines,210+48,ry+(rh-r.lines.length*rlh)/2,rlh,'#fff',R.sh); }
    footer(c,IMG,W-60,H-30,P.ac);
  }

  function note(c,IMG,o,P,R,m,r,lh,rlh,mh,rh){
    var H=c.canvas.height;
    c.fillStyle=P.bg[0]; c.fillRect(0,0,W,H); dots(c,H,P.line,.8);
    decor(c,IMG,o,H);
    var bx=56,by=40,bw=880,bh=H-by-70;
    c.fillStyle=P.sh; rr(c,bx,by+10,bw,bh,26); c.fill();
    c.fillStyle=P.ac; rr(c,bx-5,by-5,bw+10,bh+10,30); c.fill();
    c.fillStyle='#fff'; rr(c,bx,by,bw,bh,26); c.fill();
    c.save(); rr(c,bx,by,bw,bh,26); c.clip(); c.fillStyle=P.bg[0];
    for(var x=bx;x<bx+bw;x+=30) c.fillRect(x,by,2,bh); for(var y=by;y<by+bh;y+=30) c.fillRect(bx,y,bw,2); c.restore();
    for(var i=0;i<5;i++){ var rx=96+i*68; c.fillStyle=P.ac; rr(c,rx-5,by-26,32,64,16); c.fill(); c.fillStyle='#fff'; rr(c,rx,by-21,22,54,11); c.fill(); }
    c.font='700 30px '+FONT; var lw=c.measureText('匿名メッセージ').width+52;
    c.save(); c.translate(96,by+52); c.rotate(-2*Math.PI/180); box(c,0,0,lw,52,10,R.b,R.sh,4); c.fillStyle='#fff'; c.textBaseline='middle'; c.fillText('匿名メッセージ',26,27); c.restore();
    c.font='700 '+m.fs+'px '+FONT; var my=by+130;
    c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(bx+30,my,bw-60,m.lines.length*lh);
    drawLines(c,m.lines,96,my,lh,P.tx);
    var ry=my+m.lines.length*lh+52;
    avatar(c,IMG,92,ry,140,P.sw,P.ac); nameTag(c,80,ry+168,164,'みちゃﾏﾙ',P.ac,P.sh);
    c.save(); c.translate(250+310,ry+rh/2); c.rotate(-1.5*Math.PI/180);
    if(!rdraw(c,o,-310,-rh/2,620,rh,r,rlh,{fill:P.bg[1],sh:P.sh,tx:P.tx})){
    c.fillStyle=P.bg[1]; rr(c,-310,-rh/2,620,rh,20); c.fill(); dash(c,-310,-rh/2,620,rh,20,P.ac,4,[12,9]);
    c.font='700 '+r.fs+'px '+FONT; drawLines(c,r.lines,-310+44,-rh/2+(rh-r.lines.length*rlh)/2,rlh,P.tx); }
    c.restore();
    footer(c,IMG,W-60,H-30,P.ac);
  }

  /* ---------- 画面 ---------- */
  function loadSet(){ try{ var s=JSON.parse(localStorage.getItem('mcm_share_set')||'{}'); return Object.assign({},DEF,s); }catch(e){ return Object.assign({},DEF); } }
  function saveSet(o){ try{ localStorage.setItem('mcm_share_set',JSON.stringify(o)); }catch(e){} }

  window.mcmShare=function(host,item,onBack){
    var o=loadSet(), msg=String(item.b||'').trim(), rep='ありがとう！', postText='メッセージありがとう', IMG=null, tmr=null;
    function chips(name,list,cur,sw){
      return list.map(function(p){ var v=p[0], on=v===cur;
        return '<button type="button" class="shchip'+(on?' on':'')+'" data-k="'+name+'" data-v="'+v+'">'+(sw&&sw[v]?'<i style="background:'+sw[v]+'"></i>':'')+esc(p[1])+'</button>'; }).join('');
    }
    function swatch(map){ var s={}; Object.keys(map).forEach(function(k){ s[k]=map[k].sw||map[k].a; }); return s; }
    function html(){
      var palL=Object.keys(PAL).map(function(k){ return [k,PAL[k].n]; }), rpL=Object.keys(RPAL).map(function(k){ return [k,RPAL[k].n]; });
      return '<style>.shchip{font:inherit;font-size:14px;font-weight:700;border:2px solid #cfe7f6;background:#fff;color:var(--blue);border-radius:999px;padding:6px 14px;margin:0 6px 8px 0;cursor:pointer;display:inline-flex;align-items:center;gap:6px}.shchip.on{background:var(--blue);color:#fff;border-color:var(--blue)}.shchip i{width:14px;height:14px;border-radius:50%;display:inline-block;border:2px solid #fff;box-shadow:0 0 0 1px #cfe7f6}.shchip.on i{box-shadow:0 0 0 1px #fff}#shCv{width:100%;height:auto;border-radius:14px;display:block;background:#eef6ff}.shchk{display:inline-flex;align-items:center;gap:6px;margin:0 14px 8px 0;font-weight:700;font-size:14px}.shchk input{width:20px;height:20px}</style>'
        +'<div class="card"><canvas id="shCv" width="'+W+'" height="630" aria-label="共有する画像のプレビュー"></canvas><p class="note" id="shSt">画像をつくっています…</p></div>'
        +'<div class="card" style="margin-top:12px"><label for="shRep" style="margin-top:0">みちゃﾏﾙの返信</label><textarea id="shRep" maxlength="80" style="min-height:76px">'+esc(rep)+'</textarea><p class="note" style="margin:6px 0 0">改行したい場所で改行(Enter)すると、画像でもその通りに改行されます。上のプレビューで、改行の位置を確認できます。</p>'
        +'<label>デザイン</label><div id="shTpl">'+chips('tpl',TPL,o.tpl)+'</div>'
        +'<label>色</label><div id="shPal">'+chips('pal',palL,o.pal,swatch(PAL))+'</div>'
        +'<label>返信の吹き出しの形</label><div id="shBub">'+chips('bub',BUB,o.bub)+'</div>'
        +'<details style="margin-top:6px"><summary>細かく調整する</summary>'
        +'<label>くま</label><div id="shBear">'+chips('bear',BEAR,o.bear)+'</div>'
        +'<label>飾り</label><div><label class="shchk"><input type="checkbox" data-k="heart"'+(o.heart?' checked':'')+'>ハート</label><label class="shchk"><input type="checkbox" data-k="cloud"'+(o.cloud?' checked':'')+'>雲</label><label class="shchk"><input type="checkbox" data-k="bubble"'+(o.bubble?' checked':'')+'>しゃぼん玉</label><label class="shchk"><input type="checkbox" data-k="spark"'+(o.spark?' checked':'')+'>キラキラ</label><label class="shchk"><input type="checkbox" data-k="balloon"'+(o.balloon?' checked':'')+'>風船</label></div>'
        +'<label>返信の吹き出しの色</label><div id="shRp">'+chips('rpal',rpL,o.rpal,swatch(RPAL))+'</div></details></div>'
        +'<div class="card" style="margin-top:12px"><label for="shTx" style="margin-top:0">Xの投稿の文</label><input type="text" id="shTx" maxlength="100" value="'+esc(postText)+'">'
        +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn pink" id="shGo" type="button">Xに投稿する</button><button class="btn ghost" id="shCp" type="button">投稿の文をコピー</button><button class="btn ghost" id="shSave" type="button">画像を保存</button></div>'
        +'<p class="note">「Xに投稿する」を押すと、画像つきで共有画面が開き、投稿の文は自動でコピーされます。Xの画面に文が入らないときは、投稿欄に貼り付けてください。開かない端末では、画像を保存してからXの投稿画面を開きますので、保存した画像を添付してください。</p>'
        +'<div class="toast" id="shToast" role="status"></div></div>';
    }
    host.innerHTML=html();
    var cv=host.querySelector('#shCv'), st=host.querySelector('#shSt'), toast=host.querySelector('#shToast');
    function say(t){ toast.textContent=t; toast.classList.add('show'); }

    function draw(){
      var c=cv.getContext('2d');
      var txt=msg+rep+'匿名メッセージみちゃﾏﾙさんへ♡michamaru.github.io';
      var fl=(document.fonts&&document.fonts.load)?Promise.all([document.fonts.load('700 40px "Zen Maru Gothic"',txt)]).catch(function(){}):Promise.resolve();
      return Promise.all([fl, IMG?Promise.resolve(IMG):loadAll()]).then(function(r){
        IMG=r[1];
        var tmp=document.createElement('canvas').getContext('2d'); tmp.font='700 40px '+FONT;
        var H=height(o,msg,rep,tmp); cv.height=H; c=cv.getContext('2d'); c.clearRect(0,0,W,H);
        build(c,IMG,o,msg,rep); st.textContent=H>630?'長めのメッセージなので、画像を縦に伸ばしています。':'このままXに投稿できます。';
      }).catch(function(){ st.textContent='画像をつくれませんでした。時間をおいて、もう一度お試しください。'; });
    }
    function later(){ clearTimeout(tmr); tmr=setTimeout(draw,150); }

    host.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('.shchip'); if(!b) return;
      o[b.dataset.k]=b.dataset.v; saveSet(o);
      b.parentNode.querySelectorAll('.shchip').forEach(function(x){ x.classList.toggle('on',x===b); }); later();
    });
    host.addEventListener('change',function(e){ var k=e.target.dataset&&e.target.dataset.k; if(k&&e.target.type==='checkbox'){ o[k]=e.target.checked; saveSet(o); later(); } });
    host.querySelector('#shRep').addEventListener('input',function(e){ rep=e.target.value; later(); });
    host.querySelector('#shTx').addEventListener('input',function(e){ postText=e.target.value; });

    function legacyCopy(t){ try{ var a=document.createElement('textarea'); a.value=t; a.setAttribute('readonly',''); a.style.cssText='position:fixed;left:-9999px;opacity:0'; document.body.appendChild(a); a.select(); var ok=document.execCommand('copy'); a.remove(); return ok; }catch(e){ return false; } }
    function copyText(t){
      try{ if(navigator.clipboard&&navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(function(){ return true; },function(){ return legacyCopy(t); }); }catch(e){}
      return Promise.resolve(legacyCopy(t));
    }
    var SITE='https://michamaru.github.io/';
    function fullText(){ return postText+'\n'+SITE; }
    function blob(){ return new Promise(function(res){ cv.toBlob(function(b){ res(b); },'image/png'); }); }
    function saveFile(b){ var a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='michamaru-message.png'; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },3000); }
    host.querySelector('#shSave').addEventListener('click',function(){ draw().then(blob).then(function(b){ if(b){ saveFile(b); say('画像を保存しました。'); } else say('保存できませんでした。'); }); });
    host.querySelector('#shCp').addEventListener('click',function(){ copyText(fullText()).then(function(ok){ say(ok?'投稿の文をコピーしました。Xの投稿欄に貼り付けてください。':'コピーできませんでした。文を長押しでコピーしてください。'); }); });
    host.querySelector('#shGo').addEventListener('click',function(){
      var url=SITE;
      var cp=copyText(fullText());
      cp.then(function(ok){ if(ok) say('投稿の文をコピーしました。Xの投稿欄に文が入っていないときは、貼り付けてください。'); });
      draw().then(blob).then(function(b){
        if(!b){ say('画像をつくれませんでした。'); return; }
        var f; try{ f=new File([b],'michamaru-message.png',{type:'image/png'}); }catch(e){ f=null; }
        if(f&&navigator.canShare&&navigator.canShare({files:[f]})){
          return navigator.share({files:[f],text:postText,url:url}).catch(function(err){ if(err&&err.name!=='AbortError') say('共有できませんでした。「画像を保存」からお試しください。'); });
        }
        saveFile(b); say('画像を保存しました。Xの投稿画面が開いたら、保存した画像を添付してください。');
        window.open('https://x.com/intent/post?text='+encodeURIComponent(postText)+'&url='+encodeURIComponent(url),'_blank','noopener');
      });
    });
    var back=document.createElement('p'); back.style.margin='14px 0 0';
    back.innerHTML='<button class="btn ghost small" type="button">← メッセージ一覧にもどる</button>'; back.firstChild.addEventListener('click',onBack); host.appendChild(back);
    draw();
  };
})();
