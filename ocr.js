/* 標籤文字 → 欄位 */
const OCR=(()=>{let w,busy;
const S2T=Object.fromEntries('盐鹽 酱醬 蚀蝕 红紅 绿綠 黄黃 蓝藍 银銀 铝鋁 锅鍋 纸紙 盖蓋 贴貼 标標 签籤 单單 双雙 层層 装裝 袋袋 卷卷 开開 关關 产產 业業 鲜鮮 鱼魚 鸡雞 猪豬 面麵 饼餅 饮飲 药藥 医醫 疗療 护護 肤膚 发髮 洁潔 净淨 顶頂 级級 经經 典典 传傳 统統 风風 汤湯 浓濃 沾沾 辣辣 糖糖 奶奶 乐樂 宝寶 贝貝 儿兒 妈媽 台台 湾灣 东東 华華 国國 际際 联聯 厂廠 达達 丽麗 龙龍 凤鳳 马馬 鸟鳥 龟龜 虾蝦 蟹蟹 软軟 硬硬 块塊 条條 种種 类類 质質 规規 号號 数數 长長 宽寬 厚厚 尺尺 颗顆 枣棗 莲蓮 兰蘭 叶葉 树樹 园園 圆圓 点點 线線 网網 压壓 热熱 封封 样樣 试試 选選 优優 养養 胶膠 囊囊 营營 维維 钙鈣 锌鋅 铁鐵 乳乳 酸酸 滤濾 挂掛 冲沖 泡泡 减減 轻輕 无無 盘盤 饭飯 馆館 馒饅 头頭 团團 粮糧 谷穀 麦麥 荞蕎 芦蘆 荟薈 苹蘋 果果 柠檸 檬檬 萝蘿 卜蔔 葱蔥 姜薑 蒜蒜 洋洋 烧燒 烤烤 炖燉 卤滷 腊臘 肠腸 猫貓 狗狗 宠寵 粪糞 砂砂 湿濕 巾巾 齿齒 牙牙 浆漿 剂劑 喷噴 雾霧 灭滅 蚊蚊 虫蟲 环環 保保 灯燈 电電 备備 权權 积積 复複 块塊 坚堅 综綜 合合 爱愛 欢歡 乌烏 龄齡 补補 肾腎 脏臟 颜顏 色色'.split(' ').map(x=>[x[0],x[1]]));
const trad=s=>[...s].map(c=>S2T[c]||c).join(''),half=s=>s.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt()-65248)).replace(/　/g,' ');
/* 從每一行文字抓欄位 */
function parse(L){const o={},T=L.map(s=>half(s).trim()).filter(Boolean),N=T.map(s=>s.replace(/\s/g,''));let si=-1;
for(const s of N){const m=s.match(/(?:^|[^0-9])3([1-9])[-—_]?(2\d{7})(?!\d)/);if(m&&+m[2].slice(2,4)>0&&+m[2].slice(2,4)<13){o.ord='X3'+m[1]+'-'+m[2];break}}
for(const s of N){const m=s.match(/(?<!\d)(\d{4})-([0-9A-Z]{6})-?(\d{2}[A-Z])/);if(m){o.item=m[1]+'-'+m[2]+'-'+m[3];break}}
N.some((s,i)=>{const m=s.match(/(?<![A-Za-z\d.])(\d{2,4}(?:\.\d)?)mm[*x×X](\d{2,5}(?:\.\d+)?)(mm|M|m)(?:[*x×X](\d{1,4}(?:\.\d+)?)mm)?/);if(!m)return false;o.spec=m[1]+'mm*'+m[2]+(m[3]=='mm'?'mm':'M')+(m[4]?'*'+m[4]+'mm':'');si=i;return true});if(si<0)si=N.findIndex(s=>/^.{0,4}[規规見]?格:/.test(s));
const dt=s=>{let m=s.match(/(20[23]\d)年(\d{1,2})月(\d{1,2})日?/);if(!m)m=s.match(/(20[23]\d)[\/1lI|]?(0[1-9]|1[0-2])[\/1lI|](0[1-9]|[12]\d|3[01])/);return m?m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0'):''};o.mfg=dt(N.find(s=>/[製制]造日|^.{0,3}期:/.test(s)&&dt(s))||N.find(s=>dt(s)&&!/保存|有效/.test(s))||'');
const val=s=>s.replace(/^[^:]{0,6}:/,'').trim();let p=T.find(s=>/^.{0,4}名\s?:/.test(s)&&!/公司/.test(s));if(!p&&si>0&&/:/.test(T[si-1].slice(0,6))&&!/公司|3\d-2/.test(T[si-1]))p=T[si-1];if(p&&val(p).length>1)o.prod=trad(val(p)).replace(/([\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])/g,'$1');
const c=N.find(s=>/有限公司/.test(s)&&!/[台臺][灣湾]?[積积]/.test(s));if(c)o.cust=trad(val(c)).replace(/(股份)?有限公司.*/,'');return o}
/* 每行讀兩次：不一致的日期、訂單號碼寧可留白 */
function vote(R){const A=parse(R.map(r=>r.t[0][0])),B=parse(R.map(r=>r.t[1][0])),o={};for(const k of['cust','prod','mfg','spec','ord','item'])o[k]=!A[k]||!B[k]||A[k]==B[k]?A[k]||B[k]:/mfg|ord|spec/.test(k)?'':A[k];o.doubt=['cust','prod'].filter(k=>A[k]&&B[k]&&A[k]!=B[k]);return o}
function read(img,b,on){if(busy)return Promise.reject(Error('還在辨識上一張'));busy=true;return new Promise(async(y,n)=>{let t;const end=(f,v)=>{clearTimeout(t);busy=false;f(v)};try{if(!w)w=new Worker('ocr-worker.js');t=setTimeout(()=>{w.terminate();w=null;end(n,Error('辨識太久，請再試一次'))},18e4);w.onerror=e=>{w=null;end(n,Error('辨識程式無法啟動'))};w.onmessage=e=>{const d=e.data;if(d.s)on(d.s);else if(d.e)end(n,Error(d.e));else{OCR.raw=d.r.R.map(r=>r.t.map(x=>x[0]));end(y,vote(d.r.R))}};const m=await createImageBitmap(img,...(b?[b.x,b.y,b.w,b.h].map(Math.round):[]));w.postMessage(m,[m])}catch(e){end(n,e)}})}
return{read,parse,vote}})();
