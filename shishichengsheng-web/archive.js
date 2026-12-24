
const data=[["1", "杨贵妃", "传统书目", "B01 历史演义", "宫廷／人物传说", "杨贵妃相关历史传说", "杨贵妃、唐玄宗等", "暂无可靠数据", "哀婉、兴亡"], ["2", "包公案", "传统书目", "B01 历史传奇", "清官／公案", "包公断案故事", "包拯及各案人物", "暂无可靠数据", "正义、警示"], ["3", "说唐全传", "传统书目", "B01 历史演义", "隋唐英雄", "隋唐英雄征战故事", "秦琼、程咬金、罗成、李世民等", "张俊功（政府人物资料明确其会演书目）", "豪迈、忠义"], ["4", "刀枪记", "传统书目", "B01 历史传奇", "武侠／征战", "刀枪征战或侠义传奇", "暂无可靠数据", "暂无可靠数据", "豪迈、紧张"], ["5", "七侠五义", "传统书目", "B01 历史传奇", "侠义／公案", "侠义人物与公案故事", "包拯、展昭及众侠士", "暂无可靠数据", "正义、豪迈"], ["6", "雕翎扇", "传统书目", "B01 历史传奇", "英雄／征战", "传奇人物与冲突", "暂无可靠数据", "暂无可靠数据", "豪迈、紧张"], ["7", "万花山", "传统书目", "B01 历史传奇", "征战／山寨", "英雄征战或山寨传奇", "暂无可靠数据", "暂无可靠数据", "豪迈、紧张"], ["8", "杨家将", "传统书目", "B01 历史演义", "忠义／征战", "杨家将忠勇征战故事", "杨业、佘太君、杨六郎、杨七郎等", "张俊功（政府人物资料明确其会演书目）", "豪迈、忠义"], ["9", "摇钱记", "传统书目", "B02 民间生活", "财富／伦理", "财富欲望与伦理", "暂无可靠数据", "暂无可靠数据", "讽刺、警示"], ["10", "金镯玉环记", "传统书目", "B02 民间生活", "公案／婚恋", "金镯、玉环引发的传奇或公案", "贾能、雷文秀", "张俊功（政府人物资料明确其会演书目）", "悲喜、悬念"], ["11", "汗衫记", "传统书目", "B02 民间生活", "公案／家庭", "围绕汗衫展开的民间故事", "暂无可靠数据", "暂无可靠数据", "悬念、悲悯"], ["12", "金镯记", "传统书目", "B02 民间生活", "公案／伦理", "围绕金镯展开的民间故事", "暂无可靠数据", "暂无可靠数据", "悬念、警示"], ["13", "偷鞋记", "传统书目", "B02 民间生活", "公案／伦理", "围绕偷鞋事件展开的民间故事", "暂无可靠数据", "暂无可靠数据", "悬念、讽刺"], ["14", "对鞋记", "传统书目", "B02 民间生活", "婚恋／公案", "围绕鞋物证展开的民间故事", "暂无可靠数据", "张俊功（政府人物资料明确其会演书目）", "悬念、悲悯"], ["15", "花柳记", "传统书目", "B02 民间生活", "婚恋／家庭伦理", "婚恋与家庭波折", "李登云、元配妻子及一子一女", "牧彩云（清华大学出版社样章记录其会演）", "悲悯、亲情"], ["16", "白绫记", "传统书目", "B02 民间生活", "家庭／公案", "白绫相关民间故事", "暂无可靠数据", "暂无可靠数据", "悲悯、悬念"], ["17", "观灯记", "传统书目", "B02 民间生活", "节俗／奇遇", "节俗环境中的人物故事", "暂无可靠数据", "张俊功（政府人物资料明确其会演书目）", "喜悦、奇趣"], ["18", "大脚娘", "当代新书及改编作品", "B02 民间生活", "女性／乡村生活", "女性生活题材，具体故事待录像或脚本核验", "暂无可靠数据", "解明生、韩应莲", "亲情、幽默（暂定）"], ["19", "四岔捎书", "传统书目", "B02 民间生活", "通信／乡村生活", "捎书过程中发生的生活故事", "暂无可靠数据", "暂无可靠数据", "诙谐、温情"], ["20", "戏引记", "传统书目", "B02 民间生活", "戏俗／生活", "与戏曲或民间生活相关的故事", "暂无可靠数据", "暂无可靠数据", "喜趣、讽刺"], ["21", "还魂记", "传统书目", "B03 神话传奇", "还魂／善恶报应", "死而复生或还魂传奇", "暂无可靠数据", "暂无可靠数据", "敬畏、悲喜"], ["22", "金钟记", "传统书目", "B03 神话传奇", "奇物／报应", "金钟相关传奇故事", "暂无可靠数据", "暂无可靠数据", "敬畏、警示"], ["23", "黄鹰记", "传统书目", "B03 神话传奇", "奇物／传奇", "黄鹰相关传奇故事", "暂无可靠数据", "暂无可靠数据", "奇趣、紧张"], ["24", "金箸记", "传统书目", "B03 神话传奇", "奇物／公案", "金箸相关传奇故事", "暂无可靠数据", "暂无可靠数据", "奇趣、悬念"], ["25", "聚仙楼", "传统书目", "B03 神话传奇", "神仙／楼阁传奇", "仙人或奇遇传奇", "暂无可靠数据", "暂无可靠数据", "奇趣、敬畏"], ["26", "张七姐下凡", "传统书目", "B03 神话传奇", "神仙下凡", "仙女下凡传说", "张七姐", "暂无可靠数据", "浪漫、奇趣"], ["27", "黄风起兮", "数字媒介新作", "B03 神话传奇", "西游神话／游戏叙事", "结合黄风岭与《西游记》神话场景的陕北说书唱段", "无头僧、黄风岭相关角色", "熊竹英（演唱并参与唱词润色）", "苍凉、神秘、激越"], ["28", "翻身记", "红色新书", "B04 红色新书", "翻身解放／土地改革", "群众翻身与社会变革", "暂无可靠数据", "韩起祥（著有说书本并演出）", "觉醒、希望"], ["29", "反巫神", "红色新书", "B04 红色新书", "反迷信／社会教育", "批判巫神迷信，倡导新观念", "暂无可靠数据", "韩起祥（创作、演出记录）", "觉醒、讽刺"], ["30", "张家庄祈雨", "红色新书", "B04 红色新书", "反迷信／乡村改造", "围绕祈雨习俗展开的社会教育故事", "暂无可靠数据", "韩起祥（口编）；林山（合作整理）", "觉醒、讽刺"], ["31", "张玉兰参加选举会", "红色新书", "B04 红色新书", "妇女参政／民主选举", "女性参加基层民主选举", "张玉兰", "韩起祥（口编、演出）；程士荣（记录整理）", "觉醒、自信、希望"], ["32", "东方红", "当代新书及改编作品", "B04 红色新书", "革命记忆／李有源", "以《东方红》及李有源形象唤起红色记忆", "李有源（舞台角色）", "周淋（第十四届中国艺术节演出记录）", "崇敬、共鸣"], ["33", "宜川大胜利", "红色新书", "B04 红色新书", "革命战争／胜利", "表现宜川战役胜利", "暂无可靠数据", "韩起祥（相关新书编演记录）", "豪迈、胜利"], ["34", "刘巧团圆", "红色新书", "B04 红色新书", "婚姻自主／民主法治", "刘巧反对包办买卖婚姻，争取婚姻自主", "刘巧、刘彦贵、王寿昌等", "韩起祥（创编及代表演出者）", "觉醒、希望、喜悦"], ["35", "血泪仇", "红色新书", "B04 红色新书", "苦难／阶级压迫", "表现旧社会苦难与仇恨", "暂无可靠数据", "韩起祥（编演记录）", "悲愤、反抗"], ["36", "二流子转变", "红色新书", "B04 红色新书", "劳动改造／人物转变", "游手好闲者在新社会中转变", "暂无可靠数据", "韩起祥（创作、演出记录）", "反省、奋斗、希望"], ["37", "王丕勤走南路", "红色新书", "B04 红色新书", "劳动生产／社会转变", "边区群众生产生活及思想转变", "王丕勤", "韩起祥（创编、演出记录）", "奋斗、希望"], ["38", "我给毛主席说书", "红色新书", "B04 红色新书", "领袖与艺人／革命叙事", "说书艺人与毛泽东相关经历", "韩起祥、毛泽东", "韩起祥（作者、演出者）", "崇敬、激动"], ["39", "中国魂", "红色新书", "B04 红色新书", "民族精神／抗争", "歌颂民族精神与抗争", "暂无可靠数据", "韩起祥（编演记录）", "豪迈、爱国"], ["40", "阎锡山要款", "红色新书", "B04 红色新书", "时事／政治讽刺", "围绕阎锡山要款事件的时事说唱", "阎锡山等", "韩起祥（编演记录）", "讽刺、批判"], ["41", "时事传", "红色新书", "B04 红色新书", "时事宣传／革命叙事", "以当时时事为内容的说唱", "暂无可靠数据", "韩起祥（口编、演出）；王宗元（合作）", "激昂、觉醒"], ["42", "合家乐", "红色新书", "B04 红色新书", "新生活／家庭", "新社会家庭生活", "暂无可靠数据", "韩起祥（编演记录）", "喜悦、团结"], ["43", "乐三边", "当代新书及改编作品", "B05 当代现实", "改革开放／三边新貌", "表现改革开放以来定边、靖边、安边地区生活新风貌", "群体人物", "张小飞（榆林市陕北说书大赛记录）", "喜悦、自豪、希望"], ["44", "和平愿景春光好", "当代新书及改编作品", "B05 当代现实", "和平愿景／抗战纪念", "歌颂和平，寄托中日友好与未来愿景", "群体人物", "暂无可靠数据", "缅怀、和平、希望"], ["45", "看大桥", "当代新书及改编作品", "B05 当代现实", "建设成就／新生活", "围绕桥梁建设及社会新貌展开", "韩起祥", "曹伯炎、乔仰文、郑伟、贺丽、霍蓓蓓", "自豪、喜悦"], ["46", "山里回来年轻人", "当代新书及改编作品", "B05 当代现实", "青年返乡／乡村发展", "山村青年返乡主题（具体情节待节目文本核验）", "侯格蛋", "熊竹英等（横山区文化馆演出团队）", "乡愁、奋斗、希望"], ["47", "刮大风", "当代新书及改编作品", "B05 当代现实", "陕北风土／地方生活", "以陕北风土与生活体验为表现对象", "暂无可靠数据", "熊竹英（人民网演出报道）；曹伯炎（全国非遗展演记录）", "苍凉、豪迈"], ["48", "爱青山爱绿水", "当代新书及改编作品", "B05 当代现实", "生态治理／黄土高原变绿", "讲述陕北高原由黄变绿的生态变迁", "群体人物", "暂无可靠数据", "自豪、责任、希望"], ["49", "花开安塞再向前", "当代新书及改编作品", "B05 当代现实", "乡村振兴／地方发展", "表现安塞地方发展与群众新生活", "群体人物", "暂无可靠数据", "喜悦、奋进、自豪"], ["50", "看延安", "当代新书及改编作品", "B05 当代现实", "延安新貌／红色城市", "展示延安城市与文化新貌", "暂无可靠数据", "曹伯炎、甄三梅", "自豪、崇敬"]];
const names=['序幕','历史演义与传奇','民间生活','神话传奇','红色新书','当代现实','现代书补录'];
const $=s=>document.querySelector(s),scene=$('#scene'),dialog=$('dialog'),canvas=$('canvas');
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let stage=-1,travel=0,mouse=[-2,-2],pulse=-10,chosen=0,rows=[],audio,volume,on=false;
function button(parent,label,action){
 const b=document.createElement('button');b.textContent=label;b.onclick=action;parent.append(b);return b;
}
function jump(n){scrollTo({top:n/5*(document.documentElement.scrollHeight-innerHeight),behavior:reduced?'instant':'smooth'})}
names.slice(1).forEach((name,n)=>{const b=button($('nav'),'0'+n,()=>jump(n));b.insertAdjacentHTML('afterbegin','<span>'+name+'</span>')});
$('#brand').onclick=()=>jump(0);
$('#prev').onclick=()=>jump(Math.max(0,stage-1));
function enterPassage(){
 if(stage===5&&!dialog.open&&$('#hall').hidden)$('#visit').click();
}
$('#next').onclick=()=>stage===5?enterPassage():jump(stage+1);
function atEnd(){return stage===5&&$('#hall').hidden&&!dialog.open&&scrollY+innerHeight>=document.documentElement.scrollHeight-2}
let lastWheel=-1000,amount=0,swipe=null;
addEventListener('wheel',e=>{
 const now=performance.now(),fresh=now-lastWheel>160;lastWheel=now;
 if(fresh)amount=0;
 if(e.ctrlKey||e.deltaY<=0||!atEnd()){amount=-Infinity;return}
 amount+=e.deltaY*(e.deltaMode?40:1);
 if(amount>=28){amount=-Infinity;enterPassage()}
},{passive:true});
addEventListener('touchstart',e=>{swipe=atEnd()&&e.touches.length===1?e.touches[0]:null},{passive:true});
addEventListener('touchend',e=>{
 const t=e.changedTouches[0];
 if(swipe&&atEnd()&&swipe.clientY-t.clientY>50&&swipe.clientY-t.clientY>Math.abs(swipe.clientX-t.clientX))enterPassage();
 swipe=null
},{passive:true});

const tracks={"花柳记":["./audio/01.mp3","刘四 · 第一段","留意人物出场时的语气，听说白怎样转入唱句。"],"翻身记":["./audio/02.mp3","第一段","跟着板眼听，试着找出叙述中刻意放慢的字。"],"刮大风":["./audio/03.mp3","高三小","留意拖腔和换气，听句尾的余音怎样落回伴奏。"]};
const formats={"\u82b1\u67f3\u8bb0": "\u957f\u7bc7", "\u6447\u94b1\u8bb0": "\u957f\u7bc7", "\u89c2\u706f\u8bb0": "\u957f\u7bc7", "\u96d5\u7fce\u6247": "\u957f\u7bc7", "\u5f20\u4e03\u59d0\u4e0b\u51e1": "\u77ed\u6bb5", "\u8bf4\u5510\u5168\u4f20": "\u957f\u7bc7", "\u91d1\u956f\u7389\u73af\u8bb0": "\u957f\u7bc7", "\u5bf9\u978b\u8bb0": "\u957f\u7bc7", "\u6768\u8d35\u5983": "\u957f\u7bc7", "\u6768\u5bb6\u5c06": "\u957f\u7bc7", "\u5077\u978b\u8bb0": "\u5f85\u6838", "\u91d1\u956f\u8bb0": "\u5f85\u6838", "\u9ec4\u9e70\u8bb0": "\u5f85\u6838", "\u767d\u7eeb\u8bb0": "\u5f85\u6838", "\u91d1\u949f\u8bb0": "\u5f85\u6838", "\u4e07\u82b1\u5c71": "\u957f\u7bc7", "\u620f\u5f15\u8bb0": "\u5f85\u6838", "\u56db\u5c94\u634e\u4e66": "\u77ed\u4e2d\u7bc7", "\u805a\u4ed9\u697c": "\u5f85\u6838", "\u4e03\u4fa0\u4e94\u4e49": "\u957f\u7bc7", "\u5305\u516c\u6848": "\u957f\u7bc7", "\u6c57\u886b\u8bb0": "\u5f85\u6838", "\u91d1\u7bb8\u8bb0": "\u5f85\u6838", "\u5200\u67aa\u8bb0": "\u5f85\u6838", "\u8fd8\u9b42\u8bb0": "\u5f85\u6838", "\u5218\u5de7\u56e2\u5706": "\u4e2d\u7bc7", "\u738b\u4e15\u52e4\u8d70\u5357\u8def": "\u5f85\u6838", "\u5b9c\u5ddd\u5927\u80dc\u5229": "\u77ed\u4e2d\u7bc7", "\u7ffb\u8eab\u8bb0": "\u957f\u7bc7\u6216\u4e2d\u7bc7\u5f85\u6838", "\u6211\u7ed9\u6bdb\u4e3b\u5e2d\u8bf4\u4e66": "\u5f85\u6838", "\u5f20\u5bb6\u5e84\u7948\u96e8": "\u5f85\u6838", "\u960e\u9521\u5c71\u8981\u6b3e": "\u5f85\u6838", "\u8840\u6cea\u4ec7": "\u5f85\u6838", "\u4e2d\u56fd\u9b42": "\u5f85\u6838", "\u5408\u5bb6\u4e50": "\u5f85\u6838", "\u65f6\u4e8b\u4f20": "\u5f85\u6838", "\u5f20\u7389\u5170\u53c2\u52a0\u9009\u4e3e\u4f1a": "\u77ed\u4e2d\u7bc7", "\u53cd\u5deb\u795e": "\u77ed\u4e2d\u7bc7", "\u4e8c\u6d41\u5b50\u8f6c\u53d8": "\u77ed\u4e2d\u7bc7", "\u4e1c\u65b9\u7ea2": "\u821e\u53f0\u8282\u76ee", "\u522e\u5927\u98ce": "\u821e\u53f0\u8282\u76ee", "\u770b\u5927\u6865": "\u821e\u53f0\u8282\u76ee", "\u4e50\u4e09\u8fb9": "\u821e\u53f0\u8282\u76ee", "\u5c71\u91cc\u56de\u6765\u5e74\u8f7b\u4eba": "\u821e\u53f0\u8282\u76ee", "\u82b1\u5f00\u5b89\u585e\u518d\u5411\u524d": "\u821e\u53f0\u8282\u76ee", "\u548c\u5e73\u613f\u666f\u6625\u5149\u597d": "\u821e\u53f0\u8282\u76ee", "\u770b\u5ef6\u5b89": "\u821e\u53f0\u8282\u76ee", "\u5927\u811a\u5a18": "\u821e\u53f0\u8282\u76ee", "\u7231\u9752\u5c71\u7231\u7eff\u6c34": "\u821e\u53f0\u8282\u76ee", "\u9ec4\u98ce\u8d77\u516e": "\u6570\u5b57\u6e38\u620f\u97f3\u4e50\u6bb5\u843d"};
const richer={"刘巧团圆":"故事取材于边区真人真事。刘巧不愿接受父亲为钱财改订的婚约，决心自己选择婚姻。","张玉兰参加选举会":"从张玉兰参加选举的经历，讲边区妇女如何参与公共事务。","反巫神":"边区说书运动中的反迷信作品，讲述群众观念的转变。","乐三边":"用浪漫主义手法讲述改革开放以来三边百姓的生活变化。","和平愿景春光好":"为抗战纪念展演创作，表达对和平与中日友好交往的期待。","看延安":"大型主题交响歌会中的陕北说书节目，由曹伯炎、甄三梅演绎。","爱青山爱绿水":"从陕北高原由黄变绿的景象，讲述当地的生态变迁。","黄风起兮":"游戏《黑神话：悟空》中的陕北说书唱段，将黄风岭的神话场景与说唱叙事结合。"};
for(const r of data)if(richer[r[1]])r[5]=richer[r[1]];
function stopRecord(){
 dialog.querySelectorAll('audio,video').forEach(a=>a.pause());
 if(on&&volume)volume.gain.setTargetAtTime(.025,audio.currentTime,.18);
}
const [catalog,cards,sources]=[{"花柳记": ["SBSS-001", "花柳记", "传统书目", "B02 民间生活", "婚恋／家庭伦理", "长篇", "婚恋与家庭波折", "悲悯、亲情", "待核", "S01;S02;S21", "题名与书目已核，细分待文本核验", ""], "摇钱记": ["SBSS-002", "摇钱记", "传统书目", "B02 民间生活", "财富／伦理", "长篇", "财富欲望与伦理", "讽刺、警示", "待核", "S01;S02", "题名已核，情节待查原本", ""], "观灯记": ["SBSS-003", "观灯记", "传统书目", "B02 民间生活", "节俗／奇遇", "长篇", "节俗环境中的人物故事", "喜悦、奇趣", "待核", "S01;S03", "题名已核，主题为暂定", ""], "雕翎扇": ["SBSS-004", "雕翎扇", "传统书目", "B01 历史传奇", "英雄／征战", "长篇", "传奇人物与冲突", "豪迈、紧张", "待核", "S01;S02", "题名已核，细分待文本核验", ""], "张七姐下凡": ["SBSS-005", "张七姐下凡", "传统书目", "B03 神话传奇", "神仙下凡", "短段", "仙女下凡传说", "浪漫、奇趣", "张七姐", "S01;S02", "官方明确列为代表短段", ""], "说唐全传": ["SBSS-006", "说唐全传", "传统书目", "B01 历史演义", "隋唐英雄", "长篇", "隋唐英雄征战故事", "豪迈、忠义", "秦琼等（底本人物，演唱本待核）", "S03", "书名与历史演义属性已核", ""], "金镯玉环记": ["SBSS-007", "金镯玉环记", "传统书目", "B02 民间生活", "公案／婚恋", "长篇", "金镯、玉环引发的传奇或公案", "悲喜、悬念", "待核", "S03", "题名已核，情节不可据题名定论", ""], "对鞋记": ["SBSS-008", "对鞋记", "传统书目", "B02 民间生活", "婚恋／公案", "长篇", "围绕鞋物证展开的民间故事", "悬念、悲悯", "待核", "S03", "题名已核，情节待原始录音核验", ""], "杨贵妃": ["SBSS-009", "杨贵妃", "传统书目", "B01 历史演义", "宫廷／人物传说", "长篇", "杨贵妃相关历史传说", "哀婉、兴亡", "杨贵妃", "S03", "书名已核，具体版本待核", ""], "杨家将": ["SBSS-010", "杨家将", "传统书目", "B01 历史演义", "忠义／征战", "长篇", "杨家将忠勇征战故事", "豪迈、忠义", "杨家将人物群", "S03", "书名与大类已核", ""], "偷鞋记": ["SBSS-011", "偷鞋记", "传统书目", "B02 民间生活", "公案／伦理", "待核", "围绕偷鞋事件展开的民间故事", "悬念、讽刺", "待核", "S02", "题名已核，主题暂定", ""], "金镯记": ["SBSS-012", "金镯记", "传统书目", "B02 民间生活", "公案／伦理", "待核", "围绕金镯展开的民间故事", "悬念、警示", "待核", "S02", "题名已核，需与《金镯玉环记》做异名核验", ""], "黄鹰记": ["SBSS-013", "黄鹰记", "传统书目", "B03 神话传奇", "奇物／传奇", "待核", "黄鹰相关传奇故事", "奇趣、紧张", "待核", "S02", "题名已核，主题暂定", ""], "白绫记": ["SBSS-014", "白绫记", "传统书目", "B02 民间生活", "家庭／公案", "待核", "白绫相关民间故事", "悲悯、悬念", "待核", "S02", "题名已核，主题暂定", ""], "金钟记": ["SBSS-015", "金钟记", "传统书目", "B03 神话传奇", "奇物／报应", "待核", "金钟相关传奇故事", "敬畏、警示", "待核", "S02", "题名已核，主题暂定", ""], "万花山": ["SBSS-016", "万花山", "传统书目", "B01 历史传奇", "征战／山寨", "长篇", "英雄征战或山寨传奇", "豪迈、紧张", "待核", "S02", "题名已核，细分待核", ""], "戏引记": ["SBSS-017", "戏引记", "传统书目", "B02 民间生活", "戏俗／生活", "待核", "与戏曲或民间生活相关的故事", "喜趣、讽刺", "待核", "S02", "题名已核，主题暂定", ""], "四岔捎书": ["SBSS-018", "四岔捎书", "传统及改编书目", "B02 民间生活", "通信／乡村生活", "短中篇", "捎书过程中发生的生活故事", "诙谐、温情", "待核", "S02", "题名已核；与边区新编版本关系待考", ""], "聚仙楼": ["SBSS-019", "聚仙楼", "传统书目", "B03 神话传奇", "神仙／楼阁传奇", "待核", "仙人或奇遇传奇", "奇趣、敬畏", "待核", "S02", "题名已核，主题暂定", ""], "七侠五义": ["SBSS-020", "七侠五义", "传统书目", "B01 历史传奇", "侠义／公案", "长篇", "侠义人物与公案故事", "正义、豪迈", "包拯、侠义人物群", "S02", "官方资料确认其为保留传统篇目", ""], "包公案": ["SBSS-021", "包公案", "传统书目", "B01 历史传奇", "清官／公案", "长篇", "包公断案故事", "正义、警示", "包拯", "S02", "官方资料确认其为保留传统篇目", ""], "汗衫记": ["SBSS-022", "汗衫记", "传统书目", "B02 民间生活", "公案／家庭", "待核", "围绕汗衫展开的民间故事", "悬念、悲悯", "待核", "S02", "题名已核，情节待文本核验", ""], "金箸记": ["SBSS-023", "金箸记", "传统书目", "B03 神话传奇", "奇物／公案", "待核", "金箸相关传奇故事", "奇趣、悬念", "待核", "S02", "题名已核，主题暂定", ""], "刀枪记": ["SBSS-024", "刀枪记", "传统书目", "B01 历史传奇", "武侠／征战", "待核", "刀枪征战或侠义传奇", "豪迈、紧张", "待核", "S21", "官方资料确认曾被改编", ""], "还魂记": ["SBSS-025", "还魂记", "传统书目", "B03 神话传奇", "还魂／善恶报应", "待核", "死而复生或还魂传奇", "敬畏、悲喜", "待核", "S21", "官方资料确认曾被改编", ""], "刘巧团圆": ["SBSS-026", "刘巧团圆", "陕甘宁边区", "B04 红色新书", "婚姻自主／民主法治", "中篇", "刘巧反对包办买卖婚姻，争取婚姻自主", "觉醒、希望、喜悦", "刘巧、刘彦贵、王寿昌等", "S01;S09;S10", "高可信；有全文和官方情节介绍", ""], "王丕勤走南路": ["SBSS-027", "王丕勤走南路", "陕甘宁边区", "B04 红色新书", "劳动生产／社会转变", "待核", "边区群众生产生活及思想转变", "奋斗、希望", "王丕勤", "S01", "标题和新书属性已核，剧情待专著补全", ""], "宜川大胜利": ["SBSS-028", "宜川大胜利", "解放战争时期", "B04 红色新书", "革命战争／胜利", "短中篇", "表现宜川战役胜利", "豪迈、胜利", "待核", "S01", "题名与题材可确认，人物待核", ""], "翻身记": ["SBSS-029", "翻身记", "边区至新中国初期", "B04 红色新书", "翻身解放／土地改革", "长篇或中篇待核", "群众翻身与社会变革", "觉醒、希望", "待核", "S01;S20", "题名、作者传统及广播记录已核", ""], "我给毛主席说书": ["SBSS-030", "我给毛主席说书", "边区／革命回忆", "B04 红色新书", "领袖与艺人／革命叙事", "待核", "说书艺人与毛泽东相关经历", "崇敬、激动", "韩起祥、毛泽东", "S01", "官方列举代表新书", ""], "张家庄祈雨": ["SBSS-031", "张家庄祈雨", "陕甘宁边区", "B04 红色新书", "反迷信／乡村改造", "待核", "围绕祈雨习俗展开的社会教育故事", "觉醒、讽刺", "待核", "S02", "创作记录已核，剧情待韩起祥研究文献核验", ""], "阎锡山要款": ["SBSS-032", "阎锡山要款", "陕甘宁边区", "B04 红色新书", "时事／政治讽刺", "待核", "围绕阎锡山要款事件的时事说唱", "讽刺、批判", "阎锡山等", "S02", "作品记录已核", ""], "血泪仇": ["SBSS-033", "血泪仇", "陕甘宁边区", "B04 红色新书", "苦难／阶级压迫", "待核", "表现旧社会苦难与仇恨", "悲愤、反抗", "待核", "S02", "作品记录已核；同名作品关系待核", ""], "中国魂": ["SBSS-034", "中国魂", "陕甘宁边区", "B04 红色新书", "民族精神／抗争", "待核", "歌颂民族精神与抗争", "豪迈、爱国", "待核", "S02", "作品记录已核", ""], "合家乐": ["SBSS-035", "合家乐", "陕甘宁边区", "B04 红色新书", "新生活／家庭", "待核", "新社会家庭生活", "喜悦、团结", "待核", "S02", "作品记录已核", ""], "时事传": ["SBSS-036", "时事传", "陕甘宁边区", "B04 红色新书", "时事宣传／革命叙事", "待核", "以当时时事为内容的说唱", "激昂、觉醒", "待核", "S02", "作品及合作编演记录已核", ""], "张玉兰参加选举会": ["SBSS-037", "张玉兰参加选举会", "陕甘宁边区", "B04 红色新书", "妇女参政／民主选举", "短中篇", "女性参加基层民主选举", "觉醒、自信、希望", "张玉兰", "S02", "作品名与主题高度明确，细节待全文核验", ""], "反巫神": ["SBSS-038", "反巫神", "陕甘宁边区", "B04 红色新书", "反迷信／社会教育", "短中篇", "批判巫神迷信，倡导新观念", "觉醒、讽刺", "待核", "S02", "作品记录已核", ""], "二流子转变": ["SBSS-039", "二流子转变", "陕甘宁边区", "B04 红色新书", "劳动改造／人物转变", "短中篇", "游手好闲者在新社会中转变", "反省、奋斗、希望", "待核", "S02", "作品记录已核", ""], "东方红": ["SBSS-040", "东方红", "当代创演", "B04 红色新书", "革命记忆／李有源", "舞台节目", "以《东方红》及李有源形象唤起红色记忆", "崇敬、共鸣", "李有源；表演者周淋", "S02", "文旅部展演报道可核，版本信息需节目单补全", ""], "刮大风": ["SBSS-041", "刮大风", "当代创演", "B05 当代现实", "陕北风土／地方生活", "舞台节目", "以陕北风土与生活体验为表现对象", "苍凉、豪迈", "表演者曹伯炎（相关展演记录）", "S14", "节目和演出信息已核，完整文本待查", ""], "看大桥": ["SBSS-042", "看大桥", "当代创演", "B05 当代现实", "建设成就／新生活", "舞台节目", "围绕桥梁建设及社会新貌展开", "自豪、喜悦", "表演者曹伯炎（相关资料）", "S13", "作品获奖信息已核，剧情概述需节目文本补证", ""], "乐三边": ["SBSS-043", "乐三边", "当代创演", "B05 当代现实", "改革开放／三边新貌", "舞台节目", "表现改革开放以来定边、靖边、安边地区生活新风貌", "喜悦、自豪、希望", "群体人物", "S11", "文旅部明确介绍内容", ""], "山里回来年轻人": ["SBSS-044", "山里回来年轻人", "当代创演", "B05 当代现实", "青年返乡／乡村发展", "舞台节目", "山村青年返乡主题（具体情节待节目文本核验）", "乡愁、奋斗、希望", "青年人物", "S12", "文旅部确认剧目与演出单位；主题据题名暂定", ""], "花开安塞再向前": ["SBSS-045", "花开安塞再向前", "当代创演", "B05 当代现实", "乡村振兴／地方发展", "舞台节目", "表现安塞地方发展与群众新生活", "喜悦、奋进、自豪", "群体人物", "S18", "官方活动节目单可核，剧情待录像核验", ""], "和平愿景春光好": ["SBSS-046", "和平愿景春光好", "当代创演", "B05 当代现实", "和平愿景／抗战纪念", "舞台节目", "歌颂和平，寄托中日友好与未来愿景", "缅怀、和平、希望", "群体人物", "S19", "央广报道明确作品主旨", ""], "看延安": ["SBSS-047", "看延安", "当代创演", "B05 当代现实", "延安新貌／红色城市", "舞台节目", "展示延安城市与文化新貌", "自豪、崇敬", "表演者曹伯炎、甄三梅", "S17", "演出者和场合已核，完整文本待补", ""], "大脚娘": ["SBSS-048", "大脚娘", "当代创演", "B02 民间生活", "女性／乡村生活", "舞台节目", "女性生活题材，具体故事待录像或脚本核验", "亲情、幽默（暂定）", "表演者解明生、韩应莲", "S14", "演出记录已核；不得凭题名扩写情节", ""], "爱青山爱绿水": ["SBSS-049", "爱青山爱绿水", "当代创演", "B05 当代现实", "生态治理／黄土高原变绿", "舞台节目", "讲述陕北高原由黄变绿的生态变迁", "自豪、责任、希望", "群体人物", "S16", "央广明确介绍主题", ""], "黄风起兮": ["SBSS-050", "黄风起兮", "数字媒介传播", "B03 神话传奇", "西游神话／游戏叙事", "数字游戏音乐段落", "结合黄风岭与《西游记》神话场景的陕北说书唱段", "苍凉、神秘、激越", "无头僧／黄风岭相关角色", "S15", "央广明确报道，属于跨媒介新作", ""]}, {"刘巧团圆": ["刘巧团圆", "边区真人真事改编：刘巧反对父亲贪财改婚与老年财主婚约，追求婚姻自主。", "刘巧、刘彦贵、王寿昌等", "婚姻自主、民主法治", "觉醒—抗争—团圆／希望", "S09;S10"], "王丕勤走南路": ["王丕勤走南路", "官方确认是边区新书代表作；完整故事应从韩起祥研究和作品集补录。", "王丕勤", "劳动生产、群众转变", "奋斗、希望", "S01"], "张玉兰参加选举会": ["张玉兰参加选举会", "以女性参与选举为中心的新书，体现边区民主与妇女解放。", "张玉兰", "妇女参政、民主选举", "觉醒、自信", "S02"], "反巫神": ["反巫神", "边区说书运动中的反迷信作品，以群众教育和观念转变为核心。", "待核", "反迷信、社会教育", "讽刺、觉醒", "S02"], "乐三边": ["乐三边", "以浪漫主义手法表现改革开放以来三边地区百姓生活新风貌。", "群体人物", "改革开放、地域新貌", "喜悦、自豪", "S11"], "山里回来年轻人": ["山里回来年轻人", "官方节目记录确认剧目；返乡青年主题需结合演出录像进一步核验。", "青年人物", "青年返乡、乡村发展", "乡愁、奋斗、希望", "S12"], "和平愿景春光好": ["和平愿景春光好", "抗战纪念展演作品，歌颂和平并表达对中日友好发展的期待。", "群体人物", "抗战记忆、和平愿景", "缅怀、和平、希望", "S19"], "看延安": ["看延安", "大型主题交响歌会中的陕北说书节目，由曹伯炎、甄三梅演绎。", "曹伯炎、甄三梅（表演者）", "延安城市、红色文化", "自豪、崇敬", "S17"], "爱青山爱绿水": ["爱青山爱绿水", "讲述陕北高原由黄变绿的生态变迁，突出生态治理成果。", "群体人物", "生态治理、绿色发展", "责任、自豪、希望", "S16"], "黄风起兮": ["黄风起兮", "数字游戏《黑神话：悟空》中的陕北说书唱段，与黄风岭神话场景结合。", "无头僧等游戏角色", "西游神话、跨媒介传播", "苍凉、神秘、激越", "S15"]}, {"S01": ["S01", "中国非物质文化遗产网", "陕北说书（项目页）", "国家级非遗数字博物馆", "https://www.ihchina.cn/project_details/13611/", "传统代表书目、红色新书、表演特征", "A：国家级官方"], "S02": ["S02", "陕西省非物质文化遗产网", "陕北说书（非遗智库）", "陕西省非遗数字博物馆", "https://www.sxfycc.com/index.php/home/Index/library_detail.html?id=93", "长短篇书目、韩起祥新书、发展变化", "A：省级官方"], "S03": ["S03", "横山区纪委监委", "张俊功", "榆林市横山区纪委监委", "https://hengshan.qinfeng.gov.cn/info/1053/3429.htm", "传统书目及题材类型", "A：政府网站"], "S04": ["S04", "全国哲学社会科学工作办公室", "西北地区戏曲歌谣语言文化研究范式新探", "全国社科工作办", "https://www.nopss.gov.cn/n1/2019/0312/c373410-30971794.html", "长篇书目160余篇、征战故事范型", "A：国家社科官方"], "S05": ["S05", "全国哲学社会科学工作办公室", "民俗文艺学视野下的陕北盲说书人研究", "全国社科工作办", "https://www.nopss.gov.cn/n1/2022/0210/c373410-32349156.html", "口头文本、同书异文、仪式传统", "A：国家社科官方"], "S06": ["S06", "延安大学", "孙鸿亮专著《陕北说书研究》出版", "延安大学", "https://www.yau.edu.cn/info/1118/12611.htm", "书目叙录、故事梗概与录音存佚研究", "A：高校官方"], "S07": ["S07", "高等教育出版社", "《陕北说书概论》", "高等教育出版社", "https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=66afb85c74ce561611bda41d", "传统书目、底本、门派和分类", "A：正式出版物"], "S08": ["S08", "陕西省艺术研究院等", "《韩起祥传统书目选编：陕北说书》", "WorldCat书目记录", "https://search.worldcat.org/zh-cn/title/%3A/oclc/1416144551", "韩起祥传统书目文本来源", "B：馆藏书目记录"], "S09": ["S09", "陕西民间曲艺作品精选", "《刘巧团圆》全文页面", "陕西省艺术研究院网站", "https://www.shxsy.com.cn/Homepage/Show/660", "唱词和故事文本", "A：专业机构"], "S10": ["S10", "中国文艺网", "牡丹盛开曲艺人：陕北说书《刘巧团圆》", "中国文联", "https://www.cflac.org.cn/wywzt/2022/yawyzth/yc/202206/t20220607_1248055.html", "刘巧团圆真人真事、情节和影响", "A：文联官方"], "S11": ["S11", "文化和旅游部", "第十一届中国艺术节群星奖曲艺决赛", "文化和旅游部", "https://mct.gov.cn/whzx/qgwhxxlb/sx_7740/201610/t20161021_792469.htm", "《乐三边》内容与演出单位", "A：部委官方"], "S12": ["S12", "文化和旅游部", "群星奖剧目介绍", "文化和旅游部", "https://www.mct.gov.cn/preview/special/8747/8750/201905/t20190515_843544.htm", "《山里回来年轻人》节目记录", "A：部委官方"], "S13": ["S13", "文化和旅游部", "陕西非遗活动报道", "文化和旅游部", "https://www.mct.gov.cn/whzx/qgwhxxlb/sx_7740/202306/t20230605_944219.htm", "《看大桥》获奖信息", "A：部委官方"], "S14": ["S14", "央广网", "陕西六个国家级曲艺非遗项目赴津展演", "中央广播电视总台", "https://www.cnr.cn/sxpd/pp/20180605/t20180605_524258850.shtml", "《大脚娘》《刮大风》《看今朝》", "A：中央媒体"], "S15": ["S15", "央广网", "陕北说书出圈", "中央广播电视总台", "https://www.cnr.cn/sxpd/dqzs/20240825/t20240825_526870066.shtml", "《黄风起兮》及数字游戏传播", "A：中央媒体"], "S16": ["S16", "央广网", "跟随陕北说书听青山变绿", "中央广播电视总台", "https://www.cnr.cn/sxpd/dqzs/20251019/t20251019_527400845.shtml", "《爱青山爱绿水》生态主题", "A：中央媒体"], "S17": ["S17", "央广网", "曹伯炎、甄三梅演绎《看延安》", "中央广播电视总台", "https://www.cnr.cn/zgzb/gcya/tp/201312/t20131223_514474142.shtml", "《看延安》演出者与场合", "A：中央媒体"], "S18": ["S18", "文化和旅游部", "全国乡村春晚安塞分会场", "文化和旅游部", "https://www.mct.gov.cn/wlbphone/wlbydd/xxfb/qglb/sx_9787/202001/t20200113_850281.html", "《花开安塞再向前》", "A：部委官方"], "S19": ["S19", "央广网", "纪念抗战胜利70周年曲艺展演", "中央广播电视总台", "https://www.cnr.cn/zgzb/zgdwt156/zbzy156/20151011/t20151011_520111620.shtml", "《和平愿景春光好》", "A：中央媒体"], "S20": ["S20", "陕西省地方志办公室", "《陕西省志·文化艺术志》等地方志资料", "陕西地方志", "https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923610095453306.pdf", "《翻身记》《回乡记》等广播与创作记录", "A：地方志"], "S21": ["S21", "陕西省非遗数字博物馆", "横山陕北说书保护实践", "陕西省文化厅", "https://www.sxfycc.com/home/Index/universe_detail.html?id=463", "《刀枪记》《还魂记》《花柳记》《黑白分明》", "A：省级官方"], "S22": ["S22", "陕西省纪委监委", "千年非遗说廉洁", "秦风网", "https://www.qinfeng.gov.cn/info/5414/239247.htm", "当代廉洁题材作品", "A：政府网站"], "S23": ["S23", "边志亚相关访谈报道", "《花柳记》情节与人物介绍", "新浪文化", "https://ent.sina.com.cn/v/m/2011-11-22/17213487627.shtml", "李登云、元配妻子、一子一女及故事结构", "B：媒体采访"], "S24": ["S24", "陕北说书传统书目研究资料", "陕北说书传统书目初探", "相关研究转载", "https://www.sohu.com/a/1003846468_121124765", "《金镯玉环记》唱段人物、异名和录音存佚", "B：论文转载，需回溯原刊"], "S25": ["S25", "榆林市横山区纪委监委", "张俊功", "政府网站", "https://hengshan.qinfeng.gov.cn/info/1053/3429.htm", "张俊功会演的传统书目", "A：政府网站"], "S26": ["S26", "中国作家网", "韩起祥会员资料", "中国作家协会", "https://www.chinawriter.com.cn/n1/2016/0627/c404935-28488928.html", "韩起祥著有《刘巧团圆》《翻身记》等", "A：文联作协官方"], "S27": ["S27", "南京大学中国现代文学研究中心", "从旧说书到新文艺", "南京大学", "https://njucml.nju.edu.cn/5a/bd/c22623a350909/page.htm", "韩起祥及林山、程士荣、王宗元、高敏夫合作记录", "A：高校学术机构"], "S28": ["S28", "河北省文学艺术界联合会", "全国优秀曲艺作品网络展播", "河北省文联", "https://www.hbswl.org.cn/system/2022/09/26/030191885.shtml", "《看大桥》五位表演者", "A：文联官方"], "S29": ["S29", "中国甘肃网", "艺术家走进高校活动报道", "中国甘肃网", "https://gansu.gscn.com.cn/system/2019/05/08/012153037.shtml", "《山里回来年轻人》人物侯格蛋及熊竹英团队", "A：省级新闻网站"], "S30": ["S30", "靖边县人民政府相关网站", "陕北说书大赛决赛报道", "靖边新闻网", "https://www.jbxc.gov.cn/whly/qyly/1729027206107209729.html", "张小飞演出《乐三边》", "A：地方政府网站"], "S31": ["S31", "延安大学学报", "陕北说书的跨媒介演述实践", "高等教育出版社期刊平台", "https://cjournal.hep.com.cn/1673-1646/CN/1200838554570641411", "《黄风起兮》创作、熊竹英演唱与润色", "A：学术期刊"], "S32": ["S32", "人民日报社", "黄土地上唱来新时代里行", "人民网/中国城市报", "https://paper.people.com.cn/zgcsb/pad/content/202503/03/content_30059936.html", "熊竹英演唱《刮大风》《黄风起兮》", "A：中央媒体"]}];
const clips={"1": "./audio/04.mp3", "10": "./audio/05.mp3", "11": "./audio/06.mp3", "16": "./audio/07.mp3", "24": "./audio/08.mp3", "25": "./audio/09.mp3", "33": "./audio/10.mp3", "38": "./audio/11.mp3", "47": "./audio/12.mp3", "49": "./audio/13.mp3", "50": "./audio/14.mp3", "51": "./audio/15.mp3", "52": "./audio/16.mp3", "53": "./audio/17.mp3", "59": "./audio/18.mp3", "6": "./audio/19.mp3", "74": "./audio/20.mp3", "75": "./audio/21.mp3", "86": "./audio/22.mp3", "87": "./audio/23.mp3", "9": "./audio/24.mp3"};
tracks['大脚娘']=[clips[10],'大脚娘','留意说白与唱句交替时的节奏。'];
tracks['金镯玉环记']=[clips[59],'第一段','试着听出开篇的停顿和句尾的落音。'];
const extras={
 B01:[[74,'林冲雪夜上梁山'],[75,'罗成算命 · 张存娥、张小飞'],[87,'穆桂英大破相国寺 · 第一段'],[47,'呼延庆打雷 · 张俊功'],[11,'大闹庆陵城 · 第一段']],
 B02:[[6,'沉冤记 · 张俊功 · 第一段'],[9,'打樱桃 · 王二妮'],[16,'盗金财 · 第一段'],[33,'过大年 · 高三小'],[38,'和尚抢亲 · 高小青、陈玉印 · 上集']],
 B04:[[86,'毛泽东在延安']],B05:[[1,'爱陕北 · 王二妮']]
};
const bank={"a117": ["./audio/25.mp3", "陕北是个好地方"], "a122": ["./audio/26.mp3", "瓦罐罐-曹伯炎-甄三梅"], "a125": ["./audio/27.mp3", "王贵与李香香1"], "a126": ["./audio/28.mp3", "王贵与李香香2"], "a127": ["./audio/29.mp3", "王贵与李香香3"], "a128": ["./audio/30.mp3", "王贵与李香香4"], "a148": ["./audio/31.mp3", "杨公案1"], "a155": ["./audio/32.mp3", "杨宗保表功-张和平"], "a158": ["./audio/33.mp3", "增阳寿-1"], "a165": ["./audio/34.mp3", "张四姐下凡-上集-刘四"], "a166": ["./audio/35.mp3", "张四姐下凡-下集-刘四"], "a173": ["./audio/36.mp3", "珍珠汗衫记-张俊功"], "a22": ["./audio/37.mp3", "二兄弟分家-张俊功-高小青-陈玉印"], "a71": ["./audio/38.mp3", "两千元存款-上集-彭光胜"], "a91": ["./audio/39.mp3", "牛牛念书--高三小"], "a92": ["./audio/40.mp3", "劈山救母小段"], "a93": ["./audio/41.mp3", "破迷信"], "a96": ["./audio/42.mp3", "巧断双头案-1"], "v10": ["./previews/01.mp4", "二兄弟分家"], "v17": ["./previews/02.mp4", "和尚抢亲"], "v23": ["./previews/03.mp4", "金镯玉环记01"], "v24": ["./previews/04.mp4", "金镯玉环记02"], "v25": ["./previews/05.mp4", "金镯玉环记03"], "v35": ["./previews/06.mp4", "罗成算命"], "v36": ["./previews/07.mp4", "毛主席在延安-  高三小"], "v37": ["./previews/08.mp4", "美丽的陕北（珍藏版）"], "v39": ["./previews/09.mp4", "穆桂英大破相国寺"], "v40": ["./previews/10.mp4", "破迷信"], "v48": ["./previews/11.mp4", "石光银"], "v51": ["./previews/12.mp4", "王贵与李香香-全集 梅爱玲 李光利"], "v55": ["./previews/13.mp4", "小两口抬水高三小"], "v57": ["./previews/14.mp4", "增阳寿1"], "v59": ["./previews/15.mp4", "铡美案（稀有版）"], "v61": ["./previews/16.mp4", "张四姐下凡下集-刘四"], "v7": ["./previews/17.mp4", "村官罢免"]};
tracks['王贵与李香香']=[bank.a125[0],'第 1 段',''];
const films={'金镯玉环记':[23,24,25],'王贵与李香香':[51]};
const relatedFilms={B01:[59,35,39],B02:[10,17,55],B03:[61,57],B04:[36,40],B05:[37,48,7]};
const relatedSounds={B01:[155,96,148],B02:[173,22,122],B03:[92,165,166,158],B04:[93],B05:[117,91,71]};
bank.v1=["./previews/18.mp4","\u516b\u5934\u6848"];
bank.v11=["./previews/19.mp4","\u9ad8\u5929\u9e45\u591c\u9003\u592a\u5e08\u5e9c\uff08\u4e0a\u96c6\uff09"];
bank.v12=["./previews/20.mp4","\u9ad8\u5929\u9e45\u591c\u9003\u592a\u5e08\u5e9c(\u4e0b\u96c6)"];
bank.v13=["./previews/21.mp4","\u9ad8\u5929\u9e45\u591c\u9003\u592a\u5e08\u5e9c(\u4e2d\u96c6)"];
bank.v14=["./previews/22.mp4","\u6302\u5a46\u59e8"];
bank.v15=["./previews/23.mp4","\u8fd8\u624b\u8bb0\u4e0a \u9ad8\u4f1f"];
bank.v16=["./previews/24.mp4","\u8fd8\u624b\u8bb0\u4e0b \u9ad8\u4f1f"];
bank.v18=["./previews/25.mp4","\u548c\u5c1a\u62a2\u4eb2\u4e0b\u96c6"];
bank.v19=["./previews/26.mp4","\u547c\u5ef6\u9752\u6253\u96f7"];
bank.v2=["./previews/27.mp4","\u767d\u7389\u697c\u6302\u753b1"];
bank.v20=["./previews/28.mp4","\u6000\u62b1\u4e09\u5f26\u8d70\u56db\u65b9"];
bank.v21=["./previews/29.mp4","\u6fc0\u60c5\u5531\u54cd"];
bank.v22=["./previews/30.mp4","\u8d3e\u79c0\u82f1\u95f9\u4e66\u9986"];
bank.v26=["./previews/31.mp4","\u5feb\u5634-\u5f20\u4fca\u529f"];
bank.v27=["./previews/32.mp4","\u61d2\u5927\u5ac2-\u5f20\u4fca\u529f"];
bank.v28=["./previews/33.mp4","\u6d6a\u5b50\u56de\u5934"];
bank.v29=["./previews/34.mp4","\u674e\u95ef\u738b\u6587\u5316"];
bank.v3=["./previews/35.mp4","\u767d\u7389\u697c\u6302\u753b2"];
bank.v30=["./previews/36.mp4","\u674e\u6000\u7389\u6295\u4eb2"];
bank.v31=["./previews/37.mp4","\u674e\u6000\u73e0\u5927\u95f9\u5434\u5bb6\u5e84"];
bank.v32=["./previews/38.mp4","\u7f57\u6210\u8868\u529f\u597d"];
bank.v33=["./previews/39.mp4","\u7f57\u6210\u7b97\u5366"];
bank.v34=["./previews/40.mp4","\u7f57\u6210\u7b97\u5366\u563b\u563b"];
bank.v38=["./previews/41.mp4","\u7c73\u8102\u5a46\u59e8\u7ee5\u5fb7\u6c49-\u8fd9\u91cc\u6709\u4f60\u60f3\u5ff5\u7684\u4eba\u548c\u6545\u4e8b"];
bank.v4=["./previews/42.mp4","\u767d\u7389\u697c\u6302\u753b3"];
bank.v41=["./previews/43.mp4","\u4e03\u5973\u79c0\u9655\u897f-\u7ea2\u90fd\u5b50\u957f"];
bank.v42=["./previews/44.mp4","\u6e05\u5b98\u65ad"];
bank.v43=["./previews/45.mp4","\u4e09\u9006\u5b50"];
bank.v44=["./previews/46.mp4","\u5584\u5bfa\u4ead1\u5218\u56db\u8d3a\u56db"];
bank.v45=["./previews/47.mp4","\u5584\u5bfa\u4ead2\u5218\u56db\u8d3a\u56db"];
bank.v46=["./previews/48.mp4","\u5584\u5bfa\u4ead3\u5218\u56db\u8d3a\u56db"];
bank.v47=["./previews/49.mp4","\u5584\u5bfa\u4ead4-\u5218\u56db\u8d3a\u56db"];
bank.v49=["./previews/50.mp4","\u53cc\u559c\u4e34\u95e8"];
bank.v5=["./previews/51.mp4","\u66f9\u4f2f\u708e \u7504\u4e09\u6885 -\u4e11\u4e11\u61a8\u61a8"];
bank.v50=["./previews/52.mp4","\u738b\u4e8c\u75a4\u8bf4\u5a92"];
bank.v52=["./previews/53.mp4","\u738b\u4e09\u5356\u9a6c"];
bank.v53=["./previews/54.mp4","\u4e94\u725b\u5206\u5b50"];
bank.v54=["./previews/55.mp4","\u4e94\u5b50\u846c\u7236\u9ad8\u4f1f"];
bank.v56=["./previews/56.mp4","\u8840\u6e85\u8fe6\u5170\u5e99"];
bank.v58=["./previews/57.mp4","\u589e\u9633\u5bff2"];
bank.v6=["./previews/58.mp4","\u9648\u7389\u5370..\u5019\u4f2f\u519b"];
bank.v60=["./previews/59.mp4","\u5f20\u548c\u5e73\u5feb\u56342"];
bank.v62=["./previews/60.mp4","\u5f20\u5f66\u4f11\u59bb"];
bank.v63=["./previews/61.mp4","\u5f20\u5143\u6e05\u6740\u59bb\u7b2c\u4e8c\u8282"];
bank.v64=["./previews/62.mp4","\u5f20\u5143\u6e05\u6740\u59bb\u7b2c\u4e09\u8282"];
bank.v65=["./previews/63.mp4","\u4e08\u4eba\u6740\u5973\u5a7f1-\u5218\u56db"];
bank.v66=["./previews/64.mp4","\u4e08\u4eba\u6740\u5973\u5a7f2-\u5218\u56db"];
bank.v67=["./previews/65.mp4","\u4e08\u4eba\u6740\u5973\u5a7f3-\u5218\u56db"];
bank.v68=["./previews/66.mp4","\u771f\u5047\u8001\u6c49"];
bank.v69=["./previews/67.mp4","\u59ca\u59b9\u88c5\u65b0"];
bank.v70=["./previews/68.mp4","\u8d70\u8fdb\u9655\u5317\u519c\u6751\uff08\u7eaa\u5b9e\u7247\uff09"];
bank.v8=["./previews/69.mp4","\u72c4\u9a6c\u6f2b\u8c08"];
bank.v9=["./previews/70.mp4","\u675c\u51e4\u82f1\u591c\u52ab\u56da\u8f66"];
window.setupHall(bank);
function openStory(i){
 stopRecord();
 chosen=i;const r=rows[i],article=$('article');article.replaceChildren();
 function line(tag,txt){const node=document.createElement(tag);node.textContent=txt;article.append(node)}
 line('small',names[Number(r[3].slice(1,3))]+'　·　'+r[4]);line('h3','《'+r[1]+'》');const titleName=r[1], entry=catalog[titleName], card=cards[titleName];
 line('small','故事梗概');line('p',card?.[1]||r[5]||'待核');article.lastChild.className='synopsis';
 function field(name,value){
  const dl=document.createElement('dl'),dt=document.createElement('dt'),dd=document.createElement('dd');
  dl.className='meta';dt.textContent=name;dd.textContent=value||'待核';dl.append(dt,dd);article.append(dl);return dd;
 }
 const rec=tracks[r[1]],fmt=formats[r[1]];
 function listen(list,related,film=false){
  const box=document.createElement('section');box.className='record';
  const player=document.createElement(film?'video':'audio');if(film)player.playsInline=true;player.controls=true;player.preload='metadata';
  box.textContent=film?((related?'同类影像 · 其他作品':'本篇影像')+'　／　选段 45 秒'):(related?'同类赏听 · 其他作品':'本篇原声')+'　／　开篇 90 秒';
  function choose(i,play){
   player.pause();player.src=list[i][0];player.ariaLabel=list[i][1];
   if(play)player.play().catch(()=>{});
  }
  if(list.length>1){
   const menu=document.createElement('select');menu.ariaLabel=related?'选择同类作品':'选择分段';
   list.forEach((item,i)=>menu.add(new Option(item[1],i)));
   menu.onchange=()=>choose(menu.selectedIndex,true);box.append(menu);
  }else{const t=document.createElement('div');t.textContent=list[0][1];box.append(t)}
  player.onplay=()=>{dialog.querySelectorAll('audio,video').forEach(other=>{if(other!==player)other.pause()});if(on&&volume)volume.gain.setTargetAtTime(0,audio.currentTime,.05)};
  player.onpause=()=>{if(on&&volume&&![...dialog.querySelectorAll('audio,video')].some(x=>!x.paused))volume.gain.setTargetAtTime(.025,audio.currentTime,.18)};
  choose(0,false);box.append(player);if(!related&&!film)box.append(rec[2]);article.append(box)
 }
 if(rec){
  const list=[[rec[0],rec[1]]];
  if(titleName==='花柳记')for(let j=2;j<=6;j++)list.push([clips[47+j],'刘四 · 第'+j+'段']);
  if(titleName==='翻身记')for(let j=2;j<=3;j++)list.push([clips[22+j],'第'+j+'段']);
  if(titleName==='王贵与李香香')for(let j=2;j<=4;j++)list.push([bank['a'+(124+j)][0],'第 '+j+' 段']);
  listen(list,false);
 }
 if(films[titleName])listen(films[titleName].map(n=>bank['v'+n]),false,true);
 const missing='资料未载，待核';
 const valid=v=>v&&!/^(暂无可靠数据|待核|暂无)$/.test(v)?v:'';
 field('主要人物',valid(r[6])||valid(card?.[2])||missing);
 field('核心主题',card?.[3]||(entry?'题材标签 · '+r[4]:missing));
 const emotion=card?.[4]||r[8];
 field('情感变化',emotion?(emotion.includes('—')?emotion:'情感关键词 · '+emotion+'（变化顺序待核）'):missing);
 field('代表表演者',valid(r[7])||missing);
 field('作品载体',[r[2],fmt||'篇幅与载体待核'].join(' · '));
 const refs=field('资料来源',entry?' ':'《书目》· 书种概述（现代书举例）');
 const ids=new Set([entry?.[9],card?.[5]].filter(Boolean).flatMap(v=>v.split(';')));
 for(const id of ids){
  const src=sources[id];if(!src)continue;
  const a=document.createElement('a');a.href=src[4];a.target='_blank';a.rel='noopener noreferrer';
  a.textContent=id+'　'+src[1]+' · '+src[2]+' ↗';refs.append(a);
 }
 field('核验状态',entry?.[10]||'仅见题名，故事与演出版本待核');
 if(variants[titleName])line('small','另见题名《'+variants[titleName]+'》，是否同一版本待核。');
 const group=r[3].slice(0,3);
 const moreAudio=(extras[group]||[]).map(([id,name])=>[clips[id],name]).concat((relatedSounds[group]||[]).map(n=>bank['a'+n]));
 if(moreAudio.length)listen(moreAudio,true);
 if(relatedFilms[group])listen(relatedFilms[group].map(n=>bank['v'+n]),true,true);
 const links=document.createElement('div');links.className='related';links.append('同类选读');
 const others=rows.map((v,j)=>j).filter(j=>j!==i).sort((a,b)=>Number(!!tracks[rows[b][1]])-Number(!!tracks[rows[a][1]])||Math.abs(i-a)-Math.abs(i-b));
 for(const j of others.slice(0,2))button(links,rows[j][1],()=>openStory(j));
 article.append(links);
 if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden'}
 dialog.scrollTop=0;
}
dialog.onclose=()=>{if(dialog.open)return;stopRecord();document.body.style.overflow=''};
$('#close').onclick=()=>dialog.close();
$('#more').onclick=()=>{openStory((chosen+1)%rows.length)};
function title(text){return [...text].map((v,i)=>'<i style="--i:'+i+'">'+v+'</i>').join('')}

const captions=['五类题材，五十部作品，另补录八个题名。向下滚动切换题材，点开档案读故事。','从宫廷传说到公案侠义，听书匠讲英雄，也讲人心。','一只鞋、一枚金镯，牵出婚恋与家事。','从仙界到人间，听一段离奇的相逢。','从婚姻自主到参加选举，听普通人讲自己的选择。','风沙、大桥与故乡的新貌，都走进了说书人的唱词。','另收八个现代书题名，具体情节尚待核对。'];

const baseCount=data.length;
['王贵与李香香','李双双','送金匾','三相亲','半碗饸','牛老汉让贤','延安老汉进北京','审录'].forEach((name,i)=>{
 data.push([String(baseCount+i+1),name,'现代书','B06 现代书补录','现代书',name==='半碗饸'?'原文题名为《半碗饸 》，末字待核。':'见于现代书举例，具体情节待核。','','','']);
});
const variants={'雕翎扇':'雕羚扇','刘巧团圆':'刘巧儿团圆'};
let expanded=false;
function show(n){
 stage=n;
 const key=n+1;
 rows=data.filter(r=>r[3].startsWith('B0'+key));
 [...$('nav').children].forEach((b,i)=>{b.classList.toggle('active',i===n);b.textContent='0'+(i+1);b.ariaLabel=names[i+1]});
 $('#prev').hidden=!n;
 $('#next').textContent=n===5?'进入长廊 →':'下一类 ↓';
 $('#status').textContent='世事成声　／　题材档案';
 scene.innerHTML='<div class="copy"><div class="count">0'+key+'　·　'+rows.length+' 部　／　'+(n===5?'补录':'样本占比 '+rows.length*2+'%')+'</div><h2 style="--letters:'+names[key].length+'">'+title(names[key])+'</h2><p>'+captions[key]+'</p></div><div class="folder"><div class="back"></div></div>';
 const folder=$('.folder');

 const intro=scene.querySelector('.copy p');
 let drag=null,phase=0,frame=0,block=false;
 function resetInfo(){intro.classList.remove('preview')}
 function rotateCards(t){
  phase=t;
  folder.querySelectorAll('.paper').forEach((el,i)=>{
   const a=(i-1+t)*Math.PI*2/3;
   el.style.setProperty('--i',Math.sin(a)*2/Math.sqrt(3));
   el.style.setProperty('--edge',(1-Math.cos(a))*2/3);
   el.style.zIndex=folder.classList.contains('spinning')?Math.round(1+Math.cos(a)):'';
  });
 }
 function settle(target){
  const start=performance.now(),from=phase;
  function step(now){
   const t=reduced?1:Math.min(1,(now-start)/420);
   if(t===1)folder.classList.remove('spinning');
   rotateCards(from+(target-from)*(1-(1-t)**3));
   if(t<1)frame=requestAnimationFrame(step);
   else if(Math.abs(target)>=3&&folder.isConnected&&expanded&&!dialog.open){
    if(n===5&&target<0){rotateCards(0);enterPassage();return}
    const dest=(n-Math.sign(target)+6)%6;
    scrollTo({top:dest/5*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'});
    travel=dest;show(dest);
   }
  }
  frame=requestAnimationFrame(step);
 }
 folder.addEventListener('click',e=>{if(block&&e.target.closest('.paper')){e.stopPropagation();e.preventDefault()}},true);
 folder.onpointerdown=e=>{
  if(!expanded||!e.target.closest('.paper')||e.button!==0||drag)return;
  block=false;
  drag={x:e.clientX,id:e.pointerId};
 };
 folder.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x;
  if(!block){
   if(Math.abs(dx)<6)return;
   cancelAnimationFrame(frame);drag.from=phase;block=true;
   folder.setPointerCapture(e.pointerId);folder.classList.add('spinning');resetInfo();
  }
  rotateCards(drag.from+dx/(folder.clientWidth*.33));
 };
 function release(e){
  if(!drag||drag.id!==e.pointerId)return;
  drag=null;
  if(block){settle(Math.max(-3,Math.min(3,Math.round(phase))));setTimeout(()=>block=false,0)}
 }
 folder.onpointerup=folder.onpointercancel=folder.onlostpointercapture=release;
 folder.onpointerleave=()=>{if(!block)drag=null};
 for(let i=0;i<3;i++){
  const paper=document.createElement('div');
  paper.className='paper';
  paper.style.setProperty('--i',i-1);
  paper.style.setProperty('--edge',Math.abs(i-1));
  const begin=Math.ceil(i*rows.length/3),end=Math.ceil((i+1)*rows.length/3);
  paper.innerHTML='<small>档案　'+['壹','贰','叁'][i]+'</small>';
  for(let j=begin;j<end;j++){
   const b=button(paper,rows[j][1],()=>{resetInfo();openStory(j)});
   if(films[rows[j][1]])b.classList.add("film");if(tracks[rows[j][1]])b.classList.add("listen");
   const name=rows[j][1],category=rows[j][3].slice(0,3);
   const kind=(a,v)=>a&&v?'影音':a?'音频':v?'视频':'';
   const own=kind(tracks[name],films[name]?.length);
   const related=kind(extras[category]?.length||relatedSounds[category]?.length,relatedFilms[category]?.length);
   const label=[own&&'本篇'+own,related&&'同类'+related].filter(Boolean).join(' · ');
   if(label){b.dataset.media=label;b.setAttribute('aria-label',name+'，'+label)}

   b.onpointerenter=b.onfocus=()=>{
    if(block||!expanded)return;
    intro.dataset.info='《'+rows[j][1]+'》　'+(n===5?'':rows[j][4]+' · ')+rows[j][5];
    intro.classList.add('preview');
   };
   b.onpointerleave=b.onblur=resetInfo;
  }
  paper.onpointermove=e=>{
   if(block||!expanded||e.pointerType==='touch'||reduced)return;
   const r=paper.getBoundingClientRect();
   paper.style.setProperty('--x',(e.clientX-r.left-r.width/2)*.08+'px');
   paper.style.setProperty('--y',(e.clientY-r.top-r.height/2)*.08+'px');
  };
  paper.onpointerleave=()=>{paper.style.removeProperty('--x');paper.style.removeProperty('--y')};
  folder.append(paper);
 }
 const cover=button(folder,'',()=>{expanded=!expanded;sync()});
 cover.className='cover';
 function sync(){
  folder.classList.toggle('open',expanded);
  for(const paper of folder.querySelectorAll('.paper'))paper.inert=!expanded;
  cover.setAttribute('aria-expanded',expanded);
  cover.innerHTML='<span>陕北说书　／　0'+key+'</span><strong>'+names[key]+'</strong><span>'+(expanded?'收起档案　↓':'展开 '+rows.length+' 部作品　↑')+'</span>';
 }
 sync();
}
addEventListener('keydown',e=>{
 if(!document.getElementById("hall").hidden||dialog.open||e.altKey)return;
 if(e.key==='Escape'&&expanded){$('.cover').click();return}
 if(stage===5&&['ArrowDown','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();if(!e.repeat)enterPassage();return}
 if(['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();jump(Math.max(0,Math.min(5,stage+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1))))}
});
$('#sound').onclick=async()=>{
 if(!audio){
 audio=new AudioContext();volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination);
 for(const f of [110,110.35,164.81]){const o=audio.createOscillator();o.frequency.value=f;o.connect(volume);o.start()}
 }
 await audio.resume();on=!on;volume.gain.setTargetAtTime(on?.025:0,audio.currentTime,.25);
 $('#sound').textContent=on?'声音开':'声音关';
};
addEventListener('pointermove',e=>mouse=[2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight]);
addEventListener('pointerdown',()=>{pulse=performance.now()/1000;
 if(on){const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=660;o.frequency.exponentialRampToValueAtTime(220,t+.25);g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.0001,t+.6);o.connect(g).connect(audio.destination);o.start();o.stop(t+.65)}
});
const gl=canvas.getContext('webgl',{alpha:false,antialias:false});
let render=()=>{};
if(gl){
 const program=gl.createProgram();
 function shader(type,source){
 const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s);
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 seed;
 uniform float time,depth,ratio,dpr,burst;
 uniform vec2 mouse;
 varying vec4 tint;
 void main(){
 float z=mod(seed.y*45.-depth,45.)+1.5;
 float x=(seed.x-.5)*56.;
 float k=seed.z;
 float w=z+depth;
 float h=sin(x*.46+w*.31+time*.28)*.72+sin(x*.94-w*.21+time*.22)*.39+sin(x*1.7+w*.51)*.18;
 float ridge=smoothstep(1.,11.,abs(x+sin(w*.26)*3.));
 float y=-3.9+ridge*2.5+h*(.42+ridge);
 if(k<.23)y=5.6-ridge*3.2-h;
 if(k>.965)y+=sin(k*88251.)*9.;
 vec2 p=vec2(x/ratio,y)*1.85/z;
 vec2 delta=p-mouse;
 float field=exp(-dot(delta,delta)*12.);
 p+=delta*field*.54+delta*burst*exp(-dot(delta,delta)*3.);
 gl_Position=vec4(p,0.,1.);
 gl_PointSize=clamp((1.4+pow(k,6.)*4.)*dpr*6./z,.9,8.);
 float power=(.36+.64*pow(k,4.))*(.77+.23*sin(time*2.+k*820.));
 power*=smoothstep(.075,.58,length(p*vec2(.78,1.)))*(1.-smoothstep(18.,46.,z));
 tint=vec4(mix(vec3(1.,.23,.035),vec3(1.,.73,.34),pow(k,4.)),power*(.88+field));
 }`);
 shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec4 tint;
 void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.05,.5,d)));}`);
 gl.linkProgram(program);gl.useProgram(program);
 const count=innerWidth<700?115000:330000;
 const points=new Float32Array(count*3);
 for(let i=0;i<points.length;i++)points[i]=Math.random();
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,points,gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(program,'seed');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.clearColor(.043,.027,.02,1);
 const u=Object.fromEntries(['time','depth','ratio','dpr','burst','mouse'].map(k=>[k,gl.getUniformLocation(program,k)]));
 function resize(){
 const d=Math.min(devicePixelRatio,1.7);canvas.width=innerWidth*d;canvas.height=innerHeight*d;
 gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(u.ratio,innerWidth/innerHeight);gl.uniform1f(u.dpr,d)
 }
 resize();addEventListener('resize',resize);
 render=t=>{
 gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(u.time,reduced?0:t);
 gl.uniform1f(u.depth,travel*19);gl.uniform2f(u.mouse,...mouse);gl.uniform1f(u.burst,reduced?0:Math.exp(-5*(t-pulse)));
 gl.drawArrays(gl.POINTS,0,count);
 };
}else document.body.style.background='radial-gradient(ellipse at center,#100806 30%,#622507) fixed';
function frame(ms){
 const target=scrollY*5/Math.max(1,document.documentElement.scrollHeight-innerHeight);
 travel+=(target-travel)*(reduced?1:.115);
 const n=Math.max(0,Math.min(5,Math.round(travel)));
 if(n!==stage&&!dialog.open)show(n);
 const gap=Math.min(.5,Math.abs(travel-stage));
 scene.style.opacity=reduced||gap<.05?1:Math.max(.16,1-gap**3*7);
 scene.style.transform=reduced||gap<.015?'none':'scale('+Math.exp((travel-stage)*.39)+')';
 render(ms/1000);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
