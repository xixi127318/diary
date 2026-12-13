/* 渡晞 · 粉嫩小物件图标套装  v1.0
   每个图标 = 蕾丝圆角框 + 粉蝴蝶结 + 小宝石 + 内容物
   尺寸 100x100 视框，随 .ic 缩放
*/
(function(){
  var W='<defs>';
  W+='<linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffafd"/><stop offset=".45" stop-color="#fde7f1"/><stop offset="1" stop-color="#f6cede"/></linearGradient>';
  W+='<linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd0e4"/><stop offset=".5" stop-color="#f7a9c8"/><stop offset="1" stop-color="#e88cb2"/></linearGradient>';
  W+='<linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffeef5"/></linearGradient>';
  W+='<linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3f8"/><stop offset=".55" stop-color="#f9d6e6"/><stop offset="1" stop-color="#e9afc9"/></linearGradient>';
  W+='<linearGradient id="gL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe4ff"/><stop offset="1" stop-color="#d9c2f5"/></linearGradient>';
  W+='<linearGradient id="gY" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3d8"/><stop offset="1" stop-color="#f8dca8"/></linearGradient>';
  W+='<radialGradient id="gJ" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#ffc9e0"/><stop offset="1" stop-color="#e07fa8"/></radialGradient>';
  W+='<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.6" flood-color="#c8739b" flood-opacity=".28"/></filter>';
  W+='</defs>';

  /* 通用外壳：蕾丝底 + 蝴蝶结 + 宝石 */
  function shell(inner,bow){
    var s='<svg viewBox="0 0 100 100" width="100%" height="100%">'+W;
    s+='<g filter="url(#sh)">';
    s+='<rect x="6" y="6" width="88" height="88" rx="26" fill="url(#gP)"/>';
    s+='<rect x="6" y="6" width="88" height="88" rx="26" fill="none" stroke="#fff" stroke-width="2.6" opacity=".95"/>';
    s+='<rect x="10.5" y="10.5" width="79" height="79" rx="22" fill="none" stroke="#f2b6cf" stroke-width="1" opacity=".8" stroke-dasharray="1.6 3.2" stroke-linecap="round"/>';
    s+='</g>';
    s+='<ellipse cx="33" cy="24" rx="15" ry="8" fill="#fff" opacity=".55"/>';
    s+=inner||'';
    if(bow!==false)s+=bowat(bow===undefined?[73,23]:bow);
    return s+'</svg>';
  }
  function bowat(c){
    var x=c[0],y=c[1];
    return '<g transform="translate('+x+','+y+')">'
      +'<path d="M0 0 C-3.5-6 -13-8 -17-3.5 C-20.5.5 -15 6.5 -8 6 C-4 5.7 -1.5 3 0 0 Z" fill="url(#gB)" stroke="#fff" stroke-width=".9"/>'
      +'<path d="M0 0 C3.5-6 13-8 17-3.5 C20.5.5 15 6.5 8 6 C4 5.7 1.5 3 0 0 Z" fill="url(#gB)" stroke="#fff" stroke-width=".9"/>'
      +'<circle cx="0" cy="1.6" r="3.4" fill="#f6a3c3" stroke="#fff" stroke-width="1"/>'
      +'<circle cx="0" cy="1.6" r="1.5" fill="url(#gJ)"/>'
      +'</g>';
  }
  function gem(x,y,r){
    return '<circle cx="'+x+'" cy="'+y+'" r="'+(r||5)+'" fill="url(#gJ)" stroke="#fff" stroke-width="1.2"/>';
  }
  function paper(){ /* 内页纸 */
    return '<rect x="20" y="20" width="60" height="62" rx="9" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.2"/>';
  }
  function lines(x,y,w,n,gap,c){
    var s='';for(var i=0;i<n;i++){s+='<rect x="'+x+'" y="'+(y+i*(gap||6))+'" width="'+(w*(i===n-1?.6:1))+'" height="2" rx="1" fill="'+(c||'#f0bcd2')+'" opacity=".85"/>';}
    return s;
  }

  var I={};

  /* 日记 */
  I.diary=shell(
    paper()
    +'<rect x="28" y="24" width="6" height="54" rx="3" fill="url(#gB)" opacity=".9"/>'
    +'<circle cx="52" cy="38" r="6" fill="none" stroke="#f3b3cd" stroke-width="1.6"/>'
    +'<path d="M52 33 v5 l3.6 2.4" stroke="#f3b3cd" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
    +lines(34,52,34,3,7)
  );

  /* 微信 —— 粉色电话听筒 */
  I.wx=shell(
    '<circle cx="50" cy="54" r="27" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.4"/>'
    +'<path d="M40 41 q-4 2.5 -2.5 8 q2 7 9.5 13 q7 5.5 13 4 q5-1.2 5.5-6 q.3-3.2 -3.4-4.2 l-5-1.3 q-1.8-.5-3 .9 l-2 2.3 q-4.6-2.4 -7.4-6.4 l2-2.2 q1.2-1.4 .5-3.1 l-2-4.8 q-1.2-2.9 -4.7-1.5 Z" fill="url(#gB)" stroke="#fff" stroke-width="1.2"/>'
    +'<path d="M56 36 q7 1 10 8" stroke="#f6a8c4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>'
    +'<path d="M55 29 q12 2 16 14" stroke="#f8c3d7" stroke-width="2" fill="none" stroke-linecap="round" opacity=".75"/>'
  );

  /* 朋友圈 —— 一叠带花的照片卡 */
  I.moments=shell(
    '<g transform="rotate(-9 50 54)"><rect x="24" y="34" width="40" height="38" rx="6" fill="#fff" stroke="#f0c8da" stroke-width="1.2"/><rect x="28" y="38" width="32" height="26" rx="4" fill="url(#gL)"/></g>'
    +'<g transform="rotate(8 50 54)"><rect x="36" y="30" width="41" height="40" rx="6" fill="#fff" stroke="#f0c8da" stroke-width="1.2"/>'
    +'<rect x="40" y="34" width="33" height="28" rx="4" fill="#ffe8f2"/>'
    +'<circle cx="49" cy="45" r="4.6" fill="#f9b9d3"/><path d="M43 58 l7-8 5 5 4-4 6 7 Z" fill="#f3a6c6"/>'
    +'<path d="M57 38 q3-3 6 0 q-3 3 -6 0" fill="#fff" opacity=".9"/></g>'
    +gem(30,28,4)
  );

  /* 相册 */
  I.album=shell(
    '<rect x="19" y="26" width="62" height="52" rx="8" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.3"/>'
    +'<rect x="25" y="32" width="50" height="34" rx="5" fill="#ffe9f3"/>'
    +'<circle cx="36" cy="42" r="4" fill="#f9c2d8"/>'
    +'<path d="M27 64 l12-14 8 8 6-6 12 12 Z" fill="#f2a6c5" opacity=".9"/>'
    +'<rect x="25" y="69" width="26" height="2.6" rx="1.3" fill="#f5c5d9"/>'
    +'<rect x="25" y="74" width="16" height="2.6" rx="1.3" fill="#f5c5d9"/>'
  );

  /* 相机 */
  I.camera=shell(
    '<rect x="20" y="32" width="60" height="44" rx="11" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.3"/>'
    +'<path d="M37 32 l4-6 h14 l4 6 Z" fill="url(#gB)" opacity=".95"/>'
    +'<circle cx="50" cy="54" r="15" fill="#fff0f6" stroke="#f3b7d0" stroke-width="1.6"/>'
    +'<circle cx="50" cy="54" r="10" fill="url(#gL)"/>'
    +'<circle cx="50" cy="54" r="5" fill="#fff" opacity=".85"/>'
    +'<circle cx="46.5" cy="50.5" r="2" fill="#fff"/>'
    +gem(72,40,3.4)
  );

  /* 天气 —— 粉云 + 小太阳 */
  I.weather=shell(
    '<circle cx="38" cy="42" r="11" fill="url(#gY)" stroke="#fff" stroke-width="1.4"/>'
    +'<g stroke="#fbd7a0" stroke-width="1.8" stroke-linecap="round" opacity=".9"><path d="M38 24 v-4"/><path d="M22 42 h-4"/><path d="M27 30 l-3-3"/><path d="M49 30 l3-3"/></g>'
    +'<path d="M36 68 q-11 0-11-9 q0-8 9-8 q2-11 13-11 q11 0 14 10 q11-2 12 8 q1 10-11 10 Z" fill="url(#gW)" stroke="#f3c3d8" stroke-width="1.4"/>'
    +'<circle cx="46" cy="58" r="2" fill="#f7b9cf"/><circle cx="58" cy="58" r="2" fill="#f7b9cf"/>'
    +'<path d="M49 63 q3 2.6 6 0" stroke="#f7b9cf" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
  );

  /* 日历 */
  I.calendar=shell(
    '<rect x="19" y="27" width="62" height="54" rx="9" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.3"/>'
    +'<path d="M19 36 q0-9 9-9 h44 q9 0 9 9 v6 H19 Z" fill="url(#gB)"/>'
    +'<rect x="33" y="21" width="4.6" height="11" rx="2.3" fill="#fff" stroke="#f0a8c4" stroke-width="1"/>'
    +'<rect x="62" y="21" width="4.6" height="11" rx="2.3" fill="#fff" stroke="#f0a8c4" stroke-width="1"/>'
    +'<text x="50" y="70" font-size="24" font-family="Georgia,serif" fill="#e2809f" text-anchor="middle" font-weight="600" id="calnum">14</text>'
    +lines(28,46,10,1,0,'#f8cfe0')
  );

  /* 计算机 —— 粉色小计算器 */
  I.calc=shell(
    '<rect x="27" y="23" width="46" height="58" rx="10" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.3"/>'
    +'<rect x="33" y="29" width="34" height="12" rx="4" fill="#ffe9f3" stroke="#f3c3d8" stroke-width="1"/>'
    +'<g fill="url(#gB)">'
    +'<circle cx="39" cy="50" r="3.4"/><circle cx="50" cy="50" r="3.4"/><circle cx="61" cy="50" r="3.4"/>'
    +'<circle cx="39" cy="60" r="3.4"/><circle cx="50" cy="60" r="3.4"/><circle cx="61" cy="60" r="3.4"/>'
    +'<circle cx="39" cy="70" r="3.4"/><circle cx="50" cy="70" r="3.4"/><circle cx="61" cy="70" r="3.4"/>'
    +'</g><circle cx="61" cy="70" r="3.4" fill="#fbd7a0"/>'
  );

  /* 好账簿 —— 小钥匙挂坠/账本 */
  I.book=shell(
    '<rect x="22" y="27" width="56" height="50" rx="8" fill="url(#gG)" stroke="#fff" stroke-width="1.6"/>'
    +'<rect x="22" y="27" width="12" height="50" rx="6" fill="url(#gB)" opacity=".9"/>'
    +'<circle cx="54" cy="48" r="11" fill="#fff" opacity=".85" stroke="#f0b6cf" stroke-width="1.4"/>'
    +'<path d="M54 42 v6 l4 3" stroke="#e8879f" stroke-width="2" fill="none" stroke-linecap="round"/>'
    +'<rect x="40" y="63" width="26" height="2.6" rx="1.3" fill="#e79ab6"/>'
    +'<rect x="40" y="68" width="17" height="2.6" rx="1.3" fill="#f3c3d8"/>'
  );

  /* sleep —— 月亮 + 小枕头 */
  I.sleep=shell(
    '<circle cx="54" cy="46" r="17" fill="url(#gY)" stroke="#fff" stroke-width="1.4"/>'
    +'<circle cx="64" cy="40" r="14" fill="#fdeaf2"/>'
    +'<path d="M22 70 q10-9 24-6 q18 4 32 0 l-2 10 q-16 5-30 2 q-14-3 -24 1 Z" fill="url(#gW)" stroke="#f3c3d8" stroke-width="1.3"/>'
    +'<path d="M38 62 q2 2 4 0" stroke="#e9a6bf" stroke-width="1.5" fill="none" stroke-linecap="round"/>'
    +'<path d="M50 62 q2 2 4 0" stroke="#e9a6bf" stroke-width="1.5" fill="none" stroke-linecap="round"/>'
    +'<path d="M33 30 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2-3 -3-1.2 3-1.2 Z" fill="#fff" opacity=".95"/>'
    +gem(70,64,3.4)
  );

  /* 软件商店 —— 小礼盒 */
  I.store=shell(
    '<rect x="26" y="44" width="48" height="34" rx="7" fill="url(#gG)" stroke="#fff" stroke-width="1.5"/>'
    +'<rect x="22" y="36" width="56" height="14" rx="5" fill="url(#gB)"/>'
    +'<rect x="45" y="36" width="10" height="42" fill="#ffe6f1" opacity=".95"/>'
    +'<path d="M50 36 q-9-14-16-6 q-4 6 16 6" fill="#ffd7e7" stroke="#f0a8c4" stroke-width="1"/>'
    +'<path d="M50 36 q9-14 16-6 q4 6 -16 6" fill="#ffd7e7" stroke="#f0a8c4" stroke-width="1"/>'
    +gem(50,36,3.2)
  );

  /* 联系人 */
  I.contacts=shell(
    '<rect x="24" y="24" width="52" height="56" rx="11" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.3"/>'
    +'<circle cx="50" cy="44" r="10" fill="url(#gG)"/>'
    +'<path d="M50 36 q6 0 6 7 q0 8-6 8 q-6 0-6-8 q0-7 6-7" fill="#f9cfe1"/>'
    +'<path d="M33 70 q2-14 17-14 q15 0 17 14 Z" fill="url(#gL)"/>'
    +'<circle cx="70" cy="30" r="5.5" fill="url(#gB)" stroke="#fff" stroke-width="1.2"/>'
  );

  /* 短信 —— 小信纸 */
  I.sms=shell(
    '<rect x="21" y="29" width="58" height="44" rx="8" fill="url(#gW)" stroke="#f0c8da" stroke-width="1.3"/>'
    +'<path d="M21 33 l29 22 29-22" fill="none" stroke="#f2b6cf" stroke-width="1.8" stroke-linejoin="round"/>'
    +'<path d="M21 71 l20-19" stroke="#f8cede" stroke-width="1.4"/>'
    +'<path d="M79 71 l-20-19" stroke="#f8cede" stroke-width="1.4"/>'
    +gem(50,59,4)
  );

  /* 纪念日 —— 小礼盒+心 */
  I.anni=shell(
    '<path d="M50 74 C36 64 26 56 26 46 q0-9 9-9 q7 0 15 9 q8-9 15-9 q9 0 9 9 q0 10-14 20 Z" fill="url(#gJ)" stroke="#fff" stroke-width="1.6"/>'
    +'<path d="M50 66 v10" stroke="#fff" stroke-width="1.6" opacity=".7"/>'
    +'<text x="50" y="86" font-size="9" font-family="Georgia,serif" fill="#e2809f" text-anchor="middle" opacity=".9">99</text>'
  );

  /* 备忘录 —— 便签+回形针 */
  I.notes=shell(
    '<rect x="24" y="24" width="52" height="56" rx="7" fill="url(#gY)" stroke="#fff" stroke-width="1.5" transform="rotate(-4 50 52)"/>'
    +lines(32,38,36,4,8,'#e9c78f')
    +'<rect x="20" y="30" width="5" height="22" rx="2.5" fill="url(#gB)" transform="rotate(-4 50 52)"/>'
    +'<path d="M63 26 v16 q0 6 6 6 q6 0 6-6 v-14" fill="none" stroke="#f0a8c4" stroke-width="2"/>'
  );

  /* 音乐 —— 小唱片 */
  I.music=shell(
    '<circle cx="50" cy="53" r="26" fill="url(#gL)" stroke="#fff" stroke-width="1.5"/>'
    +'<circle cx="50" cy="53" r="19" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/>'
    +'<circle cx="50" cy="53" r="13" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>'
    +'<circle cx="50" cy="53" r="8" fill="url(#gB)"/>'
    +'<circle cx="50" cy="53" r="2.4" fill="#fff"/>'
    +'<path d="M74 28 v18 q0 4-4 4" stroke="#f6a8c4" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
    +'<circle cx="68" cy="50" r="4" fill="url(#gB)"/>'
  );

  /* 淘宝 —— 小购物袋 */
  I.taobao=shell(
    '<path d="M28 40 h44 l-4 34 q-1 6-7 6 H39 q-6 0-7-6 Z" fill="url(#gG)" stroke="#fff" stroke-width="1.5"/>'
    +'<path d="M39 42 v-6 q0-11 11-11 q11 0 11 11 v6" fill="none" stroke="#ef9dbb" stroke-width="2.4" stroke-linecap="round"/>'
    +'<path d="M42 62 q8 8 16 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>'
  );

  /* 浏览器 —— 小地球 */
  I.browser=shell(
    '<circle cx="50" cy="53" r="25" fill="#f4e6ff" stroke="#fff" stroke-width="1.5"/>'
    +'<path d="M50 28 r0 0" fill="none"/>'
    +'<ellipse cx="50" cy="53" rx="11" ry="25" fill="none" stroke="#d9bcf2" stroke-width="1.6"/>'
    +'<path d="M26 45 h48 M26 61 h48" stroke="#d9bcf2" stroke-width="1.6"/>'
    +'<path d="M31 38 q19 8 38 0" stroke="#f8c9dd" stroke-width="1.4" fill="none"/>'
    +gem(50,32,3)
  );

  /* 设置 —— 粉齿轮 */
  I.set=shell(
    '<g transform="translate(50,53)">'
    +'<circle r="19" fill="url(#gG)" stroke="#fff" stroke-width="1.5"/>'
    +[0,45,90,135,180,225,270,315].map(function(a){
      return '<rect x="-3.6" y="-27" width="7.2" height="9" rx="2.4" fill="#f4b3ca" transform="rotate('+a+')"/>';
    }).join('')
    +'<circle r="9" fill="#fff" opacity=".9"/><circle r="4.4" fill="url(#gB)"/></g>'
  );

  window.DU_ICONS=I;
})();
