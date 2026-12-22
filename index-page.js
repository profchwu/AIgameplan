{
document.addEventListener('click',e=>{if(e.target.closest('[data-reload-page]'))setTimeout(()=>location.reload(),60)});
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let state={f:{},c:{},sv:[]};
try{const raw=localStorage.getItem('aiEduGame2');if(raw)state=Object.assign(state,JSON.parse(raw));}catch(e){}
const save=()=>{try{localStorage.setItem('aiEduGame2',JSON.stringify(state));$('#saveNote').textContent='草稿已存於本機，請勿填入敏感資料';}catch(e){$('#saveNote').textContent='此瀏覽器無法儲存，請用「複製完整規劃」保留內容';}};
const v=(k,ph)=>{const x=(state.f[k]||'').trim();return x?x:'⟦'+ph+'⟧';};

const GAMES=[["問答","選擇題問答闖關","記憶、理解",1],["問答","搶答／益智節目式","記憶、複習",1],["問答","是非快答／限時挑戰","快速辨識、澄清迷思",1],["問答","填空／克漏字","關鍵詞、語法",1],["問答","賓果問答","全班複習",1],["問答","轉盤／抽卡問答","隨機複習、口說",1],["配對","翻牌配對（記憶卡）","圖文、詞義對應",1],["配對","連連看","概念對應",1],["配對","拖曳配對","名詞與定義",2],["分類排序","拖曳分類","歸類、比較異同",2],["分類排序","排序／時間軸","步驟、時序、流程",2],["分類排序","拼圖","整體與部分、地理",2],["分類排序","圖片標示（地圖、人體、構造）","位置辨認、名稱",2],["文字","填字遊戲 Crossword","詞彙、定義",2],["文字","找字遊戲 Word Search","拼字辨認",1],["文字","猜字（Wordle 式、吊人）","拼字、字形",2],["文字","字母／部件重組","拼字、中文部件",2],["文字","打字遊戲","詞彙、打字熟練",2],["反應動作","接物／打地鼠答題","快速辨識",2],["反應動作","射擊答題（太空射擊、射氣球）","辨識、計算",2],["反應動作","跑酷／躲避答題","熟練度",3],["反應動作","貪食蛇／打磚塊答題","快速辨識",2],["反應動作","節奏音樂遊戲","語音、節奏、口訣",3],["反應動作","競速賽車答題","計算、熟練度",3],["桌遊棋盤","大富翁／飛行棋答題","綜合複習、金錢概念",2],["桌遊棋盤","卡牌對戰","屬性比較、策略",3],["桌遊棋盤","塔防答題","策略、熟練度",3],["解謎","密室逃脫","推理、綜合應用",3],["解謎","邏輯推理／數獨類","邏輯、數感",2],["解謎","路徑規劃／程式積木闖關","運算思維、方位",3],["解謎","物理解謎","力與運動、簡單機械",3],["解謎","找不同／隱藏物品","觀察力",2],["敘事","互動小說／分支選擇","情境判斷、品德、閱讀",2],["敘事","視覺小說（對話加選項）","歷史情境、語言運用",2],["敘事","角色扮演 RPG（打怪答題、升級）","長期複習、動機",3],["敘事","偵探推理（蒐集線索）","證據推理、科學探究",3],["模擬","經營模擬（商店、農場、餐廳）","計算、決策、理財",3],["模擬","科學實驗模擬（調參數）","變因、因果關係",3],["模擬","生態／城市建造","系統思考、永續",3],["模擬","情境決策（防災、交通、網路素養）","判斷與應變",2],["模擬","沙盒創作","創造、設計思考",3],["探索","地圖探索／尋寶","地理、方位、文化",2],["探索","虛擬導覽／場景點選","博物館、校園、古蹟",2],["探索","QR Code／AR 實境闖關","戶外教學、合作",3],["動作冒險","2D 橫向平台跳躍（瑪利歐式）","闖關複習、反應",3],["動作冒險","動作冒險解謎（薩爾達式）","探索、綜合應用",3],["動作冒險","銀河惡魔城式探索（解鎖能力開新區域）","知識累積、遷移",3],["動作冒險","潛行遊戲","觀察、計畫、推理",3],["動作冒險","格鬥對戰答題","快速提取、複習",3],["角色扮演","回合制 RPG（勇者鬥惡龍式）","長期複習、策略",3],["角色扮演","動作 RPG（ARPG）","熟練度、動機",3],["角色扮演","開放世界 RPG","自主探索、跨單元整合",3],["角色扮演","Roguelike 地城探索（每次隨機）","反覆練習、策略",3],["角色扮演","戰棋 SRPG","策略、數學運算",3],["角色扮演","文字冒險 RPG","閱讀理解、寫作",2],["角色扮演","班級 MMO（全班共用世界、任務板）","長期班經、合作",3],["射擊","第一人稱射擊 FPS（射向正確答案）","快速辨識",3],["射擊","第三人稱射擊 TPS","快速辨識、空間",3],["射擊","彈幕／縱向捲軸射擊","專注、反應",3],["射擊","打靶／射箭／投籃答題","計算、估測",2],["射擊","彈弓物理彈射（憤怒鳥式）","拋物線、力與運動",3],["3D 世界","3D 島嶼探索與經營（動物森友會式）","生態、經濟、長期任務",3],["3D 世界","3D 開放世界尋寶","地理、歷史、跨領域",3],["3D 世界","3D 迷宮","方位、空間、程式",3],["3D 世界","3D 密室逃脫","推理、綜合應用",3],["3D 世界","3D 虛擬博物館／校園導覽","文化、歷史、自然",3],["3D 世界","3D 太空／海底探索","天文、海洋生物",3],["3D 世界","體素沙盒建造（Minecraft 式）","幾何、建築、創造",3],["3D 世界","走路模擬器（敘事探索）","閱讀、情意、歷史",3],["3D 世界","VR／360° 沉浸體驗","臨場感、職涯、實地考察",3],["策略","即時戰略 RTS","資源分配、決策",3],["策略","回合制文明策略／4X 帝國","歷史、地理、經濟",3],["策略","大亨經營（Tycoon）","理財、供需、計算",3],["策略","三消益智（Match-3）答題","辨識、複習",2],["運動競速","運動遊戲（足球、籃球、桌球答題）","複習、體育規則",2],["運動競速","體感／鏡頭動作遊戲","健康、動作技能",3],["生存創造","荒島求生建造","資源、科學、問題解決",3],["生存創造","烹飪協作（Overcooked 式）","流程、分工、營養",3],["生存創造","換裝／室內設計","美感、配色、語文詞彙",2],["生存創造","釣魚採集圖鑑收集","生物分類、觀察",2],["派對社交","派對小遊戲合集","全班複習、破冰",3],["派對社交","大逃殺淘汰問答","複習、動機",3],["派對社交","社交推理（狼人殺式）","論證、表達、推理",2],["休閒","無盡跑酷（Subway 式）","熟練度",3],["休閒","寵物對戰收集（神奇寶貝式）","分類、屬性比較",3],["多人","全班即時競賽（排行榜）","複習、動機",3],["多人","小組合作任務","溝通合作、問題解決",3],["其他","放置／點擊累積型","持續練習、成長感",2],["其他","養成遊戲（寵物、植物）","生命教育、習慣",2],["AI 驅動","AI NPC 對話","口語、提問、思辨",3],["AI 驅動","AI 自適應出題","差異化教學",3],["AI 驅動","AI 評分回饋（簡答、作文）","表達、高層次思考",3],["模擬","島嶼建造擺放計分（Islanders 式）","空間推理、計算、規劃",2],["3D 世界","療癒島嶼生活（種田、釣魚、蓋家園）","生態、經濟、長期任務",3],["多人","多人共建島嶼（Roblox Build Island 式）","合作、專題、創造",3]];
const STYLES=[["像素復古","8-bit 像素","8-bit pixel art, retro game","全年齡、程式教育"],["像素復古","16-bit 像素","16-bit pixel art, detailed sprites","冒險、RPG"],["像素復古","復古街機／80 年代","retro arcade, synthwave, 80s","國高中、反應類"],["平面插畫","扁平向量","flat vector illustration, clean shapes","全年齡、最易一致"],["平面插畫","極簡主義","minimalist, simple geometric","數學、邏輯"],["平面插畫","孟菲斯風","Memphis style, bold patterns","國高中、設計"],["平面插畫","線稿／單色","line art, monochrome","科學圖解"],["卡通動漫","Q 版／大頭","chibi, cute, big head","國小"],["卡通動漫","可愛粉彩","kawaii, pastel colors","國小低中年級"],["卡通動漫","日系動漫","anime style, cel shading","國中、劇情"],["卡通動漫","美式卡通","western cartoon, bold outlines","國小、搞笑"],["卡通動漫","漫畫網點","comic book, halftone dots","敘事、語文"],["手繪繪本","繪本風","children's picture book illustration","幼兒、低年級"],["手繪繪本","水彩","watercolor, soft edges","自然、生命教育"],["手繪繪本","蠟筆／兒童畫","crayon drawing, childlike","幼兒、國小"],["手繪繪本","色鉛筆／素描","colored pencil sketch","自然觀察"],["手繪繪本","塗鴉手帳","doodle, hand-drawn notebook","國中、筆記複習"],["手繪繪本","黑板粉筆","chalkboard, chalk drawing","數學、教室情境"],["手作材質","剪紙／紙雕","paper cut-out, layered paper craft","節慶、文化"],["手作材質","黏土／定格動畫","claymation, plasticine","國小、生活"],["手作材質","毛氈／織品","felt craft, knitted texture","幼兒、療癒"],["手作材質","木頭積木／玩具","wooden toy, toy blocks","幼兒、數學"],["3D 立體","3D 卡通渲染","3D cartoon render, soft lighting","全年齡"],["3D 立體","等角／2.5D","isometric, 2.5D","建造、經營"],["3D 立體","低多邊形","low poly","地理、探索"],["3D 立體","黏土感 3D／軟萌","3D clay style, cute 3D icons","國小、介面圖示"],["寫實","寫實插畫","realistic illustration","國高中、歷史、科學"],["寫實","科學圖鑑","scientific illustration, botanical","生物、自然"],["主題世界","科幻太空","sci-fi, space, futuristic","天文、物理"],["主題世界","賽博龐克／霓虹","cyberpunk, neon glow","國高中、資訊"],["主題世界","蒸汽龐克","steampunk, brass gears","機械、工業革命"],["主題世界","奇幻魔法","fantasy, magical, medieval","冒險、語文 RPG"],["主題世界","復古地圖／羊皮紙","vintage map, parchment","歷史、地理尋寶"],["主題世界","療癒田園","cozy, cottagecore","養成、經營"],["文化在地","中國風水墨","Chinese ink wash painting","國文、古詩詞"],["文化在地","台式復古（花磚、廟宇）","Taiwanese retro, majolica tiles, temple art","鄉土、台灣史"],["文化在地","原住民族圖騰","indigenous geometric patterns","多元文化（請族人審閱）"],["文化在地","浮世繪","ukiyo-e, Japanese woodblock","世界文化"],["介面風格","玻璃擬態","glassmorphism UI","選單、按鈕"],["介面風格","新擬物","neumorphism UI","簡約介面"],["介面風格","暗黑霓虹","dark mode, neon accents","競賽、科技感"],["介面風格","便利貼／白板","sticky notes, whiteboard","討論、分類"],["其他","剪影","silhouette, high contrast","解謎、氛圍"],["其他","拼貼／混合媒材","collage, mixed media","社會、媒體素養"],["遊戲風格","JRPG 像素（日式角色扮演）","JRPG pixel art, top-down, 16-bit sprites, dialogue box","冒險 RPG、長期任務"],["遊戲風格","西方奇幻 RPG（寫實）","western fantasy RPG, realistic, dramatic lighting, armor and swords","國高中、歷史、策略"],["遊戲風格","像素 RPG 地圖（俯視）","top-down pixel RPG map, tiles, overworld","探索、地理"],["遊戲風格","卡牌遊戲／TCG","trading card game, ornate card frames, holographic","比較、屬性、蒐集"],["遊戲風格","桌遊棋盤","board game, tabletop, wooden pieces, dice","多人、複習"],["遊戲風格","機械藍圖","blueprint, technical drawing, white lines on blue","物理、機械、工程"],
["國家／地區風","中式武俠","wuxia, Chinese martial arts, ink brush, misty mountains, swordsman","國文、歷史、RPG"],["國家／地區風","日式和風","Japanese traditional, sakura, torii, washi paper, minimal","日文、世界文化"],["國家／地區風","美式漫畫英雄","American comic book hero, bold ink, halftone, dynamic pose","國高中、英文、敘事"],["國家／地區風","歐美卡通（粗線條）","western cartoon, thick black outlines, flat bright colors, exaggerated","國小、搞笑"],["國家／地區風","好萊塢 3D 動畫","3D animated movie style, big expressive eyes, soft subsurface lighting","全年齡、故事"],["國家／地區風","日系手繪動畫","hand-painted anime background, lush green, fluffy clouds, nostalgic","自然、生命教育"],["國家／地區風","歐式童話","European fairy tale, storybook village, pastel, whimsical","幼兒、語文"],["國家／地區風","韓系清新","Korean webtoon style, clean lines, soft pastel, minimal","國高中、韓文"],["國家／地區風","北歐極簡","Scandinavian minimal, muted tones, simple shapes, hygge","設計、邏輯"],["國家／地區風","拉丁節慶","Mexican folk art, Día de Muertos, papel picado, vibrant","世界文化、節慶"],["國家／地區風","非洲圖紋","African geometric textile patterns, earthy bold colors","多元文化、數學圖形"],["國家／地區風","印度／波斯花紋","Indian Persian ornamental pattern, paisley, jewel tones","世界文化、對稱"],["國家／地區風","古埃及","ancient Egypt, hieroglyphs, pyramids, gold and lapis","世界史"],["國家／地區風","希臘羅馬","ancient Greek Roman, marble columns, classical","世界史、幾何"]];
const STORE=[["none","不儲存，截圖繳交","課堂練習 ★"],["form","Google 表單（結束後跳轉）","不寫程式 ★"],["gas","Google 試算表 + Apps Script","自動回傳分數 ★★"],["db","Firebase／Supabase","排行榜、即時 ★★★"]];
const PLAT=[["Netlify Drop","拖資料夾上傳，最快 ★",['✓','✗','△','△','✗','✗','只放靜態檔案；改用 Git 部署才能加 Netlify Functions（Node）']],
 ["GitHub Pages","免費穩定、有版本紀錄 ★★",['✓','✗','△','△','✗','✗','純靜態；本網站與範例遊戲就是放這裡']],
 ["Google Sites","嵌入網址當課程入口 ★",['△','✗','✗','✗','✗','✗','不能直接放程式，用「嵌入」放其他平台的遊戲網址']],
 ["ChatGPT Sites","用 ChatGPT 對話直接做網站並發布 ★",['✓','—','—','—','△','△','由 ChatGPT 產生程式並代管；可做表單、登入與輕量 App；需付費方案，公開測試中']],
 ["Vercel／Cloudflare Pages","連 GitHub 自動部署 ★★★",['✓','✓','△','✗','✓','△','可寫無伺服器函式（serverless）藏 AI 金鑰；Python 支援視平台而定']],
 ["Hugging Face Spaces","AI 示範常用，免費方案 ★★★",['✓','△','✓','△','✓','△','Python（Gradio／Streamlit）最方便；R Shiny 要用 Docker；可設 Secrets 放金鑰']],
 ["Replit／Render","可跑完整後端 ★★★",['✓','✓','✓','✓','✓','✓','能執行 Node、Python、R 等後端與資料庫；免費方案會休眠或有限制']],
 ["itch.io","遊戲平台，可設密碼 ★★",['✓','✗','△','△','✗','✗','上傳 HTML5 遊戲 zip；純前端']],
 ["AI 工具分享連結","Claude／Gemini 分享 ★",['✓','✗','✗','✗','△','✗','在瀏覽器執行的單頁；部分工具可在作品內呼叫自家 AI，依各工具規定']]];
const PLATCOLS=['靜態網頁（HTML/JS）','Node 後端','Python','R','呼叫 AI API（藏金鑰）','資料儲存'];

const L5=['1 非常不同意 Strongly disagree','2 不同意 Disagree','3 普通 Neutral','4 同意 Agree','5 非常同意 Strongly agree'];
const CATS=[['ui','介面 UI/UX','#137a7f'],['cog','認知','#3b5bdb'],['aff','情意','#d6336c'],['skill','技能','#e8590c'],['game','遊戲體驗','#7048e8'],['tam','科技接受','#2b8a3e']];
const INST=[
{id:'nielsen',cat:'ui',name:'操作檢核自編題（啟發式評估 · Nielsen 十大原則）',purpose:'由專家逐條檢核介面可用性問題',who:'3–5 位專家',when:'開發中、上線前',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Nielsen, J., & Molich, R. (1990). Heuristic evaluation of user interfaces. In Proceedings of the SIGCHI Conference on Human Factors in Computing Systems (pp. 249–256). ACM. https://doi.org/10.1145/97243.97281','Nielsen, J. (1994). Enhancing the explanatory power of usability heuristics. In Proceedings of the SIGCHI Conference on Human Factors in Computing Systems (pp. 152–158). ACM. https://doi.org/10.1145/191666.191729'],
 recent:['Quiñones, D., & Rusu, C. (2017). How to develop usability heuristics: A systematic literature review. Computer Standards & Interfaces, 53, 89–122. https://doi.org/10.1016/j.csi.2017.03.009'],
 items:[["提示位置", "第一次操作時，我知道去哪裡查看本關任務。", "I could find the mission when I started."], ["修正操作", "選錯後，我能找到重新作答的位置。", "I could find how to retry after a mistake."]]},
{id:'cvi',cat:'ui',name:'內容檢核自編題（內容效度專家檢核 · CVI）',purpose:'學科專家判斷內容正確與目標對應',who:'3–5 位學科教師',when:'上線前',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Lynn, M. R. (1986). Determination and quantification of content validity. Nursing Research, 35(6), 382–385.'],
 recent:['Polit, D. F., & Beck, C. T. (2006). The content validity index: Are you sure you know what\'s being reported? Critique and recommendations. Research in Nursing & Health, 29(5), 489–497. https://doi.org/10.1002/nur.20147','Polit, D. F., Beck, C. T., & Owen, S. V. (2007). Is the CVI an acceptable indicator of content validity? Appraisal and recommendations. Research in Nursing & Health, 30(4), 459–467. https://doi.org/10.1002/nur.20199'],
 items:[["目標證據", "學生必須使用本課概念才能完成最後一題。", "The last task requires the concept taught in class."], ["解說依據", "每個選項的回饋都能用教材中的例子核對。", "I can verify the feedback for each option against a lesson example."]]},
{id:'sus',cat:'ui',name:'操作經驗自編題（SUS 概念參照）',purpose:'學生或教師對介面好不好用的整體感受',who:'學生／教師',when:'後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), Usability evaluation in industry (pp. 189–194). Taylor & Francis.'],
 recent:['Lewis, J. R. (2018). The System Usability Scale: Past, present, and future. International Journal of Human–Computer Interaction, 34(7), 577–590. https://doi.org/10.1080/10447318.2018.1455307'],
 items:[["首次操作", "我能自己完成第一回合，不需要旁人代按。", "I finished the first round without someone clicking for me."], ["中斷復原", "暫停後，我知道要從哪一步繼續。", "After a pause I knew which step to resume."]]},
{id:'cl',cat:'cog',name:'解題負擔自編題（認知負荷量表）',purpose:'內容難度、介面干擾與投入理解的程度',who:'學生',when:'後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Leppink, J., Paas, F., Van der Vleuten, C. P. M., Van Gog, T., & Van Merriënboer, J. J. G. (2013). Development of an instrument for measuring different types of cognitive load. Behavior Research Methods, 45(4), 1058–1072. https://doi.org/10.3758/s13428-013-0334-1','Paas, F. G. W. C. (1992). Training strategies for attaining transfer of problem-solving skill in statistics: A cognitive-load approach. Journal of Educational Psychology, 84(4), 429–434. https://doi.org/10.1037/0022-0663.84.4.429'],
 recent:['Klepsch, M., Schmitz, F., & Seufert, T. (2017). Development and validation of two instruments measuring intrinsic, extraneous, and germane cognitive load. Frontiers in Psychology, 8, Article 1997. https://doi.org/10.3389/fpsyg.2017.01997'],
 items:[["閱讀負擔", "我需要來回看好幾個位置才找得到解題資料。", "I had to look in several places to gather the clues."], ["步驟負擔", "輪到我選答案時，我還得記住前幾個畫面的數字。", "While choosing an answer I had to remember numbers from earlier screens."]]},
{id:'bloom',cat:'cog',name:'理解與遷移自編題（認知目標自評 · Bloom 修訂版）',purpose:'學生自覺在記憶、理解、應用等層次的掌握',who:'學生',when:'前測＋後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Bloom, B. S. (Ed.). (1956). Taxonomy of educational objectives: The classification of educational goals. Handbook I: Cognitive domain. David McKay.'],
 recent:['Krathwohl, D. R. (2002). A revision of Bloom\'s taxonomy: An overview. Theory Into Practice, 41(4), 212–218. https://doi.org/10.1207/s15430421tip4104_2'],
 items:[["解釋", "我能向同學說明剛才為何選這個答案。", "I can explain my choice to a classmate."], ["遷移", "換成教室以外的情境，我也能用今天的方法解題。", "I can use this method outside the classroom."]]},
{id:'arcs',cat:'aff',name:'任務動機自編題（學習動機 · ARCS／IMMS）',purpose:'注意、關聯、信心、滿足四個動機面向',who:'學生',when:'前測＋後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Keller, J. M. (1987). Development and use of the ARCS model of instructional design. Journal of Instructional Development, 10(3), 2–10. https://doi.org/10.1007/BF02905780','Keller, J. M. (2010). Motivational design for learning and performance: The ARCS model approach. Springer. https://doi.org/10.1007/978-1-4419-1250-3'],
 recent:['Loorbach, N., Peters, O., Karreman, J., & Steehouder, M. (2015). Validation of the Instructional Materials Motivation Survey (IMMS) in a self-directed instructional setting aimed at working with technology. British Journal of Educational Technology, 46(1), 204–218. https://doi.org/10.1111/bjet.12138','Wang, S., Christensen, C., Xu, Y., Cui, W., Tong, R., & Shear, L. (2020). Measuring Chinese middle school students\' motivation using the Reduced Instructional Materials Motivation Survey (RIMMS): A validation study in the adaptive learning setting. Frontiers in Psychology, 11, Article 1803. https://doi.org/10.3389/fpsyg.2020.01803'],
 items:[["好奇", "第一個任務讓我想知道下一關會發生什麼事。", "The first mission made me curious about the next one."], ["意義", "我想到一個生活中用得上本關方法的例子。", "I can name a daily use for the method in this round."]]},
{id:'mslq',cat:'aff',name:'解題信心自編題（自我效能 · MSLQ 分量表）',purpose:'學生對學會這個單元的信心',who:'學生',when:'前測＋後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Pintrich, P. R., Smith, D. A. F., Garcia, T., & McKeachie, W. J. (1991). A manual for the use of the Motivated Strategies for Learning Questionnaire (MSLQ). University of Michigan, National Center for Research to Improve Postsecondary Teaching and Learning. https://eric.ed.gov/?id=ED338122','Pintrich, P. R., Smith, D. A. F., Garcia, T., & McKeachie, W. J. (1993). Reliability and predictive validity of the Motivated Strategies for Learning Questionnaire (MSLQ). Educational and Psychological Measurement, 53(3), 801–813. https://doi.org/10.1177/0013164493053003024'],
 recent:['Credé, M., & Phillips, L. A. (2011). A meta-analytic review of the Motivated Strategies for Learning Questionnaire. Learning and Individual Differences, 21(4), 337–346. https://doi.org/10.1016/j.lindif.2011.03.002'],
 items:[["策略信心", "如果數字改了，我有把握自己決定第一步。", "With different numbers I could decide how to start."], ["修正信心", "只看提示，我有把握改正剛才的錯誤。", "I could correct my last mistake using the hint alone."]]},
{id:'skill',cat:'skill',name:'技能練習自編題（技能層次自評 · 動作技能分類）',purpose:'從模仿到熟練自然化的操作技能進展',who:'學生（可搭配教師觀察）',when:'前測＋後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Dave, R. H. (1970). Psychomotor levels. In R. J. Armstrong (Ed.), Developing and writing behavioral objectives (pp. 33–34). Educational Innovators Press.','Simpson, E. J. (1972). The classification of educational objectives in the psychomotor domain (Vol. 3). Gryphon House.','Harrow, A. J. (1972). A taxonomy of the psychomotor domain: A guide for developing behavioral objectives. David McKay.'],
 recent:[],
 items:[["操作", "看過示範後，我能依序操作道具完成任務。", "After the demo I could use the tools in order."], ["調整", "道具換了位置，我仍能完成相同操作。", "I could repeat the action after the tools moved."]]},
{id:'egf',cat:'game',name:'節奏與挑戰自編題（EGameFlow 遊戲心流量表）',purpose:'學習遊戲帶來的專注、挑戰、沉浸與知識提升',who:'學生',when:'後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Fu, F.-L., Su, R.-C., & Yu, S.-C. (2009). EGameFlow: A scale to measure learners\' enjoyment of e-learning games. Computers & Education, 52(1), 101–112. https://doi.org/10.1016/j.compedu.2008.07.004'],
 recent:['Chen, S.-H., Wu, W.-Y., & Dennison, J. (2018). Validation of EGameFlow: A self-report scale for measuring user experience in video game play. Computers in Entertainment, 16(3), 1–15. https://doi.org/10.1145/3238249'],
 items:[["節奏", "我有時間讀完回饋，再開始下一個任務。", "I could finish reading the feedback before moving on."], ["挑戰", "最後一關需要我把前面學到的方法合起來用。", "The last round asked me to combine earlier strategies."]]},
{id:'geq',cat:'game',name:'參與感受自編題（GEQ 遊戲經驗問卷）',purpose:'勝任感、沉浸、心流、緊張、挑戰與正負向情緒',who:'學生',when:'後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['IJsselsteijn, W. A., de Kort, Y. A. W., & Poels, K. (2013). The Game Experience Questionnaire. Technische Universiteit Eindhoven.'],
 recent:['Law, E. L.-C., Brühlmann, F., & Mekler, E. D. (2018). Systematic review and validation of the Game Experience Questionnaire (GEQ): Implications for citation and reporting practice. In Proceedings of the 2018 Annual Symposium on Computer-Human Interaction in Play (pp. 257–270). ACM. https://doi.org/10.1145/3242671.3242683'],
 items:[["情緒", "找到隱藏線索時，我想立刻試試自己的猜想。", "Finding a hidden clue made me eager to test my guess."], ["挫折", "倒數聲讓我很難專心讀題。", "The countdown sound made it hard to read."]]},
{id:'meega',cat:'game',name:'回饋品質自編題（MEEGA+ 教育遊戲品質模型）',purpose:'從學生角度評估可用性、玩家體驗與知覺學習',who:'學生',when:'後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Petri, G., Gresse von Wangenheim, C., & Borgatto, A. F. (2019). MEEGA+: A model for the evaluation of educational games for computing education. Revista Brasileira de Informática na Educação, 27(3), 52–81. https://doi.org/10.5753/rbie.2019.27.03.52'],
 recent:['Gresse von Wangenheim, C., Petri, G., & Borgatto, A. F. (2025). Using MEEGA/MEEGA+ for the evaluation of educational games: A retrospective. Revista Brasileira de Informática na Educação, 33, 943–971. https://doi.org/10.5753/rbie.2025.5148'],
 items:[["課堂討論", "這一局給了我一個能和同學討論的解題例子。", "The round gave me a problem to discuss with classmates."], ["回饋價值", "看完解析後，我能指出原本想法漏掉的條件。", "After the explanation I could identify a condition I missed."]]},
{id:'tam',cat:'tam',name:'使用意願自編題（TAM 科技接受模型）',purpose:'知覺有用性、易用性與使用意圖',who:'學生／教師',when:'後測',scale:'課堂自編 1–5 點，逐題解讀，不計原量表總分',
 orig:['Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. MIS Quarterly, 13(3), 319–340. https://doi.org/10.2307/249008'],
 recent:['Granić, A., & Marangunić, N. (2019). Technology acceptance model in educational context: A systematic literature review. British Journal of Educational Technology, 50(5), 2572–2593. https://doi.org/10.1111/bjet.12864'],
 items:[["使用意願", "下次複習這個單元時，我願意再用這個遊戲。", "I would use this game again to review this unit."], ["實用性", "遊戲紀錄讓我知道下一次要練哪個題型。", "The game record showed me which problem type to practice next."]]}];
const cite=I=>I.name.split('（')[0];

const play=()=>['故事：'+v('story','故事情境'),'玩家任務：'+v('role','玩家角色與任務'),'操作：'+v('control','點選／拖曳'),'關卡：'+v('levels','3 關，由易到難'),'計分：'+v('score','計分規則'),'限制：'+v('limit','生命值／計時'),'答錯回饋：'+v('wrong','給提示與解析')].join('\n  ');
const svNames=()=>state.sv.length?INST.filter(i=>state.sv.includes(i.id)).map(i=>i.name).join('、'):'⟦要用的量表，如 SUS、ARCS⟧';

// The optional 3D brief is shared by the asset stage, the final prompt and exports.
// Match specific mechanics before their broader genre. Store only manual overrides.
const ENGINES={
 html:['HTML＋CSS＋JavaScript','表單、文字、題目與即時回饋','交付單一 index.html，內含 CSS 與 JavaScript。'],
 phaser:['Phaser','2D 移動、動畫、碰撞與場景切換','交付 Phaser 網頁專案，含 index.html、遊戲程式、圖集與資源目錄。'],
 godot:['Godot 4','關卡、角色動畫與物理互動','交付可編輯的 Godot 4 專案及 Compatibility 單執行緒 Web 匯出目錄，附匯出與啟動說明。'],
 three:['Three.js','自訂鏡頭、3D 展示、物件點選','交付 Three.js 網頁專案、模型與貼圖，附 WebGL 操作及載入說明。'],
 babylon:['Babylon.js','3D 角色控制、碰撞與第一人稱視角','交付 Babylon.js 網頁專案、模型和材質，測試碰撞與視角控制。'],
 pc:['PlayCanvas','3D 場景與角色互動，可搭配 Blender','交付可本機啟動的 PlayCanvas 網頁專案，包含程式及模型資源。'],
 aframe:['A-Frame','360° 導覽與沉浸式互動','交付 A-Frame 網頁專案。提供一般螢幕與觸控操作，檢查裝置支援與 HTTPS。']
};
const TOOLKIT={
 svg:'SVG 圖示',canvas:'Canvas 2D',tile:'Tiled 關卡地圖',pixel:'Aseprite 像素圖',ink:'Twine 故事分支',audio:'Web Audio 音效',sound:'Audacity 音效剪輯',native:'Godot 內建物理',physics:'Matter.js 物理',plot:'Chart.js 圖表',blend:'Blender 建模',image:'ImageGen 定裝圖',network:'Supabase 多人同步',ai:'後端 AI API 代理',camera:'MediaPipe 動作辨識'
};
function suggest(name=''){
 const cat=GAMES.find(g=>g[1]===name)?.[0];
 const rec=(a,t,why)=>({engines:a.split(' '),tools:t.split(' '),why});
 if(/VR|360°|QR Code|AR 實境/.test(name))return rec('aframe three pc','blend','以場景熱點和視線互動為主，另備一般螢幕操作。');
 if(/鏡頭動作/.test(name))return rec('html phaser','camera canvas','將鏡頭辨識結果對應到動作，拒絕相機權限時改用按鈕。');
 if(/多人共建/.test(name))return rec('pc babylon','blend image network','立體場景需要同步每位玩家的建造結果。');
 if(/第一人稱|3D 迷宮|體素/.test(name))return rec('babylon pc godot','blend audio','先驗證視角、移動和牆面碰撞。');
 if(/虛擬博物館|虛擬導覽|太空／海底/.test(name))return rec('three pc babylon','blend image','以模型展示、鏡頭導覽和可點選的場景物件為主。');
 if(cat==='3D 世界'||/第三人稱|開放世界|荒島求生|島嶼建造/.test(name))return rec('pc babylon godot','blend image','需要立體場景、角色與光影。先完成可走動的樣區再擴充。');
 if(cat==='AI 驅動')return rec('html phaser','ai svg','以題目或對話介面為主，將金鑰和模型呼叫留在後端，備妥離線題庫。');
 if(['多人','派對社交'].includes(cat)||/MMO/.test(name))return rec('html phaser godot','network svg','先確認房間、分組與同步規則，再製作即時互動。');
 if(/物理|彈弓|投籃/.test(name))return rec('phaser godot','physics audio','先測試重力、拋物線與碰撞，再調整難度。');
 if(/文字冒險|小說|偵探|情境決策/.test(name))return rec('html godot','ink image','先畫出故事分支，逐條測試選擇與結局。');
 if(/科學實驗|生態/.test(name))return rec('html three','canvas plot','讓學生調整參數並讀取即時變化的圖表。');
 if(['動作冒險','角色扮演','運動競速','策略','生存創造'].includes(cat)||/RPG|沙盒/.test(name))return rec('godot phaser','tile pixel audio','關卡、角色和碰撞需要分開編輯與測試。');
 if(['反應動作','射擊','探索','休閒','模擬'].includes(cat)||/塔防|積木|找不同|養成/.test(name))return rec('phaser godot html','pixel audio','需要連續更新物件位置、動畫及得分回饋。');
 if(['配對','分類排序','桌遊棋盤','解謎'].includes(cat))return rec('html phaser','svg audio','拖曳、配對與排序可先用網頁事件完成，保留鍵盤替代操作。');
 return rec('html phaser','svg audio','文字與作答回饋為主，單檔方便老師直接調整題庫。');
}
function stackFor(S){
 const rec=suggest(S.f.gametype),custom=S.tech||{};
 const engine=custom.engine||(S.deluxe?'pc':rec.engines[0]);
 let defaults=rec.tools;
 if(engine!==rec.engines[0]){
  const common=rec.tools.filter(k=>['ai','network','camera','ink','plot'].includes(k));
  defaults=common.concat({html:['svg','audio'],phaser:['pixel','audio'],godot:['pixel','native','sound'],pc:['blend','image'],three:['blend','image'],babylon:['blend','audio'],aframe:['blend']}[engine]);
 }
 if(engine==='godot')defaults=defaults.map(k=>k==='audio'?'sound':k);
 const tools=Object.keys(TOOLKIT).filter(k=>custom.tools?.[k]??(defaults.includes(k)||(S.deluxe&&['blend','image'].includes(k))));
 const deluxe=engine==='pc'&&tools.includes('blend')&&tools.includes('image');
 return {rec,engine,tools,deluxe};
}
function techText(S){
 const {engine,tools,deluxe}=stackFor(S);
 return '開發框架：'+ENGINES[engine][0]+'。'+ENGINES[engine][2]+(deluxe?'另附 Blender 原始檔、GLB 與光照圖。':'')+
 (tools.length?'\n配套工具：'+tools.map(k=>TOOLKIT[k]).join('、')+'。':'')+
 (tools.includes('ai')?'\n金鑰只放在獨立後端，前端禁止存放金鑰。':'')+
 (tools.includes('network')?'\n多人同步須另設存取規則與斷線處理，不公開學生個資。':'');
}
function renderTech(){
 const box=$('#tech'),{engine,tools,rec,deluxe}=stackFor(state);
 document.querySelectorAll('[data-deluxe]').forEach(el=>el.checked=deluxe);
 document.querySelectorAll('[data-stack-summary]').forEach(el=>el.textContent=ENGINES[engine][0]+' · '+(tools.map(k=>TOOLKIT[k]).join('、')||'未選配套工具'));
 if(!box)return;
 box.hidden=!state.f.gametype;if(box.hidden)return;
 const preferred=stackFor({...state,tech:{engine}}).tools;
 const all=Object.keys(ENGINES),picks=[...new Set([...rec.engines,engine])];
 const choice=k=>`<label><input type="radio" name="framework" value="${k}" ${k===engine?'checked':''}><span><b>${ENGINES[k][0]}${k===rec.engines[0]?' · 首選':''}</b><small>${ENGINES[k][1]}</small></span></label>`;
 box.innerHTML=`<div class="techhead"><h3>建議框架與工具</h3><button type="button" class="mini" id="techReset">恢復自動推薦</button></div>
 <p>${esc(state.f.gametype)}　${rec.why}</p><p class="optnote">${state.tech||state.deluxe?'已保留手動選項，其餘依遊戲類型更新。':'已自動勾選。換遊戲類型時會重新推薦。'} 選擇會帶入 AI 素材與完整開發提示詞。</p>
 <fieldset><legend>開發框架 · 單選</legend><div class="techgrid">${picks.map(choice).join('')}</div><details><summary>其他框架</summary><div class="techgrid">${all.filter(k=>!picks.includes(k)).map(choice).join('')}</div></details></fieldset>
 <game-lab engine="${engine}"></game-lab>
 <p><a class="btn" href="#models">3D 建模比較　Three.js × Blender × Tripo × Meshy</a>　同一張定裝圖，怎麼看出臉型和網格的差別？</p>
 <fieldset><legend>配套工具 · 可複選</legend><div class="techgrid">${Object.entries(TOOLKIT).sort(([a],[b])=>Number(preferred.includes(b))-Number(preferred.includes(a))).map(([k,n])=>`<label><input type="checkbox" data-tool="${k}" ${tools.includes(k)?'checked':''}>${n}</label>`).join('')}</div></fieldset>
 <div class="techfoot"><b>${ENGINES[engine][0]}${deluxe?' · 精緻版':''}</b>　<a href="#s7">AI 素材</a>　<a href="#finish">查看完整提示詞 →</a></div>`;
}
function updateTech(){
 save();renderTech();renderPrompts();updMaster();
}
document.addEventListener('change',e=>{
 const el=e.target;if(!el.closest('#tech'))return;
 state.tech??={};
 if(el.name==='framework'){delete state.deluxe;delete state.f.buildMode;state.tech.engine=el.value;}
 else if(el.dataset.tool){state.tech.tools??={};state.tech.tools[el.dataset.tool]=el.checked}
 updateTech();
 $('#tech').querySelector(el.name==='framework'?'input:checked':'[data-tool="'+el.dataset.tool+'"]')?.focus({preventScroll:true});
});
document.addEventListener('click',e=>{
 if(e.target.id==='techReset'){delete state.tech;delete state.deluxe;delete state.f.buildMode;updateTech();$('#techReset').focus({preventScroll:true})}
});

const deluxeBrief=S=>`請以遊戲美術總監、3D 建模師、燈光師、動畫師及遊戲工程師的分工，用 PlayCanvas＋Blender 製作高品質網頁教育遊戲。
【美術風格】
配合「${S.f.gametype||"2.5D 探索"}」所需的鏡位與操作，以${S.f.style||'精緻可愛的 Theme Park 主題樂園'}為主風格，搭配${S.f.palette||'清晰且具對比的配色'}。用一致的角色比例、立體材質與電影感光影建立層次，避免粗糙低多邊形、積木感和過度簡化的模型。

【製作流程】
1. 用 ImageGen 製作角色定裝圖及遊戲鏡位的場景概念圖。
2. 依定裝圖統一輪廓、色票、比例與材質規範。
3. 在 Blender 精修主角、建築與道具，先做好玩家最靠近的區域。
4. 展開 UV，製作 PBR 基礎色、法線與粗糙度貼圖。
5. 使用 Blender Cycles 烘焙間接光照，檢查接縫與漏光。
6. 匯出 GLB，將模型、貼圖與光照圖整合至 PlayCanvas。依遊戲類型設定鏡位，未指定時用 2.5D 玩法視角，讓主角與互動目標保持清楚。
7. 用實際瀏覽器驗收畫面及效能。若工具或裝置無法使用，列出未測項目，不得捏造結果。

【建築與環境】
依有權使用的實景參考與比例建模，呈現窗框、玻璃、倒角、磚縫、屋頂、排水管、遮陽板、階梯和可見室內。依場景安排植被、草地、花卉、落葉、腳踏車、汽車、路燈與動態物件。變化尺度與朝向，保留通道和教學焦點。

【光影與角色】
結合自然光、間接反彈光、環境遮蔽、柔和陰影、局部反射與色彩分級。人物與場景共用照明方向，腳底要有接觸陰影。使用精細拓撲、完整骨骼、逆向運動學（IK）與動畫混合，檢查跑步、轉身和互動時的重心及腳步。若有射擊，槍口、面向與彈道須一致。

【品質驗收】
先完成 20 × 20 公尺可玩樣區，驗收前不擴充其他區域。以 1920 × 1080、60 FPS 為目標，註明測試裝置、瀏覽器、實測幀率和最長幀時間。交付相同鏡位的前後對照與實機錄影，包含連續跑動、轉向和互動。逐項檢查模型、材質、光影、構圖、動畫和鏡頭穩定性。概念圖須獨立標示，不得充作實機。逐項列明素材來源、授權及署名，確認可公開使用後才發布。`;
const deluxeText=S=>S.pe?.['s7-4']?.trim()||deluxeBrief(S);
const deluxeChoice=()=>`<div class="tool deluxe"><label><input type="checkbox" data-deluxe ${state.deluxe?'checked':''}> <b>2.5D 精緻版 · PlayCanvas＋Blender</b></label><span>勾選後，完整開發提示詞會加入「AI 素材」關的建模、光影、動畫與驗收要求，改用多檔專案。取消勾選可回到單檔版。</span><span>目前套用　<b data-stack-summary></b>　<a href="#s2">調整框架與工具</a></span></div>`;
const releaseAudit=repo=>`請對我指定的 GitHub 儲存庫進行發布前檢查。
儲存庫：${repo}
先確認目標、分支、提交版本與待發布目錄。若無法讀取，列出缺少的權限或檔案並停止，不要把未查項目列為通過。

1. 資安風險
檢查程式碼與發布成品是否暴露金鑰、使用有已知風險的相依套件、缺少必要的權限控管或輸入處理。
2. 隱私稽核
追蹤學生姓名、作答紀錄與成績的蒐集、儲存、外傳及刪除流程。檢查範例資料、截圖、日誌與第三方追蹤，報告中遮蔽個資及密鑰。
3. 著作權
逐項查核教材、題庫、圖像、音樂、音效、字型、影片、3D 模型與程式套件。列出來源、授權證據、公開散布條件與署名。來源不明者標為待確認，不推定已獲授權。
4. 內容偏差（Bias）與正確性
檢查角色設定、語言與題目有無刻板印象、歧視或排除特定族群。依教學目標核對知識、答案、解析與計分，附可追溯的依據。

請修正上述不適合的內容。在獲授權的工作副本做最小修改，保留原功能並執行回歸測試。無法確認的授權、事實或需要人工處理的事項請明列，勿自行發布、覆寫歷史或公開敏感資料。

請提出檢查報告與建議。列出版本、檢查範圍及限制，按四類逐項記錄「風險等級｜檔案與位置｜證據與影響｜修正前後｜複查方法與結果｜後續建議」。最後列出尚未解決的問題，給出「可發布／暫緩發布」及理由。重大風險未排除或必要證據不足時暫緩發布。`;
const STEPS=[
{id:'s1',short:'單元對象',title:'選擇單元、對象',lead:'先決定教誰、教什麼、玩完要學會什麼，遊戲才不會偏離教學目標。這裡填的內容會帶進後面所有提示詞。',
 fields:[['subject','學科／領域','例：自然'],['grade','年級／對象','例：國小五年級，28 人'],['unit','單元名稱','例：植物的構造與功能'],['time','遊玩時間','建議 5–15 分鐘'],['goals','學習目標（1–3 項）','用「學生能…」開頭，可對應課綱學習表現與學習內容','w'],['prior','先備知識與常見迷思','學生已會什麼？常錯在哪？','w'],['context','使用情境','課堂引起動機／課中練習／課後複習'],['device','使用設備','平板／Chromebook／手機']],
 checks:['學習目標具體、可以被測量','已確認學生的先備知識與迷思','已確認上課設備與網路狀況'],
 prompts:[['釐清課綱與學習目標',()=>`你是台灣十二年國教課綱的課程設計專家。我要為${v('grade','年級')}${v('subject','學科')}「${v('unit','單元')}」設計一個約 ${v('time','10 分鐘')} 的教育遊戲，用於${v('context','課後複習')}。\n請幫我：\n1. 列出對應的課綱學習表現與學習內容（標示代碼，並提醒我到課綱原文核對）\n2. 撰寫 2–3 個具體、可測量的學習目標，以「學生能…」開頭，並標示 Bloom 認知層次\n3. 列出這個單元學生常見的 3–5 個迷思\n4. 建議適合的遊玩情境與${v('device','平板')}使用注意事項\n目前的想法：${v('goals','學習目標草稿')}`]]},
{id:'s2',short:'遊戲類型',title:'選擇遊戲類型',lead:'依學習目標層次選類型：記憶類目標適合問答配對，應用與分析類目標適合模擬或解謎。初次製作建議從 ★ 或 ★★ 開始；選好後會自動推薦框架與工具，可自行調整。',custom:'games',
 checks:['遊戲類型和學習目標層次相符','製作難度在可用時間內可完成','已找 1–2 個參考遊戲並記下想借鏡的地方'],
 prompts:[['請 AI 推薦遊戲類型',()=>`你是教育遊戲設計師。我的教學資訊如下：\n- 對象：${v('grade','年級')}\n- 單元：${v('unit','單元')}\n- 學習目標：${v('goals','學習目標')}\n- 遊玩時間：${v('time','10 分鐘')}，設備：${v('device','平板')}\n- 我目前考慮的類型：${v('gametype','遊戲類型')}\n請推薦 3 種最適合的遊戲類型，用表格比較：類型、為什麼適合這個學習目標、玩法簡述、製作難度、可能的缺點。最後告訴我最推薦哪一種。`]]},
{id:'s3',short:'玩法',title:'規劃玩法',lead:'分兩塊：先選一種「主要玩法」（教育遊戲最常見的 19 種核心循環，也可以請 AI 建議），再填細部設計。玩法的核心是重複的循環：挑戰 → 作答或操作 → 即時回饋 → 獎勵或下一關。',custom:'mech',
 fields:[['mechrule','主要玩法的規則（一句話，可編修）','例：每關 5 題，答對前進、答錯扣血','w'],['story','故事／情境','例：幫助小種子長成大樹'],['role','玩家角色與任務','玩家是誰？要達成什麼？'],['control','操作方式','點選／拖曳／鍵盤／觸控'],['levels','關卡數與難度遞進','例：3 關，辨認 → 分類 → 應用'],['score','計分規則','答對幾分？連擊加分？'],['limit','限制條件','生命值／倒數計時／不限時'],['right','答對的回饋','音效、動畫、稱讚語'],['wrong','答錯的回饋','給提示或解析，不只是「錯了」'],['reward','過關條件與獎勵','徽章、星等、解鎖角色'],['ending','結束畫面','分數、錯題回顧、再玩一次']],
 checks:['已選定一種主要玩法，並寫出一句話的規則','每個關卡都對應到至少一個學習目標','答錯時有學習型回饋','一般學生能在預計時間內玩完','已畫出流程：開始 → 前測 → 關卡 → 後測 → 結束','已用紙上原型跟同學試玩一次'],
 prompts:[['產生遊戲設計文件（GDD）',()=>`你是教育遊戲企劃。請根據以下資訊寫一份遊戲設計文件（GDD）：\n- 對象：${v('grade','年級')}，單元：${v('unit','單元')}\n- 學習目標：${v('goals','學習目標')}\n- 遊戲類型：${v('gametype','遊戲類型')}，遊玩時間：${v('time','10 分鐘')}\n- 主要玩法：${v('mech','主要玩法')}；規則：${v('mechrule','一句話規則')}\n- 我的初步規劃：\n  ${play()}\n內容要包含：故事與任務、核心循環、各關卡設計（對應目標、難度、題數）、計分與限制、答對答錯回饋文字（答錯給提示不直接給答案）、結束畫面、可能讓學生卡關或無聊的地方與改善建議。請用表格與條列呈現。`],['請 AI 建議主要玩法',()=>`我在規劃一個教育遊戲：對象 ${v('grade','年級')}，單元「${v('unit','單元')}」，學習目標：${v('goals','學習目標')}，遊戲類型：${v('gametype','遊戲類型')}，遊玩時間 ${v('time','10 分鐘')}。\n以下是教育遊戲常見的 19 種主要玩法：${MECH.map(m=>m[1]).join('、')}。\n請從中推薦最適合的 3 種（可以組合兩種），每一種說明：為什麼適合這些學習目標、核心循環一句話、一個具體的關卡例子、製作難度。最後直接給我你最推薦那一種的「一句話規則」。`]]},
{id:'s6',short:'視覺風格',title:'規劃遊戲主視覺風格',lead:'選一種主風格，它的英文關鍵字會自動填入；之後每張圖都用同一組關鍵字，素材才會一致。',custom:'styles',
 fields:[['keywords','風格關鍵字（英文）','點選上方風格會自動填入，可再修改'],['palette','色票（主／輔／強調）','例：#4CAF50、#FFF8E1、#FF7043'],['font','字型','思源黑體、jf open 粉圓等可免費商用字型'],['hero','主角角色設定','外型、個性、口頭禪'],['ratio','畫面比例','橫向 16:9 或直向'],['ui','介面元件','按鈕、分數列、對話框、過關畫面']],
 checks:['風格符合學生年齡','文字與背景對比足夠，平板上看得清楚','不只靠顏色區分對錯（加 ✓ ✗ 圖示）','已用 AI 做出一張主視覺概念圖'],
 prompts:[['請 AI 提出視覺風格方案',()=>`你是遊戲美術總監。我的教育遊戲：\n- 對象：${v('grade','年級')}，單元：${v('unit','單元')}\n- 遊戲類型：${v('gametype','遊戲類型')}，故事：${v('story','故事情境')}\n- 目前偏好的風格：${v('style','風格')}（${v('keywords','風格關鍵字')}）\n請提出 3 種視覺風格方案，每種包含：風格名稱與理由、一組英文風格關鍵字、5 色色票（色碼與用途）、免費商用中文字型、主角外型描述。最後確認文字與背景對比足夠，適合在${v('device','平板')}上閱讀。`]]},
{id:'s7',short:'AI 素材',title:'運用 AI 生成遊戲素材',lead:'素材分五類：程式、圖片、音效音樂、語音、題目文字。每樣素材都要記下工具、日期與提示詞，方便查授權。',
 fields:[['tCode','遊戲程式工具','Claude、ChatGPT Canvas、Gemini Canvas'],['tImg','圖片工具','ChatGPT 圖像、Gemini、Adobe Firefly、Midjourney'],['tSound','音樂／音效工具','Suno、ElevenLabs Sound Effects'],['tVoice','語音工具','ElevenLabs、各家 TTS']],
 checks:['所有圖片都用同一組風格關鍵字生成','角色與道具已去背存成 PNG，單張 < 500 KB','已確認各工具條款允許教學與公開發布','已建立素材來源清單（檔名、工具、日期、提示詞）','AI 生成的題目與知識已人工核對'],
 prompts:[['生成主角角色圖',()=>`請繪製一個教育遊戲的主角角色：${v('hero','主角外型')}。\n風格：${v('keywords','風格關鍵字')}。\n配色以 ${v('palette','色票')} 為主。\n全身、正面、純白背景、無文字，方便去背。\n另外給我同一角色的「開心、難過、思考」三種表情，風格完全一致。`],
 ['生成遊戲背景',()=>`請繪製教育遊戲背景：${v('story','故事場景')}。\n風格與角色圖一致：${v('keywords','風格關鍵字')}。\n比例 ${v('ratio','16:9')}，畫面中央留空以放題目對話框，不要有任何文字。`],
 ['生成音效與音樂',()=>`音效：答對時的歡樂叮咚聲，短促約 1 秒，配合「${v('style','卡通')}」風格。\n音效：答錯時溫和的提示聲，不刺耳，約 1 秒。\n音樂：適合${v('grade','國小')}的輕快循環配樂，無人聲，約 60 秒。`],
 ['整合成遊戲程式',()=>state.f.gametype||stackFor(state).deluxe?masterPrompt():`你是教育遊戲工程師。請用單一 HTML 檔（含 CSS 與 JavaScript）製作網頁遊戲：\n- 對象：${v('grade','年級')}，單元：${v('unit','單元')}\n- 遊戲類型：${v('gametype','遊戲類型')}\n- 玩法：\n  ${play()}\n- 流程：開始畫面 → 前測 ${v('preN','N')} 題 → 關卡 → 後測 ${v('postN','N')} 題 → 結束畫面（顯示前後測分數與錯題）\n- 視覺：${v('keywords','風格關鍵字')}，色票 ${v('palette','色票')}，字型 ${v('font','思源黑體')}\n- 圖片 player.png、bg.png，音效 correct.mp3、wrong.mp3，先用佔位圖形代替也可以\n- 題目放在程式開頭的 JSON 陣列，方便老師修改\n- 支援觸控，在${v('device','平板')}上正常顯示；介面文字用繁體中文\n請給我完整程式碼，並說明要修改題目時要改哪裡。`],
 ['2.5D 精緻版製作與驗收',()=>deluxeBrief(state)]]},
{id:'s4',short:'前後測後台',title:'遊戲內評量設計：前後測與記錄變數',lead:'學習評量不只是前後測。依「證據中心設計」（ECD）想清楚：要證明學生學會什麼（目標）→ 遊戲中看到什麼行為才算證據 → 記錄哪些變數 → 用什麼指標判斷。再規劃前後測與資料怎麼回到老師手上。',
 fields:[['preN','前測題數','例：10'],['postN','後測題數','例：10'],['qtype','題型','選擇／是非／配對／簡答'],['bank','題庫來源','課本習作、自編、AI 生成後核對'],['ecd','評量設計表（每個學習目標一行：目標 → 可觀察行為 → 記錄變數 → 衡量指標）','','w'],['logvars','遊戲要記錄的變數（結果／歷程／投入）','每個變數都要能對應學習目標或成效指標','w']],custom:'ecdstore',
 checks:['每個學習目標都寫出遊戲中可觀察的行為','已列出記錄變數（結果、歷程、投入），並對應到目標','每個變數都有衡量指標或達成標準','前後測題目不完全相同但難度相當','AI 生成的題目已逐題核對','後台只收座號或代碼，不收真實姓名','已用 2–3 筆測試資料確認後台有收到'],
 prompts:[['生成前後測題庫',()=>`你是${v('grade','年級')}${v('subject','學科')}命題專家。請依下列學習目標出題：${v('goals','學習目標')}\n1. 出 ${(+state.f.preN||10)+(+state.f.postN||10)} 題${v('qtype','四選一')}題庫，每題標示對應目標與難度（易／中／難）\n2. 錯誤選項要反映常見迷思：${v('prior','學生常見迷思')}，並寫出解析\n3. 分成前測 A 卷 ${v('preN','10')} 題、後測 B 卷 ${v('postN','10')} 題，兩卷目標分配與難度分布相同\n4. 用詞符合${v('grade','年級')}閱讀程度\n5. 輸出成 JSON（question、options、answer、explanation、objective、level）`],
 ['建立後台儲存',()=>`我是沒有程式背景的老師。請用「${v('storage','Google 試算表 + Apps Script')}」幫我建立教育遊戲的成績後台：\n1. 欄位：時間戳記、${v('logvars','座號、前測分數、後測分數、各題對錯、作答時間、遊玩秒數')}\n2. 給我接收資料的完整程式碼與設定步驟（每一步要點哪裡）\n3. 給我遊戲端送出資料的 JavaScript\n4. 提醒我哪些設定會影響安全與學生個資`]]},
{id:'s5',short:'問卷評量',title:'遊戲後問卷：選構面、選理論、選量表',lead:'問卷要有學理基礎：先決定要測哪個構面（認知、情意、技能、介面 UI、遊戲體驗、科技接受），再選該構面的理論，最後選依該理論發展的量表，並寫出選擇理由。',custom:'theorysurvey',
 fields:[['svdim','評量構面','可複選'],['svwhy','選擇理論的理由（對應哪個研究問題或學習目標）','','w']],
 checks:['已決定要評量的構面（認知／情意／技能／UI…）','已選定依據的理論，並能說明理由','已依評量目的選定 2–3 個量表','總題數約 20–30 題，10 分鐘內可答完','前後測要比較的量表（動機、自我效能）題目完全相同','已用 Google Scholar 核對文獻','問卷已經指導教授或專家審閱'],
 prompts:[ ['組合問卷並規劃分析',()=>`你是教育研究法專家。我要評估一個給${v('grade','年級')}${v('subject','學科')}使用的教育遊戲。\n請幫我組合問卷，包含：${svNames()}。\n要求：\n1. 每題中英對照，用 5 點 Likert 量表，用詞適合${v('grade','學生')}閱讀程度\n2. 標示每題構面與是否為反向題\n3. 列出每個量表的原始引用來源（APA 第 7 版），只列你確定存在的文獻\n4. 轉成可貼入 Google 表單的格式\n5. 說明分析方法：Cronbach's α、前後測比較（成對樣本 t 檢定或 Wilcoxon 符號等級檢定）、效果量`]]},
{id:'s8',short:'發布平台',title:'發布前檢查與部署',lead:'先選平台，填入 GitHub 儲存庫網址，把檢查提示詞交給有專案存取權的 AI。人工核對報告、修正並複查後，再依部署步驟上線。本頁只產生指令，不會連線掃描或代為發布。',custom:'plat',
 fields:[['auditRepo','GitHub 儲存庫網址（勿含權杖）','https://github.com/帳號/專案'],['url','遊戲網址','上線後填入'],['auditReport','發布檢查報告摘要與建議（僅填去識別化內容，會隨學習單匯出）','版本與範圍、四類發現、修正及複查證據、未解問題、發布決定與理由',true]],
 checks:['已在學生實際使用的設備上測試','已在學校網路環境測試（有些學校會擋特定網域）','已製作短網址與 QR Code','程式碼與公開頁面中沒有學生個資或後台密鑰','資安｜已複查存取權限、相依套件與發布檔案','隱私｜已確認學生資料的用途、傳送對象與保存期限','著作權｜已逐項核對教材和素材的公開授權與署名','內容｜已複核偏差、知識、答案與計分','已檢閱報告，阻擋發布的問題均已解決並完成複查'],
 prompts:[['一步步教我發布',()=>`我是沒有程式背景的老師，手上有一個${stackFor(state).engine==='html'?'單檔 HTML 的':ENGINES[stackFor(state).engine][0]+' 匯出的多檔'}網頁遊戲。\n請一步一步教我用「${v('platform','GitHub Pages')}」發布，每一步告訴我要點哪個按鈕。\n發布後再教我：1. 如何嵌入 Google Sites 2. 如何更新檔案 3. 如何做成 QR Code 讓學生掃描。`],['發布前檢查、修正與報告',()=>releaseAudit(v('auditRepo','請填 GitHub 儲存庫網址'))]]},
{id:'s9',short:'試玩修正',title:'試玩測試與修正',lead:'上線前至少讓 3–5 位學生或同事試玩，把發現的問題交給 AI 修正，並要求它不要動到正常的功能。',
 fields:[['bug1','試玩問題 1','例：平板上拖曳沒有反應','w'],['bug2','試玩問題 2','例：第 2 關太難，多數學生卡關','w'],['bug3','試玩問題 3','','w']],
 checks:['沒有會卡住的 bug','難度適中：多數學生能過關但需要思考','學生不看說明也知道怎麼玩'],
 prompts:[['請 AI 修正問題',()=>`以下是我的教育遊戲程式碼與試玩回饋。請幫我修正，且不要改動其他正常的功能：\n問題 1：${v('bug1','試玩發現的問題')}\n問題 2：${v('bug2','試玩發現的問題')}\n問題 3：${v('bug3','試玩發現的問題')}\n修正後請給我完整程式碼，並條列你改了哪些地方。\n⟦貼上程式碼⟧`]]},
{id:'s10',short:'成效分析',title:'課堂實施與成效分析',lead:'成效分析要有理論基礎：以 Kirkpatrick 四層次為架構，第 1 層用理論問卷（ARCS、SUS、EGameFlow…）、第 2 層用前後測與遊戲紀錄變數，再選定研究設計與統計方法。',custom:'kirk',
 fields:[['theory','理論架構','可複選'],['design','研究設計','單選'],['analysis','分析方法','可複選','w'],['r1','這次使用 AI 最有幫助的地方','','w'],['r2','AI 產出中需要我修正或把關的地方','','w'],['r3','下一版想增加或改進的功能','','w']],
 checks:['已說明理論架構，並對應到選用的問卷量表','已確認遊戲紀錄的變數足以計算前後測與歷程指標','已完成前後測比較（含效果量或學習增益）','已根據錯題與迷思規劃補救教學','已收集學生意見，列入下一版改進'],
 prompts:[['分析後台資料',()=>`附件是學生玩教育遊戲的後台資料（欄位：${v('logvars','座號、前測分數、後測分數、各題對錯、作答時間')}），以及問卷結果（${svNames()}）。\n理論架構：${v('theory','Kirkpatrick 四層次')}；研究設計：${v('design','單組前後測設計')}；預定分析方法：${v('analysis','成對樣本 t 檢定、效果量')}。\n請幫我分析：\n1. 全班前後測平均分、進步幅度與統計檢定結果（附效果量）\n2. 錯誤率最高的 3 題及可能迷思\n3. 需要個別補救的學生座號\n4. 問卷各構面平均與信度（Cronbach's α）\n5. 下一堂課的補強方式（2–3 個具體活動）\n請用表格呈現。`]]}];

/* ===== 共用選項（主網站勾選 chips 與課堂學習單共用）===== */
const OPTS={
 subject:[0,['國語文','英語文','數學','自然科學','社會','藝術','健康與體育','綜合活動','科技（資訊）','本土語文']],
 grade:[0,['幼兒園','國小低年級','國小中年級','國小高年級','國中','高中職','大學','教師研習']],
 time:[0,['3–5 分鐘','5–10 分鐘','10–15 分鐘','15–20 分鐘']],
 context:[1,['課前預習','引起動機','課中練習','分組競賽','課後複習','評量診斷']],
 device:[1,['平板','Chromebook／筆電','手機','電腦教室桌機','互動白板']],
 control:[1,['點選','拖曳','鍵盤方向鍵','觸控滑動','語音輸入','拍照／掃描']],
 levels:[0,['1 關','3 關（辨認 → 分類 → 應用）','5 關（逐步加難）','無限關卡（難度遞增）']],
 score:[1,['答對加分','連擊加分','限時加分','答錯扣分','星等評分','排行榜']],
 limit:[1,['不限時','倒數計時','生命值','步數限制','提示次數限制']],
 right:[1,['音效','動畫','稱讚語','加分特效','自動進下一題']],
 wrong:[1,['給提示','顯示解析','再試一次','扣生命值','收進錯題本']],
 reward:[1,['徽章','星等','解鎖角色','解鎖關卡','完成證書']],
 ending:[1,['總分','錯題回顧','星等','排行榜','再玩一次','顯示學習建議']],
 preN:[0,['5','10','15','20']],
 postN:[0,['5','10','15','20']],
 qtype:[1,['選擇題','是非題','配對題','排序題','填充題','簡答題']],
 bank:[1,['課本習作','自編題目','AI 生成後人工核對','歷屆考題']],
 font:[0,['思源黑體 Noto Sans TC','jf open 粉圓','源樣明體','其他免費商用字型']],
 ratio:[0,['橫向 16:9','直向 9:16','正方形 1:1','自適應']],
 ui:[1,['開始按鈕','分數列','計時器','生命值','對話框','進度條','過關畫面','音量設定']],
 tCode:[1,['Claude','ChatGPT Canvas','Gemini Canvas','GitHub Copilot','Cursor']],
 tImg:[1,['ChatGPT 圖像','Gemini','Adobe Firefly','Midjourney','Canva AI']],
 tSound:[1,['Suno','ElevenLabs Sound Effects','Udio']],
 tVoice:[1,['ElevenLabs','Google TTS','Azure TTS']],
 logvars:[1,['座號／組別','前測總分','後測總分','各題對錯（對應學習目標）','關卡完成與通關時間','遊戲得分／星等','每題作答時間','嘗試次數','提示使用次數','錯誤選項（對應迷思）','生命值消耗','總遊玩時間','重玩次數','中途放棄的關卡','問卷各題分數']],
 svdim:[1,['認知（知識理解、認知負荷）','情意（動機、態度、自我效能）','技能（操作、表現）','介面 UI／UX（可用性）','遊戲體驗（心流、沉浸）','科技接受（有用性、易用性）']],
 theory:[1,['Kirkpatrick 四層次評鑑模式','ARCS 動機模式','心流理論（EGameFlow）','認知負荷理論','科技接受模式 TAM','Bloom 認知目標分類']],
 design:[0,['單組前後測設計','實驗組／對照組前後測（準實驗）','前後測＋延宕後測（2–4 週）']],
 analysis:[1,['成對樣本 t 檢定（前後測）','效果量 Cohen’s d','標準化學習增益 g（Hake, 1998）','各學習目標答對率比較','迷思錯誤率前後變化','問卷構面平均數與信度（Cronbach’s α）','遊戲歷程變數與後測相關分析','獨立樣本 t 檢定／ANCOVA（有對照組時）']]
};
const DEF={subject:'自然科學',grade:'國小五年級，28 人',unit:'植物的構造與功能',time:'5–10 分鐘',goals:'學生能說出根、莖、葉的主要功能。\n學生能依特徵將植物器官正確分類。',prior:'已認識常見植物；常把地下莖誤認為根，以為葉子只負責呼吸。',context:'課中練習',device:'平板',
 mech:'答題闖關',mechrule:'每關 5 題，答對前進、答錯扣一顆愛心並顯示解析',story:'幫助小種子長成大樹',role:'玩家是小園丁，每答對一題，種子就長大一點',control:'點選、拖曳',levels:'3 關（辨認 → 分類 → 應用）',score:'答對加分、連擊加分',limit:'生命值',right:'音效、動畫、稱讚語',wrong:'給提示、顯示解析',reward:'星等、徽章',ending:'總分、錯題回顧、再玩一次',
 preN:'10',postN:'10',qtype:'選擇題、是非題',bank:'課本習作、AI 生成後人工核對',
 keywords:'flat vector illustration, clean shapes',palette:'#4CAF50、#FFF8E1、#FF7043',font:'思源黑體 Noto Sans TC',hero:'戴草帽的小園丁，個性樂觀，口頭禪「一起長大吧！」',ratio:'橫向 16:9',ui:'開始按鈕、分數列、對話框、過關畫面',
 tCode:'Claude',tImg:'ChatGPT 圖像',tSound:'Suno',tVoice:'ElevenLabs',url:'https://你的帳號.github.io/遊戲名稱/',
 bug1:'平板上拖曳沒有反應',bug2:'第 2 關太難，多數學生卡關',bug3:'答錯音效太大聲',
 r1:'很快產生可以玩的原型、題目與素材',r2:'題目答案與解析要逐題核對；圖片風格要統一',r3:'加入排行榜與錯題本',logvars:'座號／組別、前測總分、後測總分、各題對錯（對應學習目標）、錯誤選項（對應迷思）、每題作答時間、提示使用次數、總遊玩時間、問卷各題分數',
 theory:'Kirkpatrick 四層次評鑑模式、ARCS 動機模式',
 ecd:'目標 1 說出根、莖、葉的功能 → 在配對關卡把功能拖到正確器官 → 各題對錯、作答時間、嘗試次數 → 該目標答對率 ≥ 80%，平均嘗試 ≤ 1.5 次\n目標 2 依特徵分類植物器官 → 在分類關卡把圖片放進正確籃子 → 錯誤選項（迷思代碼）、提示使用次數 → 迷思錯誤率由前測到後測下降',
 svdim:'情意（動機、態度、自我效能）、介面 UI／UX（可用性）',svwhy:'研究問題是「遊戲能否提升學習動機」，所以用 ARCS 動機模式（IMMS）；同時用 SUS 確認介面好用，避免介面問題影響學習。',design:'單組前後測設計',analysis:'成對樣本 t 檢定（前後測）、效果量 Cohen’s d、標準化學習增益 g（Hake, 1998）、各學習目標答對率比較',why:'這個類型能讓學生反覆練習，符合學習目標的層次'};
const defPh=k=>DEF[k]?`按 Tab 帶入：${DEF[k].split('\n')[0]}`:'';
const IDEA_DEF={s1:'國小六年級數學，單元是百分率；目標是能算利潤、折扣與利息',s2:'選「經營模擬」，因為經營攤位時賺錢的過程就是在練習計算',s3:'主要玩法是經營／建造：擺攤三天，答對賺錢、答錯扣愛心並看解析',
 s4:'每個目標都對應一個任務；記錄各題對錯、作答時間、提示次數、迷思選項',s5:'情意構面選 ARCS 動機（IMMS）；介面構面選 SUS，理由是想知道動機與好不好用',s6:'扁平向量風；夜空藍、燈籠黃、攤位紅；主角是夜市小老闆',
 s7:'程式用 Claude、圖片用 ChatGPT 圖像、音效用 Suno；記下每個提示詞',s8:'放上 GitHub Pages，網址貼到 Google Classroom',s9:'找 4 位同學試玩，記錄卡關與錯誤，再請 AI 修正',s10:'用 Kirkpatrick 架構；比較前後測、算學習增益，看 ARCS 問卷結果'};
const CFG_DEF={t:'AI 教育遊戲開發學習單',tc:'吳智鴻 教授',grp:'1'};
const defOf=el=>{const d=el.dataset;if(d.def)return d.def;if(d.k&&DEF[d.k])return DEF[d.k];if(d.wtxt){if(d.wtxt.startsWith('idea_'))return IDEA_DEF[d.wtxt.slice(5)]||'';return DEF[d.wtxt]||'';}if(d.cfg)return CFG_DEF[d.cfg]||'';if(d.wmeta)return CFG_DEF[d.wmeta]||'';if(el.id==='anText')return demoCSV();return '';};
const isText=el=>el&&((el.tagName==='INPUT'&&/^(text|url|search|)$/.test(el.type||'text'))||el.tagName==='TEXTAREA')&&!el.readOnly&&!el.disabled;
const tabFill=e=>{if(e.key!=='Tab'||e.shiftKey)return;const el=e.target;if(!isText(el))return;
 const dv=defOf(el);if(dv&&!String(el.value).trim()){el.value=dv;el.dispatchEvent(new Event('input',{bubbles:true}));if(el.id==='anText')runAnalysis(el.value);}
 /* 跳到下一個可見的文字輸入框（略過選項按鈕） */const all=[...document.querySelectorAll('input,textarea')].filter(x=>isText(x)&&x.offsetParent!==null);const nx=all[all.indexOf(el)+1];
 if(nx){e.preventDefault();nx.focus();}};
const tabPh=()=>document.querySelectorAll('input,textarea').forEach(el=>{if(!isText(el)||el.dataset.phSet)return;const dv=defOf(el);if(dv&&el.id!=='anText'){el.placeholder='按 Tab 帶入：'+dv.split('\n')[0].slice(0,40);el.dataset.phSet='1';}});
new MutationObserver(()=>tabPh()).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('keydown',tabFill);
const KIRKREF=['Cohen, J. (1988). Statistical power analysis for the behavioral sciences (2nd ed.). Lawrence Erlbaum Associates.',
 'Fu, F.-L., Su, R.-C., & Yu, S.-C. (2009). EGameFlow: A scale to measure learners’ enjoyment of e-learning games. Computers & Education, 52(1), 101–112. https://doi.org/10.1016/j.compedu.2008.07.004',
 'Hake, R. R. (1998). Interactive-engagement versus traditional methods: A six-thousand-student survey of mechanics test data for introductory physics courses. American Journal of Physics, 66(1), 64–74. https://doi.org/10.1119/1.18809',
 'Keller, J. M. (2010). Motivational design for learning and performance: The ARCS model approach. Springer. https://doi.org/10.1007/978-1-4419-1250-3',
 'Kirkpatrick, D. L., & Kirkpatrick, J. D. (2006). Evaluating training programs: The four levels (3rd ed.). Berrett-Koehler.',
 'Paas, F. G. W. C. (1992). Training strategies for attaining transfer of problem-solving skill in statistics: A cognitive-load approach. Journal of Educational Psychology, 84(4), 429–434. https://doi.org/10.1037/0022-0663.84.4.429'];
const ECDREF=['Mislevy, R. J., Almond, R. G., & Lukas, J. F. (2003). A brief introduction to evidence-centered design (ETS Research Report No. RR-03-16). Educational Testing Service. https://doi.org/10.1002/j.2333-8504.2003.tb01908.x',
 'Shute, V. J. (2011). Stealth assessment in computer-based games to support learning. In S. Tobias & J. D. Fletcher (Eds.), Computer games and instruction (pp. 503–523). Information Age Publishing.',
 'Shute, V. J., & Ventura, M. (2013). Stealth assessment: Measuring and supporting learning in video games. MIT Press. https://doi.org/10.7551/mitpress/9589.001.0001'];
const THEORYMAP=[['認知','Bloom 修訂版認知目標分類（Anderson & Krathwohl, 2001; Krathwohl, 2002）','認知目標自評（Bloom 修訂版）','學生自覺學到記憶、理解還是應用？'],
 ['認知','認知負荷理論（Paas, 1992; Leppink et al., 2013）','認知負荷量表','遊戲會不會太難、介面是否干擾學習？'],
 ['情意','ARCS 動機模式（Keller, 1987, 2010）','學習動機（ARCS／IMMS）','遊戲能否提升注意、關聯、信心、滿足？'],
 ['情意','社會認知／自我調整學習（Pintrich et al., 1991）','自我效能（MSLQ 分量表）','學生對學會這個單元有沒有信心？'],
 ['技能','動作技能分類（Simpson, 1972; Dave, 1970; Harrow, 1972）','技能層次自評（動作技能分類）','操作、實驗、表現類技能做到哪個層次？'],
 ['介面 UI／UX','可用性（Brooke, 1996）；啟發式評估（Nielsen, 1994）','SUS（學生填）、Nielsen 啟發式評估（專家填）','介面好不好用？哪裡違反設計原則？'],
 ['遊戲體驗','心流理論 → EGameFlow（Fu et al., 2009）；遊戲經驗（IJsselsteijn et al., 2013）；教育遊戲品質（Petri et al., 2019）','EGameFlow、GEQ、MEEGA+','學生是否投入、沉浸、覺得有挑戰？'],
 ['科技接受','科技接受模式 TAM（Davis, 1989）','TAM 科技接受量表','學生覺得有用、好用，以後還想用嗎？'],
 ['專家審查','內容效度（Lynn, 1986; Polit & Beck, 2006）','內容效度專家檢核（CVI）','題目與內容是否適切？（請專家評）']];
const SEP='、';
const splitV=v=>String(v||'').split(/[、,，]\s*/).map(x=>x.trim()).filter(Boolean);
const chipsHTML=k=>{const o=OPTS[k];if(!o)return '';const cur=splitV(state.f[k]);return `<div class="chips optchips" role="group" aria-label="${o[0]?'可複選':'單選'}">${o[1].map(v=>`<button type="button" tabindex="-1" data-ok="${k}" data-ov="${esc(v)}" aria-pressed="${cur.includes(v)}">${o[0]?'☐ ':''}${esc(v)}</button>`).join('')}<small class="optnote">${o[0]?'可複選，也可在上方輸入其他':'單選，也可在上方輸入其他'}</small></div>`;};
const toggleOpt=(k,v)=>{const o=OPTS[k];let cur=splitV(state.f[k]);if(o[0])cur=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v];else{const others=cur.filter(x=>!o[1].includes(x));cur=cur.includes(v)?others:[v,...others];}
 state.f[k]=cur.join(SEP);const el=$('#f-'+k);if(el)el.value=state.f[k];save();renderPrompts();
 document.querySelectorAll(`[data-ok="${k}"]`).forEach(b=>{const on=splitV(state.f[k]).includes(b.dataset.ov);b.setAttribute('aria-pressed',on);b.textContent=(o[0]?(on?'☑ ':'☐ '):'')+b.dataset.ov;});};
const syncChips=()=>document.querySelectorAll('[data-ok]').forEach(b=>{const k=b.dataset.ok,o=OPTS[k];const on=splitV(state.f[k]).includes(b.dataset.ov);b.setAttribute('aria-pressed',on);b.textContent=(o[0]?(on?'☑ ':'☐ '):'')+b.dataset.ov;});

/* ===== 課堂學習單 ===== */
const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const hashStr=s=>{let h=0;for(const ch of s)h=(h*31+ch.codePointAt(0))%1000000007;return h.toString(36);};
const ROLES=['組長','紀錄','提示詞設計','美術素材','測試除錯','報告'];
const LOCKK=[['subject','學科'],['grade','年級'],['unit','單元'],['goals','學習目標']];
const todayStr=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
let wsCfg={t:'AI 教育遊戲開發學習單',tc:'',d:todayStr(),m:'g',n:4,s:STEPS.map(s=>s.id),lock:null,v:1};
try{const r=localStorage.getItem('aiEduWSCfg');if(r)wsCfg=Object.assign(wsCfg,JSON.parse(r),{d:todayStr()});}catch(e){}
delete wsCfg.gas;
const saveCfg=()=>{try{localStorage.setItem('aiEduWSCfg',JSON.stringify(wsCfg));}catch(e){}};
/* 學習單題目：每關的題目清單 [key, 題目, 型態]  型態：opt（OPTS 選項）、text、area、game、style、store、plat、survey */
const wsItems=s=>{const L=[];
 if(s.id==='s2')L.push(['gametype','遊戲類型','game'],['why','選擇這個類型的理由（對應哪個學習目標？）','area']);
 if(s.id==='s4')L.push(['storage','後台儲存方式（單選）','store']);
 if(s.id==='s5')L.push(['sv','要使用的問卷量表（可複選）','survey']);
 if(s.id==='s6')L.push(['style','主視覺風格','style']);
 if(s.id==='s8')L.push(['platform','發布平台（單選）','plat']);
 (s.fields||[]).forEach(([k,l,h,w])=>{if(k==='keywords')return;L.push([k,l,OPTS[k]?'opt':(w?'area':'text'),h]);});
 return L;};
const wsF=W=>{const f={};STEPS.forEach(s=>wsItems(s).forEach(([k,,t])=>{if(t==='survey')return;const sel=(W.sel&&W.sel[k])||[];const oth=((W.oth&&W.oth[k])||'').trim();const txt=((W.txt&&W.txt[k])||'').trim();
  f[k]=t==='opt'||t==='store'||t==='plat'?[...sel,...(oth?[oth]:[])].join(SEP):txt;}));
 if(wsCfg.lock)Object.assign(f,Object.fromEntries(Object.entries(wsCfg.lock).filter(([,v])=>v)));
 const st=STYLES.find(x=>x[1]===f.style);if(st)f.keywords=st[2];return f;};
const wsState=W=>({f:wsF(W),sv:W.sv||[]});
/* 產生學習單文件 HTML（空白或含作答），Word 與列印共用 */
const WSC={s1:['學科與年級','單元','1–3 個學習目標','先備知識／迷思','使用情境與設備'],s2:['遊戲大類','具體類型','符合目標層次','製作難度可行'],s3:['主要玩法','一句話規則','故事與角色','操作方式','關卡與難度','計分與限制','對錯回饋','獎勵與結束畫面'],
 s4:['目標 → 可觀察行為','記錄變數（結果／歷程／投入）','衡量指標與標準','前後測對應目標','資料儲存方式'],s5:['評量構面（認知／情意／技能／UI）','依據的理論','對應的量表','選擇理由','施測時機'],s6:['主風格','色票與字型','主角設定','畫面比例'],
 s7:['程式工具','圖片','音效／音樂','語音','授權與提示詞紀錄'],s8:['發布平台','網址','學生如何進入','發布前四類檢查與複查'],s9:['找 3–5 人試玩','記錄問題','交給 AI 修正'],s10:['理論架構（Kirkpatrick 等）','理論問卷（ARCS、SUS…）','前後測＋遊戲紀錄變數','研究設計與分析方法','反思與改進']};
const wsDecide=(s,f)=>wsItems(s).map(([k,l,t])=>t==='survey'?'':(f[k]||'').trim()?`${l.replace(/（.*?）/g,'')}：${f[k].split('\n')[0]}`:'').filter(Boolean);
const PHASE={s1:['規劃','#137a7f','#e3f2f2'],s2:['規劃','#137a7f','#e3f2f2'],s3:['規劃','#137a7f','#e3f2f2'],s6:['製作','#6741d9','#efeafc'],s7:['製作','#6741d9','#efeafc'],s4:['評量','#c2410c','#fdeee4'],s5:['評量','#c2410c','#fdeee4'],
 s8:['發布','#2b8a3e','#e6f7e9'],s9:['驗證','#c2255c','#fce8ef'],s10:['成效','#c2255c','#fce8ef']};
const PIX={ // 8×8 像素圖示（. 透明；a 主色；b 深色；c 亮色；w 白）
 s1:['...bb...','..baab..','.baaaab.','.baawab.','..baab..','...bb...','...bb...','..bbbb..'],
 s2:['........','.bbbbbb.','baaaaaab','bawaaacb','baaaaccb','baaaaaab','.bb..bb.','........'],
 s3:['bbbbbbbb','bwwbwwwb','bwwbwbwb','bbbbbbbb','bwbwwwwb','bwbwbwwb','bwwwwbwb','bbbbbbbb'],
 s4:['..bbbb..','.bwwwwb.','bwbbbbwb','bwwwwwwb','bwbbbwwb','bwwwwwwb','bwbbwwwb','bbbbbbbb'],
 s5:['........','......a.','.....aa.','..a.aaa.','.aa.aaa.','.aaaaaa.','.aaaaaa.','bbbbbbbb'],
 s6:['..bbbb..','.baaaab.','bacaawab','baaaaaab','bawaacab','.baaaab.','..bbaab.','....bb..'],
 s7:['...bb...','.bbbbbb.','bwwwwwwb','bwbwwbwb','bwwwwwwb','bwwbbwwb','.bbbbbb.','.b....b.'],
 s8:['...bb...','..baab..','..bwwb..','..baab..','.bbaabb.','baaaaaab','b.bccb.b','...cc...'],
 s9:['b..bb..b','.bbaabb.','..baab..','bbaaaabb','..baab..','bbaaaabb','.b.bb.b.','b......b'],
 s10:['bbbbbbbb','baacaaab','.baaaab.','..baab..','...bb...','...bb...','..bbbb..','.bbbbbb.'],
 chest:['.bbbbbb.','baaaaaab','bccccccb','bbbwwbbb','baaaaaab','baaaaaab','baaaaaab','bbbbbbbb'],
 heart:['.bb.bb..','baabaab.','baaaaab.','baaaaab.','.baaab..','..bab...','...b....','........'],
 coin:['..bbbb..','.bccccb.','bccbbccb','bccbbccb','bccbbccb','bccbbccb','.bccccb.','..bbbb..'],
 hero:['..bbbb..','.baaaab.','.bwbwbb.','.bwwwwb.','..bbbb..','.bccccb.','.bccccb.','..b..b..']};
const pix=(n,a,c='#ffffff',sz=16)=>{const P=PIX[n];if(!P)return '';const col={a,b:'#1d1b2e',c,w:'#ffffff'};return `<svg class="px" width="${sz}" height="${sz}" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${P.map((r,y)=>[...r].map((ch,x)=>ch==='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${col[ch]}"/>`).join('')).join('')}</svg>`;};
const WSCSS=`§{font-family:"Noto Sans TC","Microsoft JhengHei","PingFang TC",sans-serif;color:#1d1b2e;font-size:9.3pt;line-height:1.36;-webkit-print-color-adjust:exact;print-color-adjust:exact}
§ *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
§ .pf{font-family:"Press Start 2P","DotGothic16",ui-monospace,monospace;letter-spacing:.5pt}
§ .px{display:inline-block;vertical-align:middle;image-rendering:pixelated}
§ table{border-collapse:separate;border-spacing:0;width:100%}
§ .frame{border:2.5pt solid #1d1b2e;box-shadow:2.5pt 2.5pt 0 #1d1b2e;background:#fff}
§ .hd{display:flex;gap:6pt;align-items:stretch;margin-bottom:5pt}
§ .hd .tt{flex:1;background:#2b2d6e;color:#fff;padding:6pt 10pt;position:relative;background-image:linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:6pt 6pt}
§ .hd .tt .pf{font-size:6.5pt;color:#ffcf3a}
§ .hd .tt b{display:block;font-size:16pt;line-height:1.25;margin-top:2pt}
§ .hd .tt .hp{position:absolute;right:8pt;top:6pt;display:flex;gap:2pt}
§ .hd .mt{width:34%;background:#ffcf3a;padding:6pt 9pt;font-size:8.8pt;line-height:1.65}
§ .party{display:flex;align-items:center;gap:5pt;padding:4pt 7pt;margin-bottom:5pt;background:#e6f7ff}
§ .party .lab{font-size:6.5pt;background:#1d1b2e;color:#fff;padding:3pt 5pt}
§ .party .slot{flex:1;display:flex;align-items:center;gap:3pt;border-bottom:1pt dashed #1d1b2e;min-height:16pt;font-size:8.6pt}
§ .party .grp{flex:0 0 52pt}
§ .how{display:flex;align-items:center;gap:5pt;margin:0 0 5pt;font-size:8.6pt}
§ .how span{display:inline-flex;align-items:center;gap:3pt;padding:2pt 6pt;border:1.5pt solid #1d1b2e;background:#fff}
§ .how b{font-size:6.5pt;background:#e8473b;color:#fff;padding:1.5pt 3pt}
§ .how i{font-style:normal;font-weight:900}
§ .lock{margin:0 0 5pt;padding:3pt 7pt;background:#fff8dc;border:1.5pt dashed #c99700;font-size:8.4pt}
§ .stage{display:flex;align-items:stretch;margin-bottom:2.6pt;border:2pt solid #1d1b2e;box-shadow:2pt 2pt 0 #1d1b2e;background:#fff}
§ .stage .no{flex:0 0 17%;color:#fff;padding:3pt 5pt;display:flex;flex-direction:column;justify-content:center;gap:1pt;border-right:2pt solid #1d1b2e}
§ .stage .no .pf{font-size:5.6pt;opacity:.95}
§ .stage .no b{font-size:9.6pt;line-height:1.2;display:flex;align-items:center;gap:3pt}
§ .stage .ck{flex:0 0 45%;padding:3pt 6pt;font-size:8.5pt;line-height:1.7;border-right:1.5pt dashed #9b96a8}
§ .stage .ck span{white-space:nowrap;margin-right:6pt}
§ .stage .bx{display:inline-block;width:7.5pt;height:7.5pt;border:1.3pt solid #1d1b2e;background:#fff;vertical-align:-1pt;margin-right:2pt;text-align:center;line-height:6pt;font-size:7pt;font-weight:900;box-shadow:1pt 1pt 0 #1d1b2e}
§ .stage .idea{flex:1;padding:3pt 6pt;font-size:8.5pt;min-height:40pt;background-image:repeating-linear-gradient(transparent 0 12.5pt,#d6d1e3 12.5pt 13.2pt);position:relative}
§ .stage .xp{position:absolute;right:4pt;bottom:2pt;font-size:5.5pt;color:#9b96a8}
§ .boss{display:flex;align-items:stretch;margin-top:5pt;border:2.5pt solid #1d1b2e;box-shadow:2.5pt 2.5pt 0 #1d1b2e;background:#fff}
§ .boss .k{flex:0 0 17%;background:#ffcf3a;padding:4pt 6pt;border-right:2pt solid #1d1b2e;display:flex;flex-direction:column;justify-content:center;gap:2pt;font-weight:900}
§ .boss .k .pf{font-size:5.8pt}
§ .boss .bd{flex:1;padding:4pt 7pt;font-size:8.5pt;min-height:30pt}
§ .boss .sc{flex:0 0 30%;padding:4pt 7pt;background:#f3f0ff;border-left:2pt solid #1d1b2e;font-size:8.5pt;line-height:1.7}
§ .exp{display:flex;align-items:center;gap:5pt;margin-top:5pt;font-size:6.5pt}
§ .exp .bar{flex:1;height:9pt;border:2pt solid #1d1b2e;background:repeating-linear-gradient(90deg,#fff 0 9pt,#e9e6f2 9pt 10pt)}
§ .exp .bar i{display:block;height:100%;background:repeating-linear-gradient(90deg,#2fb344 0 9pt,#1f8a33 9pt 10pt)}
§ .ft{margin-top:4pt;font-size:7.2pt;color:#666}
§ .pb{break-before:page;page-break-before:always;height:0}
§ h2.ap{font-size:12pt;margin:0 0 5pt;padding:5pt 9pt;background:#2b2d6e;color:#fff;border:2pt solid #1d1b2e;box-shadow:2pt 2pt 0 #1d1b2e}
§ pre.ap{white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:8.4pt;line-height:1.5;border:2pt solid #1d1b2e;padding:7pt;margin:0;background:#fff}`;
const wsCss=pref=>WSCSS.replace(/§/g,pref);
(()=>{const st=document.createElement('style');st.textContent=wsCss('.paper .wsd')+'\n'+wsCss('.pvsheet .wsd')+'\n'+wsCss('#printView .wsd')+'\n.paper .wsd{font-size:13px}';document.head.appendChild(st);
})();
const wsDoc=(cfg,W)=>{const f=W?wsF(W):{};const M=(W&&W.meta)||{};const mem=M.mem||[];
 const bx=on=>`<span class="bx">${on?'✓':''}</span>`;const tasks=STEPS.filter(s=>cfg.s.includes(s.id));
 let got=0,tot=0;tasks.forEach(s=>(WSC[s.id]||[]).forEach((x,j)=>{tot++;if(W&&W.k&&W.k[s.id+'-'+j])got++;}));
 let h=`<div class="wsd"><div class="hd"><div class="tt frame"><span class="pf">QUEST BOARD · AI GAME LAB</span><b>${esc(cfg.t||'AI 教育遊戲開發學習單')}</b><span class="hp">${pix('heart','#e8473b','#ff8787',13).repeat(3)}${pix('coin','#ffcf3a','#fff3b0',13)}</span></div>
  <div class="mt frame"><span class="pf" style="font-size:6pt">MISSION INFO</span><br>授課教師：${esc(cfg.tc||'＿＿＿＿＿＿')}<br>日　　期：${esc(cfg.d||'＿＿＿＿＿＿')}<br>作答方式：${cfg.m==='g'?`分組（每組 ${cfg.n} 人）`:'個人'}</div></div>`;
 const heroCols=['#e8473b','#137a7f','#7048e8','#e8590c','#d6336c','#2f9e44'];
 if(cfg.m==='g'){h+=`<div class="party frame"><span class="lab pf">PARTY</span><span class="slot grp">組別 ${esc(M.grp||'')}</span>${Array.from({length:cfg.n},(_,i)=>{const m=mem[i]||{};return `<span class="slot">${pix('hero',heroCols[i%6],'#ffcf3a',14)}${m.name?`${esc(m.no||'')} ${esc(m.name)}${m.role?`<small>（${esc(m.role)}）</small>`:''}`:''}</span>`}).join('')}</div>`;}
 else{const m=mem[0]||{};h+=`<div class="party frame"><span class="lab pf">PLAYER</span><span class="slot">${pix('hero','#e8473b','#ffcf3a',14)}座號 ${esc(m.no||'')}</span><span class="slot">姓名 ${esc(m.name||'')}</span></div>`;}
 h+=`<div class="how"><span><b class="pf">1</b>討論</span><i>▶</i><span><b class="pf">2</b>想過、有共識就打勾</span><i>▶</i><span><b class="pf">3</b>寫下構想或決定</span><i>▶</i><span><b class="pf" style="background:#2fb344">★</b>過關得 XP</span></div>`;
 if(cfg.lock)h+=`<p class="lock"><b>本次指定任務</b>　${LOCKK.filter(([k])=>cfg.lock[k]).map(([k,l])=>`${l}：${esc(cfg.lock[k].split('\n')[0])}`).join('｜')}</p>`;
 tasks.forEach((s,idx)=>{const ph=PHASE[s.id]||['','#1d1b2e','#f3f1ea'];const L=WSC[s.id]||[];
  const chk=L.map((c,j)=>`<span>${bx(W&&W.k&&W.k[s.id+'-'+j])}${esc(c)}</span>`).join(' ');
  const idea=W?[((W.txt&&W.txt['idea_'+s.id])||'').trim(),...wsDecide(s,f).slice(0,3)].filter(Boolean).map(esc).join('；'):'';
  h+=`<div class="stage"><div class="no" style="background:${ph[1]}"><span class="pf">STAGE ${idx+1} · ${ph[0]}</span><b>${pix(s.id,ph[2],'#ffffff',15)}${esc(s.short)}</b></div><div class="ck" style="background:${ph[2]}">${chk}</div><div class="idea">${idea}<span class="xp pf">+${L.length*10} XP</span></div></div>`;});
 h+=`<div class="boss"><div class="k"><span class="pf">FINAL</span><span>${pix('chest','#c98a2b','#ffe066',16)} 成果寶箱</span></div><div class="bd">${W?'附件：給 AI 的完整開發提示詞（下一頁），整段貼給 Claude／ChatGPT／Gemini 即可開始製作。':'線上學習單按「產生成果」取得給 AI 的完整開發提示詞。本組最重要的一句需求：'}</div><div class="sc">自評：☆☆☆☆☆<br>教師評語：</div></div>
 <div class="exp"><span class="pf">EXP</span><span class="bar"><i style="width:${tot?Math.round(got/tot*100):0}%"></i></span><span class="pf">${got*10} / ${tot*10}</span></div>`;
 h+=`<p class="ft">${esc(DEVNOTE)}</p></div>`;
 if(W)h+=`<div class="wsd"><div class="pb"></div><h2 class="ap">附件：給 AI 的完整開發提示詞</h2><pre class="ap">${esc(masterPrompt(wsState(W)))}</pre></div>`;
 return h;};
const DOCCSS=wsCss('.wsd');
const dlDoc=(cfg,W)=>{const html=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><title>${esc(cfg.t)}</title><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]--><style>@page{size:21cm 29.7cm;margin:1.4cm 1.5cm 1.4cm 1.5cm}${DOCCSS}</style></head><body>${wsDoc(cfg,W)}</body></html>`;
 const who=W?(cfg.m==='g'?(W.meta&&W.meta.grp?'_第'+W.meta.grp+'組':''):((W.meta&&W.meta.mem&&W.meta.mem[0]&&W.meta.mem[0].name)?'_'+W.meta.mem[0].name:'')):'_空白';
 dl((cfg.t||'學習單').replace(/[\\/:*?"<>|\s]+/g,'')+who+'_'+stamp()+'.doc','﻿'+html,'application/msword');};
let printDoc=null;
const printWsDoc=(cfg,W)=>{printDoc=wsDoc(cfg,W);$('#printView').innerHTML=`<div class="wsdocp">${printDoc}</div>`;try{window.print();}catch(e){toast('請用瀏覽器選單的「列印」');}setTimeout(()=>{printDoc=null;},1500);};
const publicConfig=()=>{const {t,tc,d,m,n,s,lock}=wsCfg;return {t,tc,d,m,n,s,lock}};
const wsLink=()=>location.origin+location.pathname+'#ws='+b64e(publicConfig());const pvLink=()=>location.origin+location.pathname+'#pv='+b64e(publicConfig());

/* ===== 5. 標準 .docx（docx 函式庫）===== */
const loadScript=src=>new Promise((ok,no)=>{if(document.querySelector(`script[data-src="${src}"]`)){ok();return;}const s=document.createElement('script');s.src=src;s.dataset.src=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.head.appendChild(s);});
const dlDocx=async(cfg,W)=>{toast('產生 Word 檔中…');try{await loadScript('vendor/docx.iife.js?v=9.19.0');}catch(e){toast('無法載入 Word 元件，改下載 .doc');dlDoc(cfg,W);return;}
 const D=window.docx;const f=W?wsF(W):{};const M=(W&&W.meta)||{};const mem=M.mem||[];const tasks=STEPS.filter(s=>cfg.s.includes(s.id));
 const FONT='Microsoft JhengHei';const T=(t,o={})=>new D.TextRun({text:t,font:FONT,size:o.size||18,bold:!!o.bold,color:o.color});
 const P=(runs,o={})=>new D.Paragraph({children:Array.isArray(runs)?runs:typeof runs==='string'?[T(runs,o)]:[runs],spacing:{before:o.before||0,after:o.after||40},alignment:o.align});
 const B=(fill)=>({top:{style:'single',size:4,color:'888888'},bottom:{style:'single',size:4,color:'888888'},left:{style:'single',size:4,color:'888888'},right:{style:'single',size:4,color:'888888'}});
 const CW=10206;const dxa=w=>Math.round(CW*w/100);const cell=(children,o={})=>new D.TableCell({children:Array.isArray(children)?children:[children],width:o.w?{size:dxa(o.w),type:D.WidthType.DXA}:undefined,shading:o.fill?{fill:o.fill,type:D.ShadingType.CLEAR,color:'auto'}:undefined,margins:{top:60,bottom:60,left:100,right:100},verticalAlign:o.va||D.VerticalAlign.TOP,columnSpan:o.span,borders:B()});
 const tbl=(rows,pct)=>new D.Table({rows,width:{size:CW,type:D.WidthType.DXA},layout:D.TableLayoutType.FIXED,columnWidths:pct?pct.map(dxa):undefined});
 const bx=on=>on?'☑':'☐';const ch=[];
 ch.push(tbl([new D.TableRow({children:[cell([P(T('AI 教育遊戲開發任務地圖｜課堂學習單',{size:15,color:'FFCF3A'})),P(T(cfg.t||'AI 教育遊戲開發學習單',{size:34,bold:true,color:'FFFFFF'}))],{fill:'1D1B2E',w:64,va:D.VerticalAlign.CENTER}),
  cell([P(T(`授課教師：${cfg.tc||'＿＿＿＿＿＿'}`)),P(T(`日　　期：${cfg.d||'＿＿＿＿＿＿'}`)),P(T(`作答方式：${cfg.m==='g'?`分組（每組 ${cfg.n} 人）`:'個人'}`))],{fill:'FFCF3A',w:36,va:D.VerticalAlign.CENTER})]})],[64,36]));
 ch.push(P('',{after:60}));
 if(cfg.m==='g'){const cells=[cell(P(T('組別',{bold:true}),{align:D.AlignmentType.CENTER}),{fill:'F3F1EA',w:10}),cell(P(T(M.grp||'')),{w:10}),cell(P(T('組員',{bold:true}),{align:D.AlignmentType.CENTER}),{fill:'F3F1EA',w:10})];
  for(let i=0;i<cfg.n;i++){const m=mem[i]||{};cells.push(cell(P(T(m.name?`${m.no||''} ${m.name}${m.role?'（'+m.role+'）':''}`:'')),{w:70/cfg.n}));}
  ch.push(tbl([new D.TableRow({children:cells})],[10,10,10,...Array(cfg.n).fill(70/cfg.n)]));}
 else{const m=mem[0]||{};ch.push(tbl([new D.TableRow({children:[cell(P(T('座號',{bold:true})),{fill:'F3F1EA',w:12}),cell(P(T(m.no||'')),{w:38}),cell(P(T('姓名',{bold:true})),{fill:'F3F1EA',w:12}),cell(P(T(m.name||'')),{w:38})]})],[12,38,12,38]));}
 ch.push(P([T('① 討論 ',{bold:true}),T('每個任務先討論　'),T('② 打勾 ',{bold:true}),T('想過、有共識就打勾　'),T('③ 寫下 ',{bold:true}),T('右欄記下構想或決定')],{before:80,after:60,size:17}));
 if(cfg.lock)ch.push(P([T('本次指定　',{bold:true}),T(LOCKK.filter(([k])=>cfg.lock[k]).map(([k,l])=>`${l}：${cfg.lock[k].split('\n')[0]}`).join('｜'))],{after:60,size:17}));
 const rows=[new D.TableRow({tableHeader:true,children:['任務','思考檢核（想過就打勾）','我們的構想／決定'].map((t,i)=>cell(P(T(t,{bold:true,color:'FFFFFF'})),{fill:'1D1B2E',w:[15,46,39][i]}))})];
 tasks.forEach((s,idx)=>{const ph=PHASE[s.id]||['','1d1b2e','f3f1ea'];const chk=(WSC[s.id]||[]).map((c,j)=>`${bx(W&&W.k&&W.k[s.id+'-'+j])} ${c}`).join('　');
  const idea=W?[((W.txt&&W.txt['idea_'+s.id])||'').trim(),...wsDecide(s,f).slice(0,3)].filter(Boolean).join('；'):'';
  rows.push(new D.TableRow({children:[cell([P(T(ph[0],{size:14,color:'FFFFFF'})),P(T(`${idx+1}. ${s.short}`,{bold:true,color:'FFFFFF',size:19}))],{fill:ph[1].replace('#',''),w:15}),cell(P(T(chk,{size:17})),{fill:ph[2].replace('#',''),w:46}),cell([P(T(idea,{size:17})),P(''),P('')],{w:39})]}));});
 ch.push(tbl(rows,[15,46,39]));
 ch.push(P('',{after:60}));
 ch.push(tbl([new D.TableRow({children:[cell(P(T('成果',{bold:true})),{fill:'FFCF3A',w:15}),cell([P(T(W?'附件：給 AI 的完整開發提示詞（下一頁），整段貼給 Claude／ChatGPT／Gemini 即可開始製作。':'線上學習單按「產生成果」取得給 AI 的完整開發提示詞。本組最重要的一句需求：')),P('')],{w:57}),cell([P(T('自評：☆☆☆☆☆')),P(T('教師評語：'))],{fill:'F3F1EA',w:28})]})],[15,57,28]));
 ch.push(P(T(DEVNOTE,{size:13,color:'666666'}),{before:80}));
 if(W){ch.push(new D.Paragraph({children:[T('附件：給 AI 的完整開發提示詞',{bold:true,size:26})],pageBreakBefore:true,spacing:{after:120}}));masterPrompt(wsState(W)).split('\n').forEach(l=>ch.push(P(T(l,{size:17}),{after:20})));}
 const doc=new D.Document({creator:'AI 教育遊戲開發任務地圖',title:cfg.t,sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:800,bottom:800,left:850,right:850}}},children:ch}]});
 const blob=await D.Packer.toBlob(doc);const who=W?(cfg.m==='g'?(M.grp?'_第'+M.grp+'組':''):((mem[0]&&mem[0].name)?'_'+mem[0].name:'')):'_空白';
 const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=(cfg.t||'學習單').replace(/[\\/:*?"<>|\s]+/g,'')+who+'_'+stamp()+'.docx';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove();},1500);toast('已開始下載 .docx');};

/* ===== 6. QR Code 與投影畫面 ===== */
const showQR=async()=>{const url=wsLink();let img='';try{await loadScript('vendor/qrcode.min.js?v=1.5.4');img=await QRCode.toDataURL(url,{width:520,margin:1,color:{dark:'#1d1b2e',light:'#ffffff'}});}catch(e){}
 const ov=document.createElement('div');ov.className='qrov';ov.innerHTML=`<div class="qrbox"><p class="qrt">${esc(wsCfg.t)}</p><p class="qrs">用平板或手機掃描，開始線上學習單</p>${img?`<img src="${img}" alt="學習單 QR Code">`:'<p>無法產生 QR Code</p>'}<p class="qru">${esc(url.replace(/^https?:\/\//,'').slice(0,60))}…</p><div class="mpbtns" style="justify-content:center"><button class="pri" id="qrCopy">複製連結</button>${img?`<a class="btn" id="qrDl" download="學習單QR.png" href="${img}">下載 QR 圖</a>`:''}<button id="qrFs">全螢幕投影</button><button id="qrX">關閉</button></div></div>`;
 document.body.appendChild(ov);ov.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b&&e.target===ov){ov.remove();return;}if(!b)return;
  if(b.id==='qrCopy')copy(url);else if(b.id==='qrFs'){try{await ov.requestFullscreen();}catch(_){toast('此瀏覽器不支援全螢幕');}}else if(b.id==='qrX'){if(document.fullscreenElement)document.exitFullscreen();ov.remove();}});};

/* ===== 8. 成效分析小工具 ===== */
const parseCSV=txt=>{const lines=txt.replace(/^\ufeff/,'').split(/\r?\n/).filter(l=>l.trim()&&!l.startsWith('#'));const head=lines[0].split(',').map(x=>x.trim());return lines.slice(1).map(l=>{const c=l.split(',');const o={};head.forEach((h,i)=>o[h]=(c[i]||'').trim());return o;});};
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN;const sd=a=>{if(a.length<2)return NaN;const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1));};
const tDist=(t,df)=>{/* 雙尾 p 值，Student t 的近似（Abramowitz–Stegun 不完全 beta） */const x=df/(df+t*t);const ib=(a,b,x)=>{const lb=Math.log(x)*a+Math.log(1-x)*b-lgam(a)-lgam(b)+lgam(a+b);const cf=(a,b,x)=>{let f=1,c=1,d=1-(a+b)*x/(a+1);d=1/d;f=d;for(let m=1;m<200;m++){const m2=2*m;let aa=m*(b-m)*x/((a+m2-1)*(a+m2));d=1+aa*d;d=1/d;c=1+aa/c;f*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+m2+1));d=1+aa*d;d=1/d;c=1+aa/c;const del=d*c;f*=del;if(Math.abs(del-1)<1e-10)break;}return f;};return x<(a+1)/(a+b+2)?Math.exp(lb)*cf(a,b,x)/a:1-Math.exp(lb)*cf(b,a,1-x)/b;};
 const lgam=z=>{const g=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5];let x=z,y=z,t=x+5.5;t-=(x+0.5)*Math.log(t);let s=1.000000000190015;for(let j=0;j<6;j++)s+=g[j]/++y;return -t+Math.log(2.5066282746310005*s/x);};return ib(df/2,0.5,x);};
const analyze=rows=>{const by=Object.create(null);rows.forEach(r=>{const s=r.seat||r['座號']||'';if(!s)return;(by[s]=by[s]||{seat:s,pre:Object.create(null),post:Object.create(null),game:[],topics:Object.create(null),miscon:0,n:0}).n++;const ph=r.phase||'';if(!/^[01]$/.test(String(r.correct).trim())||!String(r.item??'').trim())throw Error('CSV');const ok=+r.correct;const tp=r.topic||'';
  if((ph==='pre'||ph==='post')&&Object.hasOwn(by[s][ph],r.item))throw Error('duplicate');if(ph==='pre')by[s].pre[r.item]=ok;else if(ph==='post')by[s].post[r.item]=ok;else by[s].game.push(ok);
  if(tp&&(ph==='pre'||ph==='post')){const t=by[s].topics[tp]=by[s].topics[tp]||{pre:[],post:[]};if(ph==='pre')t.pre.push(ok);else if(ph==='post')t.post.push(ok);}if(+r.miscon)by[s].miscon++;});
 const st=Object.values(by).map(x=>{const p=Object.values(x.pre),q=Object.values(x.post);const pre=p.length?mean(p)*100:NaN,post=q.length?mean(q)*100:NaN;return {...x,preP:pre,postP:post,g:pre<100?(post-pre)/(100-pre):NaN};}).filter(x=>!isNaN(x.preP)&&!isNaN(x.postP));
 const pre=st.map(x=>x.preP),post=st.map(x=>x.postP),diff=st.map(x=>x.postP-x.preP);const n=st.length;const md=mean(diff),sdd=sd(diff);const t=n>1&&sdd>0?md/(sdd/Math.sqrt(n)):NaN;const p=Number.isFinite(t)?tDist(Math.abs(t),n-1):NaN;const d=n>1&&sdd>0?md/sdd:NaN;
 const gain=mean(pre)<100?(mean(post)-mean(pre))/(100-mean(pre)):NaN;const topics=Object.create(null);st.forEach(x=>Object.entries(x.topics).forEach(([k,v])=>{const o=topics[k]=topics[k]||{pre:[],post:[]};o.pre.push(...v.pre);o.post.push(...v.post);}));
 return {n,st,pre:mean(pre),post:mean(post),sdPre:sd(pre),sdPost:sd(post),t,df:n-1,p,d,gain,topics,miscon:st.reduce((a,x)=>a+x.miscon,0)};};
const fmt=(x,k=2)=>isNaN(x)?'—':x.toFixed(k);
const renderAnalysis=R=>{const lvl=g=>isNaN(g)?'—':g>=.7?'高':g>=.3?'中':'低';const dl=d=>isNaN(d)?'需多筆且差值有變異':Math.abs(d)>=.8?'大':Math.abs(d)>=.5?'中':Math.abs(d)>=.2?'小':'極小';
 const bars=(a,b,l)=>`<div class="abar"><span>${esc(l)}</span><i style="width:${a}%"><b>前 ${fmt(a,0)}%</b></i><i class="po" style="width:${b}%"><b>後 ${fmt(b,0)}%</b></i></div>`;
 let h=`<div class="stat"><div><b>${R.n}</b><span>人</span></div><div><b>${fmt(R.pre,1)}%</b><span>前測平均（SD ${fmt(R.sdPre,1)}）</span></div><div><b>${fmt(R.post,1)}%</b><span>後測平均（SD ${fmt(R.sdPost,1)}）</span></div><div><b>${fmt(R.gain)}</b><span>學習增益 g（${lvl(R.gain)}）</span></div><div><b>${fmt(R.d)}</b><span>效果量 d（${dl(R.d)}）</span></div><div><b>${fmt(R.t)}</b><span>t(${R.df})，p ${R.p<.001?'< .001':'= '+fmt(R.p,3)}</span></div></div>`;
 h+=`<h4>各學習目標答對率</h4>${Object.entries(R.topics).map(([k,v])=>v.pre.length&&v.post.length?bars(mean(v.pre)*100,mean(v.post)*100,k):'<p>'+esc(k)+'（缺少前測或後測，不比較）</p>').join('')||'<p class="optnote">CSV 沒有 topic 欄位</p>'}`;
 h+=`<h4>每位學生</h4><div class="scroll"><table class="stack"><thead><tr><th>代號</th><th>前測</th><th>後測</th><th>g</th><th>遊戲答對</th><th>選到迷思選項</th></tr></thead><tbody>${R.st.map(x=>`<tr><td>${esc(x.seat)}</td><td>${fmt(x.preP,0)}%</td><td>${fmt(x.postP,0)}%</td><td>${fmt(x.g)}</td><td>${x.game.length?fmt(mean(x.game)*100,0)+'%':'—'}</td><td>${x.miscon}</td></tr>`).join('')}</tbody></table></div>`;
 h+=`<p class="optnote">學習增益 g = (後測 − 前測) ÷ (100 − 前測)，≥ .7 高、.3–.7 中、&lt; .3 低（Hake, 1998）；效果量 d：.2 小、.5 中、.8 大（Cohen, 1988）；成對樣本 t 檢定為雙尾。請檢視配對差值的分布與離群值，不能只憑人數選擇檢定。前測平均滿分時 g 無定義，差值沒有變異時不報 t 與 d。選到特定錯項只能作為迷思線索。單組前後測無法單獨證明遊戲造成進步，未配對資料不列入。</p>`;
 return h;};
const analysisText=R=>`成效分析（n = ${R.n}）\n前測平均 ${fmt(R.pre,1)}%（SD ${fmt(R.sdPre,1)}），後測平均 ${fmt(R.post,1)}%（SD ${fmt(R.sdPost,1)}）。\n成對樣本 t 檢定：t(${R.df}) = ${fmt(R.t)}，p ${R.p<.001?'< .001':'= '+fmt(R.p,3)}；效果量 Cohen's d = ${fmt(R.d)}；標準化學習增益 g = ${fmt(R.gain)}。\n各學習目標：\n${Object.entries(R.topics).map(([k,v])=>`- ${k}：前測 ${fmt(mean(v.pre)*100,0)}% → 後測 ${fmt(mean(v.post)*100,0)}%`).join('\n')}\n選到迷思選項次數：${R.miscon}。`;
let lastR=null;
const renderAnalysisPage=()=>{$('#anBox').innerHTML=`<p class="lead">在本機讀取去識別化的遊戲 CSV（一位學生一個檔，可一次選多個），或貼上內容。格式：<code>seat,phase,item,topic,choice,correct,ms,miscon</code>（phase 為 pre／post／g-關卡）。範例遊戲「夜市小老闆」的 CSV 可直接使用。</p>
 <div class="mpbtns"><label class="btnlike pri" for="anFile">選擇 CSV 檔<input type="file" id="anFile" accept=".csv,text/csv" multiple></label><button id="anDemo">載入示範資料</button><button id="anClear">清除</button></div>
 <textarea id="anText" placeholder="或把 CSV 內容貼在這裡，然後按「分析」" style="width:100%;min-height:90px;margin-top:10px;font:13px ui-monospace,monospace;padding:10px;border:1.5px solid var(--line);border-radius:10px;background:var(--bg);color:inherit;box-sizing:border-box"></textarea>
 <div class="mpbtns"><button class="pri" id="anRun">分析</button><button id="anCopy" hidden>複製分析摘要</button><button id="anAI" hidden>複製給 AI 的分析提示詞</button></div><div id="anOut"></div>`;};
const demoCSV=()=>{let o='seat,phase,item,topic,choice,correct,ms,miscon\n';const T=['百分率','折扣','利潤','利息','折扣'];for(let s=1;s<=12;s++){for(let i=1;i<=5;i++){const ok=Math.random()<.45?1:0;o+=`${s},pre,${i},${T[i-1]},A,${ok},${4000+Math.floor(Math.random()*6000)},${!ok&&i==2&&Math.random()<.6?1:0}\n`;}for(let i=1;i<=5;i++){const ok=Math.random()<.85?1:0;o+=`${s},post,${i},${T[i-1]},B,${ok},${3000+Math.floor(Math.random()*4000)},${!ok&&i==2&&Math.random()<.3?1:0}\n`;}}return o;};
const runAnalysis=txt=>{lastR=null;$('#anCopy').hidden=$('#anAI').hidden=true;try{const rows=parseCSV(txt);if(!rows.length)throw 0;const R=analyze(rows);if(!R.n)throw 0;lastR=R;$('#anOut').innerHTML=renderAnalysis(R);$('#anCopy').hidden=false;$('#anAI').hidden=false;}catch(e){$('#anOut').innerHTML='<p class="optnote">讀不到資料：請確認有 seat、phase、item、correct 欄位，且 phase 含 pre 與 post，correct 只能是 0 或 1。每人每階段的測驗題號不能重複。</p>';}};

/* ===== 11. 新手導覽與載入範例 ===== */
const EXAMPLE={"f": {"subject": "數學", "grade": "國小六年級，26 人", "unit": "小學生理財：百分率、折扣、利息與投資風險", "time": "10–15 分鐘", "goals": "學生能用百分率計算利潤與售價。\n學生能計算打折後的價格並比較不同方案。\n學生能分辨並計算單利與複利。\n學生能說出存款與投資的差別，以及分散風險的意義。", "prior": "已學過小數乘法與百分率的意義；常把「打八折」誤以為減去 80%，也常忘記把利潤加回成本。", "context": "課中練習、分組競賽", "device": "平板", "gametype": "經營模擬（商店、農場、餐廳）", "story": "在夜市擺攤三天，從開攤定價、週年慶打折，到把賺到的錢存進銀行或投資", "role": "玩家是夜市攤位的小老闆，答對題目就能賺錢", "control": "點選", "levels": "3 天（定價 → 折扣 → 存錢與投資），共 10 題", "score": "答對加分、星等評分", "limit": "生命值", "right": "音效、加分特效、稱讚語", "wrong": "給提示、顯示解析", "reward": "星等", "ending": "總分、錯題回顧、再玩一次", "preN": "5", "postN": "5", "qtype": "選擇題", "bank": "自編題目、AI 生成後人工核對", "storage": "不儲存，截圖繳交", "style": "扁平向量", "keywords": "flat vector illustration, clean shapes", "palette": "#1F2340（夜空）、#FFCF3A（燈籠）、#E8473B（攤位）", "font": "思源黑體 Noto Sans TC", "hero": "綁頭巾的夜市小老闆，熱情、愛算數，口頭禪「算清楚才不會虧本！」", "ratio": "自適應", "ui": "開始按鈕、分數列、生命值、進度條、過關畫面", "tCode": "Claude", "tImg": "ChatGPT 圖像", "tSound": "Suno", "tVoice": "", "platform": "GitHub Pages", "url": "https://profchwu.github.io/AIgameplan/examples/finance/", "bug1": "第 2 天比較兩種折扣的題目，AI 給的正確答案錯了（應該是 B 方案 63 元較便宜）", "bug2": "手機直向時攤位插圖太大，選項被擠到畫面下方", "bug3": "", "ecd": "目標 1 用百分率算利潤與售價 → 第 1 天定價任務 → 各題對錯、作答時間、提示次數 → 後測利潤題答對率 ≥ 80%\n目標 2 計算折扣並比較方案 → 第 2 天折扣任務 → 各題對錯、是否選「減去 80%」迷思選項 → 迷思選項比例由前測到後測下降\n目標 3 計算單利與複利 → 第 3 天存錢任務 → 各題對錯、嘗試次數 → 後測利息題答對率 ≥ 75%\n目標 4 說出分散風險的意義 → 第 3 天投資題 → 是否選分散投資、作答時間 → 答對率 ≥ 90%", "logvars": "座號／組別、前測總分、後測總分、各題對錯（對應學習目標）、遊戲得分／星等、每題作答時間、提示使用次數、錯誤選項（對應迷思）、總遊玩時間、問卷各題分數", "svdim": "情意（動機、態度、自我效能）、介面 UI／UX（可用性）", "svwhy": "研究問題一「遊戲能否提升理財學習動機」→ 情意構面，依 ARCS 動機模式選 IMMS；研究問題二「國小六年級能否順利操作」→ 介面構面，用 SUS。", "theory": "Kirkpatrick 四層次評鑑模式、ARCS 動機模式", "design": "單組前後測設計", "analysis": "成對樣本 t 檢定（前後測）、效果量 Cohen’s d、標準化學習增益 g（Hake, 1998）、迷思錯誤率前後變化、問卷構面平均數與信度（Cronbach’s α）", "r1": "10 分鐘就有可玩的原型，題目、解析與插圖一次產生", "r2": "逐題驗算時發現 1 題答案錯誤，題目數值也要符合六年級課本", "r3": "加入全班排行榜，並把成績自動送到 Google 試算表"}, "c": {}, "sv": ["arcs", "sus"]};
const loadExample=()=>{state={f:{...EXAMPLE.f},c:{},sv:[...EXAMPLE.sv]};STEPS.forEach(s=>s.checks.forEach((c,j)=>state.c[s.id+'-'+j]=true));save();location.hash='#s1';location.reload();};
const TOUR=[['① 從第 1 關走到第 10 關','先依序完成十個關卡，一關一頁。多數選項直接<b>勾選</b>；空白欄位按 <kbd>Tab</kbd> 帶入預設值，不用打字。'],['② 自動變成提示詞','你填的內容會帶進每一關的 AI 提示詞；最後「匯出」頁會整合成<b>一則完整開發提示詞</b>，貼給 AI 就能做出遊戲。'],['③ 五個獨立工具','頁首「獨立工具」：<b>課堂學習單</b>（上課用，個人或分組）、<b>成效分析</b>（本機開啟遊戲 CSV 算前後測）、<b>隨機遊戲</b>（只填單元，隨機產生完整提示詞）、<b>任務江湖</b>（探索地圖完成規劃）、<b>3D 建模比較</b>（旋轉角色，觀察網格與貼圖）。建議先從第 1 關走到第 10 關。']];
const showTour=()=>{let i=0;const ov=document.createElement('div');ov.className='qrov';const draw=()=>{ov.innerHTML=`<div class="qrbox tour"><p class="qrs">新手導覽 ${i+1} / ${TOUR.length}</p><h3>${TOUR[i][0]}</h3><p>${TOUR[i][1]}</p><div class="mpbtns" style="justify-content:center"><button id="tEx">載入理財範例看看</button>${i<TOUR.length-1?'<button class="pri" id="tNext">下一步</button>':'<button class="pri" id="tDone">開始使用</button>'}<button id="tSkip">略過</button></div></div>`;};draw();document.body.appendChild(ov);
 ov.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='tNext'){i++;draw();}else if(b.id==='tEx'){localStorage.setItem('aiEduTour','1');loadExample();}else{localStorage.setItem('aiEduTour','1');ov.remove();}});};

/* ===== Google 試算表收件 ===== */
function readWorksheet(token){
 if(token.length>60000)throw Error('link');
 const x=b64d(token);
 if(!x||!Array.isArray(x.s)||x.s.length>10||!x.s.every(k=>STEPS.some(t=>t.id===k))||!['i','g'].includes(x.m))throw Error('config');
 const n=Number(x.n??4);
 if(!Number.isInteger(n)||n<2||n>6)throw Error('group');
 const str=v=>typeof v==='string'?v:'';
 return {t:str(x.t),tc:str(x.tc),d:str(x.d),m:x.m,n,s:[...new Set(x.s)],
 lock:x.lock?Object.fromEntries(LOCKK.map(([k])=>[k,str(x.lock[k])])):null};
}
/* ===== 隨機遊戲：只設定單元主題，其餘隨機產生 ===== */
const pick=a=>a[Math.floor(Math.random()*a.length)];
const pickN=(a,n)=>[...a].sort(()=>Math.random()-.5).slice(0,n);
const randState=(topic,grade)=>{topic=(topic||'').trim()||'百分率的應用';
 const g=pick(GAMES),st=pick(STYLES);const H=Math.floor(Math.random()*360);
 const grd=grade||pick(['國小三年級','國小四年級','國小五年級','國小六年級','國中一年級','國中二年級']);
 const hero=pick(['小探險家','好奇的小機器人','會說話的貓頭鷹','見習魔法師','太空小隊長','夜市小老闆','森林守護者','小偵探']);
 const place=pick(['神秘島嶼','未來城市','古代王國','海底基地','魔法學院','熱鬧夜市','太空站','叢林遺跡']);
 const goal=pick(['收集所有寶石','修好故障的機器','解救被困的夥伴','打開最後一道門','讓城市恢復光明','贏得全國大賽']);
 const multi=k=>pickN(OPTS[k][1],1+Math.floor(Math.random()*2)).join('、');
 const SUBJ=[['數學',/分數|小數|百分|乘|除|加|減|幾何|面積|體積|方程|比例|機率|統計|函數|座標|角|三角/],['自然科學',/光|植物|動物|電|磁|力|水|天氣|地球|星|細胞|化學|物質|能量|生態|聲音|熱/],['社會',/台灣|臺灣|歷史|地理|地形|文化|經濟|政治|理財|法律|社區|朝代|世界/],['英語文',/英文|英語|English|單字|文法/i],['國語文',/成語|詩|作文|閱讀|修辭|字|注音|文言/],['科技（資訊）',/程式|運算|資訊|AI|網路|機器人/],['健康與體育',/運動|健康|營養|安全|體育/],['藝術',/音樂|美術|繪畫|色彩|表演/]];
 const subj=(SUBJ.find(([,r])=>r.test(topic))||['依單元判斷'])[0];
 const f={subject:subj,grade:`${grd}，約 ${pick([24,26,28,30])} 人`,unit:topic,time:pick(OPTS.time[1]),
  goals:`學生能說出「${topic}」的重要概念與名詞。\n學生能運用「${topic}」解決生活情境中的問題。\n學生能辨認關於「${topic}」的常見錯誤想法。`,
  prior:`請依「${topic}」判斷學生的先備知識，並把常見迷思設計成錯誤選項與解析。`,context:multi('context'),device:pick(OPTS.device[1]),
  gametype:g[1],why:`「${g[1]}」適合${g[2]}，可以讓學生反覆練習「${topic}」。`,
  mech:pick(MECH)[1],story:`在${place}裡，玩家要運用「${topic}」的知識${goal}`,role:`玩家是${hero}，每完成一個挑戰就離目標更近一步`,
  control:multi('control'),levels:pick(OPTS.levels[1]),score:multi('score'),limit:pick(OPTS.limit[1]),right:multi('right'),wrong:'給提示、顯示解析',reward:multi('reward'),ending:'總分、錯題回顧、再玩一次',
  preN:pick(['5','10']),postN:'',qtype:multi('qtype'),bank:'AI 生成後人工核對',storage:pick(STORE.map(x=>x[1])),
  ecd:`目標 1 說出「${topic}」的概念 → 第 1 關辨認任務 → 各題對錯、作答時間 → 後測答對率 ≥ 80%\n目標 2 運用「${topic}」解決問題 → 後段關卡應用任務 → 各題對錯、嘗試次數、提示次數 → 平均嘗試 ≤ 1.5 次\n目標 3 辨認常見錯誤 → 迷思選項設計 → 錯誤選項（迷思代碼） → 迷思錯誤率由前測到後測下降`,
  logvars:'座號／組別、前測總分、後測總分、各題對錯（對應學習目標）、每題作答時間、'+pickN(['嘗試次數','提示使用次數','錯誤選項（對應迷思）','關卡完成與通關時間','總遊玩時間','重玩次數'],3).join('、'),
  style:st[1],keywords:st[2],palette:`${hsl2hex(H,60,40)}（主）、${hsl2hex(H+30,40,94)}（輔）、${hsl2hex(H+180,78,55)}（強調）`,font:pick(OPTS.font[1]),
  hero:`${hero}，個性${pick(['勇敢','樂觀','好奇','冷靜','熱心'])}，口頭禪「${pick(['一起出發吧！','再想一次就對了！','答案就在線索裡！','別放棄！'])}」`,ratio:pick(OPTS.ratio[1]),ui:multi('ui'),
  tCode:pick(OPTS.tCode[1]),tImg:pick(OPTS.tImg[1]),tSound:pick(OPTS.tSound[1]),tVoice:'',platform:pick(PLAT.map(x=>x[0])),
  theory:'Kirkpatrick 四層次評鑑模式、'+pick(['ARCS 動機模式','心流理論（EGameFlow）','認知負荷理論','科技接受模式 TAM']),design:'單組前後測設計',
  analysis:'成對樣本 t 檢定（前後測）、效果量 Cohen’s d、標準化學習增益 g（Hake, 1998）、各學習目標答對率比較'};
 f.postN=f.preN;f.mechrule=MECH.find(m=>m[1]===f.mech)[5];
 const sv=[pick(INST.filter(I=>['aff','game'].includes(I.cat))).id,pick(INST.filter(I=>I.cat==='ui'&&I.id!=='nielsen'&&I.id!=='cvi')||INST).id].filter(Boolean);
 f.svdim=[...new Set(sv.map(id=>({ui:'介面 UI／UX（可用性）',aff:'情意（動機、態度、自我效能）',game:'遊戲體驗（心流、沉浸）'})[INST.find(I=>I.id===id).cat]))].join('、');
 f.svwhy=`想了解遊戲是否提升學生學習「${topic}」的${f.svdim.includes('情意')?'動機':'投入程度'}，以及介面是否好用。`;
 return {f,c:{},sv:[...new Set(sv)]};};
let RS=null;
const renderRand=()=>{if(!RS){$('#randOut').innerHTML='';return;}const f=RS.f,g=GAMES.find(x=>x[1]===f.gametype),st=STYLES.findIndex(x=>x[1]===f.style);
 const card=(t,v,ic='')=>`<div class="rc">${ic}<b>${t}</b><span>${esc(v)}</span></div>`;
 $('#randOut').innerHTML=`<div class="rgrid">
  <div class="rc big">${gIcon(GAMES.indexOf(g),'#e8590c')}<b>遊戲類型</b><span>${esc(f.gametype)}</span><small>${esc(g?g[2]:'')}</small></div>
  <div class="rc big">${styleIcon(st,'r')}<b>視覺風格</b><span>${esc(f.style)}</span><small>${esc(f.keywords)}</small></div>
  ${card('故事',f.story)}${card('玩家角色',f.role)}${card('操作與關卡',`${f.control}｜${f.levels}`)}${card('計分與獎勵',`${f.score}｜${f.reward}`)}
  ${card('前後測',`各 ${f.preN} 題｜${f.qtype}`)}${card('問卷',RS.sv.map(id=>INST.find(I=>I.id===id).name).join('、'))}
  ${card('色票',f.palette)}${card('發布',f.platform)}</div>
  <div class="mp" style="margin-top:14px"><div class="mphead"><b>完整開發提示詞</b><span>${masterPrompt(RS).length.toLocaleString()} 字</span></div><textarea id="randMP" readonly>${esc(masterPrompt(RS))}</textarea>
  <div class="mpbtns"><button class="pri" id="randCopy">複製提示詞</button><button id="randTxt">下載 .txt</button><button id="randApply">套用到 10 個關卡再修改</button></div></div>`;};

/* 老師端：產生學習單 */
const renderWsGen=()=>{const c=wsCfg;$('#wsGen').innerHTML=`
 <div class="grid">
  <label class="f">學習單標題<input type="text" data-cfg="t" value="${esc(c.t)}"></label>
  <label class="f">授課教師<input type="text" data-cfg="tc" value="${esc(c.tc)}" placeholder="例：吳智鴻 教授"></label>
  <label class="f">上課日期<input type="date" data-cfg="d" value="${esc(c.d)}"></label>
  <div class="f"><b>作答方式</b><div class="chips"><label class="opt mini"><input type="radio" name="wsm" value="i" ${c.m==='i'?'checked':''}><span>個人</span></label><label class="opt mini"><input type="radio" name="wsm" value="g" ${c.m==='g'?'checked':''}><span>分組</span></label>
   <label class="opt mini" ${c.m==='g'?'':'hidden'} id="wsnWrap"><span>每組</span><select data-cfg="n">${[2,3,4,5,6].map(n=>`<option ${c.n==n?'selected':''}>${n}</option>`).join('')}</select><span>人</span></label></div></div>
 </div>
 <div class="f" style="margin-top:12px"><b>包含哪些任務（關卡）</b><div class="chips">${STEPS.map((s,i)=>`<label class="opt mini"><input type="checkbox" data-wss="${s.id}" ${c.s.includes(s.id)?'checked':''}><span>${i+1} ${s.short}</span></label>`).join('')}</div>
  <div class="chips"><button type="button" id="wsAll">全選</button><button type="button" id="wsCore">只選 1–8 規劃任務</button></div></div>
 <label class="opt" style="margin-top:6px"><input type="checkbox" id="wsLock" ${c.lock?'checked':''}><span>帶入我在第 1 關填的學科、年級、單元與學習目標，學生不用再填<small>${c.lock?esc(LOCKK.map(([k])=>c.lock[k]).filter(Boolean).join('／')||'第 1 關尚未填寫'):'適合全班做同一個單元'}</small></span></label>
 <div class="mpbtns" style="margin-top:14px"><button class="pri" id="wsCopyLink">複製學生線上填寫連結</button><a class="btn" id="wsOpen" target="_blank" rel="noopener" href="${esc(wsLink())}">開啟線上學習單</a><button id="wsDocx0">下載 Word（.docx，空白）</button><button id="wsQR">QR Code／投影</button><button id="wsPdf0">列印／PDF（空白）</button></div>
 <p class="optnote" style="margin-top:6px">學生打開連結即可線上填寫（自動儲存在自己的裝置），完成後可產生成果並下載 Word／PDF 繳交。修改上面的設定後，請重新複製連結。</p>
 <p class="optnote"><b>公開版只在本機填寫。</b>本頁不會寄出作答。請下載 Word 或 PDF，透過校方指定平台繳交。分享連結會包含教師欄位及指定任務，請使用代號，不要輸入個資。</p>
 <div class="pvbox"><a class="btn pri" id="wsPv" target="_blank" rel="noopener" href="${esc(pvLink())}">👁 全頁預覽學習單（新分頁）</a><span class="optnote">以整頁顯示，和列印／PDF 完全相同；修改設定後重新點一次即可。</span></div>`;};
const refreshWsGen=()=>{saveCfg();$('#wsOpen').href=wsLink();$('#wsPv').href=pvLink();$('#wsnWrap').hidden=wsCfg.m!=='g';};

/* 學生端：線上填寫 */
let WS=null,WSKEY='';
const saveWS=()=>{try{localStorage.setItem(WSKEY,JSON.stringify(WS));$('#wsSaved').textContent='草稿已存於本機，請勿填入敏感資料';}catch(e){$('#wsSaved').textContent='此瀏覽器無法儲存，請記得下載 Word 檔';}};
const wsInput=(k,l,t,hint)=>{const sel=WS.sel[k]||[],oth=WS.oth[k]||'',txt=WS.txt[k]||'';
 if(t==='opt'||t==='store'||t==='plat'){const o=t==='opt'?OPTS[k]:[0,(t==='store'?STORE.map(x=>[x[1],x[2]]):PLAT.map(x=>[x[0],x[1]]))];const multi=o[0];
  return `<fieldset class="wq"><legend>${esc(l)}<span class="tag">${multi?'可複選':'單選'}</span></legend><div class="wopts">${o[1].map(v=>{const [val,sub]=Array.isArray(v)?v:[v,''];return `<label class="wo"><input type="${multi?'checkbox':'radio'}" name="w-${k}" data-wsel="${k}" value="${esc(val)}" ${sel.includes(val)?'checked':''}><span>${esc(val)}${sub?`<small>${esc(sub)}</small>`:''}</span></label>`}).join('')}
   <label class="wo oth"><span>其他</span><input type="text" data-woth="${k}" value="${esc(oth)}" placeholder="自行填寫"></label></div></fieldset>`;}
 if(t==='game')return `<fieldset class="wq"><legend>${esc(l)}<span class="tag">8 大類、95 種</span></legend><select data-wtxt="gametype"><option value="">— 請選擇遊戲類型 —</option>${SUPER.map(x=>`<optgroup label="${esc(x[0])}">${GAMES.filter(g=>x[3].includes(g[0])).map(g=>`<option value="${esc(g[1])}" ${txt===g[1]?'selected':''}>${esc(g[0])}｜${esc(g[1])}　${'★'.repeat(g[3])}</option>`).join('')}</optgroup>`).join('')}</select><p class="optnote" id="wgInfo"></p></fieldset>`;
 if(t==='style'){const cats=[...new Set(STYLES.map(x=>x[0]))];return `<fieldset class="wq"><legend>${esc(l)}<span class="tag">${STYLES.length} 種</span></legend><select data-wtxt="style"><option value="">— 請選擇視覺風格 —</option>${cats.map(c=>`<optgroup label="${esc(c)}">${STYLES.filter(x=>x[0]===c).map(x=>`<option value="${esc(x[1])}" ${txt===x[1]?'selected':''}>${esc(x[1])}（${esc(x[3])}）</option>`).join('')}</optgroup>`).join('')}</select><p class="optnote" id="wsInfo"></p></fieldset>`;}
 if(t==='survey')return `<fieldset class="wq"><legend>${esc(l)}</legend>${CATS.map(([cid,cn,col])=>`<div class="wcat"><b style="color:${col}">${esc(cn)}</b><div class="wopts">${INST.filter(I=>I.cat===cid).map(I=>`<label class="wo"><input type="checkbox" data-wsv="${I.id}" ${(WS.sv||[]).includes(I.id)?'checked':''}><span>${esc(I.name)}<small>${esc(I.purpose||'')}</small></span></label>`).join('')}</div></div>`).join('')}</fieldset>`;
 const ph=DEF[k]?defPh(k):(hint||'');return `<label class="wq f">${esc(l)}${t==='area'?`<textarea data-wtxt="${k}" placeholder="${esc(ph)}">${esc(txt)}</textarea>`:`<input type="text" data-wtxt="${k}" placeholder="${esc(ph)}" value="${esc(txt)}">`}</label>`;};
const wsInfo=()=>{const f=wsF(WS);const g=GAMES.find(x=>x[1]===f.gametype);const gi=$('#wgInfo');if(gi)gi.textContent=g?`${(superOf(g[0])||[''])[0]} › ${g[0]}｜適合：${g[2]}｜製作難度 ${'★'.repeat(g[3])}`:'';const st=STYLES.find(x=>x[1]===f.style);const si=$('#wsInfo');if(si)si.textContent=st?`英文關鍵字：${st[2]}`:'';};
const wsProgress=()=>{const c=wsCfg;const tasks=STEPS.filter(s=>c.s.includes(s.id));let tot=0,got=0;tasks.forEach(s=>(WSC[s.id]||[]).forEach((x,j)=>{tot++;if(WS.k&&WS.k[s.id+'-'+j])got++;}));
 $('#wsPct').textContent=`思考檢核：已勾 ${got} / ${tot} 項`;const miss=mpMissing(wsState(WS));$('#wsMiss').innerHTML=miss.length?`產生成果前建議補上：${miss.map(([,,l])=>`<span>${esc(l)}</span>`).join('')}`:'必填項目都完成了，可以產生成果。';};
const renderWsFill=()=>{const c=wsCfg;const tasks=STEPS.filter(s=>c.s.includes(s.id));
 const mem=c.m==='g'?`<div class="wmem"><label class="f">組別<input type="text" data-wmeta="grp" value="${esc(WS.meta.grp||'')}" placeholder="例：3"></label>
  <table class="wtab"><thead><tr><th>代號</th><th>化名</th><th>分工</th></tr></thead><tbody>${Array.from({length:c.n},(_,i)=>{const m=WS.meta.mem[i]||{};return `<tr><td><input type="text" data-wmem="${i}-no" value="${esc(m.no||'')}" aria-label="第 ${i+1} 位代號"></td><td><input type="text" data-wmem="${i}-name" value="${esc(m.name||'')}" aria-label="第 ${i+1} 位化名"></td><td><select data-wmem="${i}-role" aria-label="第 ${i+1} 位分工"><option value="">— 分工 —</option>${ROLES.map(r=>`<option ${m.role===r?'selected':''}>${r}</option>`).join('')}</select></td></tr>`}).join('')}</tbody></table></div>`
  :`<div class="grid"><label class="f">代號<input type="text" data-wmem="0-no" value="${esc((WS.meta.mem[0]||{}).no||'')}"></label><label class="f">化名<input type="text" data-wmem="0-name" value="${esc((WS.meta.mem[0]||{}).name||'')}"></label></div>`;
 $('#wsfill').innerHTML=`<div class="wrap">
  <div class="wshead"><p class="devline">國立清華大學數理教育研究所 吳智鴻教授開發<span>AI 教育遊戲開發任務地圖 ${'v4.8.0'}</span></p><h1>${esc(c.t)}</h1><p class="meta">授課教師：${esc(c.tc||'—')}　日期：${esc(c.d)}　作答方式：${c.m==='g'?`分組（每組 ${c.n} 人）`:'個人'}　<span id="wsSaved"></span></p></div>
  <section class="wcard"><h2>${c.m==='g'?'小組資料':'個人資料'}</h2><p>請用課堂代號或化名，不填真名或敏感資料。草稿保留到手動清除。本頁不會將作答寄給老師。GitHub Pages 會為安全目的記錄訪客 IP。</p>${mem}</section>
  ${c.lock?`<section class="wcard"><h2>本次指定</h2><table class="wtab">${LOCKK.filter(([k])=>c.lock[k]).map(([k,l])=>`<tr><th>${l}</th><td>${esc(c.lock[k]).replace(/\n/g,'<br>')}</td></tr>`).join('')}</table></section>`:''}
  <p class="wsintro">每個任務：<b>先討論</b> → 想過的項目<b>打勾</b> → 寫下構想。需要產生 AI 提示詞時，再展開「詳細選項」勾選。</p>
  ${tasks.map((s,idx)=>`<section class="wcard"><h2><span class="num">${idx+1}</span>${esc(s.title)}</h2>
   <div class="wopts">${(WSC[s.id]||[]).map((ck,j)=>`<label class="wo"><input type="checkbox" data-wk="${s.id}-${j}" ${WS.k[s.id+'-'+j]?'checked':''}><span>${esc(ck)}</span></label>`).join('')}</div>
   <label class="wq f">我們的構想／決定<textarea data-wtxt="idea_${s.id}" rows="2" placeholder="討論後寫下重點（可簡短）">${esc(WS.txt['idea_'+s.id]||'')}</textarea></label>
   <details class="wdet"><summary>詳細選項（用來產生 AI 提示詞）</summary><p class="lead">${esc(s.lead)}</p>${wsItems(s).filter(([k])=>!(c.lock&&c.lock[k])).map(x=>wsInput(...x)).join('')}</details></section>`).join('')}
  <section class="wcard res"><h2>產生成果</h2><p><b id="wsPct"></b></p><p class="mpmiss" id="wsMiss"></p>
   <div class="mpbtns"><button class="pri" id="wsGo">產生成果（AI 開發提示詞）</button><button id="wsDocx1">下載 Word（.docx，含作答）</button><button id="wsPdf1">列印／PDF</button></div>
   <div id="wsOut" hidden><textarea id="wsMP" readonly aria-label="成果提示詞"></textarea><div class="mpbtns"><button class="pri" id="wsCopy">複製提示詞</button><button id="wsTxt">下載 .txt</button></div></div>
   <p class="optnote" style="margin-top:14px">草稿留在本機，請下載檔案後自行交至校方平台。共用裝置請在課後清除草稿。<button id="wsReset" class="linkbtn">清除重填</button>　<a href="./">前往任務地圖網站</a></p></section>
 </div>`;wsInfo();wsProgress();};
const wsEvents=()=>{
 document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(!WS)return;
  if(d.wtxt){WS.txt[d.wtxt]=t.value;}else if(d.woth){WS.oth[d.woth]=t.value;}else if(d.wmeta){WS.meta[d.wmeta]=t.value;}
  else if(d.wmem){const [i,fl]=d.wmem.split('-');(WS.meta.mem[i]=WS.meta.mem[i]||{})[fl]=t.value;}else return;saveWS();wsInfo();wsProgress();});
 document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(!WS)return;
  if(d.wsel){const k=d.wsel;if(t.type==='radio')WS.sel[k]=[t.value];else{const s=new Set(WS.sel[k]||[]);t.checked?s.add(t.value):s.delete(t.value);WS.sel[k]=[...s];}}
  else if(d.wsv){const s=new Set(WS.sv||[]);t.checked?s.add(d.wsv):s.delete(d.wsv);WS.sv=[...s];}
  else if(d.wc){WS.c[d.wc]=t.checked;}
  else if(d.wk){WS.k=WS.k||{};WS.k[d.wk]=t.checked;}
  else if(d.wtxt||d.wmem){/* select 已由 input 事件處理 */WS.txt[d.wtxt]=WS.txt[d.wtxt];}else return;saveWS();wsInfo();wsProgress();});
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!WS)return;
  if(b.id==='wsGo'){$('#wsOut').hidden=false;$('#wsMP').value=masterPrompt(wsState(WS));$('#wsMP').scrollIntoView({block:'center'});}
  else if(b.id==='wsCopy'){copy(masterPrompt(wsState(WS)));}
  else if(b.id==='wsTxt'){dl((wsCfg.t||'學習單')+'_AI開發提示詞_'+stamp()+'.txt',masterPrompt(wsState(WS)),'text/plain;charset=utf-8');}
  else if(b.id==='wsDoc1'){dlDoc(wsCfg,WS);}
  else if(b.id==='wsDocx1'){dlDocx(wsCfg,WS);}
  else if(b.id==='wsPdf1'){printWsDoc(wsCfg,WS);}
  else if(b.id==='wsReset'){if(b.dataset.armed){WS={meta:{grp:'',mem:[]},sel:{},oth:{},txt:{},sv:[],c:{},k:{}};saveWS();renderWsFill();}else{b.dataset.armed='1';b.textContent='再按一次確認清除';setTimeout(()=>{delete b.dataset.armed;b.textContent='清除重填'},3000);}}});};

/* ===== 遊戲類型動態示意圖（95 種，每種一個小動畫 SVG）===== */
const gIcon=(()=>{const A=(at,v,d,x='')=>`<animate attributeName="${at}" values="${v}" dur="${d}s" repeatCount="indefinite" ${x}/>`,
 T=(ty,v,d,x='')=>`<animateTransform attributeName="transform" type="${ty}" values="${v}" dur="${d}s" repeatCount="indefinite" ${x}/>`,
 M=(p,d,x='')=>`<animateMotion path="${p}" dur="${d}s" repeatCount="indefinite" ${x}/>`,K='currentColor';
 const R=(x,y,w,h,f,ex='',r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ex}/>`,
 Cc=(x,y,r,f,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`,
 P=(d,ex='')=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`,
 Tx=(x,y,t,s=11,f=K,ex='')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}" font-family="sans-serif" ${ex}>${t}</text>`,
 guy=(x,y,c)=>`<g transform="translate(${x},${y})">${Cc(0,-14,5,c)}${R(-4,-9,8,11,c,'',3)}</g>`;
 const S=[
 c=>R(30,6,60,14,K,'opacity=".15"')+Tx(60,17,'Q？',10)+[0,1,2,3].map(i=>R(i%2?62:30,24+(i>1?18:0),28,14,K,`opacity=".25"`)+R(i%2?62:30,24+(i>1?18:0),28,14,c,`opacity="0">${A('opacity',i==1?'0;0;1;1;0':'0',3)}</rect`)).join(''),
 c=>[30,90].map((x,i)=>R(x-14,40,28,10,K,'opacity=".3"')+Cc(x,36,10,c,`opacity=".3">${A('opacity',i?'.3;.3;1;.3':'.3;1;.3;.3',1.6)}</circle`)).join('')+Tx(60,24,'VS',14),
 c=>Tx(40,40,'○',30,c,`>${A('opacity','1;0;1',1.4)}</text`)+Tx(80,40,'✕',26,K,`>${A('opacity','0;1;0',1.4)}</text`)+R(20,52,80,5,K,'opacity=".2"')+R(20,52,80,5,c,`>${A('width','80;0',3)}</rect`),
 c=>P('M14 30H40M80 30H106')+R(44,20,32,16,c,'opacity=".2"')+Tx(60,33,'光合',11,c,`>${A('opacity','0;0;1;1',2.4)}</text`)+P('M14 46H106','opacity=".4"'),
 c=>[0,1,2].flatMap(r=>[0,1,2].map(k=>R(36+k*17,6+r*18,15,15,(r==k)?c:K,`opacity="${r==k?0:.18}">${r==k?A('opacity',`0;${'0;'.repeat(r)}1;1`,2.4):''}</rect`))).join(''),
 c=>`<g transform="translate(60,32)"><g>${[0,60,120,180,240,300].map((a,i)=>`<path d="M0 0L${(24*Math.cos(a*Math.PI/180)).toFixed(1)} ${(24*Math.sin(a*Math.PI/180)).toFixed(1)}A24 24 0 0 1 ${(24*Math.cos((a+60)*Math.PI/180)).toFixed(1)} ${(24*Math.sin((a+60)*Math.PI/180)).toFixed(1)}Z" fill="${i%2?c:K}" opacity="${i%2?1:.25}"/>`).join('')}${T('rotate','0;720',2.4,'calcMode="spline" keySplines=".2 .8 .3 1"')}</g></g><path d="M60 4l-5 8h10z" fill="${K}"/>`,
 c=>[0,1,2].map(i=>`<g transform="translate(${26+i*26},32)"><g>${R(-10,-15,20,30,i==1?c:K,`opacity="${i==1?1:.3}"`)}${T('scale',i==1?'1 1;0 1;1 1':'1 1',1.6)}</g></g>`).join(''),
 c=>[14,34,54].map((y,i)=>Cc(24,y-4,4,K)+Cc(96,y-4,4,c)).join('')+`<line x1="28" y1="10" x2="92" y2="50" stroke="${c}" stroke-width="2.5" stroke-dasharray="80" stroke-dashoffset="80">${A('stroke-dashoffset','80;0;0',2)}</line>`,
 c=>R(70,22,30,20,K,'opacity=".2" stroke="currentColor" stroke-dasharray="3"')+R(14,22,30,20,c,`>${A('x','14;70;70',2)}</rect`)+P('M50 32h12','opacity=".4"'),
 c=>R(14,40,38,18,K,'opacity=".2"')+R(68,40,38,18,K,'opacity=".2"')+R(28,4,12,12,c,`>${A('y','4;28;28',1.6)}</rect`)+Cc(86,10,6,K,`>${A('cy','10;34;34',1.6)}</circle`),
 c=>P('M10 40H110')+[25,50,75,100].map((x,i)=>Cc(x,40,5,c,`opacity="0">${A('opacity',`${'0;'.repeat(i)}1;1;1;1;1`.split(';').slice(0,5).join(';'),2.5)}</circle`)).join(''),
 c=>R(20,10,30,22,K,'opacity=".25"')+R(52,10,30,22,K,'opacity=".25"')+R(20,34,30,22,K,'opacity=".25"')+R(52,34,30,22,c,`>${A('x','92;52;52',2)}</rect`),
 c=>`<ellipse cx="40" cy="34" rx="18" ry="24" fill="${K}" opacity=".18"/>`+[[40,16],[36,36],[46,48]].map(([x,y],i)=>Cc(x,y,3,c)+`<line x1="${x}" y1="${y}" x2="80" y2="${14+i*16}" stroke="${c}" stroke-width="1.5"/>`+R(82,9+i*16,26,10,c,`opacity="0">${A('opacity',`${'0;'.repeat(i)}1;1;1`,2)}</rect`)).join(''),
 c=>[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2]].map(([a,b],i)=>R(38+a*15,6+b*18,14,16,K,'opacity=".2"')+Tx(45+a*15,19+b*18,'ABCDEFG'[i],10,c,`opacity="0">${A('opacity',`${'0;'.repeat(i)}1;1`,2.8)}</text`)).join(''),
 c=>[0,1,2,3].flatMap(r=>[0,1,2,3,4].map(k=>Tx(30+k*15,14+r*14,'貓狗魚鳥兔'[(r+k)%5],9))).join('')+R(22,18,76,12,c,`opacity=".35">${A('y','4;18;32;46;4',3)}</rect`),
 c=>[0,1,2,3,4].map(i=>R(15+i*19,22,17,20,K,`opacity=".25">${A('fill',`currentColor;${i%2?'#e8a33b':c}`,2,`begin="${i*.2}s" fill="freeze"`)}</rect`)).join(''),
 c=>['語','言','文'].map((t,i)=>R(24+i*26,20,22,24,i==1?c:K,`opacity="${i==1?1:.3}">${i!=1?A('x',i?'76;24;76':'24;76;24',2):''}</rect`)).join('')+Tx(60,37,'言',12,'#fff'),
 c=>R(16,36,88,22,K,'opacity=".2"')+[0,1,2,3,4,5,6].map(i=>R(20+i*12,40,10,7,K,'opacity=".4"')).join('')+R(30,49,60,6,K,'opacity=".4"')+Tx(56,24,'hello',13,c)+R(84,12,2,14,c,`>${A('opacity','1;0',.8)}</rect`),
 c=>[30,60,90].map((x,i)=>`<ellipse cx="${x}" cy="52" rx="13" ry="5" fill="${K}" opacity=".3"/>`+Cc(x,52,9,c,`>${A('cy',i==1?'60;42;60':'60;60;60',1.2,`begin="${i*.4}s"`)}</circle`)).join('')+`<rect x="0" y="54" width="120" height="10" fill="var(--panel,#fff)"/>`,
 c=>`<path d="M54 58l6-14 6 14z" fill="${c}"/>`+Cc(60,40,2.5,K,`>${A('cy','40;4',.8)}</circle`)+[24,60,96].map((x,i)=>Cc(x,12,6,K,`opacity=".35"`)).join(''),
 c=>P('M0 56H120','opacity=".4"')+R(84,42,10,14,K,`opacity=".4">${A('x','120;-10',1.6)}</rect`)+`<g>${guy(36,56,c)}${T('translate','0 0;0 -16;0 0;0 0',1.6)}</g>`,
 c=>[0,1,2,3].map(i=>R(20+i*10,30,9,9,c,`>${A('x',`${20+i*10};${60+i*10};${60+i*10}`,2)}</rect`)).join('')+Cc(96,34,4,K),
 c=>[0,1,2,3].map(i=>Cc(24+i*24,10,5,i%2?c:K,`>${A('cy','0;52',1.6,`begin="${i*.4}s"`)}</circle`)).join('')+P('M8 52H112'),
 c=>P('M0 50H120')+[0,1,2].map(i=>R(i*48,43,24,3,K,`opacity=".4">${A('x',`${i*48};${i*48-48}`,.6)}</rect`)).join('')+`<g transform="translate(40,26)">${R(0,8,40,12,c,'',5)}${R(8,0,20,10,c,'',4)}${Cc(9,21,5,K)}${Cc(31,21,5,K)}${T('translate','40 26;42 25;40 26',.4)}</g>`,
 c=>[[16,48],[40,48],[64,48],[88,48],[100,28],[88,10],[64,10]].map(([x,y])=>R(x,y,18,10,K,'opacity=".2"')).join('')+Cc(0,0,5,c,`>${M('M25 53H97L109 33L97 15H73',3)}</circle`)+R(36,22,16,16,K,'',3)+Cc(44,30,2,'var(--panel,#fff)'),
 c=>[0,1,2].map(i=>R(24+i*26,18,22,32,i==1?c:K,`opacity="${i==1?1:.3}" transform="rotate(${(i-1)*12} ${35+i*26} 50)">${i==1?A('y','18;6;18',1.4):''}</rect`)).join(''),
 c=>P('M0 46H120','stroke-width="8" opacity=".15"')+R(28,14,12,16,K,'opacity=".5"')+R(78,14,12,16,K,'opacity=".5"')+Cc(0,46,5,c,`>${A('cx','0;120',3)}</circle`)+`<line x1="34" y1="22" x2="40" y2="46" stroke="${c}" stroke-width="2">${A('x2','10;60;110',3)}</line>`,
 c=>R(40,8,40,48,K,'opacity=".2"')+R(40,8,40,48,c,`opacity=".8">${A('width','40;4;40',2.4)}</rect`)+Cc(72,34,3,K),
 c=>[0,1,2].flatMap(r=>[0,1,2].map(k=>R(38+k*15,6+r*18,14,16,K,'opacity=".2"')+Tx(45+k*15,19+r*18,[3,1,2,2,3,1,1,2,3][r*3+k],10,(r+k)%2?c:K,(r+k)%2?`opacity="0">${A('opacity','0;1;1',2)}</text`:'>'+'</text'))).join('').replace(/<\/text<\/text>/g,'</text>'),
 c=>[0,1,2,3].map(i=>R(14+i*24,40,20,16,K,'opacity=".2"')+Tx(24+i*24,51,'→',10)).join('')+R(0,0,14,14,c,`>${A('x','16;40;64;88;88',3)}${A('y','22;22;22;22;22',3)}</rect`),
 c=>P('M10 20L70 48H110')+Cc(16,14,6,c,`>${M('M0 0L58 27H94',2.4)}</circle`),
 c=>[20,64].map(x=>R(x,10,36,44,K,'opacity=".18"')+Cc(x+12,26,6,K,'opacity=".5"')).join('')+Cc(76,26,6,c)+Cc(76,26,11,'none',`stroke="${c}" stroke-width="2.5">${A('r','8;13;8',1.4)}</circle`),
 c=>P('M14 32H44M44 32L72 14M44 32L72 50')+R(72,6,32,14,K,'opacity=".25"')+R(72,44,32,14,c,`>${A('opacity','.2;1;.2',2)}</rect`),
 c=>guy(26,46,c)+R(40,30,70,26,K,'opacity=".18"')+R(46,36,0,4,K,`>${A('width','0;56;56',2.4)}</rect`)+R(46,46,0,4,K,`>${A('width','0;0;40',2.4)}</rect`),
 c=>guy(26,52,c)+`<g transform="translate(90,40)">${Cc(0,0,12,K,'opacity=".6"')}${Cc(-4,-3,2,'var(--panel,#fff)')}${Cc(4,-3,2,'var(--panel,#fff)')}</g>`+R(70,8,40,5,K,'opacity=".2"')+R(70,8,40,5,c,`>${A('width','40;10;40',2)}</rect`)+P('M36 40L64 40','stroke-dasharray="4 4"'),
 c=>[30,60,90].map(x=>R(x-6,30,12,10,K,'opacity=".25"')).join('')+`<g>${Cc(0,0,9,'none',`stroke="${c}" stroke-width="3"`)}<line x1="6" y1="6" x2="14" y2="14" stroke="${c}" stroke-width="3"/>${M('M30 30Q60 0 90 30T30 30',3)}</g>`,
 c=>`<path d="M30 28L60 12L90 28V56H30Z" fill="${K}" opacity=".2"/>`+R(52,38,16,18,K,'opacity=".4"')+[0,1,2].map(i=>Cc(40+i*20,20,5,c,`>${A('cy','30;0',1.8,`begin="${i*.6}s"`)}${A('opacity','1;0',1.8,`begin="${i*.6}s"`)}</circle`)).join(''),
 c=>`<path d="M52 8v18L40 52h40L68 26V8" fill="${K}" opacity=".18" stroke="${K}" stroke-width="2"/>`+R(42,38,36,13,c,'opacity=".6"')+[0,1].map(i=>Cc(56+i*8,46,3,'#fff',`>${A('cy','48;30',1.4,`begin="${i*.7}s"`)}</circle`)).join(''),
 c=>[0,1,2,3].map(i=>R(18+i*22,56,16,0,i%2?c:K,`opacity="${i%2?1:.4}">${A('height',`0;${20+i*8}`,2.4,'fill="freeze" repeatCount="indefinite"')}${A('y',`56;${36-i*8}`,2.4)}</rect`)).join(''),
 c=>P('M60 60V10')+R(64,12,34,10,c)+R(22,28,34,10,K,'opacity=".4"')+Cc(100,48,4,K,`>${A('fill','#e8473b;#e8a33b;#2fb344;#e8473b',3)}</circle`),
 c=>[[30,44],[44,44],[58,44],[44,30]].map(([x,y],i)=>R(x,y,13,13,i==3?c:K,`opacity="${i==3?1:.35}">${i==3?A('y','0;30;30',1.6):''}</rect`)).join(''),
 c=>`<path d="M12 10h96v44H12z" fill="${K}" opacity=".12"/>`+P('M20 46Q40 20 60 36T96 18','stroke-dasharray="4 5"')+Tx(98,22,'✕',14,c)+Cc(20,46,4,c,`>${M('M0 0Q20 -26 40 -10T76 -28',2.5)}</circle`),
 c=>R(10,8,100,48,K,'opacity=".14"')+[[30,40],[66,24],[92,44]].map(([x,y],i)=>Cc(x,y,4,c)+Cc(x,y,4,'none',`stroke="${c}" stroke-width="2">${A('r','4;12',1.4,`begin="${i*.4}s"`)}${A('opacity','1;0',1.4,`begin="${i*.4}s"`)}</circle`)).join(''),
 c=>R(40,10,40,40,K,'opacity=".2"')+[[44,14],[66,14],[44,36]].map(([x,y])=>R(x,y,10,10,K)).join('')+R(66,36,4,4,K)+R(36,10,48,2,c,`>${A('y','10;50;10',2)}</rect`),
 c=>R(10,50,30,6,K,'opacity=".4"')+R(50,38,24,6,K,'opacity=".4"')+R(84,26,26,6,K,'opacity=".4"')+Cc(96,16,4,c,`>${A('opacity','1;0;1',1)}</circle`)+`<g>${guy(24,50,c)}${M('M0 0Q16 -26 38 -12Q56 -38 72 -24',2,'keyPoints="0;1;0" keyTimes="0;.6;1" calcMode="linear"')}</g>`,
 c=>R(10,6,100,52,K,'opacity=".12"')+R(80,12,14,10,c)+`<g>${Cc(0,0,6,K)}<line x1="4" y1="0" x2="14" y2="-6" stroke="${c}" stroke-width="3">${T('rotate','-30;40;-30',.8)}</line>${M('M30 44L50 30L70 34L50 30Z',3)}</g>`,
 c=>[[10,10],[44,10],[78,10],[10,36],[44,36],[78,36]].map(([x,y],i)=>R(x,y,30,22,i<2?c:K,`opacity="${i<2?.8:.2}">${i>=2?A('opacity',`.2;${i==2?'.8':'.2'};.8`,3,'fill="freeze"'):''}</rect`)).join(''),
 c=>`<path d="M80 14L40 56H120Z" fill="${c}" opacity=".25">${T('rotate','-20 80 14;20 80 14;-20 80 14',3)}</path>`+Cc(80,12,5,K)+guy(20,56,K),
 c=>`<g>${guy(34,54,c)}${T('translate','0 0;6 0;0 0',.5)}</g><g>${guy(86,54,K)}${T('translate','0 0;-4 0;0 0',.5)}</g>`+R(10,6,40,4,c)+R(70,6,40,4,K,'opacity=".5"'),
 c=>R(56,10,56,44,K,'opacity=".15"')+['攻擊','魔法','道具'].map((t,i)=>Tx(88,24+i*13,t,10)).join('')+Tx(64,24,'▶',9,c,`>${A('y','24;37;50;24',2.4)}</text`)+guy(26,50,c),
 c=>guy(50,52,c)+`<path d="M58 34A20 20 0 0 1 76 50" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity="0">${A('opacity','0;1;0',.8)}</path>`+Cc(90,44,8,K,'opacity=".5"'),
 c=>`<path d="M0 56L30 24L50 40L76 14L120 56Z" fill="${K}" opacity=".18"/>`+Cc(100,14,6,c)+`<g>${guy(0,56,c)}${A('opacity','1',1)}${M('M10 0H110',4)}</g>`,
 c=>[[14,10],[46,10],[78,10],[30,36],[62,36]].map(([x,y],i)=>R(x,y,28,20,K,`opacity=".15">${A('opacity','.15;.15;.6;.15',2.5,`begin="${i*.5}s"`)}</rect`)).join('')+Cc(28,20,4,c),
 c=>[0,1,2,3].flatMap(r=>[0,1,2,3,4,5].map(k=>R(24+k*12,6+r*13,11,12,K,`opacity="${(r+k)%2?.12:.22}"`))).join('')+R(24,32,11,12,c,`>${A('x','24;48;48;24',3)}</rect`)+R(84,19,11,12,K,'opacity=".7"'),
 c=>R(12,8,96,48,K,'opacity=".85"',4)+Tx(30,24,'>',10,c)+R(36,18,0,6,c,`>${A('width','0;60',2,'fill="freeze" repeatCount="indefinite"')}</rect`)+Tx(30,40,'>',10,c)+R(36,34,6,6,'#fff',`>${A('opacity','1;0',.8)}</rect`),
 c=>R(50,6,20,16,c)+[0,1,2,3,4].map(i=>`<g>${guy(0,0,K)}${A('opacity','.6',1)}${M(`M${14+i*22} 60L60 30`,2.4,`begin="${i*.3}s"`)}</g>`).join(''),
 c=>Cc(84,20,8,c,'opacity=".7"')+`<g>${P('M-8 0H8M0 -8V8','stroke-width="2"')}${Cc(0,0,12,'none','stroke="currentColor" stroke-width="2"')}${M('M30 40L84 20L60 46L30 40',3)}</g>`+R(46,50,28,14,K,'opacity=".5"'),
 c=>guy(40,58,K)+Cc(86,26,7,c,'opacity=".7"')+`<g>${P('M-6 0H6M0 -6V6','stroke-width="2"')}${M('M70 40L86 26L76 18L70 40',2)}</g>`,
 c=>`<path d="M52 56l8-12 8 12z" fill="${c}"/>`+[0,1,2,3,4,5,6,7].map(i=>Cc(60,20,3,K,`>${M(`M0 0L${(40*Math.cos(i*Math.PI/4)).toFixed(0)} ${(30*Math.sin(i*Math.PI/4)).toFixed(0)}`,1.6)}</circle`)).join(''),
 c=>[18,12,6].map((r,i)=>Cc(92,32,r,i%2?K:c,`opacity="${i%2?.25:.9}"`)).join('')+`<g>${P('M-12 0H8M4 -4l4 4-4 4')}${A('opacity','1',1)}${M('M10 32H82',1.4)}</g>`,
 c=>P('M14 56V36M14 36l-8-10M14 36l8-10')+Cc(0,0,5,c,`>${M('M14 30Q60 -30 104 46',1.8)}</circle`)+R(98,40,14,16,K,'opacity=".3"'),
 c=>`<ellipse cx="60" cy="50" rx="44" ry="10" fill="${c}" opacity=".35"/><ellipse cx="60" cy="46" rx="32" ry="8" fill="#e8c27a"/>`+P('M70 46V24M70 24q-12-4-16 4M70 24q12-6 16 2')+Cc(30,14,6,'#e8a33b',`>${A('cy','14;10;14',2)}</circle`),
 c=>`<path d="M0 56L40 30L70 44L120 20V64H0Z" fill="${K}" opacity=".18"/>`+R(80,30,16,12,c,'',2)+R(80,30,16,5,c,`>${A('height','5;2;5',1)}</rect`)+Tx(88,26,'✦',10,'#e8a33b',`>${A('opacity','0;1;0',1)}</text`),
 c=>P('M10 6L44 24V44L10 58M110 6L76 24V44L110 58M44 24H76M44 44H76','opacity=".5"')+R(54,28,12,12,c,`>${A('width','2;12;2',2)}${A('x','59;54;59',2)}</rect`),
 c=>`<path d="M30 14L60 4L90 14V48L60 58L30 48Z" fill="${K}" opacity=".15"/>`+P('M30 14L60 24L90 14M60 24V58','opacity=".5"')+R(66,30,12,20,c,`>${A('height','20;20;2;20',3)}</rect`),
 c=>[20,52,84].map((x,i)=>R(x,16,22,26,K,'opacity=".25"')+`<path d="M${x+11} 0L${x-4} 56H${x+26}Z" fill="${c}" opacity="0">${A('opacity',`${'0;'.repeat(i)}.4;0`,2.4)}</path>`).join(''),
 c=>Cc(60,32,10,c)+`<g>${Cc(0,0,4,K)}${M('M60 12A20 20 0 1 1 59.9 12',2.4)}</g>`+`<ellipse cx="60" cy="32" rx="22" ry="20" fill="none" stroke="currentColor" opacity=".3"/>`,
 c=>[[44,36],[62,36],[53,22]].map(([x,y],i)=>`<g transform="translate(${x},${y})"><path d="M0 0l9-5 9 5-9 5z" fill="${c}"/><path d="M0 0v10l9 5V5z" fill="${c}" opacity=".7"/><path d="M18 0v10l-9 5V5z" fill="${c}" opacity=".45"/>${i==2?T('translate',`${x} ${y-20};${x} ${y};${x} ${y}`,2):''}</g>`).join(''),
 c=>`<path d="M40 60L56 8H64L80 60Z" fill="${K}" opacity=".15"/>`+[0,1,2].map(i=>Cc(i%2?64:56,0,2.5,c,`>${A('cy','58;10',3,`begin="${i}s"`)}${A('opacity','1;0',3,`begin="${i}s"`)}</circle`)).join(''),
 c=>`<g>${R(32,22,56,22,K,'',10)}${R(38,27,18,12,c,'',5)}${R(64,27,18,12,c,'',5)}${T('rotate','-8 60 32;8 60 32;-8 60 32',3)}</g>`,
 c=>R(86,14,22,22,K,'opacity=".3"')+[0,1,2].map(i=>R(0,0,8,8,c,`>${M(`M${10+i*6} ${44+i*4}L80 ${20+i*4}`,2.4,`begin="${i*.3}s"`)}</rect`)).join(''),
 c=>[[30,16],[54,16],[78,16],[42,36],[66,36],[90,36]].map(([x,y],i)=>`<path d="M${x} ${y-10}l10 6v12l-10 6-10-6v-12z" fill="${i<2?c:K}" opacity="${i<2?.8:.2}">${i>=2&&i<4?A('fill',`currentColor;${c}`,2,`begin="${i*.5}s" fill="freeze"`):''}</path>`).join(''),
 c=>P('M14 54L40 40L64 46L104 12')+`<path d="M96 12h8v8" fill="none" stroke="${c}" stroke-width="2.5"/>`+Cc(30,24,8,'#e8a33b',`>${A('cy','30;14;30',1.2)}</circle`),
 c=>[[30,20],[50,20],[70,20],[90,20],[30,40],[50,40],[70,40],[90,40]].map(([x,y],i)=>Cc(x,y,7,['#e8473b',c,'#e8a33b','#2fb344'][i%4],[2,3,6].includes(i)?`>${A('r','7;0;7',1.6)}</circle`:'')).join(''),
 c=>`<path d="M80 18h24" stroke="${c}" stroke-width="3"/><path d="M82 18l4 14h12l4-14" fill="none" stroke="${c}" stroke-width="2"/>`+Cc(0,0,6,'#e8a33b',`>${M('M20 54Q50 -6 92 24',1.6)}</circle`),
 c=>R(80,8,30,22,K,'opacity=".7"',3)+Cc(95,19,6,c)+`<g transform="translate(40,34)">${Cc(0,-14,5,c)}${R(-3,-9,6,14,c)}<line x1="0" y1="-6" x2="-12" y2="-12" stroke="${c}" stroke-width="3">${A('y2','-12;-2;-12',1)}</line><line x1="0" y1="-6" x2="12" y2="-12" stroke="${c}" stroke-width="3">${A('y2','-12;-2;-12',1)}</line></g>`,
 c=>`<path d="M30 50L50 30L70 50Z" fill="${K}" opacity=".3"/>`+`<path d="M82 52q6-18 12 0z" fill="#e8a33b">${A('d','M82 52q6-18 12 0z;M82 52q6-24 12 0z;M82 52q6-18 12 0z',.6)}</path>`+P('M10 56H110','opacity=".4"'),
 c=>R(30,36,40,16,K,'opacity=".5"',2)+[0,1].map(i=>Cc(42+i*14,30,3,c,`>${A('cy','30;8',1.4,`begin="${i*.7}s"`)}${A('opacity','1;0',1.4,`begin="${i*.7}s"`)}</circle`)).join('')+guy(94,56,c),
 c=>P('M60 8v6M44 20l16-6 16 6')+R(44,22,32,30,c,'',4)+R(44,22,32,30,'#e8a33b',`>${A('opacity','0;0;1;1',2.4)}</rect`),
 c=>P('M20 8L44 30')+`<line x1="44" y1="30" x2="70" y2="30" stroke="currentColor" opacity=".4"><animate attributeName="y2" values="30;40;30" dur="2s" repeatCount="indefinite"/></line>`+Cc(70,30,3,c,`>${A('cy','30;40;30',2)}</circle`)+`<path d="M86 50q8-6 16 0q-8 6-16 0z" fill="${c}">${T('translate','0 0;-14 -4;0 0',2)}</path>`+P('M0 50H120','opacity=".3"'),
 c=>[0,1,2,3,4,5].map(i=>R(10+i*17,42,15,15,i%2?c:K,`opacity="${i%2?1:.3}"`)).join('')+[0,1,2,3,4].map(i=>R(20+i*20,0,4,6,['#e8473b','#e8a33b','#2fb344',c,'#7048e8'][i],`>${A('y','-6;40',1.4+i*.2)}</rect`)).join(''),
 c=>Cc(60,32,26,'none',`stroke="${c}" stroke-width="2.5">${A('r','28;10;28',4)}</circle`)+[[44,24],[72,30],[56,44],[66,18]].map(([x,y])=>Cc(x,y,3,K)).join(''),
 c=>`<path d="M84 10a10 10 0 1 0 10 14a8 8 0 1 1-10-14z" fill="#e8a33b"/>`+[30,52,74].map((x,i)=>`<g>${guy(x,56,i==1?c:K)}${i==1?A('opacity','1;.3;1',2):''}</g>`).join(''),
 c=>P('M40 60L52 10M80 60L68 10M60 60V10','opacity=".3"')+`<g>${guy(60,52,c)}${T('translate','0 0;-14 0;0 0;14 0;0 0',2)}</g>`+R(56,0,8,8,K,`>${A('y','0;44',1)}</rect`),
 c=>`<g>${Cc(30,38,12,c)}${T('translate','0 0;0 -4;0 0',.8)}</g><g>${Cc(90,38,12,K,'opacity=".5"')}${T('translate','0 0;0 -4;0 0',.8,'begin=".4s"')}</g>`+Cc(60,28,5,'#e8473b',`>${A('cx','40;80;40',1.6)}</circle`),
 c=>[0,1,2,3].map(i=>R(14,8+i*13,0,10,i==0?c:K,`opacity="${i?.4:1}">${A('width',`${20+i*10};${90-i*15};${60+i*5}`,2.4)}</rect`)).join(''),
 c=>R(48,22,24,22,K,'opacity=".2" stroke="currentColor" stroke-dasharray="3"')+[[-1,0],[1,0]].map(([dx],i)=>R(0,0,12,22,i?c:K,`opacity="${i?1:.6}">${A('x',dx<0?'10;48;48':'98;60;60',2)}${A('y','22',2)}</rect`)).join(''),
 c=>Cc(48,34,16,'#c98a4b')+[[42,28],[54,36],[46,40]].map(([x,y])=>Cc(x,y,2,'#6b3f1d')).join('')+Tx(84,28,'+1',13,c,`>${A('y','30;10',1)}${A('opacity','1;0',1)}</text`),
 c=>P('M20 56H100','opacity=".4"')+R(54,46,12,10,K,'opacity=".5"')+P('M60 46V30')+`<path d="M60 34q-14-2-14-12q12 0 14 12zM60 30q12-4 14-14q-12 2-14 14z" fill="${c}">${T('scale','.4;1;1',2.4,'additive="sum"')}</path>`,
 c=>R(16,16,26,30,K,'opacity=".6"',6)+Cc(24,28,2.5,c)+Cc(34,28,2.5,c)+R(50,10,56,14,c,'opacity=".8"',7)+R(50,30,44,14,K,`opacity=".25">${A('opacity','0;.25;.25',2)}</rect`),
 c=>R(16,46,88,6,K,'opacity=".2"')+R(16,46,40,6,c,`>${A('width','20;70;40;55',4)}</rect`)+[0,1,2].map(i=>R(26+i*28,16,20,20,K,`opacity="${i==1?.7:.25}"`)).join(''),
 c=>R(24,6,52,52,K,'opacity=".15"')+[16,26,36,46].map(y=>R(30,y,36,3,K,'opacity=".4"')).join('')+Tx(92,34,'✓',22,c,`>${A('opacity','0;1;1',1.8)}</text`)+Tx(92,54,'A',13,c,`>${A('opacity','0;0;1',1.8)}</text`),
 c=>`<ellipse cx="60" cy="46" rx="48" ry="12" fill="#4dabf7" opacity=".35"/><path d="M22 46q6-14 38-16t38 16q-14 8-38 8t-38-8z" fill="#8ce99a"/>`+[[40,36,'#e8473b'],[58,32,c],[76,38,'#ffd43b']].map(([x,y,f],i)=>`<g opacity="0">${R(x-5,y-8,10,8,f,'',1)}<path d="M${x-6} ${y-8}l6-6 6 6z" fill="${f}"/>${A('opacity','0;1;1',3,`begin="${i*.7}s" fill="freeze"`)}</g>`).join('')+Tx(96,18,'+10',10,c,`>${A('opacity','0;1;0',1.2,'begin="2.2s"')}${A('y','22;12',1.2,'begin="2.2s"')}</text`),
 c=>`<ellipse cx="60" cy="50" rx="50" ry="12" fill="#74c0fc" opacity=".35"/><path d="M14 50q10-18 46-18t46 18q-18 8-46 8t-46-8z" fill="#b2f2bb"/>`+[0,1,2].map(i=>R(28+i*10,40,7,4,'#a0613b','',1)+`<path d="M${31.5+i*10} 40v-6" stroke="#2f9e44" stroke-width="2">${A('d',`M${31.5+i*10} 40v-1;M${31.5+i*10} 40v-7`,2,`begin="${i*.3}s" repeatCount="indefinite"`)}</path>`).join('')+`<path d="M70 42l8-8 8 8z" fill="${c}"/>`+R(71,42,14,8,'#fff3bf')+`<line x1="96" y1="30" x2="104" y2="48" stroke="#5c3c10" stroke-width="1.5"/><line x1="104" y1="48" x2="104" y2="56" stroke="#adb5bd" stroke-width="1"><animate attributeName="y2" values="52;58;52" dur="1.6s" repeatCount="indefinite"/></line>`,
 c=>`<path d="M10 48q8-12 34-12t34 12q-12 6-34 6t-34-6z" fill="#8ce99a"/><path d="M70 50q6-10 22-10t22 10q-8 5-22 5t-22-5z" fill="#8ce99a"/>`+R(44,44,30,3,'#a0613b')+[[24,'#e8473b'],[60,c],[92,'#7048e8']].map(([x,f],i)=>`<g>${Cc(x,30,4,f)}${R(x-3,34,6,7,f,'',2)}${T('translate','0 0;0 -3;0 0',.8,`begin="${i*.25}s"`)}</g>`).join('')+[[34,38],[50,36],[84,40]].map(([x,y],i)=>R(x,y,8,6,'#ffd43b',`opacity="0">${A('opacity','0;1;1',3,`begin="${i*.8}s" fill="freeze"`)}</rect`)).join('')];
 return (i,c)=>{const f=S[i];if(!f)return '';return `<svg class="gicon" viewBox="0 0 120 64" aria-hidden="true" focusable="false"><rect width="120" height="64" rx="8" fill="${c}" opacity=".1"/>${f(c)}</svg>`;};})();

/* ===== 視覺風格示意圖（44 種，同一個場景用不同風格畫）===== */
const sIcon=(()=>{
 const R=(x,y,w,h,f,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${ex}/>`,C=(x,y,r,f,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`,
 Pa=(d,f,ex='')=>`<path d="${d}" fill="${f}" ${ex}/>`,Ln=(d,s,w=2,ex='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`,
 Tx=(x,y,t,sz,f,ex='')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" font-family="sans-serif" font-weight="800" text-anchor="middle" ${ex}>${t}</text>`;
 const px=(rows,pal,s,ox=0,oy=0)=>rows.map((r,y)=>[...r].map((ch,x)=>ch==='.'?'':R(ox+x*s,oy+y*s,s,s,pal[ch])).join('')).join('');
 const L=[
 /*0 8-bit*/u=>R(0,0,120,72,'#5c94fc')+R(0,56,120,16,'#c84c0c')+px(['..yy..','.yyyy.','yyyyyy','.yyyy.','..yy..'],{y:'#fce4a0'},4,92,6)+px(['..gg..','.gggg.','gggggg','.gggg.','..bb..','..bb..'],{g:'#00a800',b:'#a85000'},6,10,20)+px(['.rrr.','.ssss','.rrr.','rrrrr','.b.b.'],{r:'#e40058',s:'#fcb8b8',b:'#503000'},5,58,30),
 /*1 16-bit*/u=>`<defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c6fd8"/><stop offset="1" stop-color="#9cc8f8"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}g)`)+R(0,54,120,18,'#3c9c38')+R(0,54,120,3,'#6cd060')+px(['..ggg...','.ggGgg..','gggGGgg.','ggggggg.','.ggggg..','...bb...','...bb...'],{g:'#2c8c30',G:'#58c850',b:'#8c5824'},3,12,24)+px(['..hhh..','.hhhhh.','.hssh..','..sss..','.rrrrr.','.rrrrr.','..b.b..'],{h:'#6c3818',s:'#f8c8a0',r:'#d03838',b:'#382010'},3,60,30)+C(98,14,7,'#fff6b0'),
 /*2 synthwave*/u=>`<defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0b3d"/><stop offset=".6" stop-color="#7b1fa2"/><stop offset="1" stop-color="#ff4d9d"/></linearGradient><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe259"/><stop offset="1" stop-color="#ff4d9d"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}g)`)+C(60,40,18,`url(#${u}s)`)+[30,35,40,45].map((y,i)=>R(40,y,40,1.5+i*.5,'#7b1fa2')).join('')+R(0,44,120,28,'#12082b')+[0,1,2,3,4,5,6].map(i=>Ln(`M60 44L${-30+i*30} 72`,'#ff4dd8',1)).join('')+[48,53,60,70].map(y=>Ln(`M0 ${y}H120`,'#ff4dd8',1)).join(''),
 /*3 flat*/u=>R(0,0,120,72,'#bfe7f2')+C(96,16,9,'#ffc93c')+R(0,54,120,18,'#7bc96f')+R(20,40,6,16,'#a0613b')+C(23,34,12,'#3fa34d')+Pa('M58 36l16-12 16 12z','#e8473b')+R(61,36,26,18,'#fff6e5')+R(70,44,8,10,'#5b6cff'),
 /*4 minimal*/u=>R(0,0,120,72,'#f6f4ef')+C(84,26,12,'#e8473b')+R(24,48,72,2,'#1d1b2e')+R(34,30,2,18,'#1d1b2e')+C(35,26,6,'none','stroke="#1d1b2e" stroke-width="2"'),
 /*5 memphis*/u=>R(0,0,120,72,'#fff1d6')+Ln('M8 14q6-8 12 0t12 0 12 0','#2f54eb',3)+Pa('M86 8l14 24h-28z','#ff4d4f')+C(30,50,10,'#13c2c2')+R(60,40,22,22,'#fadb14','transform="rotate(15 71 51)"')+[0,1,2,3,4,5].map(i=>C(94+(i%3)*8,48+Math.floor(i/3)*8,2,'#1d1b2e')).join('')+Ln('M46 12l6 6M52 12l-6 6','#1d1b2e',2.5),
 /*6 line art*/u=>R(0,0,120,72,'#fff')+Ln('M4 56H116','#222',1.5)+Ln('M23 56V40','#222',1.5)+C(23,32,11,'none','stroke="#222" stroke-width="1.5"')+Ln('M58 38l16-12 16 12M61 38V56H87V38M70 56V46h8v10','#222',1.5)+C(97,15,7,'none','stroke="#222" stroke-width="1.5"')+Ln('M97 3v3M97 24v3M85 15h3M106 15h3','#222',1.2),
 /*7 chibi*/u=>R(0,0,120,72,'#e8f6ff')+R(0,58,120,14,'#a8e6a1')+C(60,30,20,'#ffd9b8')+Pa('M40 28q0-22 20-22t20 22q-6-10-20-10t-20 10z','#5a3a22')+C(52,32,3.2,'#1d1b2e')+C(68,32,3.2,'#1d1b2e')+C(53,31,1,'#fff')+C(69,31,1,'#fff')+`<ellipse cx="47" cy="38" rx="4" ry="2.4" fill="#ff9aa2" opacity=".7"/><ellipse cx="73" cy="38" rx="4" ry="2.4" fill="#ff9aa2" opacity=".7"/>`+Ln('M57 40q3 3 6 0','#1d1b2e',1.6)+R(52,50,16,10,'#4dabf7','rx="4"'),
 /*8 kawaii pastel*/u=>R(0,0,120,72,'#fdeff4')+C(98,16,8,'#fff3b0')+R(0,56,120,16,'#d8f3dc')+`<ellipse cx="40" cy="44" rx="20" ry="16" fill="#ffd6e7"/><ellipse cx="80" cy="46" rx="14" ry="12" fill="#cde7ff"/>`+C(34,42,2,'#5c4b51')+C(46,42,2,'#5c4b51')+Ln('M38 47q2 2 4 0','#5c4b51',1.4)+C(76,44,1.8,'#5c4b51')+C(84,44,1.8,'#5c4b51')+`<ellipse cx="31" cy="47" rx="3" ry="1.8" fill="#ff8fab"/><ellipse cx="49" cy="47" rx="3" ry="1.8" fill="#ff8fab"/>`+Tx(62,22,'♡',12,'#ff8fab'),
 /*9 anime cel*/u=>R(0,0,120,72,'#8ecae6')+Pa('M0 40q30-14 60 0t60 0v32H0z','#fff','opacity=".5"')+C(60,34,15,'#ffe0c7')+Pa('M60 34m-15 0a15 15 0 0 0 15 15v-30a15 15 0 0 0-15 15z','#f4c4a8')+Pa('M44 30q2-20 16-20t16 20l-6-8-4 6-6-8-6 8-4-6z','#2b2d42')+`<ellipse cx="54" cy="35" rx="3" ry="4.5" fill="#1d3557"/><ellipse cx="66" cy="35" rx="3" ry="4.5" fill="#1d3557"/>`+C(55,33,1.3,'#fff')+C(67,33,1.3,'#fff')+Ln('M58 42h4','#c1666b',1.4)+[0,1,2,3].map(i=>Ln(`M${6+i*4} ${10+i*14}h18`,'#fff',1.5,'opacity=".8"')).join(''),
 /*10 western cartoon*/u=>R(0,0,120,72,'#ffd60a')+R(0,54,120,18,'#06d6a0','stroke="#000" stroke-width="3"')+C(60,32,16,'#fff','stroke="#000" stroke-width="3"')+C(54,30,4,'#000')+C(66,30,4,'#000')+C(55,29,1.4,'#fff')+C(67,29,1.4,'#fff')+Pa('M50 38q10 10 20 0z','#ef476f','stroke="#000" stroke-width="2.5"')+Tx(98,24,'!',22,'#ef476f','stroke="#000" stroke-width="1.5"'),
 /*11 comic halftone*/u=>`<defs><pattern id="${u}d" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.3" fill="#e63946"/></pattern></defs>`+R(0,0,120,72,'#fff1c1')+R(0,0,120,72,`url(#${u}d)`,'opacity=".55"')+Pa('M60 8l6 14 15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1z','#ffd60a','stroke="#000" stroke-width="2.5"')+Pa('M72 44h40v20H80l-6 6 1-6h-3z','#fff','stroke="#000" stroke-width="2"')+Tx(92,58,'POW!',10,'#e63946')+R(2,2,116,68,'none','stroke="#000" stroke-width="3"'),
 /*12 picture book*/u=>`<defs><filter id="${u}f"><feTurbulence baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .08 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter></defs><g filter="url(#${u}f)">`+R(0,0,120,72,'#fbe9c8')+Pa('M0 54q30-8 60 0t60 0v18H0z','#9cc58b')+Pa('M18 54q0-18 8-26q10 6 8 26z','#5f8d4e')+C(98,16,8,'#f4a259')+`<ellipse cx="66" cy="44" rx="12" ry="10" fill="#e9c46a"/>`+C(62,42,1.5,'#3d2c29')+C(70,42,1.5,'#3d2c29')+Pa('M56 36l3-8 4 6zM76 36l-3-8-4 6z','#e9c46a')+`</g>`,
 /*13 watercolor*/u=>`<defs><filter id="${u}w" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/><feGaussianBlur stdDeviation=".8"/></filter></defs>`+R(0,0,120,72,'#fbfaf6')+`<g filter="url(#${u}w)" opacity=".85">`+C(92,18,10,'#f6bd60')+`<ellipse cx="30" cy="34" rx="18" ry="16" fill="#84a98c" opacity=".8"/>`+R(28,40,4,16,'#a47148')+Pa('M0 56q40-8 120 0v16H0z','#a3c4bc','opacity=".7"')+`<ellipse cx="74" cy="46" rx="14" ry="8" fill="#f28482" opacity=".7"/></g>`,
 /*14 crayon*/u=>`<defs><filter id="${u}c"><feTurbulence baseFrequency=".6" numOctaves="2" seed="2"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>`+R(0,0,120,72,'#fffdf6')+`<g filter="url(#${u}c)">`+C(98,16,9,'#ffbe0b','stroke="#fb5607" stroke-width="2"')+[0,45,90,135,180,225,270,315].map(a=>Ln(`M${98+13*Math.cos(a*Math.PI/180)} ${16+13*Math.sin(a*Math.PI/180)}l${4*Math.cos(a*Math.PI/180)} ${4*Math.sin(a*Math.PI/180)}`,'#fb5607',2)).join('')+Ln('M4 58q20-4 40 0t40 0 32 0','#38b000',4)+Ln('M58 58V36l12-10 12 10v22z','#ff006e',2.5)+Ln('M24 58V40','#8b5e34',4)+C(24,32,10,'none','stroke="#38b000" stroke-width="4"')+`</g>`,
 /*15 colored pencil*/u=>`<defs><pattern id="${u}h" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="4" stroke="#7f8c8d" stroke-width="1.2"/></pattern><pattern id="${u}g" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><line x1="0" y1="0" x2="0" y2="3" stroke="#6a994e" stroke-width="1"/></pattern></defs>`+R(0,0,120,72,'#fdfcf8')+`<ellipse cx="40" cy="32" rx="18" ry="16" fill="url(#${u}g)"/>`+Ln('M40 48v10','#7f5539',2)+`<path d="M68 26c10-10 30-6 34 6s-8 22-20 20-20-14-14-26z" fill="url(#${u}h)"/>`+Ln('M8 60q50-6 104 0','#555',1,'opacity=".7"')+Ln('M70 30c8-8 26-4 30 6','#555',.8),
 /*16 doodle notebook*/u=>R(0,0,120,72,'#fffdf2')+[12,22,32,42,52,62].map(y=>Ln(`M0 ${y}H120`,'#a5d8ff',.8)).join('')+Ln('M14 0V72','#ff8787',1)+Ln('M26 40l8-12 8 12M30 40v10h8V40','#1c7ed6',1.6)+Pa('M70 18l3 7 7 .5-5.5 4.5 2 7-6.5-4-6.5 4 2-7L60 25.5l7-.5z','#ffd43b','stroke="#1d1b2e" stroke-width="1"')+Ln('M86 46q6-10 12 0t12 0','#e64980',1.6)+Ln('M52 54l6-4 6 4','#1d1b2e',1.4)+Tx(98,24,'?',12,'#1c7ed6'),
 /*17 chalkboard*/u=>`<defs><filter id="${u}k"><feTurbulence baseFrequency="1.2" numOctaves="1" seed="5"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter></defs>`+R(0,0,120,72,'#2f4f3a')+R(0,0,120,72,'none','stroke="#8b5a2b" stroke-width="5"')+`<g filter="url(#${u}k)" opacity=".92">`+Tx(32,30,'2+3=5',13,'#f8f9fa')+Ln('M70 50l14-24 14 24z','#ffd6a5',1.6)+Ln('M70 50h28','#f8f9fa',1.6)+C(32,48,8,'none','stroke="#a0c4ff" stroke-width="1.6"')+Tx(84,62,'a',8,'#f8f9fa')+`</g>`,
 /*18 paper cut*/u=>`<defs><filter id="${u}p"><feDropShadow dx="0" dy="2" stdDeviation="1.4" flood-opacity=".35"/></filter></defs>`+R(0,0,120,72,'#fdf0d5')+`<g filter="url(#${u}p)">`+Pa('M0 40q20-14 40-4t40-6 40 4v38H0z','#a7c957')+Pa('M0 50q30-10 60-2t60-4v28H0z','#6a994e')+Pa('M0 60q40-6 80 0t40 0v12H0z','#386641')+C(94,16,9,'#f2a65a')+Pa('M20 46l8-16 8 16z','#bc4749')+`</g>`,
 /*19 claymation*/u=>`<defs><radialGradient id="${u}r" cx=".35" cy=".3"><stop offset="0" stop-color="#ffb4a2"/><stop offset="1" stop-color="#e5989b"/></radialGradient><radialGradient id="${u}b" cx=".35" cy=".3"><stop offset="0" stop-color="#a8dadc"/><stop offset="1" stop-color="#457b9d"/></radialGradient></defs>`+R(0,0,120,72,'#f1e3d3')+`<ellipse cx="60" cy="64" rx="40" ry="6" fill="#000" opacity=".12"/>`+`<ellipse cx="60" cy="46" rx="18" ry="16" fill="url(#${u}b)"/>`+C(60,26,13,`url(#${u}r)`)+C(55,25,2.4,'#2b2d42')+C(65,25,2.4,'#2b2d42')+C(54,24,.8,'#fff')+C(64,24,.8,'#fff')+Ln('M56 31q4 3 8 0','#2b2d42',1.5)+Pa('M50 16q4-8 10-6q6-2 10 6q-10-4-20 0z','#6d4c41'),
 /*20 felt*/u=>`<defs><filter id="${u}t"><feTurbulence baseFrequency="2" numOctaves="1" seed="9"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .15 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter></defs><g filter="url(#${u}t)">`+R(0,0,120,72,'#e9edc9')+C(36,36,18,'#d4a373')+C(84,38,14,'#ccd5ae')+Pa('M0 58h120v14H0z','#a3b18a')+`</g>`+C(36,36,15,'none','stroke="#fefae0" stroke-width="1.4" stroke-dasharray="3 2"')+C(84,38,11,'none','stroke="#fefae0" stroke-width="1.4" stroke-dasharray="3 2"')+C(31,33,2,'#3d405b')+C(41,33,2,'#3d405b')+Ln('M33 40q3 3 6 0','#3d405b',1.4),
 /*21 wooden toy*/u=>`<defs><pattern id="${u}w" width="12" height="6" patternUnits="userSpaceOnUse"><path d="M0 3q3-2 6 0t6 0" fill="none" stroke="#000" stroke-opacity=".12"/></pattern></defs>`+R(0,0,120,72,'#f7ede2')+R(0,60,120,12,'#d6ccc2')+[['#e76f51',22,40],['#f4a261',44,40],['#2a9d8f',33,22],['#e9c46a',70,40]].map(([c,x,y])=>R(x,y,20,20,c,'rx="2"')+R(x,y,20,20,`url(#${u}w)`,'rx="2"')).join('')+C(102,52,8,'#264653')+C(102,52,3,'#e9c46a')+Pa('M70 40l10-12 10 12z','#e76f51'),
 /*22 3D cartoon render*/u=>`<defs><radialGradient id="${u}a" cx=".35" cy=".3"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#f59f00"/></radialGradient><radialGradient id="${u}b" cx=".35" cy=".3"><stop offset="0" stop-color="#8ce99a"/><stop offset="1" stop-color="#2b8a3e"/></radialGradient><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d8ff"/><stop offset="1" stop-color="#e7f5ff"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}s)`)+`<ellipse cx="60" cy="62" rx="50" ry="8" fill="#000" opacity=".1"/>`+C(44,40,18,`url(#${u}b)`)+C(80,44,14,`url(#${u}a)`)+C(75,42,2,'#5c3c00')+C(85,42,2,'#5c3c00')+`<ellipse cx="38" cy="32" rx="5" ry="3" fill="#fff" opacity=".6"/>`,
 /*23 isometric*/u=>R(0,0,120,72,'#e3fafc')+Pa('M60 14l28 14-28 14-28-14z','#ff8787')+Pa('M32 28v16l28 14V42z','#fa5252')+Pa('M88 28v16L60 58V42z','#c92a2a')+Pa('M18 50l12-6 12 6-12 6z','#69db7c')+Pa('M18 50v4l12 6v-4z','#40c057')+Pa('M42 50v4l-12 6v-4z','#2f9e44')+Pa('M92 52l8-4 8 4-8 4z','#ffd43b'),
 /*24 low poly*/u=>R(0,0,120,72,'#dbe4ff')+[['M0 72L30 30 52 72','#5c7cfa'],['M30 30L52 72 60 40','#4263eb'],['M60 40L52 72 90 72','#364fc7'],['M60 40L78 18 90 72','#748ffc'],['M78 18L120 60 90 72','#4c6ef5'],['M78 18L120 30 120 60','#91a7ff']].map(([d,f])=>Pa(d+'z',f)).join('')+Pa('M78 18l-6 8 6-2 5 3z','#fff'),
 /*25 soft 3D clay icons*/u=>`<defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b197fc"/><stop offset="1" stop-color="#7048e8"/></linearGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa8a8"/><stop offset="1" stop-color="#fa5252"/></linearGradient><filter id="${u}s"><feDropShadow dx="0" dy="3" stdDeviation="2" flood-opacity=".25"/></filter></defs>`+R(0,0,120,72,'#f3f0ff')+`<g filter="url(#${u}s)">`+R(22,18,34,34,`url(#${u}a)`,'rx="11"')+R(66,18,34,34,`url(#${u}b)`,'rx="17"')+`</g>`+Pa('M33 36l6-8 8 12z','#fff','opacity=".9"')+Pa('M83 44s-9-6-9-11a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 5-9 11-9 11z','#fff','opacity=".9"')+R(26,20,16,5,'#fff','rx="2.5" opacity=".35"'),
 /*26 realistic*/u=>`<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a6fa5"/><stop offset=".7" stop-color="#c3d7ee"/><stop offset="1" stop-color="#f2d7b6"/></linearGradient><radialGradient id="${u}a" cx=".4" cy=".35"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".7" stop-color="#c0392b"/><stop offset="1" stop-color="#7b1e1e"/></radialGradient></defs>`+R(0,0,120,72,`url(#${u}s)`)+R(0,52,120,20,'#6b4f3a')+`<ellipse cx="60" cy="56" rx="18" ry="4" fill="#000" opacity=".3"/>`+C(60,40,15,`url(#${u}a)`)+Ln('M60 25q1-6 4-8','#5d4037',2)+Pa('M63 22q8-6 13 0q-7 3-13 0z','#4caf50')+`<ellipse cx="54" cy="34" rx="4" ry="2.5" fill="#fff" opacity=".45"/>`,
 /*27 botanical*/u=>R(0,0,120,72,'#f8f4e3')+Pa('M40 64C20 50 22 18 46 8c10 20 8 44-6 56z','#7cb342','opacity=".85"')+Ln('M40 64Q40 34 46 10','#33691e',1.3)+[18,28,38,48].map(y=>Ln(`M${42-(y-18)*.1} ${y}l-8 -4M${43-(y-18)*.1} ${y+2}l7 -6`,'#33691e',.8)).join('')+Ln('M52 20h22','#555',.6)+Ln('M48 46h26','#555',.6)+Tx(92,23,'葉脈',7,'#333','font-weight="400"')+Tx(92,49,'主脈',7,'#333','font-weight="400"')+Tx(92,64,'Fig. 1',6,'#777','font-style="italic" font-weight="400"'),
 /*28 sci-fi space*/u=>`<defs><radialGradient id="${u}p" cx=".35" cy=".35"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#1c3d8c"/></radialGradient></defs>`+R(0,0,120,72,'#0b0d26')+[[10,10],[30,58],[50,8],[100,62],[112,14],[20,36],[88,8],[70,66]].map(([x,y],i)=>C(x,y,i%3?0.8:1.4,'#fff',`opacity="${i%2?.6:1}"`)).join('')+C(50,38,18,`url(#${u}p)`)+`<ellipse cx="50" cy="38" rx="28" ry="6" fill="none" stroke="#ffd43b" stroke-width="2" transform="rotate(-15 50 38)"/>`+Pa('M92 30l10-4-4 10-3-3z','#e9ecef')+Ln('M95 33l-8 8','#ff922b',2),
 /*29 cyberpunk*/u=>`<defs><filter id="${u}n" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`+R(0,0,120,72,'#0d0221')+[[8,22,12,50],[24,10,14,62],[42,28,10,44],[96,16,16,56],[78,30,12,42]].map(([x,y,w,h])=>R(x,y,w,h,'#1b1036')).join('')+`<g filter="url(#${u}n)">`+Ln('M58 18h28v18H58z','#ff2a6d',1.8)+Tx(72,31,'AI',10,'#05d9e8')+Ln('M0 66H120','#05d9e8',1.5)+[30,34,38].map(y=>Ln(`M26 ${y}h6`,'#d1f7ff',1)).join('')+`</g>`,
 /*30 steampunk*/u=>{const g=(cx,cy,r,f,n)=>`<g transform="translate(${cx} ${cy})">${Array.from({length:n},(_,i)=>R(-2.5,-r-4,5,6,f,`transform="rotate(${i*360/n})"`)).join('')}${C(0,0,r,f)}${C(0,0,r*.4,'#3e2723')}</g>`;return R(0,0,120,72,'#3e2723')+R(0,0,120,72,'none','stroke="#8d6e63" stroke-width="3"')+g(40,38,16,'#c79a3b',10)+g(72,26,10,'#b87333',8)+g(84,50,8,'#d4af37',8)+Ln('M98 8v24','#b87333',4)+C(98,36,5,'#d4af37');},
 /*31 fantasy*/u=>`<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1e6d"/><stop offset="1" stop-color="#b56cff"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}s)`)+Pa('M40 72V36h8v-8h6v8h12v-8h6v8h8v36z','#1e0f3c')+Pa('M44 36l-4-10h16l-4 10zM72 36l-4-10h16l-4 10z','#1e0f3c')+R(58,52,8,20,'#ffd166','rx="4"')+[[20,14],[96,20],[104,46],[14,48],[86,8]].map(([x,y])=>Pa(`M${x} ${y-4}l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z`,'#fff3b0')).join('')+`<ellipse cx="60" cy="72" rx="60" ry="6" fill="#120826"/>`,
 /*32 vintage map*/u=>`<defs><filter id="${u}m"><feTurbulence baseFrequency=".04" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .55 0 0 0 0 .4 0 0 0 0 .2 0 0 0 .35 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>`+R(0,0,120,72,'#ecd9b0')+R(0,0,120,72,'#ecd9b0',`filter="url(#${u}m)"`)+Pa('M14 22q10-12 30-6t24 14-10 22-26 18-18-26z','#d4b483','stroke="#8b5a2b" stroke-width="1.2"')+Ln('M30 30q20 10 40 2t30 20','#8b0000',1.4,'stroke-dasharray="3 3"')+Tx(100,56,'✕',14,'#8b0000')+C(102,16,8,'none','stroke="#5c4033" stroke-width="1"')+Ln('M102 8v16M94 16h16','#5c4033',1)+Tx(102,7,'N',5,'#5c4033'),
 /*33 cottagecore*/u=>R(0,0,120,72,'#fef9ef')+R(0,52,120,20,'#b5e48c')+Pa('M50 34l16-14 16 14z','#bc6c25')+R(53,34,26,18,'#fefae0','stroke="#dda15e" stroke-width="1"')+R(62,40,8,12,'#dda15e')+R(56,38,5,5,'#a3c4f3')+[[14,58,'#ff8fab'],[24,62,'#ffd166'],[34,58,'#cdb4db'],[92,60,'#ff8fab'],[104,58,'#ffd166']].map(([x,y,c])=>C(x,y,3,c)+C(x,y,1,'#fff')).join('')+Pa('M96 22q-6-10 4-12q10 2 4 12q-4 4-8 0z','#90be6d'),
 /*34 ink wash*/u=>`<defs><filter id="${u}i" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="11"/><feDisplacementMap in="SourceGraphic" scale="8"/><feGaussianBlur stdDeviation="1.2"/></filter></defs>`+R(0,0,120,72,'#f5f1e6')+`<g filter="url(#${u}i)">`+Pa('M0 60L24 26 40 44 58 18 80 50 96 34 120 56V72H0z','#2b2b2b','opacity=".25"')+Pa('M0 66L30 40 50 58 70 36 96 62 120 50V72H0z','#1a1a1a','opacity=".55"')+`</g>`+C(92,16,6,'#e5e5e5','opacity=".9"')+R(104,52,10,12,'#c1121f','rx="1"')+Tx(109,61,'印',6,'#fff'),
 /*35 Taiwanese retro*/u=>`<defs><pattern id="${u}t" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#f7f1e3"/><path d="M9 1l3 8-3 8-3-8z" fill="#2a9d8f"/><path d="M1 9l8-3 8 3-8 3z" fill="#e76f51" opacity=".8"/><circle cx="9" cy="9" r="2" fill="#f4a261"/></pattern></defs>`+R(0,0,120,72,`url(#${u}t)`)+R(0,0,120,30,'#a4161a')+Pa('M10 28q50-26 100 0l-6 4q-44-20-88 0z','#e9c46a')+Pa('M6 30q4-6 8-2M106 28q4-4 8 2','none','stroke="#e9c46a" stroke-width="3" stroke-linecap="round"')+Tx(60,22,'囍',12,'#ffd166'),
 /*36 indigenous geometric*/u=>R(0,0,120,72,'#2b2118')+[0,1,2,3,4,5].map(i=>Pa(`M${i*20} 36l10-14 10 14-10 14z`,i%2?'#e63946':'#f1faee')).join('')+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>Pa(`M${i*10} 12l5-6 5 6z`,'#ffb703')+Pa(`M${i*10} 60l5 6 5-6z`,'#ffb703')).join('')+Ln('M0 16H120M0 56H120','#f1faee',1.2)+[0,1,2,3,4,5].map(i=>C(10+i*20,36,2,'#2b2118')).join(''),
 /*37 ukiyo-e*/u=>R(0,0,120,72,'#f2e8cf')+C(92,18,9,'#d62828','opacity=".9"')+Pa('M0 72V52q14-18 30-10q-8-2-10 6q6-8 14-2q-6 0-6 6 10-10 22 4V72z','#1d3557')+Pa('M50 72V56q16-16 34-6q-10 0-10 6 12-6 20 4 10-8 26 2V72z','#457b9d')+Ln('M8 50q6-6 10-2M60 54q8-6 14-2','#f1faee',1.5)+R(0,0,10,72,'#264653','opacity=".15"')+Tx(110,46,'波',9,'#1d3557','writing-mode="tb"'),
 /*38 glassmorphism*/u=>`<defs><filter id="${u}b"><feGaussianBlur stdDeviation="6"/></filter></defs>`+R(0,0,120,72,'#1e1b4b')+`<g filter="url(#${u}b)">`+C(30,20,18,'#f472b6')+C(90,54,20,'#22d3ee')+C(70,14,12,'#a78bfa')+`</g>`+R(24,16,72,42,'#ffffff','rx="10" opacity=".18" stroke="#fff" stroke-opacity=".5"')+R(32,24,30,5,'#fff','rx="2.5" opacity=".8"')+R(32,34,52,4,'#fff','rx="2" opacity=".45"')+R(32,44,22,8,'#fff','rx="4" opacity=".7"'),
 /*39 neumorphism*/u=>`<defs><filter id="${u}n" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="4" dy="4" stdDeviation="3" flood-color="#a3b1c6" flood-opacity=".9"/><feDropShadow dx="-4" dy="-4" stdDeviation="3" flood-color="#ffffff"/></filter></defs>`+R(0,0,120,72,'#e0e5ec')+R(16,20,40,32,'#e0e5ec',`rx="10" filter="url(#${u}n)"`)+C(86,36,14,'#e0e5ec',`filter="url(#${u}n)"`)+Pa('M82 30l10 6-10 6z','#7c8db5')+R(26,34,20,4,'#a3b1c6','rx="2"'),
 /*40 dark neon UI*/u=>`<defs><filter id="${u}g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`+R(0,0,120,72,'#0f0f14')+R(10,10,100,52,'#17171f','rx="8" stroke="#2a2a35"')+R(18,18,40,4,'#3a3a48','rx="2"')+R(18,26,60,3,'#2a2a35','rx="1.5"')+`<g filter="url(#${u}g)">`+R(18,40,38,14,'none','rx="7" stroke="#39ff14" stroke-width="1.6"')+Tx(37,50,'START',7,'#39ff14')+C(92,46,8,'none','stroke="#ff2bd6" stroke-width="1.6"')+`</g>`,
 /*41 sticky notes*/u=>R(0,0,120,72,'#f8f9fa')+R(2,2,116,68,'none','stroke="#ced4da" stroke-width="3"')+[['#ffec99',12,12,-4],['#a5d8ff',46,16,3],['#ffc9c9',80,10,-2],['#b2f2bb',30,40,5]].map(([c,x,y,r])=>`<g transform="rotate(${r} ${x+14} ${y+12})">${R(x,y,28,24,c)}${R(x+4,y+6,18,2,'#495057','opacity=".4"')}${R(x+4,y+12,14,2,'#495057','opacity=".4"')}</g>`).join('')+Ln('M74 52q8 6 20-4','#e03131',1.6)+Pa('M92 46l4 2-4 3z','#e03131'),
 /*42 silhouette*/u=>`<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9f1c"/><stop offset=".6" stop-color="#ff4040"/><stop offset="1" stop-color="#6a0572"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}s)`)+C(60,44,16,'#ffe8a3','opacity=".9"')+Pa('M0 56q30-6 60 0t60 0v16H0z','#120318')+Pa('M18 56V36l-6 8M18 40l6-6','#120318','stroke="#120318" stroke-width="3"')+C(18,32,8,'#120318')+`<g fill="#120318"><circle cx="86" cy="40" r="3.5"/><path d="M83 44h6l2 10h-3l-1 6h-2l-1-6h-3z"/></g>`+Pa('M100 20q3-3 6 0q3-3 6 0','none','stroke="#120318" stroke-width="1.5"'),
 /*43 collage*/u=>`<defs><filter id="${u}r"><feTurbulence baseFrequency=".5" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><pattern id="${u}n" width="6" height="6" patternUnits="userSpaceOnUse"><text x="0" y="5" font-size="5" fill="#777">字</text></pattern></defs>`+R(0,0,120,72,'#ede0d4')+`<g filter="url(#${u}r)">`+R(10,8,46,34,`url(#${u}n)`,'transform="rotate(-6 33 25)"')+R(10,8,46,34,'#fff','opacity=".55" transform="rotate(-6 33 25)"')+R(60,22,44,34,'#9d4edd','transform="rotate(5 82 39)"')+C(40,52,13,'#f77f00')+`</g>`+R(28,4,22,7,'#ffd166','opacity=".8" transform="rotate(-10 39 7)"')+R(84,18,20,7,'#ffd166','opacity=".8" transform="rotate(12 94 21)"')+Tx(82,44,'A+',12,'#fff')
 ];
 return (i,uid)=>{const f=L[i];if(!f)return '';const u='si'+i+(uid||'');return `<svg class="sicon" viewBox="0 0 120 72" aria-hidden="true" focusable="false">${f(u)}</svg>`;};})();

/* ===== 色票自動產生（主／輔／強調）===== */
const PAL_CAT={'像素復古':[['#5C94FC','#FCE4A0','#E40058','經典紅白機'],['#1A0B3D','#7B1FA2','#FF4D9D','霓虹街機']],
 '平面插畫':[['#3FA34D','#FFF6E5','#E8473B','清新扁平'],['#2F54EB','#FFF1D6','#FF4D4F','孟菲斯撞色']],
 '卡通動漫':[['#4DABF7','#FFF0F6','#FF8FAB','粉嫩可愛'],['#FFD60A','#FFFFFF','#EF476F','美式活潑']],
 '手繪繪本':[['#5F8D4E','#FBE9C8','#F4A259','暖色繪本'],['#2F4F3A','#F8F9FA','#FFD6A5','黑板粉筆']],
 '手作材質':[['#6A994E','#FDF0D5','#BC4749','剪紙田園'],['#D4A373','#E9EDC9','#3D405B','毛氈大地']],
 '3D 立體':[['#7048E8','#F3F0FF','#FA5252','軟萌 3D'],['#2B8A3E','#E7F5FF','#F59F00','卡通渲染']],
 '寫實':[['#4A6FA5','#F2D7B6','#C0392B','自然寫實'],['#33691E','#F8F4E3','#8D6E63','科學圖鑑']],
 '主題世界':[['#1C3D8C','#0B0D26','#FFD43B','太空探索'],['#3B1E6D','#B56CFF','#FFD166','奇幻魔法']],
 '文化在地':[['#1A1A1A','#F5F1E6','#C1121F','水墨朱印'],['#A4161A','#F7F1E3','#2A9D8F','台式花磚']],
 '介面風格':[['#1E1B4B','#FFFFFF','#22D3EE','玻璃擬態'],['#0F0F14','#17171F','#39FF14','暗黑霓虹']],
 '其他':[['#120318','#FF9F1C','#FF4040','夕陽剪影'],['#9D4EDD','#EDE0D4','#F77F00','拼貼混搭']]};
const hsl2hex=(h,s,l)=>{h=((h%360)+360)%360;s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('').toUpperCase();};
const lum=hex=>{const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
let palSeed=null;
const genPals=()=>{const st=STYLES.find(x=>x[1]===state.f.style);const cat=st?st[0]:null;
 if(palSeed===null){const t=state.f.style||state.f.unit||'AI';let h=0;for(const ch of t)h=(h*31+ch.codePointAt(0))%360;palSeed=h;}const H=palSeed;
 const gen=[[hsl2hex(H,62,42),hsl2hex(H,40,95),hsl2hex(H+180,78,55),'互補色'],[hsl2hex(H,60,40),hsl2hex(H+30,45,93),hsl2hex(H-35,80,56),'類似色'],
  [hsl2hex(H,58,40),hsl2hex(H+120,35,94),hsl2hex(H+240,80,58),'三角配色'],[hsl2hex(H,55,30),hsl2hex(H,30,96),hsl2hex(H,85,60),'單色系']];
 return [...((cat&&PAL_CAT[cat])||[]).map(p=>[...p,cat]),...gen.map(p=>[...p,'色彩學'])];};
const palStr=p=>`${p[0]}（主）、${p[1]}（輔）、${p[2]}（強調）`;
const renderPal=()=>{const box=$('#palBox');if(!box)return;const P=genPals();const cur=state.f.palette||'';
 box.innerHTML=`<div class="pals">${P.map((p,i)=>{const ok=contrast(p[0],p[1])>=4.5;return `<button type="button" class="pal" data-pal="${i}" aria-pressed="${cur===palStr(p)}" title="${esc(palStr(p))}"><span class="sw">${p.slice(0,3).map((c,j)=>`<i style="background:${c}">${['主','輔','強'][j]}</i>`).join('')}</span><b>${esc(p[3])}</b><small>${esc(p[4])}${ok?'':'・主輔對比偏低'}</small></button>`}).join('')}</div>
 <div class="mpbtns"><button type="button" id="palMore">換一組色彩學配色</button><small class="optnote">${state.f.style?`上排依「${esc(state.f.style)}」風格建議；`:'先在上方選風格，會出現對應的建議色票；'}點色票即可帶入，也可直接修改色碼。</small></div>`;box._P=P;};
/* ===== 教育遊戲常見玩法（核心循環）===== */
const MECH=[
 ['quiz','答題闖關','每關幾道題，答對前進、答錯扣血或看解析。最快做、最穩。','記憶、理解','#137a7f','出 3 關題目，每關 5 題，答對前進、答錯顯示解析並扣一顆愛心'],
 ['timed','限時搶答／連擊','倒數計時內連續答對累積連擊倍率，比速度與熟練度。','熟練度、快速提取','#e8590c','60 秒內連續作答，連續答對連擊倍率加分，答錯連擊歸零'],
 ['catch','接物／打地鼠','正確答案會掉下來或冒出來，點到就得分，錯的要避開。','快速辨識、分類','#e8590c','畫面上方掉落 4 個選項，玩家左右移動籃子接住正確答案，接到錯的扣分'],
 ['match','配對／連連看','把兩組卡片配成對：名詞對定義、圖片對名稱、題目對答案。','記憶、概念連結','#137a7f','翻牌配對 8 組卡片，配對成功卡片消失並顯示解釋'],
 ['sort','分類拖曳','把物件拖進正確的籃子或區域，可以多籃子、多輪。','分類、辨別特徵','#137a7f','12 張圖片拖進 3 個分類籃，全部放對才過關，放錯會彈回並給提示'],
 ['order','排序／流程重組','把打亂的步驟、事件、數字拖成正確順序。','程序、因果、時間序','#3b5bdb','把 6 個步驟卡片拖成正確順序，按確認檢查，錯的卡片會閃紅'],
 ['fill','填空／組句','從字庫拖字填入句子或算式的空格。','語言、算式、關鍵字','#3b5bdb','句子留 2 個空格，下方給 5 個候選詞，拖進空格後自動判斷'],
 ['puzzle','解謎／密室逃脫','每個謎題都是一道題，解開拿到鑰匙或線索，全部解開才能逃出。','推理、綜合應用','#3b5bdb','房間裡有 4 個上鎖物件，每個鎖對應一題，全部解開拿到最後密碼'],
 ['branch','故事選擇（互動小說）','劇情走到關鍵點讓玩家做選擇，選擇影響結局；答案決定劇情分支。','情境判斷、價值、閱讀','#d6336c','每個劇情段落結尾給 2–3 個選擇，正確的選擇推進主線，錯的進入補救支線'],
 ['rpg','RPG 戰鬥答題','遇到怪物就出題，答對攻擊、答錯被攻擊；升級、裝備、技能靠答題累積。','長期動機、反覆練習','#d6336c','玩家與怪物各 100 血，答對扣怪物 20 血，答錯扣自己 15 血，3 隻怪後打 Boss'],
 ['build','經營／建造（用答題換資源）','答題或完成任務獲得金幣、材料，用來蓋建築、養角色、擴展城市或島嶼。','決策、計算、長期任務','#2b8a3e','每答對一題得 10 金幣，金幣可以蓋 5 種建築，建築升級會解鎖更難的題'],
 ['sim','模擬實驗／參數調整','調整變數（溫度、角度、價格），觀察結果變化，再回答觀察題。','因果關係、系統思考','#2b8a3e','用滑桿調整 2 個參數，畫面即時顯示結果，完成 3 個實驗任務並回答觀察題'],
 ['explore','地圖探索／尋寶','在地圖上移動，到達地點觸發題目或事件，收集所有寶物才完成。','知識累積、空間','#7048e8','地圖上 8 個地點各藏一題，答對拿到寶物碎片，集滿 8 片開啟寶箱'],
 ['platform','平台跳躍／跑酷答題','角色一路前進，遇到岔路或障礙時出題，選對的路才能繼續。','反應、複習','#e8590c','角色自動往右跑，每 10 秒出現 3 條路各標一個答案，跳到正確的那條'],
 ['board','桌遊／擲骰走格','擲骰前進，停在格子就出題或觸發事件，先到終點的贏。','複習、多人競賽','#3b5bdb','20 格棋盤，擲骰前進，停在問題格出題，答錯退 2 格，先到終點的組獲勝'],
 ['pet','養成／蒐集','答題餵養寵物或植物，看著它成長；蒐集圖鑑、徽章。','持續練習、情意','#2b8a3e','每答對一題寵物成長一格，連續 5 天完成任務解鎖新造型，錯題進入圖鑑複習'],
 ['team','全班競賽／小組合作','老師投影題目，各組用平板搶答或合作完成任務，即時排行榜。','課堂互動、合作','#c2255c','老師端投影題目，各組手機作答，答對速度換算分數，每 5 題顯示排行榜'],
 ['create','創作／設計任務','玩家自己出題、畫圖、設計關卡，給同學玩並互評。','高層次思考、創造','#c2255c','玩家先完成 5 題，然後自己設計 3 題給同學，系統依同學答對率給分'],
 ['aichat','AI 角色對話','跟 AI 扮演的角色對話完成任務（問診、談判、訪問歷史人物），AI 依內容給回饋。','表達、情境應用','#1d1b2e','AI 扮演一位商店老闆，玩家要用百分率算出折扣跟他議價，AI 判斷是否正確並回應']];
const mechOf=()=>MECH.find(m=>m[1]===state.f.mech);
const renderMech=()=>{const box=$('#mechBox');if(!box)return;const cur=state.f.mech||'';const g=GAMES.find(x=>x[1]===state.f.gametype);
 box.innerHTML=`<div class="mechs">${MECH.map((m,i)=>`<button type="button" class="mech${cur===m[1]?' on':''}" data-mech="${esc(m[1])}" style="--c:${m[4]}"><span class="mi">${gIcon?mechIcon(i,m[4]):''}</span><b>${esc(m[1])}</b><small>${esc(m[2])}</small><em>適合：${esc(m[3])}</em></button>`).join('')}</div>
 <div class="mechsel">${cur?`<span>已選主要玩法：<b>${esc(cur)}</b></span>`:'<span>還沒選主要玩法</span>'}<label class="f" style="flex:1;min-width:220px">也可以自己寫主要玩法<input type="text" id="f-mech" data-k="mech" value="${esc(cur)}" placeholder="例：答題闖關＋養成，或自己描述"></label></div>`;};
const mechIcon=(i,c)=>{const d=['M20 32h30M20 40h22M60 26h40v22H60z','M60 36m-14 0a14 14 0 1 0 28 0a14 14 0 1 0-28 0M60 36v-9M60 36l6 4','M30 50h60M52 12l-6 14M70 12l6 14M40 26h40','M22 20h24v14H22zM74 20h24v14H74zM46 27h28','M20 44h26v12H20zM74 44h26v12H74zM50 14l-18 30M70 14l18 30','M20 46h20M50 46h20M80 46h20M30 20v26M60 20v26M90 20v26','M18 34h30M58 34h44M30 24v20','M26 16h68v40H26zM50 28h20v16H50zM60 44v6','M60 14v16M60 30l-26 24M60 30l26 24','M30 20l20 16-20 16M70 20l20 16-20 16','M24 50h72M36 50V28h14v22M64 50V18h20v32','M22 46h76M30 46V26M50 46V18M70 46V34M90 46V22','M20 40q20-24 40 0t40 0M60 18v10','M20 46h20l10-16 10 16h40M38 30l10-14','M20 24h80v30H20zM40 24v30M60 24v30M80 24v30','M60 50q-24-8-24-26a24 24 0 0 1 48 0q0 18-24 26z','M20 50h20V26H20zM50 50h20V18H50zM80 50h20V34H80z','M28 48l24-32 14 20 10-10 16 22z','M24 18h72v34H24zM40 30h40M40 40h24'][i]||'M30 36h60';return `<svg viewBox="0 0 120 64" aria-hidden="true"><rect width="120" height="64" rx="8" fill="${c}" opacity=".1"/><path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;};
const mechSuggest=()=>{const g=GAMES.find(x=>x[1]===state.f.gametype);const goals=(state.f.goals||'');const hits=[];
 if(/說出|記住|認識|辨認|名稱/.test(goals))hits.push('答題闖關','配對／連連看');if(/分類|區分|比較/.test(goals))hits.push('分類拖曳');if(/步驟|順序|流程|過程/.test(goals))hits.push('排序／流程重組');
 if(/計算|算出|運用|解決|應用/.test(goals))hits.push('經營／建造（用答題換資源）','RPG 戰鬥答題');if(/判斷|選擇|態度|價值/.test(goals))hits.push('故事選擇（互動小說）');if(/觀察|實驗|關係|影響/.test(goals))hits.push('模擬實驗／參數調整');
 if(g){if(/經營|建造|島|農場|城市/.test(g[1]))hits.push('經營／建造（用答題換資源）');if(/RPG|角色/.test(g[1]))hits.push('RPG 戰鬥答題');if(/密室|解謎/.test(g[1]))hits.push('解謎／密室逃脫');if(/接物|打地鼠|射擊/.test(g[1]))hits.push('接物／打地鼠');if(/配對/.test(g[1]))hits.push('配對／連連看');if(/排序|分類/.test(g[1]))hits.push('分類拖曳');if(/小說|敘事|偵探/.test(g[1]))hits.push('故事選擇（互動小說）');if(/桌遊|棋/.test(g[1]))hits.push('桌遊／擲骰走格');if(/探索|地圖|尋寶/.test(g[1]))hits.push('地圖探索／尋寶');if(/跑酷|平台/.test(g[1]))hits.push('平台跳躍／跑酷答題');if(/AI/.test(g[1]))hits.push('AI 角色對話');if(/多人|競賽|合作/.test(g[1]))hits.push('全班競賽／小組合作');if(/養成|寵物/.test(g[1]))hits.push('養成／蒐集');}
 const u=[...new Set(hits)];return u.length?u.slice(0,3):['答題闖關','配對／連連看','經營／建造（用答題換資源）'];};

/* ===== 新增視覺風格示意圖（續 44 種之後）===== */
const sIcon2=(()=>{
 const R=(x,y,w,h,f,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${ex}/>`,C=(x,y,r,f,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`,
 Pa=(d,f,ex='')=>`<path d="${d}" fill="${f}" ${ex}/>`,Ln=(d,s,w=2,ex='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`,
 Tx=(x,y,t,sz,f,ex='')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" font-family="serif" font-weight="800" text-anchor="middle" ${ex}>${t}</text>`;
 const px=(rows,pal,s,ox=0,oy=0)=>rows.map((r,y)=>[...r].map((ch,x)=>ch==='.'?'':R(ox+x*s,oy+y*s,s,s,pal[ch])).join('')).join('');
 const L=[
 /*44 JRPG 像素*/u=>R(0,0,120,72,'#2b2d6e')+R(0,52,120,20,'#3d8f3d')+px(['..hh..','.hhhh.','.sshs.','..ss..','.bbbb.','rbbbbr','.ww.ww'],{h:'#5c3a1e',s:'#f8d0a8',b:'#2f6fd8',r:'#f8d0a8',w:'#8b5e3c'},4,20,24)+px(['.gg.','gggg','gwgw','gggg','.gg.'],{g:'#8e44ad',w:'#fff'},5,84,30)+R(8,8,60,14,'#000','opacity=".75"')+R(10,10,56,10,'none','stroke="#fff" stroke-width="1"')+Tx(38,19,'HP ▮▮▮▯',7,'#fff','font-family="monospace"'),
 /*45 西方 RPG 寫實*/u=>`<defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1f3a"/><stop offset="1" stop-color="#6b4f2a"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}g)`)+Pa('M0 58l20-26 14 16 18-30 22 36 16-14 30 18v14H0z','#2d2416')+`<g transform="translate(60 44)">${Pa('M-6 -2l6 -26 6 26z','#cfd3d8')}${R(-10,-3,20,3,'#b8860b')}${R(-2,0,4,10,'#5a3a1a')}</g>`+Pa('M100 10l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z','#f5d76e'),
 /*46 中式武俠*/u=>`<defs><filter id="${u}i" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="9"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs>`+R(0,0,120,72,'#f3ead8')+`<g filter="url(#${u}i)" opacity=".8">`+Pa('M0 62L22 30 40 50 62 18 84 48 102 30 120 54V72H0z','#4a4a4a','opacity=".55"')+Pa('M0 70L30 46 54 60 80 40 120 62V72H0z','#2b2b2b','opacity=".8')+`</g>`+Pa('M44 26c-8 10-8 22 0 30 2-10 4-20 10-28z','#1a1a1a')+Ln('M44 52l26-36','#1a1a1a',2.2)+Ln('M70 16l-4 4M70 16l4 2','#8b0000',2)+Tx(102,24,'俠',16,'#8b0000','font-weight="900"')+R(96,56,10,10,'#c1121f','rx="1"'),
 /*47 日式和風*/u=>R(0,0,120,72,'#fbf6ea')+C(90,20,12,'#d62828')+[0,1,2,3,4].map(i=>Pa(`M${12+i*22} 62q6-10 12 0q-6 6-12 0z`,'#8ecae6','opacity=".6"')).join('')+Pa('M30 62V40l-10 2 10-20 10 20-10-2z','#1d3557')+[[22,30],[46,24],[66,36],[58,50]].map(([x,y])=>Pa(`M${x} ${y}c-3-4 0-7 3-4c3-3 6 0 3 4c0 3-3 5-3 5s-3-2-3-5z`,'#ffafcc')).join('')+Ln('M4 66h112','#1d3557',1.5)+Tx(104,56,'和',11,'#1d3557'),
 /*48 美式漫畫英雄*/u=>`<defs><pattern id="${u}d" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.4" fill="#1d3557"/></pattern></defs>`+R(0,0,120,72,'#ffd60a')+[0,1,2,3,4,5,6,7].map(i=>Pa(`M60 36L${60+70*Math.cos(i*Math.PI/4-.2)} ${36+70*Math.sin(i*Math.PI/4-.2)}L${60+70*Math.cos(i*Math.PI/4+.2)} ${36+70*Math.sin(i*Math.PI/4+.2)}z`,'#f77f00','opacity=".5"')).join('')+R(0,0,120,72,`url(#${u}d)`,'opacity=".25"')+`<g transform="translate(60 40)">${Pa('M-14 24l6-28h16l6 28z','#d62828')}${C(0,-14,9,'#f8c8a0')}${Pa('M-9 -16q9-10 18 0v-5q-9-7-18 0z','#1d3557')}${Pa('M-16 0l-10-12 12 2z','#d62828')}${Pa('M16 0l10-12-12 2z','#d62828')}</g>`+Pa('M80 8h32v18H92l-6 6 1-6h-7z','#fff','stroke="#000" stroke-width="2"')+Tx(96,21,'BAM!',9,'#000','font-family="sans-serif"'),
 /*49 歐式童話*/u=>`<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdb4db"/><stop offset="1" stop-color="#ffc8dd"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}s)`)+Pa('M0 64q30-16 60-6t60 6v8H0z','#a2d2a0')+[[40,'#f4a261'],[62,'#e76f51'],[80,'#f4a261']].map(([x,c],i)=>R(x-7,40-i*4,14,24+i*4,'#fdf6e3','stroke="#8d6e63" stroke-width="1.5"')+Pa(`M${x-10} ${40-i*4}l10-14 10 14z`,c)+R(x-2,54,4,10,'#8d6e63')).join('')+C(100,14,7,'#fff7ae')+[[14,12],[26,22],[108,30]].map(([x,y])=>Pa(`M${x} ${y-3}l1 2 2 1-2 1-1 2-1-2-2-1 2-1z`,'#fff')).join(''),
 /*50 韓系清新*/u=>R(0,0,120,72,'#f7f3ee')+C(88,36,22,'#dfe9e3')+`<g transform="translate(40 40)">${C(0,-12,13,'#f9e4d4')}${Pa('M-13 -14q13-14 26 0v-4q-13-10-26 0z','#3b2a20')}${C(-5,-12,1.6,'#3b2a20')}${C(5,-12,1.6,'#3b2a20')}${Pa('M-3 -6q3 2 6 0','none','stroke="#c97b63" stroke-width="1.2"')}${R(-11,2,22,22,'#a7c4bc','rx="8"')}</g>`+Tx(88,41,'안녕',10,'#5a6b63','font-family="sans-serif" font-weight="600"')+Ln('M8 62h104','#d9d2c7',1),
 /*51 歐美卡通 (Cartoon Network 式)*/u=>R(0,0,120,72,'#7ae582')+R(0,52,120,20,'#f4d35e')+`<g transform="translate(60 40)">${R(-16,-20,32,36,'#fff','rx="6" stroke="#000" stroke-width="3"')}${C(-7,-8,5,'#000')}${C(7,-8,5,'#000')}${C(-6,-9,1.6,'#fff')}${C(8,-9,1.6,'#fff')}${Pa('M-9 4q9 8 18 0','none','stroke="#000" stroke-width="3"')}${Pa('M-16 -20q-6-8 2-10M16 -20q6-8-2-10','none','stroke="#000" stroke-width="3"')}</g>`+Pa('M12 20q6-10 12 0t12 0','none','stroke="#000" stroke-width="3"'),
 /*52 迪士尼／皮克斯 3D 卡通 (泛稱：好萊塢 3D 動畫)*/u=>`<defs><radialGradient id="${u}f" cx=".4" cy=".35"><stop offset="0" stop-color="#ffe6cf"/><stop offset="1" stop-color="#e9b48d"/></radialGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ecae6"/><stop offset="1" stop-color="#e0fbfc"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}b)`)+`<ellipse cx="60" cy="64" rx="34" ry="5" fill="#000" opacity=".12"/>`+`<g transform="translate(60 38)">${C(0,0,20,`url(#${u}f)`)}${Pa('M-20 -4q20-26 40 0q-6-12-20-12t-20 12z','#5a2d0c')}<ellipse cx="-7" cy="-2" rx="4.5" ry="6" fill="#fff"/><ellipse cx="7" cy="-2" rx="4.5" ry="6" fill="#fff"/><ellipse cx="-6" cy="-1" rx="2.6" ry="3.6" fill="#2a9d8f"/><ellipse cx="8" cy="-1" rx="2.6" ry="3.6" fill="#2a9d8f"/>${C(-5,-2,1,'#fff')}${C(9,-2,1,'#fff')}${Pa('M-6 8q6 6 12 0','none','stroke="#b5651d" stroke-width="2"')}</g>`,
 /*53 吉卜力／日系手繪動畫*/u=>`<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb3e6"/><stop offset="1" stop-color="#dbeefc"/></linearGradient></defs>`+R(0,0,120,72,`url(#${u}s)`)+[[20,16,14],[42,12,18],[92,20,16]].map(([x,y,r])=>C(x,y,r,'#fff','opacity=".95"')+C(x+r*.6,y+4,r*.7,'#fff','opacity=".95"')).join('')+Pa('M0 72V48q20-14 40-8t30-6 50 12v26z','#79b56a')+Pa('M0 72V58q30-10 60-2t60-6v22z','#4f8f46')+Ln('M20 60q40-6 80-2','#e9d8a6',3)+`<g transform="translate(70 50)">${C(0,-10,4,'#f5d6c0')}${R(-4,-6,8,10,'#d62828','rx="2"')}<path d="M-8 -12q8-10 16 0" fill="#f4a261"/></g>`,
 /*54 北歐極簡*/u=>R(0,0,120,72,'#f4f1ec')+Pa('M20 56V34l14-12 14 12v22z','#fff','stroke="#2b2b2b" stroke-width="2"')+Pa('M20 34l14-12 14 12','none','stroke="#2b2b2b" stroke-width="2"')+R(30,44,8,12,'#2b2b2b')+Pa('M72 56l10-30 10 30z','#9fb8ad')+Pa('M92 56l8-22 8 22z','#c9d6cf')+Ln('M8 56h104','#2b2b2b',2)+C(98,16,6,'#e4b363'),
 /*55 墨西哥／拉丁節慶*/u=>R(0,0,120,72,'#2a1a4a')+[0,1,2,3,4,5,6].map(i=>Pa(`M${4+i*17} 4l8 10 8-10z`,['#ff6b6b','#ffd166','#06d6a0','#118ab2','#ef476f','#ffd166','#06d6a0'][i])).join('')+`<g transform="translate(60 42)">${C(0,0,17,'#fff')}${C(-6,-3,4,'#2a1a4a')}${C(6,-3,4,'#2a1a4a')}${Pa('M-2 3l2 4 2-4z','#2a1a4a')}${Pa('M-8 8q8 5 16 0','none','stroke="#2a1a4a" stroke-width="1.5"')}${[0,60,120,180,240,300].map(a=>Pa(`M0 0l${20*Math.cos(a*Math.PI/180)} ${20*Math.sin(a*Math.PI/180)}`,'none',`stroke="#ff6b6b" stroke-width="1.2"`)).join('')}${C(0,-17,3,'#ffd166')}${C(15,-9,3,'#06d6a0')}${C(-15,-9,3,'#ef476f')}</g>`,
 /*56 非洲／部落圖紋*/u=>R(0,0,120,72,'#c8752c')+[0,1,2,3,4,5].map(i=>Pa(`M${i*20} 36l10-12 10 12-10 12z`,i%2?'#2b1b0e':'#f2c14e')).join('')+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>R(i*10+2,8,6,6,i%2?'#2b1b0e':'#f2c14e')+R(i*10+2,58,6,6,i%2?'#f2c14e':'#2b1b0e')).join('')+Ln('M0 18h120M0 54h120','#2b1b0e',2),
 /*57 印度／波斯花紋*/u=>`<defs><pattern id="${u}p" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#7b1e3c"/><path d="M10 2q6 8 0 16q-6-8 0-16z" fill="#f2c14e"/><circle cx="10" cy="10" r="2" fill="#2a9d8f"/></pattern></defs>`+R(0,0,120,72,`url(#${u}p)`)+Pa('M60 8q24 14 24 32t-24 28q-24-10-24-28t24-32z','#f8f1e4','stroke="#f2c14e" stroke-width="2"')+Pa('M60 20q10 8 10 18t-10 14q-10-4-10-14t10-18z','#7b1e3c')+C(60,38,4,'#f2c14e'),
 /*58 古埃及*/u=>R(0,0,120,72,'#e7c27d')+Pa('M20 60L50 14l30 46z','#c9973f')+Pa('M50 14L80 60H64z','#a8782d')+R(0,60,120,12,'#8b6a2b')+Pa('M96 20l8 6-8 6-8-6z','#1b4965')+Ln('M96 32v20','#1b4965',2.5)+[20,40,100].map(x=>Tx(x,56,'𓂀',10,'#1b4965')).join('')+C(16,16,7,'#d62828'),
 /*59 希臘羅馬*/u=>R(0,0,120,72,'#eef2f5')+R(16,56,88,6,'#9aa5b1')+R(22,16,76,6,'#9aa5b1')+Pa('M18 16h84l-4-8H22z','#cfd8e0')+[0,1,2,3].map(i=>R(28+i*18,22,8,34,'#fff','stroke="#9aa5b1" stroke-width="1.5"')).join('')+Pa('M60 2l-4 6h8z','#9aa5b1')+C(104,10,5,'#f4d35e'),
 /*60 蒸汽機械繪圖（藍圖）*/u=>`<defs><pattern id="${u}g" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".6"/></pattern></defs>`+R(0,0,120,72,'#1f4e79')+R(0,0,120,72,`url(#${u}g)`)+C(44,36,16,'none','stroke="#fff" stroke-width="1.5"')+C(44,36,6,'none','stroke="#fff" stroke-width="1.5"')+Ln('M44 20v-6M44 52v6M28 36h-6M60 36h6','#fff',1.5)+R(72,22,34,28,'none','stroke="#fff" stroke-width="1.5" stroke-dasharray="3 2"')+Ln('M72 22l34 28M76 56h26','#fff',1)+Tx(89,62,'A-1',6,'#fff','font-family="monospace"'),
 /*61 像素 RPG 地圖（俯視）*/u=>R(0,0,120,72,'#5aa469')+px(['........','..wwwwww','..w.....','..w.....','..w....w','wwwwwwww'],{w:'#8b6a3e'},9,12,10)+px(['..','..'],{},0)+[[20,16],[36,20],[96,14]].map(([x,y])=>px(['.g.','ggg','.b.'],{g:'#2f6f3a',b:'#6b4423'},4,x,y)).join('')+px(['.rr.','rrrr','bwwb','bwwb'],{r:'#c0392b',b:'#a0522d',w:'#fff'},5,66,34)+px(['bb','ss','cc'],{b:'#333',s:'#f8d0a8',c:'#2f6fd8'},4,40,46)+R(0,60,120,12,'#2d6fb5'),
 /*62 卡牌遊戲／TCG*/u=>`<defs><linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd700"/><stop offset="1" stop-color="#b8860b"/></linearGradient></defs>`+R(0,0,120,72,'#2a1b3d')+[[-10,'#1d3557'],[0,'#1d3557'],[10,`url(#${u}c)`]].map(([r,f],i)=>`<g transform="rotate(${r} 60 70)">${R(42,14,36,50,f,'rx="4" stroke="#fff" stroke-width="1.5"')}${i==2?R(46,18,28,24,'#e63946','rx="2"')+Tx(60,56,'★ 9',9,'#1d1b2e','font-family="sans-serif"'):''}</g>`).join(''),
 /*63 桌遊棋盤*/u=>R(0,0,120,72,'#f1e3c8')+[0,1,2,3,4,5].flatMap(r=>[0,1,2,3,4,5,6,7,8,9].map(c=>R(10+c*10,6+r*10,10,10,(r+c)%2?'#8d5a2b':'#f7e6c4'))).join('')+C(35,21,5,'#d62828')+C(75,41,5,'#1d3557')+R(93,27,10,10,'#2a9d8f','rx="2"')+R(96,32,2,2,'#fff')+Tx(60,70,'',1,'#000')];
 return (i,uid)=>{const f=L[i];if(!f)return '';const u='sj'+i+(uid||'');return `<svg class="sicon" viewBox="0 0 120 72" aria-hidden="true" focusable="false">${f(u)}</svg>`;};})();

const SI2MAP=[0, 1, 17, 18, 19, 16, 2, 3, 4, 7, 8, 9, 5, 6, 10, 11, 12, 13, 14, 15];
const styleIcon=(i,u)=>i<44?sIcon(i,u):sIcon2(SI2MAP[i-44],u);
const fieldHTML=s=>s.fields?`<div class="grid">${s.fields.map(([k,l,h,w])=>{const ph=DEF[k]?defPh(k):h;const tag=w?`<textarea id="f-${k}" data-k="${k}" placeholder="${esc(ph)}" title="${esc(h)}">${esc(state.f[k])}</textarea>`:`<input type="text" id="f-${k}" data-k="${k}" placeholder="${esc(ph)}" title="${esc(h)}" value="${esc(state.f[k])}">`;return `<div class="f${w||OPTS[k]||k==='palette'?' wide':''}"><label for="f-${k}">${l}</label>${tag}${chipsHTML(k)}${k==='palette'?'<div id="palBox"></div>':''}</div>`}).join('')}</div>`:'';
const SUPER=[['教學互動型','問答、配對、分類、文字，製作最快，適合記憶與理解','#137a7f',['問答','配對','分類排序','文字']],
 ['動作反應型','反應、射擊、平台跳躍、運動，適合熟練度與快速辨識','#e8590c',['反應動作','射擊','動作冒險','運動競速','休閒']],
 ['角色敘事型','RPG、互動小說、偵探，適合情境判斷與長期動機','#d6336c',['敘事','角色扮演']],
 ['解謎策略型','密室、邏輯、桌遊、策略，適合推理與綜合應用','#3b5bdb',['解謎','桌遊棋盤','策略']],
 ['模擬經營型','經營、實驗、建造、養成，適合因果關係與決策','#2b8a3e',['模擬','生存創造','其他']],
 ['探索與 3D 世界','地圖尋寶、3D 島嶼、虛擬導覽、VR','#7048e8',['探索','3D 世界']],
 ['多人社交型','全班競賽、小組合作、派對遊戲','#c2255c',['多人','派對社交']],
 ['AI 驅動型','AI 角色對話、自適應出題、AI 評分','#1d1b2e',['AI 驅動']]];
const superOf=cat=>SUPER.find(x=>x[3].includes(cat));
const CAT_S=(()=>{const c=[...new Set(STYLES.map(g=>g[0]))];const pri=['像素復古','平面插畫','卡通動漫','手繪繪本','手作材質','3D 立體','寫實','主題世界','遊戲風格','國家／地區風','文化在地','介面風格','其他'];return ['全部',...pri.filter(x=>c.includes(x)),...c.filter(x=>!pri.includes(x))];})();
let gSuper=null,gCat='全部',sCat='全部',inst='';
const custom={
 games:()=>`<h3>先選大類，再選類型（共 ${SUPER.length} 大類、${GAMES.length} 種）</h3><a class="btn" href="studio/#lab">先看各框架實機比較 ↗</a> <a class="btn" href="#models">3D 建模比較</a><div id="gBox"></div><p class="pick">已選：<em id="gPick"></em></p><div id="tech" hidden></div>`,
 styles:()=>`<h3>視覺風格總表（${STYLES.length} 種）</h3><div class="chips" id="sChips"></div><div class="cards" id="sCards"></div><p class="pick">已選：<em id="sPick"></em></p><h3>風格細節</h3>`,
 mech:()=>`<div class="guide"><div class="blk"><span class="bn">①</span><h3>選擇主要玩法</h3><span class="optnote">點一張卡片；不確定就按「AI 建議」，或複製下方「請 AI 建議主要玩法」提示詞問 AI。</span></div>
 <div class="mpbtns" style="margin:6px 0 10px"><button type="button" id="mechAI">✨ AI 建議（依目標與類型）</button><span id="mechHint" class="optnote"></span></div><div id="mechBox"></div></div>
 <div class="blk" style="margin-top:18px"><span class="bn">②</span><h3>細部遊戲設計</h3><span class="optnote">下面每一格都會帶進提示詞；空白欄位按 Tab 帶入預設值。</span></div>`,
 ecdstore:()=>`<div class="guide"><h3>遊戲內評量設計（證據中心設計 ECD）</h3>
 <div class="ecdflow"><div><b>① 能力模型</b>要證明學生<br>學會什麼？<small>學習目標</small></div><span>→</span><div><b>② 任務模型</b>遊戲中哪個任務<br>能引出這個能力？<small>關卡、題目、操作</small></div><span>→</span><div><b>③ 證據模型</b>看到什麼行為、<br>記錄什麼變數？<small>變數與計分規則</small></div><span>→</span><div><b>④ 指標</b>怎樣算學會？<small>達成標準、前後測比較</small></div></div>
 <div class="scroll"><table class="stack"><thead><tr><th>變數類型</th><th>例子（可在下方勾選）</th><th>衡量什麼</th></tr></thead><tbody>
 <tr><td><b>結果變數</b></td><td>前測／後測總分、各題對錯（對應目標）、通關、得分</td><td>知識或技能是否掌握（學習成效）</td></tr>
 <tr><td><b>歷程變數</b></td><td>每題作答時間、嘗試次數、提示使用次數、錯誤選項（對應迷思）</td><td>熟練度、解題策略、迷思概念</td></tr>
 <tr><td><b>投入變數</b></td><td>總遊玩時間、重玩次數、中途放棄的關卡</td><td>投入程度、難度是否合適</td></tr>
 <tr><td><b>情意變數</b></td><td>遊戲後問卷（第 5 關）</td><td>動機、態度、體驗</td></tr></tbody></table></div>
 <p class="lead"><b>範例（夜市小老闆）</b>：目標「計算打折後的價格」→ 第 2 天折扣任務 → 記錄各題對錯、作答時間、是否選了「減去 80%」的迷思選項 → 後測折扣題答對率 ≥ 80%，迷思選項比例下降。</p>
 <details class="refs"><summary>參考文獻（APA 7）</summary><ul>${ECDREF.map(r=>`<li>${esc(r).replace(/(https:\/\/doi\.org\/\S+)/,'<a href="$1">$1</a>')} <button class="mini" data-copytext="${esc(r)}">複製</button></li>`).join('')}</ul></details></div>`+custom.store(),
 theorysurvey:()=>`<div class="guide"><h3>問卷的學理基礎：構面 → 理論 → 量表</h3><div class="scroll"><table class="stack"><thead><tr><th>構面</th><th>理論</th><th>對應量表（下方可選）</th><th>適合回答的問題</th></tr></thead><tbody>
 ${THEORYMAP.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>
 <p class="lead">選法：先寫下研究問題（例如「遊戲能否提升學習動機？」）→ 找到對應構面（情意）→ 選理論（ARCS）→ 選量表（IMMS）。知識成就本身用第 6 關的前後測，不用問卷測。</p></div>`+custom.survey(),
 store:()=>`<h3>後台儲存方式</h3><div class="opts">${STORE.map(([id,n,d])=>`<label class="opt"><input type="radio" name="storage" value="${n}" ${state.f.storage===n?'checked':''}><span>${n}<small>${d}</small></span></label>`).join('')}</div><h3>測驗設計</h3>`,
 survey:()=>`<div class="likert">${L5.map(x=>`<span>${x}</span>`).join('')}</div>
 <div class="catbar" id="catBar"></div><div class="icards" id="iCards"></div>
 <div class="selbar" id="selBar"></div>
 <div id="instBody"></div>`,
 plat:()=>`<h3>發布平台</h3><div class="opts">${PLAT.map(([n,d])=>`<label class="opt"><input type="radio" name="platform" value="${n}" ${state.f.platform===n?'checked':''}><span>${n}<small>${d}</small></span></label>`).join('')}</div>
 <details class="refs" open><summary>各平台能執行什麼？（AI API、Node、Python、R）</summary>
 <div class="scroll"><table class="stack plattab"><thead><tr><th>平台</th>${PLATCOLS.map(c=>`<th>${c}</th>`).join('')}<th>說明</th></tr></thead><tbody>
 ${PLAT.map(([n,,c])=>`<tr class="${state.f.platform===n?'on':''}"><td><b>${n}</b></td>${c.slice(0,6).map(x=>`<td class="cap c${x==='✓'?'y':x==='△'?'m':x==='✗'?'n':'u'}">${x}</td>`).join('')}<td>${c[6]}</td></tr>`).join('')}</tbody></table></div>
 <p class="optnote">✓ 支援　△ 有條件或要額外設定　✗ 不支援　— 平台代管、不需自選語言。<br>
 <b>重點：</b>① 純靜態平台（GitHub Pages、Netlify Drop、itch.io）只能跑瀏覽器端程式；Python、R 可用 <b>Pyodide</b>、<b>webR</b> 在瀏覽器內執行（表中的 △）。② <b>AI API 金鑰絕對不能寫在網頁前端</b>，學生打開原始碼就看得到；要呼叫 OpenAI、Claude、Gemini 等 API，請用有後端或 serverless 函式的平台，把金鑰放在 Secrets／環境變數。③ 只是前後測與遊戲，選靜態平台最簡單；需要 AI 對話、R 統計或資料庫，才選後端平台。④ 各平台方案與限制常變動，正式上課前請再確認官方說明。</p></details>`,
 kirk:()=>`<p class="lead" style="margin-top:0"><b>成效分析架構</b>：每一層都要有理論、工具與資料來源；第 2 層的資料就是第 6 關規劃的「遊戲紀錄變數」。</p><div class="scroll"><table class="stack"><thead><tr><th>Kirkpatrick 層次</th><th>問的問題</th><th>理論與量表</th><th>資料來源（遊戲紀錄變數）</th><th>分析方法</th></tr></thead><tbody>
 <tr><td>1 反應 Reaction</td><td>學生喜歡嗎？好用嗎？投入嗎？</td><td>ARCS 動機（IMMS）、SUS 可用性、EGameFlow 心流、GEQ、MEEGA+、TAM</td><td>問卷各題分數、總遊玩時間、中途離開</td><td>構面平均數、Cronbach’s α</td></tr>
 <tr><td>2 學習 Learning</td><td>知識與技能有沒有進步？</td><td>Bloom 認知層次、認知負荷（Paas）</td><td>前測／後測總分、各題對錯（對應目標）、錯誤選項（對應迷思）、提示次數、作答時間</td><td>成對 t 檢定、Cohen’s d、學習增益 g、各目標答對率、迷思錯誤率變化</td></tr>
 <tr><td>3 行為 Behavior</td><td>學生後續有沒有運用？</td><td>遷移（transfer）</td><td>延宕後測（2–4 週）、課堂觀察、後續作業</td><td>重複量數比較、質性編碼</td></tr>
 <tr><td>4 結果 Results</td><td>班級或學校有什麼改變？</td><td>—</td><td>段考成績趨勢、學習參與度</td><td>趨勢比較</td></tr></tbody></table></div>
 <details class="refs"><summary>公式與參考文獻（APA 7）</summary>
 <p><b>標準化學習增益</b> g = (後測% − 前測%) ÷ (100% − 前測%)；g ≥ .7 高、.3–.7 中、&lt; .3 低（Hake, 1998）。<b>效果量</b> d：.2 小、.5 中、.8 大（Cohen, 1988）。</p>
 <ul>${KIRKREF.map(r=>`<li>${esc(r).replace(/(https:\/\/doi\.org\/\S+)/,'<a href="$1">$1</a>')} <button class="mini" data-copytext="${esc(r)}">複製</button></li>`).join('')}</ul></details><h3>成效分析規劃與反思</h3>`};

$('#steps').innerHTML=STEPS.map((s,i)=>`<section class="step band" id="${s.id}"><div class="wrap">
 <div class="sh"><div class="num">${i+1}</div><h2>${s.title}</h2></div><p class="lead">${s.lead}</p>
 ${s.id==='s7'?deluxeChoice():''}
 ${s.custom?custom[s.custom]():''}${s.fields?`<div class="fillbar"><span>⌨️ <b>不用打字：</b>點進空白欄位按 <kbd>Tab</kbd>，就會帶入灰色的預設值並跳到下一欄；有選項的欄位直接點選。</span><button type="button" data-fillall="${s.id}">本關全部帶入預設值</button></div>`:''}${fieldHTML(s)}
 <div class="ckhead"><h3>✅ 檢核：是否已考慮這些因素？</h3><span>每一項都想過、確認了就打勾；全部打勾才算過關（<b id="ckn-${s.id}">${s.checks.filter((c,j)=>state.c[s.id+'-'+j]).length}</b> / ${s.checks.length}）</span></div>
 <ul class="checks">${s.checks.map((c,j)=>`<li><label><input type="checkbox" data-c="${s.id}-${j}" ${state.c[s.id+'-'+j]?'checked':''}><span>${c}</span></label></li>`).join('')}</ul>
 ${s.prompts.map((p,j)=>`<div class="prompt" id="pw-${s.id}-${j}"><div class="ph"><span>AI 提示詞：${p[0]}<em class="edtag" hidden>已編修</em></span><span class="pbtns"><button data-pedit="${s.id}-${j}">✏️ 編修</button><button data-preset="${s.id}-${j}" hidden>還原自動產生</button><button data-copy="${s.id}-${j}">複製</button></span></div><pre id="p-${s.id}-${j}"></pre><textarea class="pedit" id="pe-${s.id}-${j}" data-pe="${s.id}-${j}" hidden aria-label="編修提示詞"></textarea></div>`).join('')}
 <div class="pager">${i?`<a class="btn" href="#${STEPS[i-1].id}">← 上一關：${STEPS[i-1].short}</a>`:'<span></span>'}<a class="btn pri" href="#${i<STEPS.length-1?STEPS[i+1].id:'finish'}">${i<STEPS.length-1?'下一關：'+STEPS[i+1].short+' →':'前往匯出 →'}</a></div>
</div></section>`).join('');
// Keep the existing deployment prompt's saved edit key (s8-0).
$('#pw-s8-0').before($('#pw-s8-1'));
$('#tabs').innerHTML=STEPS.map((s,i)=>`<a href="#${s.id}" id="t-${s.id}">${i+1} ${s.short}</a>`).join('')+'<a href="#finish">匯出／列印</a>';

$('#deluxeFinish').innerHTML=deluxeChoice();
document.addEventListener('change',e=>{
 if(!e.target.matches('[data-deluxe]'))return;
 setDeluxe(e.target.checked);
});
function setDeluxe(enabled){
 delete state.deluxe;state.f.buildMode=enabled?'PlayCanvas＋Blender 精緻版':'單檔網頁版';
 state.tech={engine:enabled?'pc':'html',tools:{...state.tech?.tools,blend:enabled,image:enabled}};
 updateTech();
}
const autoText=(sid,j)=>STEPS.find(s=>s.id===sid).prompts[j][1]().replace(/⟦([^⟧]*)⟧/g,'【$1】');
const promptText=(sid,j)=>{const e=(state.pe||{})[sid+'-'+j];return typeof e==='string'?e:autoText(sid,j);};
const renderPrompts=()=>STEPS.forEach(s=>s.prompts.forEach((p,j)=>{const id=s.id+'-'+j,ed=typeof (state.pe||{})[id]==='string';const pre=$('#p-'+id),ta=$('#pe-'+id),w=$('#pw-'+id);if(!pre)return;
 pre.innerHTML=esc(p[1]()).replace(/⟦([^⟧]*)⟧/g,'<mark>【$1】</mark>');pre.hidden=ed;ta.hidden=!ed;if(ed&&document.activeElement!==ta)ta.value=state.pe[id];
 w.querySelector('.edtag').hidden=!ed;w.querySelector('[data-preset]').hidden=!ed;w.querySelector('[data-pedit]').hidden=ed;}));
const renderGames=()=>{const box=$('#gBox');const pick=state.f.gametype;const pickSup=pick?superOf((GAMES.find(g=>g[1]===pick)||[])[0]):null;
 if(gSuper===null){box.innerHTML=`<div class="supers">${SUPER.map((x,i)=>{const list=GAMES.filter(g=>x[3].includes(g[0]));return `<button class="super${pickSup===x?' has':''}" data-sup="${i}" style="--c:${x[2]}"><span class="n">${list.length} 種</span><b>${x[0]}</b><span>${x[1]}</span><span>例：${list.slice(0,3).map(g=>g[1].split('（')[0]).join('、')}</span></button>`}).join('')}</div>`;}
 else{const x=SUPER[gSuper];const subs=['全部',...x[3]];box.innerHTML=`<div class="crumb"><button data-sup="back">← 全部大類</button><b style="color:${x[2]}">${x[0]}</b></div><div class="chips">${subs.map(c=>`<button aria-pressed="${c===gCat}" data-gc="${c}">${c}</button>`).join('')}</div><div class="cards">${GAMES.filter(g=>x[3].includes(g[0])&&(gCat==='全部'||g[0]===gCat)).map(g=>`<button class="card" data-g="${esc(g[1])}" aria-pressed="${pick===g[1]}">${gIcon(GAMES.indexOf(g),x[2])}<b>${g[1]}</b><span>${g[2]}</span><span class="stars">${'★'.repeat(g[3])}</span></button>`).join('')}</div>`;}
 $('#gPick').textContent=pick?(pickSup?pickSup[0]+' › ':'')+pick:'尚未選擇';};
const renderStyles=()=>{$('#sChips').innerHTML=CAT_S.map(c=>`<button aria-pressed="${c===sCat}" data-sc="${c}">${c}</button>`).join('');$('#sCards').innerHTML=STYLES.filter(g=>sCat==='全部'||g[0]===sCat).map(g=>`<button class="card" data-s="${esc(g[1])}" data-kw="${esc(g[2])}" aria-pressed="${state.f.style===g[1]}">${styleIcon(STYLES.indexOf(g))}<b>${g[1]}</b><code>${g[2]}</code><span>${g[3]}</span></button>`).join('');$('#sPick').textContent=state.f.style||'尚未選擇';};
let iCat='all';
const catOf=id=>CATS.find(c=>c[0]===id);
const refBlock=(t,arr,key)=>arr.length?`<div class="refgrp"><div class="refh"><b>${t}</b></div>${arr.map((r,k)=>`<div class="ref"><p>${esc(r).replace(/(https:\/\/doi\.org\/\S+|https:\/\/\S+)/,'<a href="$1">$1</a>')}${/doi\.org/.test(r)?'':' <span class="nodoi">（書籍或早期文獻，無 DOI）</span>'}</p><button class="mini" data-cite="${key}-${k}">複製</button></div>`).join('')}</div>`:'';
const renderInst=()=>{const sel=INST.filter(i=>state.sv.includes(i.id));
 $('#catBar').innerHTML=`<button class="cat${iCat==='all'?' on':''}" data-ic="all">全部 <span>${INST.length}</span></button>`+CATS.map(([id,n,c])=>`<button class="cat${iCat===id?' on':''}" data-ic="${id}" style="--c:${c}">${n} <span>${INST.filter(i=>i.cat===id).length}</span></button>`).join('');
 $('#iCards').innerHTML=INST.filter(i=>iCat==='all'||i.cat===iCat).map(I=>{const c=catOf(I.cat),on=state.sv.includes(I.id);return `<div class="icard${on?' on':''}${inst===I.id?' view':''}" style="--c:${c[2]}"><span class="tag">${c[1]}</span><b>${I.name}</b><p>${I.purpose}</p><div class="badges"><span>${I.who}</span><span>${I.when}</span><span>${I.items.length} 題示例</span></div><div class="row"><button class="${on?'':'pri'}" data-add="${I.id}">${on?'✓ 已加入':'加入問卷'}</button><button data-i="${I.id}">題目與文獻</button></div></div>`}).join('');
 const n=sel.reduce((a,i)=>a+i.items.length,0);
 $('#selBar').innerHTML=sel.length?`<div><b>已選 ${sel.length} 個量表、共 ${n} 題</b><div class="chips">${sel.map(i=>`<button data-add="${i.id}" style="--c:${catOf(i.cat)[2]}" class="selchip">${cite(i)} ✕</button>`).join('')}</div></div><div class="row"><button class="pri" id="copySurvey">複製問卷（中英對照）</button><button id="copyRefs">複製所選文獻（APA）</button></div>`:'<b>尚未選擇量表</b>：從上方卡片按「加入問卷」。';
 const I=INST.find(i=>i.id===inst);if(!I){$('#instBody').innerHTML='';return;}const c=catOf(I.cat);
 $('#instBody').innerHTML=`<div class="detail" style="--c:${c[2]}"><div class="dh"><span class="tag">${c[1]}</span><h3>${I.name}</h3><p>填答者：${I.who}｜施測時機：${I.when}｜計分：${I.scale}</p></div>
 <div class="scroll"><table class="stack"><thead><tr><th>構面</th><th>題目（中文）</th><th>Item (English)</th></tr></thead><tbody>${I.items.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="en">${r[2]}</td></tr>`).join('')}</tbody></table></div>
 <p class="note">本頁為原創教學練習，每組兩題。原文獻僅供概念導讀。這些題目未經信效度驗證，不能當成原量表、套用常模或用於正式評分。</p>
 ${refBlock('概念參考文獻',I.orig,I.id+'-o')}${refBlock('近期驗證／回顧文獻',I.recent,I.id+'-r')}
 <div class="row"><button data-allcite="${I.id}">複製本量表全部文獻</button></div></div>`;};

let page='s1';
const modelFrame=$('#models-frame');
let modelResize;
modelFrame.addEventListener('load',()=>{
 const doc=modelFrame.contentDocument;
 if(!doc?.querySelector('#live'))return;
 modelResize?.disconnect();
 const fit=()=>{if(modelFrame.clientWidth)modelFrame.style.height=Math.ceil(doc.body.getBoundingClientRect().height)+2+'px'};
 modelResize=new ResizeObserver(fit);
 modelResize.observe(doc.body);
 fit();
});
function showModels(active){
 const tab=$('#t-models');
 if(active){
  tab.setAttribute('aria-current','page');
  if(!modelFrame.hasAttribute('src'))modelFrame.src='studio/models.html?embed=1&v=public27';
 }else tab.removeAttribute('aria-current');
}
const show=()=>{renderTech();renderPrompts();const h=location.hash.slice(1);page=(STEPS.some(s=>s.id===h)||['finish','ws','an','rand','quest','models'].includes(h))?h:'s1';document.body.classList.toggle('toolmode',['ws','an','rand','quest','models'].includes(page));document.body.classList.toggle('qmode',page==='quest');document.querySelectorAll('.tool-a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+page));document.querySelectorAll('section.step,#finish,#ws,#an,#rand,#quest,#models').forEach(x=>x.classList.toggle('cur',x.id===page));document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+page));showModels(page==='models');const t=$('#t-'+page)||document.querySelector(`nav a[href="#${page}"]`);t&&t.scrollIntoView&&t.scrollIntoView({block:'nearest',inline:'center'});drawMap();if(page==='finish')updMaster();if(QUEST){if(page==='quest')QUEST.start();else QUEST.stop();}};
const done=s=>s.checks.every((c,j)=>state.c[s.id+'-'+j]);
const frac=s=>s.checks.filter((c,j)=>state.c[s.id+'-'+j]).length/s.checks.length;
const svg=$('#mapSvg');
const drawMap=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;const N=STEPS.length,cols=W<560?4:N,rows=Math.ceil(N/cols),mx=36,my=34,gx=(W-2*mx)/(cols-1),gy=rows>1?(H-2*my-20)/(rows-1):0;
 const pts=STEPS.map((s,i)=>{const r=Math.floor(i/cols),c=r%2?cols-1-i%cols:i%cols;return[mx+c*gx,(rows>1?my+r*gy:H/2-10+(i%2?-22:22))]});
 let d='M'+pts.map(p=>p.join(' ')).join(' L');const cur=STEPS.findIndex(s=>!done(s));
 svg.innerHTML=`<path d="${d}" fill="none" stroke="var(--path)" stroke-width="6" stroke-dasharray="2 12" stroke-linecap="round" opacity=".55"/>`+pts.map((p,i)=>{const s=STEPS[i],f=frac(s),R=21,C=2*Math.PI*(R+5);const ok=f===1;
 return `<g class="node${STEPS[i].id===page?' here':''}" tabindex="0" role="link" aria-label="第 ${i+1} 關 ${s.short}" data-tp="${s.id}" transform="translate(${p[0]},${p[1]})"><ellipse cx="0" cy="${R+3}" rx="${R}" ry="5" fill="#000" opacity=".12"/>
 <circle class="o" r="${R}" fill="${ok?'var(--coral)':'var(--bg)'}" stroke="var(--path)" stroke-width="2.5"/>
 <circle r="${R+5}" fill="none" stroke="var(--coral)" stroke-width="4" stroke-dasharray="${C*f} ${C}" transform="rotate(-90)" opacity="${f>0&&!ok?1:0}"/>
 <text text-anchor="middle" dy="7" style="font:800 20px 'Baloo 2',sans-serif;fill:${ok?'#fff':'var(--ink)'}">${ok?'✓':i+1}</text>
 <text text-anchor="middle" y="${R+24}">${s.short}</text>
 ${i===cur?`<g transform="translate(0,${-R-16})"><path d="M-9 0 L9 0 L0 10Z" fill="var(--coral)"/><circle cy="-8" r="10" fill="var(--coral)"/><circle cy="-9" r="3.5" fill="#fff"/></g>`:''}</g>`}).join('');};
const mapObs=new ResizeObserver(drawMap);mapObs.observe(svg);
const LV=['新手見習生','規劃學徒','關卡設計師','評量鍛造師','遊戲建築師','AI 協作大師'];
const expOf=()=>{const got=STEPS.reduce((a,s)=>a+s.checks.filter((c,j)=>state.c[s.id+'-'+j]).length,0),cl=STEPS.filter(done).length;return {xp:got*10+cl*50,max:STEPS.reduce((a,s)=>a+s.checks.length,0)*10+STEPS.length*50,cl};};
const lvOf=xp=>{const m=expOf().max;return Math.min(LV.length-1,Math.floor(xp/m*LV.length));};
const celebrate=(s,i)=>{const e=expOf();const gain=s.checks.length*10+50;const nx=STEPS.find(x=>!done(x));const ov=document.createElement('div');ov.className='clear-ov';
 ov.innerHTML=`<div class="clear-box"><div class="burst">${Array.from({length:14},(_,k)=>`<i style="--a:${k*360/14}deg;--c:${['#ffcf3a','#e8473b','#137a7f','#7048e8','#2fb344'][k%5]}"></i>`).join('')}</div>
 <p class="pf clr">STAGE ${i+1} CLEAR!</p><h3>${esc(s.title)}</h3><p class="gain">+${gain} EXP</p>
 <div class="xpbar"><i style="width:${Math.round((e.xp-gain)/e.max*100)}%"></i></div><p class="xpinfo">${e.xp} / ${e.max} EXP　等級：<b>${LV[lvOf(e.xp)]}</b>　已過 <b>${e.cl}</b> / ${STEPS.length} 關</p>
 <div class="dots">${STEPS.map((x,k)=>`<span class="${done(x)?'on':''}${k===i?' now':''}">${k+1}</span>`).join('')}</div>
 <div class="mpbtns" style="justify-content:center">${nx?`<a class="btn pri" href="#${nx.id}" data-close>前往第 ${STEPS.indexOf(nx)+1} 關：${esc(nx.short)} →</a>`:`<a class="btn pri" href="#finish" data-close>全部過關！前往匯出提示詞 →</a>`}<button data-close>留在這一關</button></div></div>`;
 document.body.appendChild(ov);requestAnimationFrame(()=>setTimeout(()=>{const b=ov.querySelector('.xpbar i');b.style.width=Math.round(e.xp/e.max*100)+'%';},250));
 try{const ac=new AudioContext();[523,659,784,1047].forEach((f,k)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.value=.04;o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+k*.09);o.stop(ac.currentTime+k*.09+.12);});}catch(_){}
 ov.addEventListener('click',ev=>{if(ev.target===ov||ev.target.closest('[data-close]'))ov.remove();});};
const progress=()=>{const n=STEPS.filter(done).length,tot=STEPS.reduce((a,s)=>a+s.checks.length,0),got=Object.values(state.c).filter(Boolean).length;const E=expOf();
 $('#pct').textContent=Math.round(got/tot*100)+'%';$('#cleared').textContent=`已過 ${n} / ${STEPS.length} 關，勾選 ${got} / ${tot} 項`;const xe=$('#hudExp');if(xe)xe.innerHTML=`<span class="pf">LV.${lvOf(E.xp)+1}</span> ${LV[lvOf(E.xp)]}<span class="hxp"><i style="width:${Math.round(E.xp/E.max*100)}%"></i></span><span class="pf">${E.xp}/${E.max} EXP</span>`;
 STEPS.forEach(s=>{$('#t-'+s.id).classList.toggle('done',done(s));$('#'+s.id).classList.toggle('ok',done(s));});drawMap();};

let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1600);};
const copy=async txt=>{try{await navigator.clipboard.writeText(txt);toast('已複製');}catch(e){const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();toast(ok?'已複製':'無法複製，請手動選取文字');}};
const refsOf=I=>[...I.orig,...I.recent];
const surveyText=()=>INST.filter(i=>state.sv.includes(i.id)).map(I=>`【${I.name}｜${I.who}｜${I.when}】\n計分：${I.scale}\n`+I.items.map((r,k)=>`${k+1}. ${r[1]}\n   ${r[2]}`).join('\n')).join('\n\n');
const allText=()=>{let o=`# AI 教育遊戲開發規劃\n完成度：${$('#pct').textContent}\n`;STEPS.forEach((s,i)=>{o+=`\n## ${i+1}. ${s.title}\n`;(s.fields||[]).forEach(([k,l])=>{if(state.f[k])o+=`- ${l}：${state.f[k]}\n`});
 if(s.id==='s2')o+=`- 遊戲類型：${state.f.gametype||'未選'}\n`;if(s.id==='s4')o+=`- 後台：${state.f.storage||'未選'}\n`;if(s.id==='s5')o+=`- 問卷量表：${state.sv.length?svNames():'未選'}\n`;if(s.id==='s6')o+=`- 主風格：${state.f.style||'未選'}\n`;if(s.id==='s8')o+=`- 平台：${state.f.platform||'未選'}\n`;
 s.checks.forEach((c,j)=>o+=`- [${state.c[s.id+'-'+j]?'x':' '}] ${c}\n`)});if(state.sv.length)o+=`\n## 問卷題目\n${surveyText()}\n\n## 參考文獻（APA 7）\n${selRefs().map(r=>'- '+r).join('\n')}\n`;return o;};
const F=(k,hint)=>{const x=(state.f[k]||'').trim();return x||`【待填：${hint}】`;};
const MP_REQ=[['subject','s1','學科'],['grade','s1','年級／對象'],['unit','s1','單元'],['goals','s1','學習目標'],['gametype','s2','遊戲類型'],['mech','s3','主要玩法'],['story','s3','故事情境'],['control','s3','操作方式'],['levels','s3','關卡與難度'],['score','s3','計分規則'],['storage','s4','後台儲存'],['style','s6','視覺風格'],['platform','s8','發布平台']];
const mpMissing=(S=state)=>MP_REQ.filter(([k])=>!(stackFor(S).deluxe&&k==='style')&&!(S.f[k]||'').trim());
const masterPrompt=(S=state)=>{const {deluxe,engine}=stackFor(S);const F=(k,hint)=>{const x=(S.f[k]||'').trim();return x||`【待填：${hint}】`;};const g=GAMES.find(x=>x[1]===S.f.gametype),st=STYLES.find(x=>x[1]===S.f.style),sel=INST.filter(i=>(S.sv||[]).includes(i.id));
 const opt=(k,def)=>(S.f[k]||'').trim()||def;
 const sup=g?((superOf(g[0])||[''])[0]):'';
 const gt=S.f.gametype?`${sup?sup+' › ':''}${g?g[0]+' › ':''}${S.f.gametype}${g?`（適合：${g[2]}；製作難度 ${'★'.repeat(g[3])}）`:''}`:'【待填：遊戲類型】';
 const store=S.f.storage||'';
 const storeReq=/表單/.test(store)?'遊戲結束後顯示成績，並提供按鈕開啟 Google 表單（網址放在程式最上方的常數讓我替換），用預填網址把座號、前測分數、後測分數、遊玩時間帶入表單。'
  :/Apps Script/.test(store)?'遊戲結束時用 fetch POST 把資料送到 Google Apps Script Web App（網址放在程式最上方的常數）。請一併提供 Apps Script 的 doPost 程式碼，以及在 Google 試算表部署成網頁應用程式的步驟。'
  :/Firebase|Supabase/.test(store)?'用 Firebase 或 Supabase 儲存成績（設定值放在程式最上方），並說明建立專案、資料表與安全規則的步驟；學生不登入，只輸入座號。'
  :/截圖|不儲存/.test(store)?'不需要後台。結束畫面清楚顯示座號、前後測分數與錯題，方便學生截圖繳交。'
  :'（尚未決定：請先用 localStorage 暫存，並在結束畫面顯示成績）';
 const N=['一','二','三','四','五','六','七','八','九','十','十一'];let n=0;const H=t=>`\n# ${N[n++]}、${t}\n`;
 let o=`你是一位熟悉教育心理學與網頁遊戲開發的工程師兼教學設計師。請依照以下規劃，幫我做出一個可以直接在課堂使用的教育遊戲。\n`;
 o+=H('交付要求')+`1. ${techText(S)}
2. 一次輸出完整程式碼，不要省略任何段落，也不要用「其餘同上」之類的寫法。
3. 介面全部使用繁體中文（台灣用語），文字難度與字體大小適合「${F('grade','年級')}」。
4. 支援「${opt('device','平板與筆電')}」的觸控與滑鼠操作，畫面自適應，按鈕至少 44px。
5. ${engine!=='html'?'以實際遊戲素材及已授權音效驗收，提供素材清單和相對路徑。':'圖片與音效先用 CSS、SVG、emoji 或 Web Audio 產生占位素材，並在程式中集中列出素材清單，方便之後替換成 AI 生成的素材。'}
6. 加上中文註解；題目與關卡設定集中放在程式開頭的資料陣列，讓老師不會寫程式也能改題目。
`;
 o+=H('教學設定')+`- 學科／領域：${F('subject','學科')}
- 年級／對象：${F('grade','年級與人數')}
- 單元：${F('unit','單元名稱')}
- 遊玩時間：${opt('time','約 10 分鐘')}
- 學習目標：${F('goals','學生能…（1–3 項）')}
- 先備知識與常見迷思：${opt('prior','請依單元判斷，並把常見迷思設計成錯誤選項與解析')}
- 使用情境：${opt('context','課中練習')}
`;
 o+=H('遊戲類型')+gt+'\n';
 o+=H('玩法設計')+`- 主要玩法：${F('mech','主要玩法')}
- 主要玩法規則：${opt('mechrule','依主要玩法設計')}
- 故事／情境：${F('story','故事情境')}
- 玩家角色與任務：${opt('role','依故事設計')}
- 操作方式：${F('control','點選／拖曳／鍵盤')}
- 關卡數與難度遞進：${F('levels','例：3 關，辨認 → 分類 → 應用')}
- 計分規則：${F('score','計分方式')}
- 限制條件：${opt('limit','不限時')}
- 答對回饋：${opt('right','音效、動畫與稱讚語')}
- 答錯回饋：${opt('wrong','給提示與解析，不只顯示「錯了」')}
- 過關條件與獎勵：${opt('reward','星等與徽章')}
- 結束畫面：${opt('ending','分數、錯題回顧、再玩一次')}
- 核心循環：挑戰 → 作答／操作 → 即時回饋 → 獎勵或下一關。
`;
 o+=H('前後測與資料儲存')+`- 流程：開始畫面輸入座號 → 前測（${opt('preN','10')} 題）→ 遊戲 → 後測（${opt('postN','10')} 題）${sel.length?'→ 問卷 ':''}→ 結束畫面。
- 前後測對應相同的學習目標、難度相近但題目不同；題型：${opt('qtype','選擇題')}。
- 題庫來源：${opt('bank','請依學習目標出題')}。每題附正確答案、解析，並標註對應的學習目標。
- 評量設計（證據中心設計 ECD；每個學習目標：目標 → 可觀察行為 → 記錄變數 → 衡量指標）：
${opt('ecd','請依學習目標，為每個目標設計能觀察到的遊戲行為與記錄變數')}
- 要記錄的變數（用來衡量學習成效）：${opt('logvars','座號、前測總分、後測總分、各題對錯（對應學習目標）、錯誤選項（對應迷思）、每題作答時間、提示使用次數、總遊玩時間')}。
- 每個變數都要存成結構化資料；結束畫面提供「下載 CSV」（一列一位學生、一欄一個變數），方便老師做統計分析。
- 後台：${store||'未選'}。${storeReq}
`;
 if(sel.length)o+=H('遊戲後問卷（Likert 5 點：1 非常不同意 ～ 5 非常同意）')+`請分開教師檢核和學生練習。教師檢核只留給教師，學生題目依適用時機呈現。1–5 點逐題解讀，不套用原量表常模，不計入成績。練習結果僅留本機。\n評量構面：${opt('svdim','（未填）')}\n理論依據與選擇理由：${opt('svwhy','（未填）')}\n\n`+sel.map(I=>`【${I.name}｜${I.who}｜${I.when}】\n`+I.items.map((r,k)=>`${k+1}. ${r[1]}`).join('\n')).join('\n\n')+'\n';
 o+=H('視覺風格')+`- 主風格：${deluxe?opt('style','精緻可愛的 Theme Park 主題樂園'):F('style','視覺風格')}
- 風格關鍵字：${opt('keywords',st?st[2]:'依主風格決定')}
- 色票：${opt('palette','依主風格選擇高對比、色盲友善的配色')}
- 字型：${opt('font','Noto Sans TC（Google Fonts）')}
- 主角設定：${opt('hero','依故事設計一位親切的角色')}
- 畫面比例：${opt('ratio','橫向 16:9，手機直向時自動調整')}
- 介面元件：${opt('ui','開始按鈕、分數列、對話框、過關畫面')}
`;
 if(deluxe)o+='\n'+deluxeText(S)+'\n';
 const tools=['tImg','tSound','tVoice'].map((k,i)=>S.f[k]?`- ${['圖片','音樂／音效','語音'][i]}工具：${S.f[k]}`:'').filter(Boolean).join('\n');
 o+=H('AI 素材清單')+`程式完成後，另外列一張素材清單表格：檔名、用途、尺寸、可直接貼給圖片或音效 AI 的英文提示詞。所有圖片提示詞都加上上面的風格關鍵字，確保風格一致。${tools?'\n'+tools:''}
`;
 o+=H('成效分析規劃（請讓資料能支援以下分析）')+`- 理論架構：${opt('theory','Kirkpatrick 四層次評鑑模式')}
- 研究設計：${opt('design','單組前後測設計')}
- 分析方法：${opt('analysis','成對樣本 t 檢定、效果量 Cohen’s d、標準化學習增益 g')}
- 每一題標註對應的學習目標與迷思代碼，讓老師能算出「各目標答對率」與「迷思錯誤率前後變化」。
`;
 o+=H('發布')+`- 發布前請先完成下列檢查。若尚無儲存庫，先列出本機可查項目與待查項目。\n${releaseAudit(F('auditRepo','GitHub 儲存庫網址'))}\n\n- 發布平台：${F('platform','GitHub Pages、Netlify 等')}
- 程式完成後，用條列步驟教我把 ${engine==='html'?'index.html':'完整 Web 匯出目錄（保留所有相對路徑）'} 發布到這個平台（寫給完全沒有經驗的老師看）。${(()=>{const P=PLAT.find(x=>x[0]===S.f.platform);if(!P)return '';const c=P[2];return `\n- 平台能力：${PLATCOLS.map((n,k)=>n+' '+c[k]).join('、')}（✓ 支援、△ 有條件、✗ 不支援、— 平台代管）。${c[4]==='✓'?'若需要呼叫 AI API，請把金鑰放在平台的 Secrets／環境變數，前端只呼叫自己的後端。':c[4]==='△'?'若需要呼叫 AI API，請先說明這個平台如何安全存放金鑰（例如 Secrets 設定）；確認之前不要把任何金鑰寫進前端程式。':'這個平台只能放前端程式，不能安全存放 AI API 金鑰；請不要在程式中放任何金鑰。若遊戲需要 AI，請告訴我替代做法。'}`;})()}
`;
 o+=H('完成後請自我檢查並回報')+`- [ ] 前測 → 遊戲 → 後測${sel.length?' → 問卷':''} → 結束畫面，全程能走完、沒有錯誤
- [ ] 每題都有正確答案與解析，內容符合年級程度與學習目標
- [ ] 平板觸控與手機直向畫面都能操作
- [ ] 成績${store&&!/截圖|不儲存/.test(store)?'能正確送到後台':'能正確顯示'}
- [ ] 列出還需要我補充或確認的地方
`;
 return o;};
const updMaster=()=>{const t=$('#mpText');if(!t)return;t.value=masterPrompt();const m=mpMissing();$('#mpStat').textContent=`${t.value.length.toLocaleString()} 字・`+(m.length?`還有 ${m.length} 項必填未完成（提示詞中標為【待填】）`:'必填項目都已完成，可直接交給 AI');$('#mpMiss').innerHTML=m.length?'尚未填寫（點一下前往）：'+m.map(([k,sid,l])=>`<a href="#${sid}">${esc(l)}</a>`).join(''):'';};
const DEVNOTE='國立清華大學數理教育研究所 吳智鴻教授開發｜AI 教育遊戲開發任務地圖 v4.8.0｜Copyright (c) 2026~  National Tsing Hua University, Professor Chih-Hung Wu';
const selRefs=()=>[...new Set(INST.filter(i=>state.sv.includes(i.id)).flatMap(refsOf))].sort();
const stamp=()=>{const d=new Date();const z=n=>String(n).padStart(2,'0');return `${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}`;};
const fileBase=()=>'AI教育遊戲規劃'+(state.f.unit?'_'+state.f.unit.replace(/[\\/:*?"<>|\s]+/g,''):'')+'_'+stamp();
const dl=(name,text,type)=>{try{const u=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove();},1500);toast('已開始下載');}catch(e){toast('無法下載，請改用「複製文字」');}};
const ph=x=>x?esc(x).replace(/\n/g,'<br>'):'';
const printHTML=()=>{const d=new Date();let h=`<h1>AI 教育遊戲開發規劃學習單</h1><p class="pmeta">列印日期：${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}　完成度：${$('#pct').textContent}　姓名／組別：＿＿＿＿＿＿＿＿＿＿</p>`;
 STEPS.forEach((s,i)=>{h+=`<section><h2>${i+1}. ${s.title}</h2>`;const rows=[...(s.fields||[]).map(([k,l])=>[l,state.f[k]])];
  if(s.id==='s2')rows.unshift(['遊戲類型',state.f.gametype?((superOf((GAMES.find(g=>g[1]===state.f.gametype)||[])[0])||[''])[0]+' › '+state.f.gametype):'']);
  if(s.id==='s4')rows.push(['後台儲存方式',state.f.storage]);
  if(s.id==='s5')rows.push(['選用量表',state.sv.length?svNames():'']);
  if(s.id==='s6')rows.unshift(['主風格',state.f.style]);
  if(s.id==='s8')rows.unshift(['發布平台',state.f.platform]);
  if(rows.length)h+=`<table>${rows.map(([l,v])=>`<tr><th>${esc(l)}</th><td${v?'':' class="blank"'}>${ph(v)}</td></tr>`).join('')}</table>`;
  h+=`<h3>檢核：是否已考慮這些因素？</h3><ul style="list-style:none;padding-left:0">${s.checks.map((c,j)=>`<li>${state.c[s.id+'-'+j]?'☑':'☐'} ${esc(c)}</li>`).join('')}</ul></section>`;});
 const sel=INST.filter(i=>state.sv.includes(i.id));
 if(sel.length){h+=`<section><h2>問卷題目（Likert 5 點：1 非常不同意 ～ 5 非常同意）</h2>`;sel.forEach(I=>{h+=`<h3>${esc(I.name)}</h3><table>${I.items.map((r,k)=>`<tr><th>${k+1}. ${esc(r[0])}</th><td>${esc(r[1])}<br><span style="color:#555">${esc(r[2])}</span></td></tr>`).join('')}</table>`});
  h+=`<h2>參考文獻（APA 7）</h2>${selRefs().map(r=>`<p class="ref">${esc(r)}</p>`).join('')}</section>`;}
 return h;};
const printMP=()=>{const d=new Date();return `<h1>給 AI 的完整開發提示詞</h1><p class="pmeta">${esc(state.f.unit||'')}　列印日期：${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}　使用方式：整份複製，貼給 Claude／ChatGPT／Gemini</p><pre class="mpp">${esc(masterPrompt())}</pre>`;};
let printMode='mp';
const pv=()=>(printMode==='ws'?printHTML():printMP())+`<p class="pfoot">${esc(DEVNOTE)}</p>`;
const doPrint=(m='mp')=>{printMode=m;$('#printView').innerHTML=pv();try{window.print();}catch(e){toast('請用瀏覽器選單的「列印」');}};
addEventListener('beforeprint',()=>{if(printDoc!==null)return;$('#printView').innerHTML=pv();});

document.addEventListener('input',e=>{if(e.target.dataset.pe){state.pe=state.pe||{};state.pe[e.target.dataset.pe]=e.target.value;save();if(e.target.dataset.pe==='s7-4'&&stackFor(state).deluxe){renderPrompts();updMaster();}return;}const k=e.target.dataset.k;if(k){state.f[k]=e.target.value;save();renderPrompts();if(OPTS[k])syncChips();if(k==='mech')document.querySelectorAll('.mech').forEach(x=>x.classList.toggle('on',x.dataset.mech===e.target.value));}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.c){const sid0=t.dataset.c.split('-')[0],st0=STEPS.find(x=>x.id===sid0),was=st0&&done(st0);state.c[t.dataset.c]=t.checked;save();progress();if(st0&&!was&&done(st0))celebrate(st0,STEPS.indexOf(st0));const sid=t.dataset.c.split('-')[0],st=STEPS.find(x=>x.id===sid),el=$('#ckn-'+sid);if(el&&st)el.textContent=st.checks.filter((c,j)=>state.c[sid+'-'+j]).length;}if(t.name==='storage'||t.name==='platform'){state.f[t.name]=t.value;save();renderPrompts();if(t.name==='platform')document.querySelectorAll('.plattab tbody tr').forEach((r,k)=>r.classList.toggle('on',PLAT[k][0]===t.value));}});
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-go]');if(!b)return;const d=b.dataset;
 if(d.mech!==undefined){const m=MECH.find(x=>x[1]===d.mech);state.f.mech=d.mech;if(m&&!(state.f.mechrule||'').trim()){state.f.mechrule=m[5];const r=$('#f-mechrule');if(r)r.value=m[5];}save();renderMech();renderPrompts();syncChips();}
 else if(b.id==='mechAI'){const sug=mechSuggest();$('#mechHint').innerHTML='建議：'+sug.map(n=>`<button type="button" class="mini" data-mech="${esc(n)}">${esc(n)}</button>`).join(' ')+'（依你的學習目標與遊戲類型）';}
 else if(d.ok){toggleOpt(d.ok,d.ov);}
 else if(d.pal!==undefined){const p=$('#palBox')._P[+d.pal];state.f.palette=palStr(p);const el=$('#f-palette');if(el)el.value=state.f.palette;save();renderPrompts();renderPal();}
 else if(b.id==='palMore'){palSeed=((palSeed||0)+47+Math.floor(Math.random()*90))%360;renderPal();}
 else if(d.copytext){copy(d.copytext);}
 else if(d.fillall){let n=0;STEPS.find(x=>x.id===d.fillall).fields.forEach(([k])=>{if(DEF[k]&&!(state.f[k]||'').trim()){state.f[k]=DEF[k];const el=$('#f-'+k);if(el)el.value=DEF[k];n++;}});save();renderPrompts();syncChips();toast(n?`已帶入 ${n} 個預設值`:'這一關都已填寫');}
 else if(d.go){location.hash=d.go;}
 else if(d.copy){const [sid,j]=d.copy.split('-');copy(promptText(sid,+j));}
 else if(d.pedit){const [sid,j]=d.pedit.split('-');state.pe=state.pe||{};state.pe[d.pedit]=autoText(sid,+j);save();renderPrompts();const ta=$('#pe-'+d.pedit);ta.value=state.pe[d.pedit];ta.focus();ta.style.height=Math.min(600,ta.scrollHeight+4)+'px';}
 else if(d.preset){if(!b.dataset.armed){b.dataset.armed='1';b.textContent='會清除你的修改，再按一次';setTimeout(()=>{delete b.dataset.armed;b.textContent='還原自動產生'},3000);}else{delete b.dataset.armed;b.textContent='還原自動產生';delete state.pe[d.preset];save();renderPrompts();toast('已還原為自動產生的提示詞');}}
 else if(d.sup){if(d.sup==='back'){gSuper=null;}else{gSuper=+d.sup;gCat='全部';}renderGames();}
 else if(d.gc){gCat=d.gc;renderGames();}
 else if(d.g){state.f.gametype=d.g;renderGames();updateTech();$('#tech').scrollIntoView({block:'start'});}
 else if(d.sc){sCat=d.sc;renderStyles();}
 else if(d.s){state.f.style=d.s;state.f.keywords=d.kw;$('#f-keywords').value=d.kw;palSeed=null;save();renderStyles();renderPrompts();renderPal();}
 else if(d.i){inst=d.i;renderInst();$('#instBody').scrollIntoView({block:'start'});}
 else if(d.ic){iCat=d.ic;renderInst();}
 else if(d.cite){const [id,t,k]=d.cite.split('-');const I=INST.find(i=>i.id===id);copy((t==='o'?I.orig:I.recent)[+k]);}
 else if(d.allcite){copy(refsOf(INST.find(i=>i.id===d.allcite)).join('\n'));}
 else if(b.id==='copyRefs'){copy([...new Set(INST.filter(i=>state.sv.includes(i.id)).flatMap(refsOf))].sort().join('\n'));}
 else if(d.add){const id=d.add;state.sv=state.sv.includes(id)?state.sv.filter(x=>x!==id):[...state.sv,id];save();renderInst();renderPrompts();}
 else if(b.id==='copySurvey'){state.sv.length?copy(surveyText()):toast('請先加入至少一個量表');}
 else if(b.id==='copyAll'){copy(allText());}
 else if(b.id==='printBtn'){doPrint('mp');}
 else if(b.id==='dlMd'){dl(fileBase()+'.md','# 給 AI 的完整開發提示詞\n\n```text\n'+masterPrompt()+'```\n\n---\n\n'+allText()+'\n---\n'+DEVNOTE+'\n','text/markdown;charset=utf-8');}
 else if(b.id==='mpCopy'){copy(masterPrompt());}
 else if(b.id==='mpTxt'){dl(fileBase()+'_AI開發提示詞.txt',masterPrompt(),'text/plain;charset=utf-8');}
 else if(b.id==='printWs'){doPrint('ws');}
 else if(b.id==='dlJson'){dl(fileBase()+'.json',JSON.stringify({app:'AIgameplan',version:2,exported:new Date().toISOString(),state},null,2),'application/json');}
 else if(b.id==='reset'){if(b.dataset.armed){state={f:{},c:{},sv:[]};save();location.reload();}else{b.dataset.armed='1';b.textContent='再按一次確認清除';setTimeout(()=>{delete b.dataset.armed;b.textContent='清除重來'},3000);}}});
document.addEventListener('change',async e=>{if(e.target.id==='anFile'){const fs=[...e.target.files];if(!fs.length)return;const parts=await Promise.all(fs.map(f=>f.text()));const head=parts[0].replace(/^\ufeff/,'').split(/\r?\n/)[0];if(parts.some(t=>t.replace(/^\ufeff/,'').split(/\r?\n/)[0]!==head)){lastR=null;$('#anCopy').hidden=$('#anAI').hidden=true;$('#anOut').textContent='檔案欄位或順序不一致，請使用相同格式後重試。';e.target.value='';return;}if(parts.some(t=>t.replace(/^\ufeff/,'').split(/\r?\n/)[0]!==head)){lastR=null;$('#anCopy').hidden=$('#anAI').hidden=true;$('#anOut').textContent='檔案欄位或順序不一致，請使用相同格式後重試。';e.target.value='';return;}if(parts.some(t=>t.replace(/^\ufeff/,'').split(/\r?\n/)[0]!==head)){lastR=null;$('#anCopy').hidden=$('#anAI').hidden=true;$('#anOut').textContent='檔案欄位或順序不一致，請使用相同格式後重試。';e.target.value='';return;}$('#anText').value=head+'\n'+parts.map(t=>t.replace(/^\ufeff/,'').split(/\r?\n/).slice(1).join('\n')).join('\n');runAnalysis($('#anText').value);e.target.value='';return;}if(e.target.id!=='importFile')return;const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());const st=o.state||o;if(!st||typeof st!=='object'||!('f' in st))throw 0;state={f:{},c:{},sv:[],...st};save();toast('已匯入備份');setTimeout(()=>location.reload(),600);}catch(err){toast('檔案格式不正確，請選擇本網站下載的備份檔');}e.target.value='';});
document.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('[data-go]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();location.hash=g.dataset.tp;}});

addEventListener('hashchange',e=>{if([e.oldURL,e.newURL].some(u=>/#(ws|pv)=/.test(u))){location.reload();return}show();scrollTo(0,0);});
renderGames();renderStyles();renderInst();renderMech();renderPrompts();progress();show();renderPal();
const fragment=new URLSearchParams(location.hash.slice(1)),legacy=new URLSearchParams(location.search);
const WSP=fragment.get('ws')||legacy.get('ws'),PVP=fragment.get('pv')||legacy.get('pv');
if(PVP){let cfg=null;try{cfg=readWorksheet(PVP);}catch(e){}document.body.classList.add('wsmode','pvmode');document.title=(cfg?cfg.t:'學習單')+'｜預覽';
 $('#wsfill').innerHTML=cfg?`<div class="pvbar"><b>📝 學習單預覽</b><span>${esc(cfg.t)}　·　${cfg.m==='g'?'分組（每組 '+cfg.n+' 人）':'個人'}　·　${cfg.s.length} 個任務</span><button type="button" id="pvPrint">🖨 列印／存成 PDF</button><button type="button" id="pvClose">關閉</button></div><div class="pvsheet"><div class="wsdocp">${wsDoc(cfg,null)}</div></div>`:'<div class="wrap"><h1>預覽連結不完整</h1></div>';
 if(cfg){$('#pvPrint').addEventListener('click',()=>printWsDoc(cfg,null));$('#pvClose').addEventListener('click',()=>window.close());}}
else if(WSP){try{wsCfg=readWorksheet(WSP);}catch(e){wsCfg=null;}
 document.body.classList.add('wsmode');
 if(!wsCfg){$('#wsfill').innerHTML='<div class="wrap"><h1>學習單連結不完整</h1><p>請向老師重新取得連結。</p></div>';}
 else{WSKEY='aiEduWS_'+hashStr(WSP);WS={meta:{grp:'',mem:[]},sel:{},oth:{},txt:{},sv:[],c:{},k:{}};try{const r=localStorage.getItem(WSKEY);if(r)WS=Object.assign(WS,JSON.parse(r));}catch(e){}
  document.title=wsCfg.t+'｜線上學習單';renderWsFill();wsEvents();}}
else{renderWsGen();renderAnalysisPage();if(!localStorage.getItem('aiEduTour')&&!Object.keys(state.f).length)setTimeout(()=>{if(page!=='models')showTour()},600);
 document.addEventListener('input',e=>{const k=e.target.dataset.cfg;if(!k)return;wsCfg[k]=k==='n'?+e.target.value:e.target.value;refreshWsGen();});
 document.addEventListener('change',e=>{const t=e.target;if(t.name==='wsm'){wsCfg.m=t.value;refreshWsGen();}
  else if(t.dataset.wss){const s=new Set(wsCfg.s);t.checked?s.add(t.dataset.wss):s.delete(t.dataset.wss);wsCfg.s=STEPS.map(x=>x.id).filter(id=>s.has(id));refreshWsGen();}
  else if(t.id==='wsLock'){wsCfg.lock=t.checked?Object.fromEntries(LOCKK.map(([k])=>[k,(state.f[k]||'').trim()])):null;renderWsGen();saveCfg();}
  else if(t.dataset.cfg==='n'){wsCfg.n=+t.value;refreshWsGen();}});
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='wsCopyLink'){if(!wsCfg.s.length){toast('請至少選一個任務');return;}copy(wsLink());}
  else if(b.id==='wsDoc0'){dlDoc(wsCfg,null);}
  else if(b.id==='wsDocx0'){dlDocx(wsCfg,null);}
  else if(b.id==='wsQR'){if(!wsCfg.s.length){toast('請至少選一個任務');return;}showQR();}
  else if(b.id==='loadEx'){if(b.dataset.armed){loadExample();}else{b.dataset.armed='1';b.textContent='會覆蓋目前內容，再按一次確認';setTimeout(()=>{delete b.dataset.armed;b.textContent='載入理財範例'},3000);}}
  else if(b.id==='tourBtn'){showTour();}
  else if(b.id==='randGo'||b.id==='randAgain'){const tp=$('#randTopic');if(!tp.value.trim())tp.value=tp.dataset.def;RS=randState(tp.value,$('#randGrade').value);renderRand();$('#randAgain').hidden=false;}
  else if(b.id==='randCopy'){RS&&copy(masterPrompt(RS));}
  else if(b.id==='randTxt'){RS&&dl('隨機遊戲_'+RS.f.unit.replace(/[\\/:*?"<>|\s]+/g,'')+'_'+stamp()+'.txt',masterPrompt(RS),'text/plain;charset=utf-8');}
  else if(b.id==='randApply'){if(!RS)return;if(Object.keys(state.f).length&&!b.dataset.armed){b.dataset.armed='1';b.textContent='會覆蓋 10 關的內容，再按一次確認';setTimeout(()=>{delete b.dataset.armed;b.textContent='套用到 10 個關卡再修改'},3000);return;}state={f:{...RS.f},c:{},sv:[...RS.sv]};save();location.hash='#s1';location.reload();}
  else if(b.id==='anRun'){runAnalysis($('#anText').value);}
  else if(b.id==='anDemo'){$('#anText').value=demoCSV();runAnalysis($('#anText').value);}
  else if(b.id==='anClear'){$('#anText').value='';$('#anOut').innerHTML='';lastR=null;}
  else if(b.id==='anCopy'){lastR&&copy(analysisText(lastR));}
  else if(b.id==='anAI'){lastR&&copy(`以下是教育遊戲的前後測與遊戲歷程分析結果，請幫我：1. 用教育研究論文的寫法撰寫結果段落（含表格）；2. 解釋學習增益與效果量的意義；3. 針對答對率最低的學習目標與迷思，提出 2–3 個補救教學活動；4. 指出這個單組前後測設計的限制與改進建議。\n\n${analysisText(lastR)}`);}
  else if(b.id==='wsPdf0'){printWsDoc(wsCfg,null);}
  else if(b.id==='wsAll'){wsCfg.s=STEPS.map(s=>s.id);renderWsGen();saveCfg();}
  else if(b.id==='wsCore'){wsCfg.s=STEPS.slice(0,8).map(s=>s.id);renderWsGen();saveCfg();}});}

/* ===== 任務江湖：Gather Town 風格的中式 RPG 關卡地圖 ===== */
var QUEST=(()=>{
const TS=16,MW=60,MH=38,Z=2;let el={},cv,ctx,off,octx,cam={x:0,y:0},vw=0,vh=0,run=false,raf=0,last=0;
const ORDER=STEPS.map(s=>s.id);
/* NPC 設定（依 STEPS 順序） */
const NPC={
 s1:{n:'書院夫子',b:'書院',robe:'#2c3e50',hair:'#eee',face:'beard',hi:'老夫是書院夫子。要做好一款教育遊戲，先得弄清楚教誰、教什麼、玩完要學會什麼。來，一題一題答。'},
 s2:{n:'說書人',b:'茶樓',robe:'#6d4c41',hair:'#c9a86a',hi:'客官請坐！說書人見多識廣，天下遊戲類型盡在我肚裡。依你的學習目標，挑一種合適的類型吧。'},
 s3:{n:'總鏢頭',b:'鏢局',robe:'#8b0000',hair:'#1a1a1a',face:'hat',hi:'少俠，要押這趟鏢得先定規矩。先選「主要玩法」，再把細部設計一一說清楚。'},
 s6:{n:'畫師',b:'畫坊',robe:'#4a6fa5',hair:'#2b2d6e',hi:'畫師在此。遊戲的主視覺風格要統一，之後每張圖都用同一組關鍵字，素材才會一致。'},
 s7:{n:'鐵匠',b:'鐵匠鋪',robe:'#444',hair:'#1a1a1a',face:'beard',hi:'哐、哐、哐！鐵匠鋪打造程式、圖片、音效、語音四種素材。你打算用哪些 AI 工具？'},
 s4:{n:'帳房',b:'錢莊',robe:'#2e7d32',hair:'#1b5e20',hi:'帳房先生算帳最精。遊戲裡要記錄哪些變數、前後測怎麼出，這些證據都得記清楚。'},
 s5:{n:'郎中',b:'醫館',robe:'#5e35b1',hair:'#eee',face:'beard',hi:'郎中把脈講究學理。遊戲玩完後的問卷，要先定構面、再選理論、再選量表。'},
 s8:{n:'驛丞',b:'驛站',robe:'#795548',hair:'#8b4513',hi:'驛站送信最快。遊戲做好了要放到哪裡，學生才能順利打開？'},
 s9:{n:'武館教頭',b:'武館',robe:'#c62828',hair:'#1a1a1a',face:'hat',hi:'教頭我只信實戰！上線前先讓學生試玩，把發現的問題記下來交給 AI 修。'},
 s10:{n:'城主',b:'衙門',robe:'#c9972b',hair:'#555',face:'beard',hi:'本城主要看成效。以 Kirkpatrick 四層次為架構，選研究設計與分析方法，才能說服人。'}};
/* 建築（tile 座標）與 NPC 站位，依 STEPS 順序 */
const BLD=[[3,5,8,6],[18,4,9,7],[34,5,8,6],[49,5,9,6],[3,22,8,6],[18,22,8,6],[34,22,8,6],[49,22,9,6],[3,31,9,5],[47,31,10,5]];
const BOSS={x:21,y:31,w:9,h:5};
const O=OPTS;const opt=k=>O[k]?O[k][1]:[];const multi=k=>O[k]?!!O[k][0]:false;
const Q=(k,q,o,x={})=>({k,q,opts:o||opt(k),multi:x.multi!==undefined?x.multi:multi(k),free:x.free!==false,def:x.def!==undefined?x.def:DEF[k]||'',...x});
const G8=()=>GAMES.filter(g=>g[3]===1).slice(0,8).map(g=>g[1]);
const QS={
 s1:()=>[Q('subject','你要教哪個學科／領域？'),Q('grade','對象是哪個年級？（可再補人數）'),Q('unit','單元名稱是什麼？',['植物的構造與功能','分數的加減','光合作用','台灣的地形','英語日常對話'],{multi:false}),Q('goals','玩完要學會什麼？用「學生能…」開頭寫 1–3 項',[],{multi:false,area:true}),Q('prior','學生已會什麼？常錯在哪？',[],{multi:false,area:true}),Q('time','預計遊玩時間？'),Q('context','在什麼情境使用？'),Q('device','用什麼設備玩？')],
 s2:()=>[Q('gametype','依學習目標，選一種遊戲類型（★ 最容易上手）',G8(),{multi:false,more:GAMES.map(g=>g[1])}),Q('why','為什麼這個類型適合你的學習目標？',['能反覆練習、符合目標層次','製作最快、初次嘗試','學生最熟悉、容易上手','需要操作與模擬才能理解'],{multi:false})],
 s3:()=>[Q('mech','主要玩法選哪一種？',MECH.map(m=>m[1]),{multi:false,onpick:v=>{const m=MECH.find(x=>x[1]===v);if(m&&!state.f.mechrule)state.f.mechrule=m[5];}}),Q('mechrule','用一句話寫出規則（可修改）',[],{multi:false}),Q('story','故事／情境是什麼？',['幫助小種子長成大樹','夜市小老闆經營攤位','太空探險收集能量','拯救被迷霧籠罩的村莊'],{multi:false}),Q('role','玩家是誰？要達成什麼？',[],{multi:false}),Q('control','操作方式？'),Q('levels','關卡數與難度遞進？'),Q('score','計分規則？'),Q('limit','限制條件？'),Q('right','答對的回饋？'),Q('wrong','答錯的回饋？'),Q('reward','過關條件與獎勵？'),Q('ending','結束畫面要顯示什麼？')],
 s6:()=>[Q('style','主視覺風格選哪一種？',STYLES.slice(0,10).map(s=>s[1]),{multi:false,more:STYLES.map(s=>s[1]),onpick:v=>{const s=STYLES.find(x=>x[1]===v);if(s)state.f.keywords=s[2];}}),Q('palette','色票（主／輔／強調）',[],{multi:false,opts:()=>genPals().slice(0,6).map(palStr)}),Q('font','字型？'),Q('hero','主角角色設定（外型、個性、口頭禪）',[],{multi:false}),Q('ratio','畫面比例？'),Q('ui','需要哪些介面元件？')],
 s7:()=>[Q('buildMode','要做哪一種網頁遊戲？',['依遊戲類型自動推薦','單檔網頁版','PlayCanvas＋Blender 精緻版'],{free:false,opt:true,onpick:o=>{if(o==='依遊戲類型自動推薦'){delete state.tech;delete state.deluxe;updateTech()}else setDeluxe(o==='PlayCanvas＋Blender 精緻版')}}),Q('tCode','遊戲程式用什麼工具？'),Q('tImg','圖片用什麼工具？'),Q('tSound','音樂／音效用什麼工具？'),Q('tVoice','語音用什麼工具？')],
 s4:()=>[Q('preN','前測幾題？'),Q('postN','後測幾題？'),Q('qtype','題型？'),Q('bank','題庫來源？'),Q('logvars','遊戲要記錄哪些變數？（結果／歷程／投入）'),Q('ecd','評量設計表：目標 → 可觀察行為 → 記錄變數 → 衡量指標',[],{multi:false,area:true}),Q('storage','成績後台怎麼存？',STORE.map(s=>s[1]),{multi:false,def:'Google 試算表 + Apps Script'})],
 s5:()=>[Q('svdim','問卷要評量哪些構面？'),Q('sv','依構面選量表（2–3 個）',[],{multi:true,inst:true,free:false}),Q('svwhy','選這些理論／量表的理由？',[],{multi:false,area:true})],
 s8:()=>[Q('platform','遊戲要發布到哪個平台？',PLAT.map(p=>p[0]),{multi:false,def:'GitHub Pages'}),Q('url','遊戲網址（上線後填，可先跳過）',[],{multi:false,opt:true})],
 s9:()=>[Q('bug1','試玩發現的問題 1',['平板上拖曳沒有反應','第 2 關太難，多數學生卡關','答錯音效太大聲','文字太小看不清楚','不知道怎麼開始'],{multi:false}),Q('bug2','試玩發現的問題 2',['平板上拖曳沒有反應','第 2 關太難，多數學生卡關','答錯音效太大聲','文字太小看不清楚','不知道怎麼開始'],{multi:false}),Q('bug3','試玩發現的問題 3（可跳過）',[],{multi:false,opt:true})],
 s10:()=>[Q('theory','成效分析的理論架構？'),Q('design','研究設計？'),Q('analysis','分析方法？'),Q('r1','這次使用 AI 最有幫助的地方？',[],{multi:false}),Q('r2','AI 產出中需要你把關的地方？',[],{multi:false}),Q('r3','下一版想改進什麼？',[],{multi:false})]};
/* ===== 像素繪圖 ===== */
let g;const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};let sd=11;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
const rect=(tx,ty,tw,th,c1,c2,edge)=>{px(tx*TS,ty*TS,tw*TS,th*TS,c1);for(let y=0;y<th;y++)for(let x=0;x<tw;x++)if((x+y)%2)px(tx*TS+x*TS,ty*TS+y*TS,TS,TS,c2);if(edge){px(tx*TS,ty*TS,tw*TS,2,edge);px(tx*TS,ty*TS+th*TS-2,tw*TS,2,edge);px(tx*TS,ty*TS,2,th*TS,edge);px(tx*TS+tw*TS-2,ty*TS,2,th*TS,edge)}};
const tree=(tx,ty,pine)=>{const x=tx*TS,y=ty*TS;if(pine){px(x+6,y+22,4,8,'#5a3a1e');px(x+2,y+14,12,8,'#2e6b2a');px(x+3,y+8,10,8,'#3a7d35');px(x+5,y+2,6,7,'#4a9440');px(x+7,y,2,3,'#4a9440')}else{px(x+6,y+22,4,8,'#6b4a2b');px(x+1,y+6,14,14,'#3f8a3a');px(x+3,y+3,10,6,'#4fa046');px(x+5,y+1,6,4,'#6cc05a');px(x+2,y+9,4,3,'#6cc05a');px(x+9,y+12,3,2,'#2e6b2a')}};
const lantern=(tx,ty)=>{const x=tx*TS,y=ty*TS;px(x+7,y,2,20,'#3b2a1a');px(x+3,y+4,10,9,'#e63946');px(x+4,y+6,8,5,'#ff6b6b');px(x+6,y+13,4,3,'#d4a24c')};
const house=(tx,ty,tw,th,name,dark)=>{const x=tx*TS,y=ty*TS,w=tw*TS,h=th*TS;const rh=Math.floor(h*.5);
 px(x,y+rh,w,h-rh,dark?'#5b5048':'#f3ecd8');px(x,y+rh,3,h-rh,dark?'#3a2a3a':'#b8321e');px(x+w-3,y+rh,3,h-rh,dark?'#3a2a3a':'#b8321e');px(x+w/2-6,y+h-15,12,15,dark?'#120a14':'#7a1a1a');px(x+w/2-5,y+h-14,10,13,dark?'#000':'#5a1010');
 for(let i=8;i<w-14;i+=18){if(Math.abs(i+5-w/2)<12)continue;px(x+i,y+rh+6,9,8,'#3b2a1a');px(x+i+2,y+rh+7,2,6,dark?'#8a4fd0':'#d9a83a');px(x+i+5,y+rh+7,2,6,dark?'#8a4fd0':'#d9a83a')}
 px(x-4,y+rh-3,w+8,4,dark?'#2a1e32':'#2f3a48');for(let r=0;r<rh-3;r+=4){const k=Math.floor((rh-3-r)/(rh-3)*6);px(x-4+k,y+r,w+8-2*k,4,r%8?(dark?'#3a2a4a':'#3f4a5a'):(dark?'#4a3a5a':'#4a5668'))}
 px(x+w/2-12,y-2,24,3,'#d4a24c');px(x-6,y+rh-5,5,3,'#d4a24c');px(x+w+1,y+rh-5,5,3,'#d4a24c');
 const pw=name.length*7+8;px(x+w/2-pw/2,y+rh+1,pw,8,'#1a120c');g.font='bold 6px sans-serif';g.fillStyle='#ffd166';g.fillText(name,x+w/2-pw/2+4,y+rh+7)};
const chr=(x,y,robe,hair,face,frame,dir)=>{const s='#f6d7b3';const L=frame%2?1:0;
 px(x+4,y+1,12,12,s);px(x+3,y+0,14,5,hair);px(x+3,y+4,2,5,hair);px(x+15,y+4,2,5,hair);
 if(dir!=='up'){const ex=dir==='left'?-2:dir==='right'?2:0;px(x+6+ex,y+7,2,2,'#222');px(x+12+ex,y+7,2,2,'#222');px(x+8+ex,y+10,4,1,'#b06060')}else px(x+4,y+1,12,12,hair);
 px(x+3,y+13,14,11,robe);px(x+3,y+17,14,2,'#d4a24c');px(x+0,y+14+L,3,8,robe);px(x+17,y+14-L,3,8,robe);px(x+4,y+24,5,4+L,'#2b1d12');px(x+11,y+24,5,4+(1-L),'#2b1d12');
 if(face==='hat'){px(x+1,y-1,18,3,'#1a1a1a');px(x+5,y-5,10,5,'#1a1a1a')}if(face==='beard')px(x+6,y+11,8,3,'#eee')};
const label=(x,y,txt,c,bg)=>{g.font='bold 7px sans-serif';const w=g.measureText(txt).width+8;px(x-w/2+10,y-10,w,10,bg||'rgba(0,0,0,.6)');g.fillStyle=c||'#fff';g.fillText(txt,x-w/2+14,y-2)};
/* 地圖 */
let solid=[];const block=(tx,ty,tw,th)=>{for(let y=ty;y<ty+th;y++)for(let x=tx;x<tx+tw;x++)if(y>=0&&y<MH&&x>=0&&x<MW)solid[y*MW+x]=1};
const unblock=(tx,ty,tw,th)=>{for(let y=ty;y<ty+th;y++)for(let x=tx;x<tx+tw;x++)solid[y*MW+x]=0};
const buildMap=()=>{off=document.createElement('canvas');off.width=MW*TS;off.height=MH*TS;octx=off.getContext('2d');g=octx;solid=new Array(MW*MH).fill(0);sd=11;
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){px(x*TS,y*TS,TS,TS,(x+y)%2?'#8fcb6a':'#86c262');for(let k=0;k<3;k++)if(rnd()<.6)px(x*TS+Math.floor(rnd()*14),y*TS+Math.floor(rnd()*14),2,1,'#6fae52')}
 rect(0,0,MW,2,'#7a7466','#847e70','#5a5448');for(let x=0;x<MW;x++)px(x*TS+4,0,8,6,'#5a5448');block(0,0,MW,2);
 rect(0,MH-1,MW,1,'#7a7466','#847e70','#5a5448');block(0,MH-1,MW,1);block(0,0,1,MH);block(MW-1,0,1,MH);
 const road=(x,y,w,h)=>rect(x,y,w,h,'#d9c9a3','#d2c29b');road(1,13,MW-2,3);road(14,2,3,MH-3);road(1,29,MW-2,2);road(30,2,3,MH-3);road(1,20,MW-2,2);
 rect(43,2,4,MH-3,'#4aa3df','#52b0ea');for(let i=0;i<120;i++)px(43*TS+Math.floor(rnd()*4*TS),2*TS+Math.floor(rnd()*(MH-3)*TS),5,1,'#9fdcff');block(43,2,4,MH-3);
 [[13,3],[20,2],[29,2]].forEach(([y,h])=>{rect(42,y,6,h,'#b0623a','#c0703f','#8a4a2a');unblock(43,y,4,h)});
 rect(17,16,13,4,'#e8dcc0','#e0d4b8','#c9b893');
 BLD.forEach(([x,y,w,h],i)=>{house(x,y,w,h,NPC[ORDER[i]].b);block(x,y,w,h)});
 house(BOSS.x,BOSS.y,BOSS.w,BOSS.h,'魔窟',true);block(BOSS.x,BOSS.y,BOSS.w,BOSS.h);
 [[12,6],[12,9],[28,6],[28,10],[41,8],[59-1,8],[12,24],[28,25],[41,25],[58,25],[13,33],[33,34],[40,34],[58,34],[1,17],[5,17],[9,17],[36,17],[40,17],[50,16],[54,16],[57,17],[2,10],[36,10],[2,27],[36,27]].forEach(([x,y],i)=>{if(x<MW-1&&y<MH-1){tree(x,y,i%3==0);block(x,y,1,2)}});
 [[13,12],[17,12],[29,12],[33,12],[13,19],[33,19],[20,27],[36,27]].forEach(([x,y])=>lantern(x,y));
 px(17*TS,14*TS-8,3,40,'#b8321e');px(29*TS+12,14*TS-8,3,40,'#b8321e');px(17*TS-6,14*TS-10,13*TS+6,6,'#3f4a5a');px(17*TS-8,14*TS-14,13*TS+10,4,'#2f3a48');px(22*TS,14*TS-4,40,8,'#1a120c');g.font='bold 6px sans-serif';g.fillStyle='#ffd166';g.fillText('任務江湖',22*TS+8,14*TS+2);
};
/* 角色狀態 */
const P={x:23*TS,y:18*TS,dir:'down',f:0,mv:false};const npcPos=i=>{const [x,y,w,h]=BLD[i];return {x:(x+w/2)*TS-8,y:(y+h)*TS+2}};
const keys={};let dlgOpen=false,near=-1,nearBoss=false;
const canGo=(x,y)=>{const pts=[[x+3,y+23],[x+16,y+23],[x+3,y+27],[x+16,y+27]];return pts.every(([a,b])=>{const tx=Math.floor(a/TS),ty=Math.floor(b/TS);return tx>=0&&ty>=0&&tx<MW&&ty<MH&&!solid[ty*MW+tx]});};
const step=dt=>{if(dlgOpen)return;let dx=0,dy=0;if(keys.ArrowLeft||keys.a||keys.A)dx=-1;if(keys.ArrowRight||keys.d||keys.D)dx=1;if(keys.ArrowUp||keys.w||keys.W)dy=-1;if(keys.ArrowDown||keys.s||keys.S)dy=1;
 const sp=dt*0.09;P.mv=!!(dx||dy);if(dx)P.dir=dx<0?'left':'right';else if(dy)P.dir=dy<0?'up':'down';
 if(dx&&canGo(P.x+dx*sp,P.y))P.x+=dx*sp;if(dy&&canGo(P.x,P.y+dy*sp))P.y+=dy*sp;if(P.mv)P.f+=dt*0.012;
 near=-1;BLD.forEach((b,i)=>{const n=npcPos(i);if(Math.hypot(n.x-P.x,n.y-P.y)<40)near=i});
 const bx=(BOSS.x+BOSS.w/2)*TS,by=(BOSS.y+BOSS.h)*TS+8;nearBoss=Math.hypot(bx-P.x-10,by-P.y-14)<30;
 el.hint.hidden=!(near>=0||nearBoss);if(near>=0)el.hint.textContent=`按 空白鍵／X 與「${NPC[ORDER[near]].n}」對話`;else if(nearBoss)el.hint.textContent=allDone()?'按 空白鍵／X 挑戰混沌魔':'魔窟封印中：先完成 10 位 NPC 的任務';};
const allDone=()=>STEPS.every(done);
const draw=t=>{const dt=Math.min(40,t-last||16);last=t;step(dt);
 vw=Math.floor(cv.width/Z);vh=Math.floor(cv.height/Z);cam.x=Math.max(0,Math.min(MW*TS-vw,P.x+10-vw/2));cam.y=Math.max(0,Math.min(MH*TS-vh,P.y+14-vh/2));
 ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(off,cam.x,cam.y,vw,vh,0,0,vw*Z,vh*Z);
 ctx.save();ctx.scale(Z,Z);ctx.translate(-cam.x,-cam.y);g=ctx;
 const ents=BLD.map((b,i)=>({y:npcPos(i).y,fn:()=>{const n=npcPos(i),s=STEPS[i],d=done(s);const bob=Math.sin(t/400+i)*1;if(near===i){g.strokeStyle='#f2b84b';g.lineWidth=1.5;g.beginPath();g.ellipse(n.x+10,n.y+28,14,6,0,0,6.3);g.stroke()}chr(n.x,n.y+bob,NPC[s.id].robe,NPC[s.id].hair,NPC[s.id].face,0,'down');label(n.x,n.y-2,(d?'✓ ':(i+1)+'. ')+NPC[s.id].n,d?'#aef5bd':near===i?'#ffd166':'#fff');}}));
 ents.push({y:P.y,fn:()=>{chr(P.x,P.y,'#efe3c3','#1a1a1a','hat',P.mv?Math.floor(P.f):0,P.dir);label(P.x,P.y-7,'你',"#ffd166")}});
 ents.push({y:(BOSS.y+BOSS.h)*TS,fn:()=>{const bx=(BOSS.x+BOSS.w/2)*TS-8,by=(BOSS.y+BOSS.h-1)*TS;const o=allDone();g.fillStyle=o?'#7b1e8c':'#3a2a4a';g.beginPath();g.ellipse(bx+8,by+Math.sin(t/300)*2+2,9,7,0,0,6.3);g.fill();px(bx+3,by-2,3,3,'#ff4040');px(bx+10,by-2,3,3,'#ff4040');label(bx,by-6,o?'☠ 混沌魔':'🔒 魔窟封印',o?'#ff8ea8':'#bbb')}});
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.fn());ctx.restore();
 if(run)raf=requestAnimationFrame(draw)};
/* ===== 對話 ===== */
let D=null;
const openNpc=i=>{const s=STEPS[i];D={i,s,qs:QS[s.id](),j:-1,phase:'hi'};dlgOpen=true;el.dlg.hidden=false;renderDlg()};
const cur=()=>D.qs[D.j];
const valOf=q=>q.inst?[...(state.sv||[])]:(state.f[q.k]||'');
const renderDlg=()=>{const s=D.s,n=NPC[s.id],idx=D.i;const head=`<div class="qpf"><canvas id="qpf" width="48" height="56"></canvas></div><div class="qh"><b>${n.n}</b><small>第 ${idx+1} 關 · ${s.short}</small></div>`;
 let body='';
 if(D.phase==='hi')body=`<p>${n.hi}</p><div class="qbtns"><button class="pri" data-q="next">開始任務 →</button><button data-q="close">稍後再來</button></div>`;
 else if(D.phase==='q'){const q=cur();const v=valOf(q);const opts=typeof q.opts==='function'?q.opts():q.opts;const sel=q.multi?(q.inst?v:v.split(/[、,，]/).map(x=>x.trim()).filter(Boolean)):[v];
  body=`<p class="qq"><span class="qn">${D.j+1}/${D.qs.length}</span>${q.q}${q.multi?'<small>（可複選）</small>':''}</p>`;
  if(q.inst){const dims=(state.f.svdim||'');const map={'認知':'cog','情意':'aff','技能':'skill','介面':'ui','遊戲':'game','科技':'tam'};const cats=Object.keys(map).filter(k=>dims.includes(k)).map(k=>map[k]);const list=INST.filter(i=>!cats.length||cats.includes(i.cat));body+=`<div class="qopts">${list.map(i=>`<button data-o="${i.id}" aria-pressed="${sel.includes(i.id)}"><b>${i.name}</b><small>${i.purpose}</small></button>`).join('')}</div>`}
  else{body+=`<div class="qopts">${opts.map(o=>`<button data-o="${o.replace(/"/g,'&quot;')}" aria-pressed="${sel.includes(o)}">${o}</button>`).join('')}${q.more?`<button data-q="more">更多…</button>`:''}</div>`;
   if(q.free!==false)body+=`<label class="qfree">${q.multi?'補充或自訂（用、分隔）':'自訂／修改'}${q.area?`<textarea id="qin" rows="3" placeholder="${q.def?'按 Tab 帶入：'+q.def.split('\n')[0]:''}">${v}</textarea>`:`<input id="qin" value="${String(v).replace(/"/g,'&quot;')}" placeholder="${q.def?'按 Tab 帶入：'+q.def.split('\n')[0]:''}">`}${q.def?`<button data-q="def" title="帶入預設值">⇥ 預設</button>`:''}</label>`}
  body+=`<div class="qbtns">${D.j>0?'<button data-q="prev">← 上一題</button>':''}<button class="pri" data-q="next">${D.j<D.qs.length-1?'下一題 →':'最後：檢查清單 →'}</button>${q.opt?'<button data-q="skip">跳過</button>':''}</div>`}
 else if(D.phase==='chk'){body=`<p class="qq">check 是否有考慮這些因素？全部勾選才算過關。</p><div class="qchk">${s.checks.map((c,j)=>`<label><input type="checkbox" data-c="${j}" ${state.c[s.id+'-'+j]?'checked':''}> ${c}</label>`).join('')}</div><div class="qbtns"><button data-q="back">← 回題目</button><button class="pri" data-q="finish">完成任務</button></div>`}
 else if(D.phase==='done'){const e=expOf();body=`<p>🎉 任務完成！${n.n}點頭讚許。獲得 <b>+${s.checks.length*10+50} EXP</b>（目前 ${e.xp} / ${e.max}，${LV[lvOf(e.xp)]}）。</p><p>本關的 AI 提示詞已依你的回答生成：</p><textarea class="qprompt" readonly rows="5">${promptText(s.id,0).replace(/</g,'&lt;')}</textarea><div class="qbtns"><button data-q="copy">📋 複製提示詞</button><button class="pri" data-q="close">回到地圖 →</button></div>`}
 el.dlg.innerHTML=`<div class="qdlgin">${head}<div class="qbody">${body}</div><button class="qx" data-q="close" aria-label="關閉">✕</button></div>`;
 const pc=el.dlg.querySelector('#qpf');if(pc){const c2=pc.getContext('2d');c2.imageSmoothingEnabled=false;c2.scale(2,2);const og=g;g=c2;px(0,0,24,28,'#2c3140');chr(2,0,n.robe,n.hair,n.face,0,'down');g=og}
 const inp=el.dlg.querySelector('#qin');if(inp){inp.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&!inp.value.trim()&&cur().def){e.preventDefault();inp.value=cur().def}});}};
const readIn=()=>{const q=cur();if(!q||q.inst)return;const inp=el.dlg.querySelector('#qin');if(inp&&q.free!==false){const t=inp.value.trim();if(q.multi){const pressed=[...el.dlg.querySelectorAll('[data-o][aria-pressed=true]')].map(b=>b.dataset.o);const extra=t.split(/[、,，]/).map(x=>x.trim()).filter(x=>x&&!pressed.includes(x));state.f[q.k]=[...pressed,...extra].join('、')}else if(t)state.f[q.k]=t}
 if(q.onpick)q.onpick(state.f[q.k]);};
const act=(a,btn)=>{
 if(a==='close'){el.dlg.hidden=true;dlgOpen=false;D=null;save();renderSide();return}
 if(a==='next'){if(D.phase==='hi'){D.phase='q';D.j=0}else{readIn();const q=cur();if(!q.opt&&!valOf(q).length&&!(q.def&&false)){flash('請先選一個或填寫');return}D.j++;if(D.j>=D.qs.length){D.phase='chk'}}save();renderDlg();return}
 if(a==='skip'){D.j++;if(D.j>=D.qs.length)D.phase='chk';renderDlg();return}
 if(a==='prev'){readIn();D.j--;renderDlg();return}
 if(a==='back'){D.phase='q';D.j=D.qs.length-1;renderDlg();return}
 if(a==='def'){const inp=el.dlg.querySelector('#qin');inp.value=cur().def;inp.focus();return}
 if(a==='more'){const q=cur();q.opts=q.more;q.more=null;renderDlg();return}
 if(a==='finish'){const s=D.s;const was=done(s);[...el.dlg.querySelectorAll('[data-c]')].forEach(c=>state.c[s.id+'-'+c.dataset.c]=c.checked);if(!done(s)){flash('還有項目沒勾選');return}save();D.phase='done';renderDlg();renderSide();if(!was)burst();return}
 if(a==='copy'){const t=el.dlg.querySelector('.qprompt');navigator.clipboard?.writeText(t.value);btn.textContent='✓ 已複製';return}
};
const pick=btn=>{const q=cur();const o=btn.dataset.o;if(q.inst){const sv=state.sv||[];const k=sv.indexOf(o);if(k>=0)sv.splice(k,1);else sv.push(o);state.sv=sv;btn.setAttribute('aria-pressed',k<0)}
 else if(q.multi){const on=btn.getAttribute('aria-pressed')==='true';btn.setAttribute('aria-pressed',!on);const pressed=[...el.dlg.querySelectorAll('[data-o][aria-pressed=true]')].map(b=>b.dataset.o);const inp=el.dlg.querySelector('#qin');const extra=inp?inp.value.split(/[、,，]/).map(x=>x.trim()).filter(x=>x&&!(typeof q.opts==='function'?q.opts():q.opts).includes(x)):[];state.f[q.k]=[...pressed,...extra].join('、')}
 else{state.f[q.k]=o;[...el.dlg.querySelectorAll('[data-o]')].forEach(b=>b.setAttribute('aria-pressed',b===btn));const inp=el.dlg.querySelector('#qin');if(inp)inp.value=o;if(q.onpick)q.onpick(o)}};
/* ===== BOSS ===== */
let B=null;
const openBoss=()=>{if(!allDone()){flash('先完成 10 位 NPC 的任務');return}const miss=mpMissing();dlgOpen=true;el.dlg.hidden=false;
 if(miss.length){el.dlg.innerHTML=`<div class="qdlgin boss"><div class="qh"><b>☠ 混沌魔</b><small>最終 BOSS</small></div><div class="qbody"><p>哈哈哈！你的規劃還有缺口，迷霧散不去：</p><ul>${miss.map(m=>`<li>${m[2]}（${NPC[m[1]].n}）</li>`).join('')}</ul><p>回去找對應的 NPC 補齊再來。</p><div class="qbtns"><button class="pri" data-q="close">回到地圖</button></div></div></div>`;return}
 const pool=[['遊戲類型','gametype',GAMES.map(x=>x[1])],['主要玩法','mech',MECH.map(x=>x[1])],['視覺風格','style',STYLES.map(x=>x[1])],['發布平台','platform',PLAT.map(x=>x[0])],['研究設計','design',OPTS.design[1]]].filter(p=>state.f[p[1]]);
 B={hp:3,round:0,rounds:pool.slice(0,3).map(p=>{const ans=state.f[p[1]];const ds=p[2].filter(x=>x!==ans).sort(()=>Math.random()-.5).slice(0,2);return {t:p[0],ans,opts:[ans,...ds].sort(()=>Math.random()-.5)}})};renderBoss('混沌魔現身！牠會用迷霧混淆你的規劃。答對 3 題就能擊退牠。')};
const renderBoss=msg=>{const r=B.rounds[B.round];const hp='❤'.repeat(B.hp)+'♡'.repeat(3-B.hp);
 if(!r){const mp=masterPrompt();el.dlg.innerHTML=`<div class="qdlgin boss"><div class="qh"><b>🏆 混沌魔已被擊退！</b><small>通關</small></div><div class="qbody"><p>迷霧散去，你取得了完整的 AI 教育遊戲開發提示詞。把它貼給 Claude／ChatGPT／Gemini，就能開始製作遊戲。</p><textarea class="qprompt" readonly rows="8">${mp.replace(/</g,'&lt;')}</textarea><div class="qbtns"><button data-q="copy">📋 複製完整提示詞</button><a class="btn pri" href="#finish" data-reload-page>前往完成頁 →</a><button data-q="close">回到地圖</button></div></div></div>`;burst();return}
 el.dlg.innerHTML=`<div class="qdlgin boss"><div class="qh"><b>☠ 混沌魔</b><small>第 ${B.round+1} 回合 · 魔 HP ${hp}</small></div><div class="qbody"><p>${msg}</p><p class="qq">迷霧：「你的<b>${r.t}</b>是什麼？」</p><div class="qopts">${r.opts.map(o=>`<button data-b="${o.replace(/"/g,'&quot;')}">${o}</button>`).join('')}</div></div><button class="qx" data-q="close" aria-label="關閉">✕</button></div>`};
const bossPick=o=>{const r=B.rounds[B.round];if(o===r.ans){B.hp--;B.round++;renderBoss(`⚔ 命中！混沌魔受傷了。${B.hp?'再來！':''}`)}else renderBoss(`💨 被迷霧騙了！再想想，你在規劃時選的是…`)};
/* ===== UI ===== */
const flash=t=>{el.flash.textContent=t;el.flash.hidden=false;clearTimeout(el.flash._t);el.flash._t=setTimeout(()=>el.flash.hidden=true,1600)};
const burst=()=>{const b=document.createElement('div');b.className='qburst';b.innerHTML='<span>✦ 任務完成 ✦</span>';el.wrap.appendChild(b);setTimeout(()=>b.remove(),1500)};
const renderSide=()=>{const e=expOf();el.side.innerHTML=`<h4>任務卷軸 <span>${STEPS.filter(done).length} / 10</span></h4>${STEPS.map((s,i)=>`<button class="qn ${done(s)?'ok':''}" data-tp="${i}"><i>${done(s)?'✓':i+1}</i>${NPC[s.id].n}<small>${s.short}</small></button>`).join('')}<button class="qn boss ${allDone()?'':'lock'}" data-tp="boss"><i>☠</i>混沌魔<small>${allDone()?'可以挑戰':'完成 10 關後解鎖'}</small></button><div class="qxp"><span>EXP ${e.xp} / ${e.max}</span><i style="width:${Math.round(e.xp/e.max*100)}%"></i></div>`};
const resize=()=>{const r=el.wrap.getBoundingClientRect();cv.width=Math.max(320,Math.floor(r.width));cv.height=Math.max(240,Math.floor(r.height))};
const goTo=i=>{if(i==='boss'){P.x=(BOSS.x+BOSS.w/2)*TS-10;P.y=(BOSS.y+BOSS.h)*TS+12}else{const n=npcPos(i);P.x=n.x;P.y=n.y+30}};
const start=()=>{if(!cv){cv=document.getElementById('qcv');ctx=cv.getContext('2d');el={wrap:document.getElementById('qwrap'),dlg:document.getElementById('qdlg'),hint:document.getElementById('qhint'),side:document.getElementById('qside'),flash:document.getElementById('qflash')};buildMap();
  addEventListener('keydown',e=>{if(!run)return;if(dlgOpen){if(e.key==='Escape')act('close');return}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))e.preventDefault();keys[e.key]=true;if(e.key===' '||e.key==='x'||e.key==='X'){if(near>=0)openNpc(near);else if(nearBoss)openBoss()}});
  addEventListener('keyup',e=>{keys[e.key]=false});addEventListener('resize',()=>{if(run)resize()});
  el.wrap.parentElement.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;if(b.dataset.q){e.preventDefault();act(b.dataset.q,b)}else if(b.dataset.o!==undefined)pick(b);else if(b.dataset.b!==undefined)bossPick(b.dataset.b);else if(b.dataset.tp!==undefined){if(b.dataset.tp==='boss'&&!allDone()){flash('完成 10 位 NPC 的任務後才能挑戰');return}goTo(b.dataset.tp==='boss'?'boss':+b.dataset.tp)}else if(b.dataset.pad){}});
  const pad=document.getElementById('qpad');const key={l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',d:'ArrowDown'};pad.querySelectorAll('[data-pad]').forEach(b=>{const on=e=>{e.preventDefault();if(b.dataset.pad==='x'){if(near>=0)openNpc(near);else if(nearBoss)openBoss();return}keys[key[b.dataset.pad]]=true};const offk=e=>{e.preventDefault();if(b.dataset.pad!=='x')keys[key[b.dataset.pad]]=false};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',offk);b.addEventListener('pointerleave',offk);b.addEventListener('pointercancel',offk)});
  cv.addEventListener('click',e=>{if(dlgOpen)return;const r=cv.getBoundingClientRect();const mx=(e.clientX-r.left)/Z+cam.x,my=(e.clientY-r.top)/Z+cam.y;BLD.forEach((b,i)=>{const n=npcPos(i);if(mx>n.x-6&&mx<n.x+26&&my>n.y-14&&my<n.y+32){if(near===i)openNpc(i);else{goTo(i);}}})});}
 run=true;resize();renderSide();last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)};
const stop=()=>{run=false;cancelAnimationFrame(raf)};
return {start,stop,dbg:()=>({P,solid,canGo,openBoss,allDone,near:()=>[near,nearBoss,dlgOpen]})};})();

if(page==='quest')QUEST.start();

}
