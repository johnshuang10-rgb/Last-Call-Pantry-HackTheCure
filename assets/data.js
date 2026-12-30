const ITEMS=[
{name:'Boardwalk Classic Burger',gaps:['protein','iron'],km:8.3,storeAddress:'7355 Woodbine Ave, Markham',storeLat:43.823,storeLng:-79.350,shop:'Boardwalk Markham · sample demo',img:'assets/burger.webp?v=boardwalkwhite1',sugar:13,sod:1065,tags:['nokitchen'],dist:'demo counter · pickup by 8:30 PM',demo:true,regularPrice:13.12,priceNote:'Uber price checked Dec 29, 2026 · prices change',menuDesc:'Gourmet brioche bun, fresh-made 5oz seasoned beef patty, green leaf lettuce, tomatoes, real cheddar cheese, and secret sauce. Patty Single, or Double +$3.50.'},
{name:'Smashed Chickpea Salad Wrap',gaps:['fibre','iron','protein'],km:7.9,storeAddress:'8555 Woodbine Ave, Markham',storeLat:43.85133,storeLng:-79.35707,shop:'Healthy Planet Kitchen Markham · sample demo',img:'assets/wrap.webp',sugar:8,sod:310,tags:['diabetic','lowsod','halal','nokitchen'],dist:'public store pin · pickup by 8:30 PM',demo:true,regularPrice:9.99,priceNote:'Uber price checked Dec 30, 2026 · prices change',menuDesc:'Vegan. Smashed chickpeas, peppers, green onions, olives, tahini, herbs and spices in a tortilla wrap. Gluten-free version $10.99 on Uber.'},
{name:'Red Split Lentil Dahl Bowl',gaps:['fibre','iron','protein'],km:7.9,storeAddress:'8555 Woodbine Ave, Markham',storeLat:43.85133,storeLng:-79.35707,shop:'Healthy Planet Kitchen Markham · sample demo',img:'assets/lentil-bowl.webp',sugar:8,sod:450,tags:['gluten','halal','nokitchen'],dist:'public store pin · pickup by 8:45 PM',demo:true,regularPrice:12.99,priceNote:'Uber price checked Dec 30, 2026 · prices change',menuDesc:'Organic red lentils slow cooked in coconut milk and vegetable stock with warming spices, over basmati rice, topped with soft boiled egg, chili and lime. Gluten free. Omit egg for vegan.'},
{name:'Mediterranean-Spiced Chicken Bowl',gaps:['fibre','protein','iron'],km:5.2,storeAddress:'179 Enterprise Blvd, Markham',storeLat:43.84928,storeLng:-79.32297,shop:'Aroma Espresso Bar Markham · sample demo',img:'assets/quinoa-bowl.webp',sugar:6,sod:650,tags:['nokitchen'],dist:'public store pin · pickup by 9:00 PM',demo:true,regularPrice:24.15,priceNote:'Uber price checked Dec 30, 2026 · prices change',menuDesc:'540 Cal. Grilled chicken with zaatar and garlic, roasted red pepper and red onion, brown rice and quinoa blend, lentils, tomato, cucumber, pickle, parsley, tzatziki and lemon wedge.'},
{name:'Spinach, Feta and Cage Free Egg White Wrap',gaps:['calcium','protein','iron'],km:4.3,storeAddress:'201 Main Street, Markham',storeLat:43.86833,storeLng:-79.31206,shop:'Starbucks Unionville · sample demo',img:'assets/flatbread-soup.webp',sugar:4,sod:700,tags:['nokitchen'],dist:'public store pin · pickup by 8:15 PM',demo:true,regularPrice:7.15,priceNote:'Uber price checked Dec 30, 2026 · prices change',menuDesc:'290 Cal. Cage-free egg whites with spinach, feta cheese and sun-dried tomato cream cheese in a whole-wheat wrap. Vegetarian, high protein.'},
{name:'Parfait Rise & Shine Dairy',gaps:['calcium','protein','fibre'],km:7.9,storeAddress:'8555 Woodbine Ave, Markham',storeLat:43.85133,storeLng:-79.35707,shop:'Healthy Planet Kitchen Markham · sample demo',img:'assets/parfait.webp',sugar:18,sod:90,tags:['lowsod','gluten','halal','nokitchen'],dist:'public store pin · pickup by 8:30 PM',demo:true,regularPrice:7.99,priceNote:'Uber price checked Dec 30, 2026 · prices change',menuDesc:'Gluten free, contains nuts. Organic yoghurt, in-house granola, strawberries, blueberries and raspberries.'},
{name:'Fruit Bowl',gaps:['fibre'],km:1.5,storeAddress:'5762 Hwy 7, Markham',storeLat:43.87222,storeLng:-79.26671,shop:'Starving Artist Markham · sample demo',img:'assets/grapes.webp',sugar:14,sod:20,tags:['lowsod','gluten','halal','nokitchen'],dist:'public store pin · pickup by 8:45 PM',demo:true,regularPrice:6.00,priceNote:'Uber price checked Dec 30, 2026 · prices change',menuDesc:'Fresh seasonal fruits served in a bowl.'},
{name:'Garden Salad (Mixed Green Salad)',gaps:['fibre','iron','protein'],km:8.8,storeAddress:'7030 Woodbine Ave, Markham',storeLat:43.81489,storeLng:-79.35045,shop:'MU Deli Cafe Markham · sample demo',img:'assets/salad.webp',sugar:5,sod:180,tags:['diabetic','lowsod','gluten','halal','nokitchen'],dist:'public store pin · pickup by 8:15 PM',demo:true,regularPrice:10.00,priceNote:'Uber price checked Dec 30, 2026 · prices change',menuDesc:'Fresh mix leaves with radicchio, julienne peppers, onion, tomato and cucumber, served with balsamic dressing.'}];
const FILTERS=[['diabetic','Diabetic safe'],['lowsod','Low sodium'],['gluten','Gluten free'],['halal','Halal'],['nokitchen','No kitchen'],['allergy','Allergy check'],['vegetarian','Vegetarian'],['vegan','Vegan'],['kosher','Kosher check'],['soft','Soft food'],['lowpot','Low potassium'],['pregnancy','Pregnancy check'],['nopork','No pork'],['nospicy','No spicy']];
const MORE_FILTERS=FILTERS.slice(5);
const FILTER_ICONS={
 diabetic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M5 19L19 5"/></svg>',
 lowsod:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 8h6l1 12H8z"/><path d="M10 8V5h4v3M10.5 3.5h.01M13.5 3.5h.01"/></svg>',
 gluten:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V9M12 9c-3 0-5-2-5-5 3 0 5 2 5 5zm0 0c3 0 5-2 5-5-3 0-5 2-5 5zm0 6c-3 0-5-2-5-5 3 0 5 2 5 5zm0 0c3 0 5-2 5-5-3 0-5 2-5 5zM5 19L19 5"/></svg>',
 halal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 nokitchen:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10h14l-1.5 10h-11z"/><path d="M8.5 10a3.5 3.5 0 017 0"/></svg>'};
const WHO={
 senior:{label:'Senior',gaps:['calcium','protein','vitamin D'],note:'Closest first. Calcium and protein surfaced first.'},
 family:{label:'Family',gaps:['fibre','iron','calcium'],note:'Stretches the budget. Fibre, iron and calcium surfaced first.'},
 student:{label:'Student',gaps:['iron','fibre','vitamin D'],note:'Quick pickup. Iron and fibre surfaced first.'}};

const LKEYS=['plaque','samplePick','sampleCount','who','senior','family','student','note_senior','note_family','note_student','community','map','help','list','claimed','goal','f_diabetic','f_lowsod','f_gluten','f_halal','f_nokitchen','jazzOff','jazzOn','voiceOff','voiceOn','hint','touch','next','skip','done','c1t','c1','c2t','c2','c3t','c3','c4t','c4','helpTitle','helpIntro','q1','a1','q2','a2','q3','a3','q4','a4','q5','a5','q6','a6','restart','back','mapTitle','mapSample','pickup','finish','shopTicket','tray','gap','helps','safe','blocked','language','ask','send','seniorGoal','balanced','strict','sugarLimit','sodiumLimit'];
const LANGS={
en:{name:'English',native:'English',code:'en-CA',dir:'ltr',v:['Free closing-time food in York Region, only if it fits your health needs.','Markham sample drops · 1 pick a need · 2 tap Free food tonight · 3 claim with QR','Markham sample drops for this demo · {n} of 8 safe · {b} blocked · {names}','Who is this for?','Senior','Family','Student','Closest first. Calcium and protein first.','Stretches the budget. Fibre, iron and calcium first.','Quick pickup. Iron and fibre first.','Community pilot','Map','? Help','List','Claimed','Your goal','Diabetic safe','Low sodium','Gluten free','Halal','No kitchen','Jazz off','Jazz on','Voice off','Voice on','Hold W to walk forward · S back<br>A / D look left and right<br>Click a dish to step closer, click again to open','Swipe to walk · tap a dish, tap again to open','Next','Skip','Done','1. Who is this for?','Tap Senior, Family or Student. Big buttons, simple words.','2. Pick a health need','Tap one need at the top. Safe food stays lit. Unsafe food goes dark.','3. See food near you','Tap Map for closest pickup, or List to see every dish.','4. Claim, pickup','Tap Free food tonight, tap Claim on a safe match. Customize only to remove or swap. Show QR/PIN at pickup.','Help, I am stuck','Tap a picture. It opens the thing for you. No medical advice.','How do I pick food?','Tap who this is for, then tap a health need at the top. Safe dishes stay bright. Tap a bright dish to open it.','Why is a dish dark?','Dark means it does not fit the needs you picked. The label says why. Pick a bright dish instead.','How do I drag ingredients?','Press an ingredient in the tray, move it onto the dish, then let go. Tapping the ingredient also works.','Where do I pick up?','Tap Map to see sample pickup points near the York sample area, with distance and pickup time.','Is this real food?','These are sample drops for a demo. No real order is sent and no money moves.','I need medical advice','I cannot give medical advice. This tool only matches the needs you pick. Please check ingredients and ask a health professional.','Restart guide','Back','Closest pickup near York sample area','Real streets. Boardwalk public store pin + sample pins. Tap where you are, coarse only. No GPS stored.','Pickup','Finish','Shop ticket','Optional customize · already made · drag or tap to swap','Gap filled','Helps fill','SAFE FOR YOU','BLOCKED','Language','Type a question','Send','Big buttons only. No sliders in Senior mode.','Balanced','Strict','Sugar limit','Sodium limit']},
zhHans:{name:'Simplified Chinese',native:'简体中文',code:'zh-CN',dir:'ltr',v:['约克区免费临关门食物，只选适合您健康需要的。','万锦示例食物，仅供演示 · 在上方选择需要 · 显示全部8道菜','万锦示例食物，仅供演示 · 8道中{n}道安全 · {b}道不适合 · {names}','这是为谁准备的？','长者','家庭','学生','最近的优先。先看钙和蛋白质。','更省钱。先看纤维、铁和钙。','快速取餐。先看铁和纤维。','社区试点','地图','? 帮助','列表','已领取','您的目标','适合糖尿病','低钠','无麸质','清真','无需厨房','爵士乐关','爵士乐开','语音关','语音开','按住 W 向前走 · S 后退<br>A / D 左右看<br>点菜品走近，再点一次打开','滑动行走 · 点菜品，再点一次打开','下一步','跳过','完成','1. 这是为谁准备的？','点长者、家庭或学生。按钮大，文字简单。','2. 选择健康需要','点上方一个需要。安全的食物保持明亮，不安全的变暗。','3. 查看附近食物','点地图看最近取餐点，或点列表看全部菜品。','4. 搭配您的菜','点菜品打开。把食材拖上去松手。点完成获取取餐凭证。','帮助，我卡住了','点一个问题。简单回答，不提供医疗建议。','怎样选食物？','先点为谁准备，再点上方健康需要。明亮的菜品是安全的，点它打开。','为什么菜品变暗？','变暗表示不符合您选的需要，标签会说明原因。请选明亮的菜品。','怎样拖食材？','按住托盘里的食材，移到菜上，然后松手。点食材也可以。','在哪里取餐？','点地图查看 York 高中附近的示例取餐点、距离和取餐时间。','这是真食物吗？','这是演示用的示例食物。不会发送真实订单，也不会付款。','我需要医疗建议','我不能提供医疗建议。此工具只按您选的需要匹配。请查看食材并咨询医护人员。','重新开始指南','返回','York 高中附近最近取餐点','示例标记，仅供演示。只显示大概区域，不需要准确位置。','取餐','完成','商店票据','食材托盘 · 拖到菜上，或点选','补充营养','帮助补充','适合您','不适合','语言','输入问题','发送','只有大按钮。长者模式没有滑杆。','均衡','严格','糖上限','钠上限']},
zhHant:{name:'Traditional Chinese',native:'繁體中文',code:'zh-TW',dir:'ltr',v:['約克區免費臨關門食物，只選適合您健康需要的。','萬錦示例食物，僅供演示 · 在上方選擇需要 · 顯示全部8道菜','萬錦示例食物，僅供演示 · 8道中{n}道安全 · {b}道不適合 · {names}','這是為誰準備的？','長者','家庭','學生','最近的優先。先看鈣和蛋白質。','更省錢。先看纖維、鐵和鈣。','快速取餐。先看鐵和纖維。','社區試點','地圖','? 幫助','列表','已領取','您的目標','適合糖尿病','低鈉','無麩質','清真','無需廚房','爵士樂關','爵士樂開','語音關','語音開','按住 W 向前走 · S 後退<br>A / D 左右看<br>點菜品走近，再點一次打開','滑動行走 · 點菜品，再點一次打開','下一步','跳過','完成','1. 這是為誰準備的？','點長者、家庭或學生。按鈕大，文字簡單。','2. 選擇健康需要','點上方一個需要。安全的食物保持明亮，不安全的變暗。','3. 查看附近食物','點地圖看最近取餐點，或點列表看全部菜品。','4. 搭配您的菜','點菜品打開。把食材拖上去鬆手。點完成獲取取餐憑證。','幫助，我卡住了','點一個問題。簡單回答，不提供醫療建議。','怎樣選食物？','先點為誰準備，再點上方健康需要。明亮的菜品是安全的，點它打開。','為什麼菜品變暗？','變暗表示不符合您選的需要，標籤會說明原因。請選明亮的菜品。','怎樣拖食材？','按住托盤裡的食材，移到菜上，然後鬆手。點食材也可以。','在哪裡取餐？','點地圖查看 York 高中附近的示例取餐點、距離和取餐時間。','這是真食物嗎？','這是演示用的示例食物。不會發送真實訂單，也不會付款。','我需要醫療建議','我不能提供醫療建議。此工具只按您選的需要匹配。請查看食材並諮詢醫護人員。','重新開始指南','返回','York 高中附近最近取餐點','示例標記，僅供演示。只顯示大概區域，不需要準確位置。','取餐','完成','商店票據','食材托盤 · 拖到菜上，或點選','補充營養','幫助補充','適合您','不適合','語言','輸入問題','發送','只有大按鈕。長者模式沒有滑杆。','均衡','嚴格','糖上限','鈉上限']},
ko:{name:'Korean',native:'한국어',code:'ko-KR',dir:'ltr',v:['요크 지역의 무료 마감 음식, 건강 필요에 맞는 것만 보여줍니다.','마컴 샘플 음식, 데모용 · 위에서 필요를 고르세요 · 8개 모두 표시','마컴 샘플 음식, 데모용 · 8개 중 {n}개 안전 · {b}개 부적합 · {names}','누구를 위한 것인가요?','어르신','가족','학생','가까운 곳 먼저. 칼슘과 단백질 먼저.','예산을 아껴줍니다. 섬유, 철분, 칼슘 먼저.','빠른 픽업. 철분과 섬유 먼저.','커뮤니티 시범','지도','? 도움','목록','신청함','내 목표','당뇨에 적합','저나트륨','글루텐 없음','할랄','주방 불필요','재즈 끔','재즈 켬','음성 끔','음성 켬','W를 눌러 앞으로 · S 뒤로<br>A / D 좌우 보기<br>음식을 눌러 가까이, 다시 눌러 열기','밀어서 이동 · 음식을 누르고 다시 눌러 열기','다음','건너뛰기','완료','1. 누구를 위한 것인가요?','어르신, 가족 또는 학생을 누르세요. 큰 버튼, 쉬운 말.','2. 건강 필요 고르기','위에서 필요 하나를 누르세요. 안전한 음식은 밝고, 아닌 음식은 어두워집니다.','3. 가까운 음식 보기','지도를 눌러 가까운 픽업을 보거나, 목록에서 모두 보세요.','4. 음식 만들기','음식을 눌러 여세요. 재료를 끌어다 놓으세요. 완료를 누르면 픽업 패스가 나옵니다.','도움, 막혔어요','질문을 누르세요. 쉬운 답변, 의료 조언은 없습니다.','음식을 어떻게 고르나요?','누구를 위한 것인지 누르고, 위에서 건강 필요를 누르세요. 밝은 음식이 안전합니다. 눌러서 여세요.','왜 음식이 어두운가요?','어두우면 고른 필요에 맞지 않는다는 뜻입니다. 라벨에 이유가 있습니다. 밝은 음식을 고르세요.','재료를 어떻게 끄나요?','트레이의 재료를 누른 채 음식 위로 옮기고 놓으세요. 재료를 눌러도 됩니다.','어디서 픽업하나요?','지도를 눌러 York 고등학교 근처 샘플 픽업 장소, 거리, 시간을 보세요.','진짜 음식인가요?','데모용 샘플 음식입니다. 실제 주문도, 결제도 없습니다.','의료 조언이 필요해요','의료 조언은 드릴 수 없습니다. 이 도구는 고른 필요만 맞춥니다. 재료를 확인하고 의료 전문가에게 물어보세요.','가이드 다시 시작','뒤로','York 고등학교 근처 가까운 픽업','데모용 샘플 핀입니다. 대략적인 지역만, 정확한 위치는 필요 없습니다.','픽업','완료','가게 티켓','재료 트레이 · 음식에 끌어다 놓거나 누르세요','채워진 영양','채우는 데 도움','나에게 안전','부적합','언어','질문 입력','보내기','큰 버튼만 있습니다. 어르신 모드에는 슬라이더가 없습니다.','균형','엄격','설탕 한도','나트륨 한도']},
hi:{name:'Hindi',native:'हिन्दी',code:'hi-IN',dir:'ltr',v:['यॉर्क क्षेत्र में मुफ़्त बंद होने वाला खाना, केवल आपकी स्वास्थ्य ज़रूरत के अनुसार।','मार्कहम नमूना खाना, डेमो के लिए · ऊपर ज़रूरत चुनें · सभी 8 व्यंजन','मार्कहम नमूना खाना, डेमो के लिए · 8 में से {n} सुरक्षित · {b} उपयुक्त नहीं · {names}','यह किसके लिए है?','बुज़ुर्ग','परिवार','छात्र','सबसे पास पहले। कैल्शियम और प्रोटीन पहले।','बजट बचाता है। फाइबर, आयरन और कैल्शियम पहले।','जल्दी पिकअप। आयरन और फाइबर पहले।','समुदाय पायलट','मानचित्र','? मदद','सूची','लिया गया','आपका लक्ष्य','मधुमेह के लिए ठीक','कम नमक','ग्लूटेन नहीं','हलाल','रसोई नहीं चाहिए','जैज़ बंद','जैज़ चालू','आवाज़ बंद','आवाज़ चालू','W दबाकर आगे · S पीछे<br>A / D बाएँ दाएँ देखें<br>व्यंजन दबाकर पास जाएँ, फिर दबाकर खोलें','सरकाकर चलें · व्यंजन दबाएँ, फिर दबाकर खोलें','अगला','छोड़ें','हो गया','1. यह किसके लिए है?','बुज़ुर्ग, परिवार या छात्र दबाएँ। बड़े बटन, आसान शब्द।','2. स्वास्थ्य ज़रूरत चुनें','ऊपर एक ज़रूरत दबाएँ। सुरक्षित खाना चमकता रहेगा। असुरक्षित अंधेरा हो जाएगा।','3. पास का खाना देखें','पास के पिकअप के लिए मानचित्र दबाएँ, या सूची में सब देखें।','4. अपना व्यंजन बनाएँ','व्यंजन दबाकर खोलें। सामग्री खींचकर छोड़ें। पिकअप पास के लिए पूरा दबाएँ।','मदद, मैं अटक गया हूँ','एक प्रश्न दबाएँ। आसान जवाब, चिकित्सा सलाह नहीं।','खाना कैसे चुनूँ?','पहले किसके लिए है दबाएँ, फिर ऊपर स्वास्थ्य ज़रूरत दबाएँ। चमकता व्यंजन सुरक्षित है। उसे दबाकर खोलें।','व्यंजन अंधेरा क्यों है?','अंधेरा मतलब आपकी ज़रूरत से मेल नहीं खाता। लेबल पर कारण है। चमकता व्यंजन चुनें।','सामग्री कैसे खींचूँ?','ट्रे की सामग्री दबाकर व्यंजन पर ले जाएँ और छोड़ दें। सामग्री दबाना भी काम करता है।','पिकअप कहाँ है?','मानचित्र दबाकर York हाई स्कूल क्षेत्र के पास नमूना पिकअप, दूरी और समय देखें।','क्या यह असली खाना है?','यह डेमो के लिए नमूना खाना है। कोई असली ऑर्डर नहीं जाता, पैसा नहीं लगता।','मुझे चिकित्सा सलाह चाहिए','मैं चिकित्सा सलाह नहीं दे सकता। यह उपकरण केवल आपकी चुनी ज़रूरत मिलाता है। सामग्री देखें और स्वास्थ्य विशेषज्ञ से पूछें।','गाइड फिर शुरू करें','वापस','York हाई स्कूल क्षेत्र के पास सबसे नज़दीक पिकअप','डेमो के लिए नमूना पिन। केवल मोटा क्षेत्र, सही जगह ज़रूरी नहीं।','पिकअप','पूरा','दुकान टिकट','सामग्री ट्रे · व्यंजन पर खींचें या दबाएँ','पोषण पूरा हुआ','पूरा करने में मदद','आपके लिए सुरक्षित','उपयुक्त नहीं','भाषा','प्रश्न लिखें','भेजें','केवल बड़े बटन। बुज़ुर्ग मोड में स्लाइडर नहीं।','संतुलित','सख़्त','चीनी सीमा','नमक सीमा']},
pa:{name:'Punjabi',native:'ਪੰਜਾਬੀ',code:'pa-IN',dir:'ltr',v:['ਯਾਰਕ ਖੇਤਰ ਵਿੱਚ ਮੁਫ਼ਤ ਬੰਦ ਹੋਣ ਵਾਲਾ ਖਾਣਾ, ਸਿਰਫ਼ ਤੁਹਾਡੀ ਸਿਹਤ ਲੋੜ ਅਨੁਸਾਰ।','ਮਾਰਕਹਮ ਨਮੂਨਾ ਖਾਣਾ, ਡੈਮੋ ਲਈ · ਉੱਪਰ ਲੋੜ ਚੁਣੋ · ਸਾਰੇ 8 ਪਕਵਾਨ','ਮਾਰਕਹਮ ਨਮੂਨਾ ਖਾਣਾ, ਡੈਮੋ ਲਈ · 8 ਵਿੱਚੋਂ {n} ਸੁਰੱਖਿਅਤ · {b} ਠੀਕ ਨਹੀਂ · {names}','ਇਹ ਕਿਸ ਲਈ ਹੈ?','ਬਜ਼ੁਰਗ','ਪਰਿਵਾਰ','ਵਿਦਿਆਰਥੀ','ਸਭ ਤੋਂ ਨੇੜੇ ਪਹਿਲਾਂ। ਕੈਲਸ਼ੀਅਮ ਅਤੇ ਪ੍ਰੋਟੀਨ ਪਹਿਲਾਂ।','ਬਜਟ ਬਚਾਉਂਦਾ ਹੈ। ਫਾਈਬਰ, ਆਇਰਨ ਅਤੇ ਕੈਲਸ਼ੀਅਮ ਪਹਿਲਾਂ।','ਜਲਦੀ ਪਿਕਅੱਪ। ਆਇਰਨ ਅਤੇ ਫਾਈਬਰ ਪਹਿਲਾਂ।','ਭਾਈਚਾਰਾ ਪਾਇਲਟ','ਨਕਸ਼ਾ','? ਮਦਦ','ਸੂਚੀ','ਲਿਆ ਗਿਆ','ਤੁਹਾਡਾ ਟੀਚਾ','ਸ਼ੂਗਰ ਲਈ ਠੀਕ','ਘੱਟ ਨਮਕ','ਗਲੂਟਨ ਨਹੀਂ','ਹਲਾਲ','ਰਸੋਈ ਨਹੀਂ ਚਾਹੀਦੀ','ਜੈਜ਼ ਬੰਦ','ਜੈਜ਼ ਚਾਲੂ','ਆਵਾਜ਼ ਬੰਦ','ਆਵਾਜ਼ ਚਾਲੂ','W ਦਬਾ ਕੇ ਅੱਗੇ · S ਪਿੱਛੇ<br>A / D ਖੱਬੇ ਸੱਜੇ ਵੇਖੋ<br>ਪਕਵਾਨ ਦਬਾ ਕੇ ਨੇੜੇ ਜਾਓ, ਫਿਰ ਦਬਾ ਕੇ ਖੋਲ੍ਹੋ','ਸਰਕਾ ਕੇ ਚੱਲੋ · ਪਕਵਾਨ ਦਬਾਓ, ਫਿਰ ਦਬਾ ਕੇ ਖੋਲ੍ਹੋ','ਅਗਲਾ','ਛੱਡੋ','ਹੋ ਗਿਆ','1. ਇਹ ਕਿਸ ਲਈ ਹੈ?','ਬਜ਼ੁਰਗ, ਪਰਿਵਾਰ ਜਾਂ ਵਿਦਿਆਰਥੀ ਦਬਾਓ। ਵੱਡੇ ਬਟਨ, ਸੌਖੇ ਸ਼ਬਦ।','2. ਸਿਹਤ ਲੋੜ ਚੁਣੋ','ਉੱਪਰ ਇੱਕ ਲੋੜ ਦਬਾਓ। ਸੁਰੱਖਿਅਤ ਖਾਣਾ ਚਮਕਦਾ ਰਹੇਗਾ। ਅਸੁਰੱਖਿਅਤ ਹਨੇਰਾ ਹੋ ਜਾਵੇਗਾ।','3. ਨੇੜੇ ਦਾ ਖਾਣਾ ਵੇਖੋ','ਨੇੜੇ ਪਿਕਅੱਪ ਲਈ ਨਕਸ਼ਾ ਦਬਾਓ, ਜਾਂ ਸੂਚੀ ਵਿੱਚ ਸਭ ਵੇਖੋ।','4. ਆਪਣਾ ਪਕਵਾਨ ਬਣਾਓ','ਪਕਵਾਨ ਦਬਾ ਕੇ ਖੋਲ੍ਹੋ। ਸਮੱਗਰੀ ਖਿੱਚ ਕੇ ਛੱਡੋ। ਪਿਕਅੱਪ ਪਾਸ ਲਈ ਪੂਰਾ ਦਬਾਓ।','ਮਦਦ, ਮੈਂ ਫਸ ਗਿਆ ਹਾਂ','ਇੱਕ ਸਵਾਲ ਦਬਾਓ। ਸੌਖੇ ਜਵਾਬ, ਡਾਕਟਰੀ ਸਲਾਹ ਨਹੀਂ।','ਖਾਣਾ ਕਿਵੇਂ ਚੁਣਾਂ?','ਪਹਿਲਾਂ ਕਿਸ ਲਈ ਹੈ ਦਬਾਓ, ਫਿਰ ਉੱਪਰ ਸਿਹਤ ਲੋੜ ਦਬਾਓ। ਚਮਕਦਾ ਪਕਵਾਨ ਸੁਰੱਖਿਅਤ ਹੈ। ਉਸਨੂੰ ਦਬਾ ਕੇ ਖੋਲ੍ਹੋ।','ਪਕਵਾਨ ਹਨੇਰਾ ਕਿਉਂ ਹੈ?','ਹਨੇਰਾ ਮਤਲਬ ਤੁਹਾਡੀ ਲੋੜ ਨਾਲ ਮੇਲ ਨਹੀਂ। ਲੇਬਲ ਉੱਤੇ ਕਾਰਨ ਹੈ। ਚਮਕਦਾ ਪਕਵਾਨ ਚੁਣੋ।','ਸਮੱਗਰੀ ਕਿਵੇਂ ਖਿੱਚਾਂ?','ਟ੍ਰੇ ਦੀ ਸਮੱਗਰੀ ਦਬਾ ਕੇ ਪਕਵਾਨ ਉੱਤੇ ਲੈ ਜਾਓ ਅਤੇ ਛੱਡ ਦਿਓ। ਸਮੱਗਰੀ ਦਬਾਉਣਾ ਵੀ ਕੰਮ ਕਰਦਾ ਹੈ।','ਪਿਕਅੱਪ ਕਿੱਥੇ ਹੈ?','ਨਕਸ਼ਾ ਦਬਾ ਕੇ York ਹਾਈ ਸਕੂਲ ਖੇਤਰ ਨੇੜੇ ਨਮੂਨਾ ਪਿਕਅੱਪ, ਦੂਰੀ ਅਤੇ ਸਮਾਂ ਵੇਖੋ।','ਕੀ ਇਹ ਅਸਲੀ ਖਾਣਾ ਹੈ?','ਇਹ ਡੈਮੋ ਲਈ ਨਮੂਨਾ ਖਾਣਾ ਹੈ। ਕੋਈ ਅਸਲੀ ਆਰਡਰ ਨਹੀਂ ਜਾਂਦਾ, ਪੈਸਾ ਨਹੀਂ ਲੱਗਦਾ।','ਮੈਨੂੰ ਡਾਕਟਰੀ ਸਲਾਹ ਚਾਹੀਦੀ ਹੈ','ਮੈਂ ਡਾਕਟਰੀ ਸਲਾਹ ਨਹੀਂ ਦੇ ਸਕਦਾ। ਇਹ ਸੰਦ ਸਿਰਫ਼ ਤੁਹਾਡੀ ਚੁਣੀ ਲੋੜ ਮਿਲਾਉਂਦਾ ਹੈ। ਸਮੱਗਰੀ ਵੇਖੋ ਅਤੇ ਸਿਹਤ ਮਾਹਰ ਨੂੰ ਪੁੱਛੋ।','ਗਾਈਡ ਫਿਰ ਸ਼ੁਰੂ ਕਰੋ','ਵਾਪਸ','York ਹਾਈ ਸਕੂਲ ਖੇਤਰ ਨੇੜੇ ਸਭ ਤੋਂ ਨੇੜੇ ਪਿਕਅੱਪ','ਡੈਮੋ ਲਈ ਨਮੂਨਾ ਪਿਨ। ਸਿਰਫ਼ ਮੋਟਾ ਖੇਤਰ, ਸਹੀ ਜਗ੍ਹਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।','ਪਿਕਅੱਪ','ਪੂਰਾ','ਦੁਕਾਨ ਟਿਕਟ','ਸਮੱਗਰੀ ਟ੍ਰੇ · ਪਕਵਾਨ ਉੱਤੇ ਖਿੱਚੋ ਜਾਂ ਦਬਾਓ','ਪੋਸ਼ਣ ਪੂਰਾ ਹੋਇਆ','ਪੂਰਾ ਕਰਨ ਵਿੱਚ ਮਦਦ','ਤੁਹਾਡੇ ਲਈ ਸੁਰੱਖਿਅਤ','ਠੀਕ ਨਹੀਂ','ਭਾਸ਼ਾ','ਸਵਾਲ ਲਿਖੋ','ਭੇਜੋ','ਸਿਰਫ਼ ਵੱਡੇ ਬਟਨ। ਬਜ਼ੁਰਗ ਮੋਡ ਵਿੱਚ ਸਲਾਈਡਰ ਨਹੀਂ।','ਸੰਤੁਲਿਤ','ਸਖ਼ਤ','ਖੰਡ ਸੀਮਾ','ਨਮਕ ਸੀਮਾ']},
ur:{name:'Urdu',native:'اردو',code:'ur-PK',dir:'rtl',v:['یارک ریجن میں مفت بند ہونے والا کھانا، صرف آپ کی صحت کی ضرورت کے مطابق۔','مارکھم نمونہ کھانا، ڈیمو کے لیے · اوپر ضرورت چنیں · تمام 8 پکوان','مارکھم نمونہ کھانا، ڈیمو کے لیے · 8 میں سے {n} محفوظ · {b} مناسب نہیں · {names}','یہ کس کے لیے ہے؟','بزرگ','خاندان','طالب علم','سب سے قریب پہلے۔ کیلشیم اور پروٹین پہلے۔','بجٹ بچاتا ہے۔ فائبر، آئرن اور کیلشیم پہلے۔','جلدی پک اپ۔ آئرن اور فائبر پہلے۔','کمیونٹی پائلٹ','نقشہ','? مدد','فہرست','لیا گیا','آپ کا ہدف','ذیابیطس کے لیے ٹھیک','کم نمک','گلوٹن نہیں','حلال','باورچی خانہ نہیں چاہیے','جاز بند','جاز چالو','آواز بند','آواز چالو','W دبا کر آگے · S پیچھے<br>A / D بائیں دائیں دیکھیں<br>پکوان دبا کر قریب جائیں، پھر دبا کر کھولیں','سرکا کر چلیں · پکوان دبائیں، پھر دبا کر کھولیں','اگلا','چھوڑیں','ہو گیا','1. یہ کس کے لیے ہے؟','بزرگ، خاندان یا طالب علم دبائیں۔ بڑے بٹن، آسان الفاظ۔','2. صحت کی ضرورت چنیں','اوپر ایک ضرورت دبائیں۔ محفوظ کھانا روشن رہے گا۔ غیر محفوظ اندھیرا ہو جائے گا۔','3. قریب کا کھانا دیکھیں','قریب پک اپ کے لیے نقشہ دبائیں، یا فہرست میں سب دیکھیں۔','4. اپنا پکوان بنائیں','پکوان دبا کر کھولیں۔ اجزا کھینچ کر چھوڑیں۔ پک اپ پاس کے لیے مکمل دبائیں۔','مدد، میں پھنس گیا ہوں','ایک سوال دبائیں۔ آسان جواب، طبی مشورہ نہیں۔','کھانا کیسے چنوں؟','پہلے کس کے لیے ہے دبائیں، پھر اوپر صحت کی ضرورت دبائیں۔ روشن پکوان محفوظ ہے۔ اسے دبا کر کھولیں۔','پکوان اندھیرا کیوں ہے؟','اندھیرا مطلب آپ کی ضرورت سے میل نہیں کھاتا۔ لیبل پر وجہ ہے۔ روشن پکوان چنیں۔','اجزا کیسے کھینچوں؟','ٹرے کے اجزا دبا کر پکوان پر لے جائیں اور چھوڑ دیں۔ اجزا دبانا بھی کام کرتا ہے۔','پک اپ کہاں ہے؟','نقشہ دبا کر York ہائی اسکول علاقے کے قریب نمونہ پک اپ، فاصلہ اور وقت دیکھیں۔','کیا یہ اصل کھانا ہے؟','یہ ڈیمو کے لیے نمونہ کھانا ہے۔ کوئی اصل آرڈر نہیں جاتا، پیسہ نہیں لگتا۔','مجھے طبی مشورہ چاہیے','میں طبی مشورہ نہیں دے سکتا۔ یہ آلہ صرف آپ کی چنی ضرورت ملاتا ہے۔ اجزا دیکھیں اور صحت کے ماہر سے پوچھیں۔','گائیڈ پھر شروع کریں','واپس','York ہائی اسکول علاقے کے قریب سب سے قریبی پک اپ','ڈیمو کے لیے نمونہ پن۔ صرف موٹا علاقہ، درست جگہ ضروری نہیں۔','پک اپ','مکمل','دکان ٹکٹ','اجزا ٹرے · پکوان پر کھینچیں یا دبائیں','غذائیت پوری ہوئی','پورا کرنے میں مدد','آپ کے لیے محفوظ','مناسب نہیں','زبان','سوال لکھیں','بھیجیں','صرف بڑے بٹن۔ بزرگ موڈ میں سلائیڈر نہیں۔','متوازن','سخت','چینی کی حد','نمک کی حد']},
ar:{name:'Arabic',native:'العربية',code:'ar-EG',dir:'rtl',v:['طعام مجاني عند الإغلاق في منطقة يورك، فقط إذا ناسب احتياجاتك الصحية.','طعام تجريبي من ماركهام للعرض · اختر حاجة في الأعلى · كل 8 أطباق','طعام تجريبي من ماركهام للعرض · {n} من 8 آمن · {b} غير مناسب · {names}','لمن هذا؟','كبار السن','عائلة','طالب','الأقرب أولا. الكالسيوم والبروتين أولا.','يوفر الميزانية. الألياف والحديد والكالسيوم أولا.','استلام سريع. الحديد والألياف أولا.','مشروع المجتمع','خريطة','? مساعدة','قائمة','تم أخذه','هدفك','مناسب للسكري','قليل الملح','بدون غلوتين','حلال','لا حاجة لمطبخ','الجاز مغلق','الجاز يعمل','الصوت مغلق','الصوت يعمل','اضغط W للأمام · S للخلف<br>A / D لليمين واليسار<br>اضغط طبقا للاقتراب، واضغط مرة أخرى لفتحه','اسحب للمشي · اضغط طبقا، واضغط مرة أخرى لفتحه','التالي','تخطي','تم','1. لمن هذا؟','اضغط كبار السن أو عائلة أو طالب. أزرار كبيرة وكلمات سهلة.','2. اختر حاجة صحية','اضغط حاجة في الأعلى. الطعام الآمن يبقى مضيئا. غير الآمن يصبح مظلما.','3. شاهد الطعام القريب','اضغط خريطة لأقرب استلام، أو قائمة لرؤية كل الأطباق.','4. اصنع طبقك','اضغط طبقا لفتحه. اسحب المكونات واتركها. اضغط إنهاء لبطاقة الاستلام.','مساعدة، أنا عالق','اضغط سؤالا. إجابات سهلة، بلا نصيحة طبية.','كيف أختار الطعام؟','اضغط لمن هذا، ثم حاجة صحية في الأعلى. الطبق المضيء آمن. اضغطه لفتحه.','لماذا الطبق مظلم؟','المظلم يعني أنه لا يناسب الحاجة التي اخترتها. الملصق يوضح السبب. اختر طبقا مضيئا.','كيف أسحب المكونات؟','اضغط مكونا في الصينية وحركه فوق الطبق ثم اتركه. الضغط على المكون يعمل أيضا.','أين الاستلام؟','اضغط خريطة لرؤية أماكن استلام تجريبية قرب منطقة مدرسة York الثانوية، مع المسافة والوقت.','هل هذا طعام حقيقي؟','هذا طعام تجريبي للعرض. لا طلب حقيقي ولا مال يتحرك.','أحتاج نصيحة طبية','لا أستطيع إعطاء نصيحة طبية. هذه الأداة تطابق الحاجة التي اخترتها فقط. تحقق من المكونات واسأل مختصا صحيا.','إعادة الدليل','رجوع','أقرب استلام قرب منطقة مدرسة York الثانوية','علامات تجريبية للعرض. منطقة تقريبية فقط، لا حاجة لموقع دقيق.','استلام','إنهاء','تذكرة المتجر','صينية المكونات · اسحب إلى الطبق أو اضغط','اكتملت التغذية','يساعد على إكمال','آمن لك','غير مناسب','اللغة','اكتب سؤالا','إرسال','أزرار كبيرة فقط. لا منزلقات في وضع كبار السن.','متوازن','صارم','حد السكر','حد الملح']},
fa:{name:'Farsi',native:'فارسی',code:'fa-IR',dir:'rtl',v:['غذای رایگان هنگام بستن در منطقه یورک، فقط اگر با نیاز سلامت شما جور باشد.','غذای نمونه مارکهام برای نمایش · بالا یک نیاز انتخاب کنید · هر 8 غذا','غذای نمونه مارکهام برای نمایش · {n} از 8 امن · {b} مناسب نیست · {names}','این برای کیست؟','سالمند','خانواده','دانشجو','نزدیکترین اول. کلسیم و پروتئین اول.','بودجه را نگه می دارد. فیبر، آهن و کلسیم اول.','تحویل سریع. آهن و فیبر اول.','پروژه جامعه','نقشه','? کمک','فهرست','گرفته شد','هدف شما','مناسب دیابت','کم نمک','بدون گلوتن','حلال','آشپزخانه لازم نیست','جاز خاموش','جاز روشن','صدا خاموش','صدا روشن','W را نگه دارید جلو · S عقب<br>A / D چپ و راست<br>غذا را بزنید نزدیک شوید، دوباره بزنید باز شود','بکشید راه بروید · غذا را بزنید، دوباره بزنید باز شود','بعدی','رد کردن','تمام','1. این برای کیست؟','سالمند، خانواده یا دانشجو را بزنید. دکمه های بزرگ، واژه های ساده.','2. نیاز سلامت انتخاب کنید','بالا یک نیاز بزنید. غذای امن روشن می ماند. ناامن تاریک می شود.','3. غذای نزدیک را ببینید','نقشه را برای نزدیکترین تحویل بزنید، یا فهرست برای همه غذاها.','4. غذای خود را بسازید','غذا را بزنید باز شود. مواد را بکشید و رها کنید. پایان را برای کارت تحویل بزنید.','کمک، گیر کرده ام','یک پرسش بزنید. پاسخ ساده، بدون توصیه پزشکی.','چطور غذا انتخاب کنم؟','اول برای کیست را بزنید، بعد بالا نیاز سلامت را بزنید. غذای روشن امن است. آن را بزنید باز شود.','چرا غذا تاریک است؟','تاریک یعنی با نیازی که انتخاب کردید جور نیست. برچسب دلیل را می گوید. غذای روشن انتخاب کنید.','مواد را چطور بکشم؟','ماده در سینی را نگه دارید، روی غذا ببرید و رها کنید. زدن ماده هم کار می کند.','تحویل کجاست؟','نقشه را بزنید تا جاهای تحویل نمونه نزدیک منطقه دبیرستان York، فاصله و زمان را ببینید.','این غذای واقعی است؟','این غذای نمونه برای نمایش است. سفارش واقعی فرستاده نمی شود و پولی جابه جا نمی شود.','توصیه پزشکی می خواهم','نمی توانم توصیه پزشکی بدهم. این ابزار فقط نیازی را که انتخاب کردید جور می کند. مواد را بررسی کنید و از متخصص سلامت بپرسید.','راهنما از اول','برگشت','نزدیکترین تحویل نزدیک منطقه دبیرستان York','نشان های نمونه برای نمایش. فقط منطقه تقریبی، جای دقیق لازم نیست.','تحویل','پایان','بلیت فروشگاه','سینی مواد · روی غذا بکشید یا بزنید','تغذیه کامل شد','کمک به کامل کردن','برای شما امن','مناسب نیست','زبان','پرسش بنویسید','فرستادن','فقط دکمه های بزرگ. در حالت سالمند لغزنده نیست.','متعادل','سختگیرانه','حد شکر','حد نمک']},
ta:{name:'Tamil',native:'தமிழ்',code:'ta-IN',dir:'ltr',v:['யார்க் பகுதியில் இலவச மூடும் நேர உணவு, உங்கள் உடல்நல தேவைக்கு பொருந்தினால் மட்டும்.','மார்க்கம் மாதிரி உணவு, டெமோவுக்கு · மேலே தேவையை தேர்ந்தெடுக்கவும் · அனைத்து 8 உணவுகளும்','மார்க்கம் மாதிரி உணவு, டெமோவுக்கு · 8 இல் {n} பாதுகாப்பு · {b} பொருந்தாது · {names}','இது யாருக்கு?','முதியவர்','குடும்பம்','மாணவர்','அருகில் உள்ளது முதலில். கால்சியம் மற்றும் புரதம் முதலில்.','பட்ஜெட்டை மிச்சப்படுத்தும். நார், இரும்பு, கால்சியம் முதலில்.','விரைவு பிக்அப். இரும்பு மற்றும் நார் முதலில்.','சமூக முன்னோட்டம்','வரைபடம்','? உதவி','பட்டியல்','எடுக்கப்பட்டது','உங்கள் இலக்கு','நீரிழிவுக்கு ஏற்றது','குறைந்த உப்பு','குளூட்டன் இல்லை','ஹலால்','சமையலறை தேவையில்லை','ஜாஸ் அணைந்தது','ஜாஸ் இயங்குகிறது','குரல் அணைந்தது','குரல் இயங்குகிறது','W அழுத்தி முன்னே · S பின்னே<br>A / D இடது வலது பார்க்க<br>உணவை அழுத்தி அருகில் செல்லவும், மீண்டும் அழுத்தி திறக்கவும்','நகர்த்தி நடக்கவும் · உணவை அழுத்தவும், மீண்டும் அழுத்தி திறக்கவும்','அடுத்து','தவிர்','முடிந்தது','1. இது யாருக்கு?','முதியவர், குடும்பம் அல்லது மாணவர் அழுத்தவும். பெரிய பொத்தான்கள், எளிய சொற்கள்.','2. உடல்நல தேவையை தேர்ந்தெடுக்கவும்','மேலே ஒரு தேவையை அழுத்தவும். பாதுகாப்பான உணவு ஒளிரும். பாதுகாப்பற்றது இருளும்.','3. அருகில் உள்ள உணவை பார்க்கவும்','அருகில் பிக்அப்புக்கு வரைபடம் அழுத்தவும், அல்லது பட்டியலில் அனைத்தையும் பார்க்கவும்.','4. உங்கள் உணவை உருவாக்கவும்','உணவை அழுத்தி திறக்கவும். பொருட்களை இழுத்து விடவும். பிக்அப் பாஸுக்கு முடிவு அழுத்தவும்.','உதவி, நான் சிக்கிவிட்டேன்','ஒரு கேள்வியை அழுத்தவும். எளிய பதில்கள், மருத்துவ ஆலோசனை இல்லை.','உணவை எப்படி தேர்ந்தெடுப்பது?','முதலில் யாருக்கு என்பதை அழுத்தவும், பிறகு மேலே உடல்நல தேவையை அழுத்தவும். ஒளிரும் உணவு பாதுகாப்பானது. அதை அழுத்தி திறக்கவும்.','உணவு ஏன் இருள்கிறது?','இருள் என்றால் நீங்கள் தேர்ந்தெடுத்த தேவைக்கு பொருந்தாது. லேபிள் காரணத்தை சொல்லும். ஒளிரும் உணவை தேர்ந்தெடுக்கவும்.','பொருட்களை எப்படி இழுப்பது?','தட்டில் உள்ள பொருளை அழுத்தி உணவின் மேல் நகர்த்தி விடவும். பொருளை அழுத்துவதும் வேலை செய்யும்.','பிக்அப் எங்கே?','வரைபடம் அழுத்தி York உயர்நிலை பள்ளி பகுதி அருகில் மாதிரி பிக்அப், தூரம், நேரம் பார்க்கவும்.','இது உண்மையான உணவா?','இது டெமோவுக்கான மாதிரி உணவு. உண்மையான ஆர்டர் செல்லாது, பணம் நகராது.','எனக்கு மருத்துவ ஆலோசனை வேண்டும்','நான் மருத்துவ ஆலோசனை தர முடியாது. இந்த கருவி நீங்கள் தேர்ந்தெடுத்த தேவையை மட்டும் பொருத்தும். பொருட்களை பார்த்து உடல்நல நிபுணரிடம் கேள்கவும்.','வழிகாட்டியை மீண்டும் தொடங்கவும்','பின்','York உயர்நிலை பள்ளி பகுதி அருகில் மிக அருகில் பிக்அப்','டெமோவுக்கான மாதிரி குறிகள். தோராயமான பகுதி மட்டும், சரியான இடம் தேவையில்லை.','பிக்அப்','முடிவு','கடை டிக்கெட்','பொருட்கள் தட்டு · உணவின் மேல் இழுக்கவும் அல்லது அழுத்தவும்','ஊட்டச்சத்து நிறைந்தது','நிறைவு செய்ய உதவும்','உங்களுக்கு பாதுகாப்பு','பொருந்தாது','மொழி','கேள்வியை எழுதவும்','அனுப்பவும்','பெரிய பொத்தான்கள் மட்டும். முதியவர் முறையில் ஸ்லைடர் இல்லை.','சமநிலை','கடுமையான','சர்க்கரை வரம்பு','உப்பு வரம்பு']}
};

const REGIONS={
 markham:{label:'Markham / York',area:'York sample area',dishes:{
  'Boardwalk Classic Burger':['Boardwalk Markham · sample demo',8.3,'public store pin · pickup by 8:30 PM',1],'Smashed Chickpea Salad Wrap':['Healthy Planet Kitchen Markham · sample demo',7.9,'public store pin · pickup by 8:30 PM',1],
  'Red Split Lentil Dahl Bowl':['Healthy Planet Kitchen Markham · sample demo',7.9,'public store pin · pickup by 8:45 PM',1],'Mediterranean-Spiced Chicken Bowl':['Aroma Espresso Bar Markham · sample demo',5.2,'public store pin · pickup by 9:00 PM',1],
  'Spinach, Feta and Cage Free Egg White Wrap':['Starbucks Unionville · sample demo',4.3,'public store pin · pickup by 8:15 PM',1],'Parfait Rise & Shine Dairy':['Healthy Planet Kitchen Markham · sample demo',7.9,'public store pin · pickup by 8:30 PM',1],
  'Fruit Bowl':['Starving Artist Markham · sample demo',1.5,'public store pin · pickup by 8:45 PM',1],'Garden Salad (Mixed Green Salad)':['MU Deli Cafe Markham · sample demo',8.8,'public store pin · pickup by 8:15 PM',1]}},
 scarborough:{label:'Scarborough',area:'Scarborough Town Centre area',dishes:{
  'Boardwalk Classic Burger':['Burger shop sample',.6,'pickup in 12 min',1],'Smashed Chickpea Salad Wrap':['Kennedy Commons cafe',.9,'pickup by 8:20 PM',1],
  'Red Split Lentil Dahl Bowl':['Warden grocer',1.4,'pickup by 8:40 PM',1],'Mediterranean-Spiced Chicken Bowl':['',0,'',0],
  'Spinach, Feta and Cage Free Egg White Wrap':['Birchmount bakehouse',.7,'pickup by 8:10 PM',1],'Parfait Rise & Shine Dairy':['',0,'',0],
  'Fruit Bowl':['Scarborough Town bakery',1.1,'pickup by 8:35 PM',1],'Garden Salad (Mixed Green Salad)':['Birchmount bakehouse',.7,'pickup by 8:10 PM',1]}},
 toronto:{label:'Toronto',area:'downtown Toronto area',dishes:{
  'Boardwalk Classic Burger':['Burger shop sample',.4,'pickup by 8:30 PM',1],'Smashed Chickpea Salad Wrap':['Queen West bakery',.6,'pickup by 8:30 PM',1],
  'Red Split Lentil Dahl Bowl':['St Lawrence cafe',1.0,'pickup by 8:45 PM',1],'Mediterranean-Spiced Chicken Bowl':['Kensington grocer',1.3,'pickup by 9:00 PM',1],
  'Spinach, Feta and Cage Free Egg White Wrap':['Liberty Village bakehouse',1.8,'pickup by 8:15 PM',1],'Parfait Rise & Shine Dairy':['Queen West bakery',.6,'pickup by 8:30 PM',1],
  'Fruit Bowl':['St Lawrence cafe',1.0,'pickup by 8:45 PM',0],'Garden Salad (Mixed Green Salad)':['Kensington grocer',1.3,'pickup by 8:15 PM',1]}},
 america:{label:'America example',area:'Main Street, sample city USA',dishes:{
  'Boardwalk Classic Burger':['Burger shop sample',.2,'pickup by 8:30 PM',1],'Smashed Chickpea Salad Wrap':['Main Street Bakery',.5,'pickup by 8:30 PM',1],
  'Red Split Lentil Dahl Bowl':['Sample City Cafe',.8,'pickup by 8:45 PM',1],'Mediterranean-Spiced Chicken Bowl':['',0,'',0],
  'Spinach, Feta and Cage Free Egg White Wrap':['Main Street Bakery',.5,'pickup by 8:15 PM',1],'Parfait Rise & Shine Dairy':['Sample City Cafe',.8,'pickup by 8:30 PM',1],
  'Fruit Bowl':['Sample City Market',1.1,'pickup by 8:45 PM',1],'Garden Salad (Mixed Green Salad)':['',0,'',0]}}};

// ---- worldwide sample areas: local shops post equivalent surplus templates ----
Object.assign(REGIONS.markham,{short:'York',lat:43.86,lon:-79.26,continent:'North America',country:'Canada'});
Object.assign(REGIONS.scarborough,{short:'Scar',lat:43.77,lon:-79.25,continent:'North America',country:'Canada'});
Object.assign(REGIONS.toronto,{short:'TO',lat:43.65,lon:-79.38,continent:'North America',country:'Canada'});
Object.assign(REGIONS.america,{label:'Chicago, USA example',short:'USA',lat:41.88,lon:-87.63,continent:'North America',country:'United States',area:'downtown Chicago sample area'});
function sampleRegion(label,area,short,lat,lon,continent,country,hood,missing){
 const shops=['Burger shop sample',hood+' bakery sample',hood+' cafe sample',hood+' market sample',hood+' bakehouse sample'];
 const kms=[.3,.6,.9,1.2,.5,.8,1.1,.7],times=['pickup by 8:30 PM','pickup by 8:30 PM','pickup by 8:45 PM','pickup by 9:00 PM','pickup by 8:15 PM','pickup by 8:30 PM','pickup by 8:45 PM','pickup by 8:15 PM'];
 const dishes={};ITEMS.forEach((it,i)=>{dishes[it.name]=(missing||[]).includes(it.name)?['',0,'',0]:[shops[i%shops.length],kms[i],times[i],1];});
 return {label,area,short,lat,lon,continent,country,dishes};
}
Object.assign(REGIONS,{
 vancouver:sampleRegion('Vancouver, Canada','downtown Vancouver sample area','Van',49.28,-123.12,'North America','Canada','Granville',['Parfait Rise & Shine Dairy']),
 newyork:sampleRegion('New York, USA','Manhattan sample area','NYC',40.71,-74.01,'North America','United States','Manhattan',['Mediterranean-Spiced Chicken Bowl']),
 mexicocity:sampleRegion('Mexico City, Mexico','Centro sample area','CDMX',19.43,-99.13,'North America','Mexico','Centro',['Fruit Bowl']),
 bogota:sampleRegion('Bogota, Colombia','Chapinero sample area','Bogota',4.71,-74.07,'South America','Colombia','Chapinero',['Parfait Rise & Shine Dairy']),
 saopaulo:sampleRegion('Sao Paulo, Brazil','Paulista sample area','Sao Paulo',-23.55,-46.63,'South America','Brazil','Paulista',['Mediterranean-Spiced Chicken Bowl']),
 buenosaires:sampleRegion('Buenos Aires, Argentina','Palermo sample area','BsAs',-34.60,-58.38,'South America','Argentina','Palermo',['Garden Salad (Mixed Green Salad)']),
 london:sampleRegion('London, UK','central London sample area','London',51.51,-0.13,'Europe','United Kingdom','Borough',['Fruit Bowl']),
 paris:sampleRegion('Paris, France','central Paris sample area','Paris',48.85,2.35,'Europe','France','Marais',['Parfait Rise & Shine Dairy']),
 berlin:sampleRegion('Berlin, Germany','Mitte sample area','Berlin',52.52,13.40,'Europe','Germany','Mitte',['Mediterranean-Spiced Chicken Bowl']),
 madrid:sampleRegion('Madrid, Spain','Centro sample area','Madrid',40.42,-3.70,'Europe','Spain','Centro',['Garden Salad (Mixed Green Salad)']),
 rome:sampleRegion('Rome, Italy','central Rome sample area','Rome',41.90,12.50,'Europe','Italy','Trastevere',['Parfait Rise & Shine Dairy']),
 lagos:sampleRegion('Lagos, Nigeria','Ikeja sample area','Lagos',6.52,3.37,'Africa','Nigeria','Ikeja',['Mediterranean-Spiced Chicken Bowl']),
 cairo:sampleRegion('Cairo, Egypt','central Cairo sample area','Cairo',30.04,31.24,'Africa','Egypt','Downtown',['Fruit Bowl']),
 nairobi:sampleRegion('Nairobi, Kenya','central Nairobi sample area','Nairobi',-1.29,36.82,'Africa','Kenya','CBD',['Parfait Rise & Shine Dairy']),
 johannesburg:sampleRegion('Johannesburg, South Africa','Braamfontein sample area','Joburg',-26.20,28.05,'Africa','South Africa','Braamfontein',['Garden Salad (Mixed Green Salad)']),
 dubai:sampleRegion('Dubai, UAE','Deira sample area','Dubai',25.20,55.27,'Asia','United Arab Emirates','Deira',['Fruit Bowl']),
 delhi:sampleRegion('Delhi, India','Connaught Place sample area','Delhi',28.61,77.21,'Asia','India','Connaught',['Parfait Rise & Shine Dairy']),
 mumbai:sampleRegion('Mumbai, India','Bandra sample area','Mumbai',19.08,72.88,'Asia','India','Bandra',['Mediterranean-Spiced Chicken Bowl']),
 bangkok:sampleRegion('Bangkok, Thailand','Sukhumvit sample area','Bangkok',13.76,100.50,'Asia','Thailand','Sukhumvit',['Garden Salad (Mixed Green Salad)']),
 singapore:sampleRegion('Singapore','central Singapore sample area','Singapore',1.35,103.82,'Asia','Singapore','Tiong Bahru',['Fruit Bowl']),
 jakarta:sampleRegion('Jakarta, Indonesia','central Jakarta sample area','Jakarta',-6.20,106.85,'Asia','Indonesia','Menteng',['Parfait Rise & Shine Dairy']),
 hongkong:sampleRegion('Hong Kong','Kowloon sample area','Hong Kong',22.32,114.17,'Asia','Hong Kong','Kowloon',['Mediterranean-Spiced Chicken Bowl']),
 shanghai:sampleRegion('Shanghai, China','central Shanghai sample area','Shanghai',31.23,121.47,'Asia','China','Jing an',['Fruit Bowl']),
 beijing:sampleRegion('Beijing, China','central Beijing sample area','Beijing',39.90,116.40,'Asia','China','Dongcheng',['Garden Salad (Mixed Green Salad)']),
 seoul:sampleRegion('Seoul, South Korea','Mapo sample area','Seoul',37.57,126.98,'Asia','South Korea','Mapo',['Parfait Rise & Shine Dairy']),
 tokyo:sampleRegion('Tokyo, Japan','Shibuya sample area','Tokyo',35.68,139.69,'Asia','Japan','Shibuya',['Mediterranean-Spiced Chicken Bowl']),
 sydney:sampleRegion('Sydney, Australia','inner Sydney sample area','Sydney',-33.87,151.21,'Oceania','Australia','Surry Hills',['Fruit Bowl']),
 auckland:sampleRegion('Auckland, New Zealand','central Auckland sample area','Auckland',-36.85,174.76,'Oceania','New Zealand','Ponsonby',['Parfait Rise & Shine Dairy'])
});

const PX={
en:['Why? Tap for proof','Sugar','Sodium','Pickup','Label photo proof, sample shop tray photo','Shop confirmed ingredients, sample check','Unknown ingredient = NOT SAFE','Matches your picked needs. Not a medical guarantee. Check ingredients.','NOT NEAR YOU','Request a drop','Closest safe equivalent','Drop requested, sample'],
zhHans:['为什么？点看证明','糖','钠','取餐','标签照片证明，示例商店托盘照片','商店已确认食材，示例检查','食材不明 = 不安全','符合您选的需要。不是医疗保证。请查看食材。','附近没有','请求一份','最近的安全替代','已请求，示例'],
zhHant:['為什麼？點看證明','糖','鈉','取餐','標籤照片證明，示例商店托盤照片','商店已確認食材，示例檢查','食材不明 = 不安全','符合您選的需要。不是醫療保證。請查看食材。','附近沒有','請求一份','最近的安全替代','已請求，示例'],
ko:['왜요? 눌러서 확인','설탕','나트륨','픽업','라벨 사진 증거, 샘플 가게 트레이 사진','가게가 재료를 확인함, 샘플 확인','모르는 재료 = 안전하지 않음','고른 필요에 맞습니다. 의료 보장은 아닙니다. 재료를 확인하세요.','가까이에 없음','음식 요청하기','가장 가까운 안전한 대안','요청됨, 샘플'],
hi:['क्यों? प्रमाण के लिए दबाएँ','चीनी','नमक','पिकअप','लेबल फोटो प्रमाण, नमूना दुकान ट्रे फोटो','दुकान ने सामग्री पुष्टि की, नमूना जाँच','अज्ञात सामग्री = सुरक्षित नहीं','आपकी चुनी ज़रूरत से मेल खाता है। चिकित्सा गारंटी नहीं। सामग्री देखें।','पास नहीं है','खाना माँगें','सबसे पास सुरक्षित विकल्प','माँगा गया, नमूना'],
pa:['ਕਿਉਂ? ਸਬੂਤ ਲਈ ਦਬਾਓ','ਖੰਡ','ਨਮਕ','ਪਿਕਅੱਪ','ਲੇਬਲ ਫੋਟੋ ਸਬੂਤ, ਨਮੂਨਾ ਦੁਕਾਨ ਟ੍ਰੇ ਫੋਟੋ','ਦੁਕਾਨ ਨੇ ਸਮੱਗਰੀ ਪੱਕੀ ਕੀਤੀ, ਨਮੂਨਾ ਜਾਂਚ','ਅਣਜਾਣ ਸਮੱਗਰੀ = ਸੁਰੱਖਿਅਤ ਨਹੀਂ','ਤੁਹਾਡੀ ਚੁਣੀ ਲੋੜ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ। ਡਾਕਟਰੀ ਗਾਰੰਟੀ ਨਹੀਂ। ਸਮੱਗਰੀ ਵੇਖੋ।','ਨੇੜੇ ਨਹੀਂ ਹੈ','ਖਾਣਾ ਮੰਗੋ','ਸਭ ਤੋਂ ਨੇੜੇ ਸੁਰੱਖਿਅਤ ਵਿਕਲਪ','ਮੰਗਿਆ ਗਿਆ, ਨਮੂਨਾ'],
ur:['کیوں؟ ثبوت کے لیے دبائیں','چینی','نمک','پک اپ','لیبل فوٹو ثبوت، نمونہ دکان ٹرے فوٹو','دکان نے اجزا کی تصدیق کی، نمونہ جانچ','نامعلوم جز = محفوظ نہیں','آپ کی چنی ضرورت سے میل کھاتا ہے۔ طبی ضمانت نہیں۔ اجزا دیکھیں۔','قریب نہیں ہے','کھانا مانگیں','سب سے قریبی محفوظ متبادل','مانگا گیا، نمونہ'],
ar:['لماذا؟ اضغط للدليل','سكر','ملح','استلام','دليل صورة الملصق، صورة صينية متجر تجريبية','المتجر أكد المكونات، فحص تجريبي','مكون غير معروف = غير آمن','يناسب الحاجة التي اخترتها. ليس ضمانا طبيا. تحقق من المكونات.','غير قريب منك','اطلب طعاما','أقرب بديل آمن','تم الطلب، تجريبي'],
fa:['چرا؟ برای مدرک بزنید','شکر','نمک','تحویل','مدرک عکس برچسب، عکس سینی فروشگاه نمونه','فروشگاه مواد را تایید کرد، بررسی نمونه','ماده نامعلوم = امن نیست','با نیازی که انتخاب کردید جور است. تضمین پزشکی نیست. مواد را بررسی کنید.','نزدیک شما نیست','غذا درخواست کنید','نزدیکترین جایگزین امن','درخواست شد، نمونه'],
ta:['ஏன்? சான்றுக்கு அழுத்தவும்','சர்க்கரை','உப்பு','பிக்அப்','லேபிள் புகைப்பட சான்று, மாதிரி கடை தட்டு புகைப்படம்','கடை பொருட்களை உறுதி செய்தது, மாதிரி சோதனை','தெரியாத பொருள் = பாதுகாப்பு இல்லை','நீங்கள் தேர்ந்தெடுத்த தேவைக்கு பொருந்தும். மருத்துவ உத்தரவாதம் இல்லை. பொருட்களை பார்க்கவும்.','அருகில் இல்லை','உணவு கேட்கவும்','மிக அருகில் பாதுகாப்பான மாற்று','கேட்கப்பட்டது, மாதிரி']};

const ING={
 tortilla:{name:'Tortilla',sugar:2,sod:120,bad:['gluten'],swap:'greens'},
 hummus:{name:'Hummus',sugar:1,sod:70,bad:[],swap:'chickpea-mash',price:.5},
 'chickpea-mash':{name:'Chickpea mash',sugar:2,sod:60,bad:[],swap:'hummus'},
 chickpeas:{name:'Roasted chickpeas',sugar:2,sod:50,bad:[],swap:'lentils',price:1.8},
 greens:{name:'Salad greens',sugar:0,sod:10,bad:[],swap:'spinach',price:.3},
 tomato:{name:'Tomato',sugar:1,sod:10,bad:[],swap:'cucumber'},
 'yogurt-sauce':{name:'Yogurt sauce',sugar:2,sod:50,bad:[],swap:'hummus'},
 quinoa:{name:'Quinoa',sugar:1,sod:10,bad:[],swap:'rice'},
 lentils:{name:'Lentils',sugar:2,sod:30,bad:[],swap:'chickpeas'},
 cucumber:{name:'Cucumber',sugar:1,sod:5,bad:[],swap:'greens',price:.3},
 carrot:{name:'Carrot',sugar:2,sod:35,bad:[],swap:'peppers'},
 peppers:{name:'Peppers',sugar:1,sod:5,bad:[],swap:'cucumber'},
 feta:{name:'Feta',sugar:0,sod:120,bad:[],swap:'eggwhite'},
 'lemon-dressing':{name:'Lemon dressing',sugar:0,sod:45,bad:[],swap:'herbs'},
 rice:{name:'Rice',sugar:1,sod:10,bad:[],swap:'quinoa'},
 chicken:{name:'Grilled chicken',sugar:0,sod:240,bad:['lowsod'],swap:'chickpeas'},
 corn:{name:'Corn',sugar:3,sod:15,bad:['diabetic'],swap:'peppers'},
 spinach:{name:'Spinach',sugar:0,sod:45,bad:[],swap:'greens'},
 flatbread:{name:'Flatbread',sugar:2,sod:140,bad:['gluten'],swap:'greens'},
 eggwhite:{name:'Egg white',sugar:0,sod:70,bad:[],swap:'feta',price:.7},
 cheese:{name:'Cheese',sugar:0,sod:220,bad:['lowsod'],swap:'eggwhite'},
 herbs:{name:'Herbs',sugar:0,sod:5,bad:[],swap:'greens'},
 lettuce:{name:'Lettuce',sugar:0,sod:5,bad:[],swap:'spinach'},
 muffin:{name:'Blueberry muffin',sugar:26,sod:190,bad:['diabetic','gluten','lowsod'],swap:'blueberries'},
 flour:{name:'Wheat flour',sugar:1,sod:5,bad:['gluten'],swap:'oat-flour'},
 'oat-flour':{name:'Gluten-free oat flour',sugar:2,sod:5,bad:[],swap:'flour'},
 cranberries:{name:'Cranberries',sugar:4,sod:5,bad:[],swap:'blueberries'},
 'carrot-slices':{name:'Carrot',sugar:3,sod:35,bad:[],swap:'blueberries'},
 'whipped-cream':{name:'Fat-free whipped cream',sugar:3,sod:25,bad:[],swap:'blueberries',price:.6},
 'dark-chocolate':{name:'Dark chocolate',sugar:7,sod:10,bad:['diabetic'],swap:'cranberries',price:.8},
 blueberries:{name:'Blueberries',sugar:5,sod:5,bad:[],swap:'strawberries',price:1.50},
 grapes:{name:'Grapes',sugar:8,sod:5,bad:['diabetic'],swap:'cucumber',price:1.50},
 melon:{name:'Melon',sugar:6,sod:10,bad:['diabetic'],swap:'strawberries',price:1.50},
 strawberries:{name:'Strawberries',sugar:3,sod:5,bad:[],swap:'blueberries',price:1.50},
 granola:{name:'Granola',sugar:5,sod:35,bad:['diabetic'],swap:'blueberries'},
 beans:{name:'Beans',sugar:2,sod:160,bad:['lowsod'],swap:'lentils'},
 'chilli-sauce':{name:'Chilli sauce',sugar:3,sod:190,bad:['lowsod'],swap:'tomato'},
 tahini:{name:'Tahini',sugar:0,sod:30,bad:[],swap:'hummus',img:'assets/ingredients/hummus.webp'},
 olives:{name:'Olives',sugar:0,sod:180,bad:['lowsod'],swap:'peppers',img:'assets/ingredients/peppers.webp'},
 tzatziki:{name:'Tzatziki',sugar:2,sod:90,bad:[],swap:'yogurt-sauce',img:'assets/ingredients/yogurt-sauce.webp'},
 balsamic:{name:'Balsamic dressing',sugar:3,sod:120,bad:[],swap:'lemon-dressing',img:'assets/ingredients/lemon-dressing.webp'},
 raspberries:{name:'Raspberries',sugar:3,sod:5,bad:[],swap:'strawberries',img:'assets/ingredients/strawberries.webp'},
 'bun-bottom':{name:'Brioche bun (bottom)',sugar:3,sod:170,bad:['gluten','diabetic','lowsod'],swap:'greens',price:1.80},
 'beef-patty':{name:'5oz beef patty',sugar:0,sod:320,bad:['lowsod','halal'],swap:'chickpeas',price:3.50},
 'burger-cheese':{name:'Cheddar cheese',sugar:0,sod:210,bad:['lowsod'],swap:'eggwhite',price:1.90},
 'burger-lettuce':{name:'Green leaf lettuce',sugar:0,sod:5,bad:[],swap:'greens',price:0.90},
 'burger-tomato':{name:'Tomatoes',sugar:1,sod:5,bad:[],swap:'cucumber',price:1.10},
 'burger-onion':{name:'Red onion rings',sugar:1,sod:5,bad:[],swap:'peppers',price:0.70},
 'burger-pickles':{name:'Pickle slices',sugar:1,sod:180,bad:['lowsod'],swap:'cucumber',price:0.80},
 'burger-sauce':{name:'Secret sauce',sugar:4,sod:160,bad:['diabetic','lowsod'],swap:'hummus',price:2.12},
 'bun-top':{name:'Brioche bun (top)',sugar:3,sod:170,bad:['gluten','diabetic','lowsod'],swap:'greens',price:1.80}};
const ING_GAPS={chickpeas:['fibre','iron','protein'],lentils:['fibre','iron','protein'],quinoa:['fibre','protein'],beans:['fibre','iron','protein'],hummus:['fibre','protein'],'chickpea-mash':['fibre','iron','protein'],feta:['calcium','protein'],eggwhite:['protein'],'yogurt-sauce':['calcium','protein'],spinach:['iron','calcium'],greens:['fibre'],lettuce:['fibre'],carrot:['fibre'],peppers:['fibre'],cucumber:['fibre'],tomato:['fibre'],blueberries:['fibre'],strawberries:['fibre'],melon:['fibre'],granola:['fibre','protein'],grapes:['fibre'],'beef-patty':['protein','iron'],chicken:['protein'],cheese:['calcium','protein'],'burger-cheese':['calcium','protein']};
Object.entries(ING).forEach(([id,g])=>{g.id=id;g.gaps=ING_GAPS[id]||[];g.img=g.img||'assets/ingredients/'+id+'.webp'+(['blueberries','strawberries','melon','granola','grapes'].includes(id)?'?v=fruit-slices1':id==='burger-sauce'?'?v=sauce-hq1':id==='burger-cheese'?'?v=thin-slice-2':id==='tortilla'||id==='chickpeas'||id==='greens'||id==='tomato'||id==='flatbread'||id==='spinach'||id==='eggwhite'||id==='feta'||id==='lettuce'?'?v=supplied-wrap1':'');});
const RECIPES={
 'Boardwalk Classic Burger':['bun-bottom','beef-patty','burger-cheese','burger-lettuce','burger-tomato','burger-sauce','bun-top'],'Cheeseburger':['bun-bottom','beef-patty','burger-cheese','burger-lettuce','burger-tomato','burger-sauce','bun-top'],
 'Smashed Chickpea Salad Wrap':['tortilla','chickpeas','peppers','burger-onion','olives','tahini','herbs'],
 'Red Split Lentil Dahl Bowl':['lentils','rice','eggwhite','lemon-dressing'],
 'Mediterranean-Spiced Chicken Bowl':['chicken','rice','quinoa','lentils','tomato','cucumber','peppers','tzatziki'],
 'Spinach, Feta and Cage Free Egg White Wrap':['flatbread','spinach','eggwhite','feta','tomato'],
 'Parfait Rise & Shine Dairy':['yogurt-sauce','granola','strawberries','blueberries','raspberries'],
 'Fruit Bowl':['melon','grapes','strawberries','blueberries'],
 'Garden Salad (Mixed Green Salad)':['greens','peppers','tomato','cucumber','burger-onion','balsamic']};

const EQUIV={'Mediterranean-Spiced Chicken Bowl':'Red Split Lentil Dahl Bowl','Parfait Rise & Shine Dairy':'Fruit Bowl','Fruit Bowl':'Parfait Rise & Shine Dairy','Garden Salad (Mixed Green Salad)':'Red Split Lentil Dahl Bowl'};

// ---- regional menus: food changes with the globe, local sample shops post local dishes ----
Object.assign(ING,{
 tofu:{name:'Tofu',sugar:1,sod:60,bad:[],swap:'chickpeas',img:'assets/ingredients/eggwhite.webp',gaps:['protein','calcium']},
 salmon:{name:'Salmon',sugar:0,sod:180,bad:['lowsod'],swap:'tofu',img:'assets/ingredients/chicken.webp',gaps:['protein','vitamin D']},
 edamame:{name:'Edamame',sugar:2,sod:40,bad:[],swap:'beans',img:'assets/ingredients/beans.webp',gaps:['protein','fibre','iron']},
 seaweed:{name:'Seaweed',sugar:0,sod:90,bad:[],swap:'spinach',img:'assets/ingredients/spinach.webp',gaps:['iron']},
 noodles:{name:'Noodles',sugar:2,sod:160,bad:['gluten','lowsod'],swap:'rice',img:'assets/ingredients/rice.webp',gaps:[]},
 kimchi:{name:'Kimchi',sugar:2,sod:320,bad:['lowsod'],swap:'cucumber',img:'assets/ingredients/peppers.webp',gaps:['fibre']},
 paneer:{name:'Paneer',sugar:1,sod:90,bad:[],swap:'tofu',img:'assets/ingredients/feta.webp',gaps:['protein','calcium']},
 dal:{name:'Dal lentils',sugar:2,sod:70,bad:[],swap:'lentils',img:'assets/ingredients/lentils.webp',gaps:['fibre','iron','protein']},
 roti:{name:'Roti',sugar:1,sod:110,bad:['gluten'],swap:'rice',img:'assets/ingredients/flatbread.webp',gaps:['fibre']},
 pita:{name:'Pita',sugar:2,sod:150,bad:['gluten'],swap:'greens',img:'assets/ingredients/flatbread.webp',gaps:[]},
 falafel:{name:'Falafel',sugar:2,sod:190,bad:['lowsod'],swap:'chickpeas',img:'assets/ingredients/chickpeas.webp',gaps:['fibre','protein']},
 couscous:{name:'Couscous',sugar:1,sod:20,bad:['gluten'],swap:'quinoa',img:'assets/ingredients/quinoa.webp',gaps:['fibre']},
 plantain:{name:'Plantain',sugar:9,sod:10,bad:['diabetic'],swap:'carrot',img:'assets/ingredients/melon.webp',gaps:['fibre']},
 injera:{name:'Injera',sugar:1,sod:80,bad:[],swap:'roti',img:'assets/ingredients/tortilla.webp',gaps:['fibre','iron']},
 'peanut-sauce':{name:'Peanut sauce',sugar:4,sod:170,bad:['diabetic','lowsod'],swap:'lemon-dressing',img:'assets/ingredients/hummus.webp',gaps:['protein']},
 mango:{name:'Mango',sugar:11,sod:5,bad:['diabetic'],swap:'strawberries',img:'assets/ingredients/melon.webp',gaps:['fibre']},
 avocado:{name:'Avocado',sugar:1,sod:10,bad:[],swap:'cucumber',img:'assets/ingredients/greens.webp',gaps:['fibre']},
 potato:{name:'Potato',sugar:2,sod:15,bad:[],swap:'carrot',img:'assets/ingredients/carrot-slices.webp',gaps:['fibre']},
 pasta:{name:'Pasta',sugar:2,sod:60,bad:['gluten'],swap:'quinoa',img:'assets/ingredients/rice.webp',gaps:[]},
 'soy-sauce':{name:'Soy sauce',sugar:1,sod:380,bad:['lowsod'],swap:'lemon-dressing',img:'assets/ingredients/chilli-sauce.webp',gaps:[]},
 'curry-sauce':{name:'Curry sauce',sugar:3,sod:210,bad:['lowsod'],swap:'tomato',img:'assets/ingredients/chilli-sauce.webp',gaps:[]},
 dumpling:{name:'Veggie dumplings',sugar:2,sod:240,bad:['gluten','lowsod'],swap:'tofu',img:'assets/ingredients/chickpea-mash.webp',gaps:['protein']},
 egg:{name:'Egg',sugar:0,sod:90,bad:[],swap:'eggwhite',img:'assets/ingredients/eggwhite.webp',gaps:['protein','vitamin D']},
 'sweet-sauce':{name:'Sweet sauce',sugar:9,sod:190,bad:['diabetic','lowsod'],swap:'tomato',img:'assets/ingredients/burger-sauce.webp',gaps:[]}});
Object.entries(ING).forEach(([id,g])=>{g.id=id;if(!g.gaps)g.gaps=ING_GAPS[id]||[];});
// tuple: name, image, gaps, sugar, sodium, tags, recipe, form
const D=(name,img,gaps,sugar,sod,tags,recipe,form='bowl')=>({name,img:'assets/regional/'+img+'.webp',gaps,sugar,sod,tags,recipe,form});
const ALL=['diabetic','lowsod','gluten','halal','nokitchen'];
const MENUS={
canada:null, // existing ITEMS
japan:[
 D('Veggie maki rolls','maki',['fibre','iron'],6,420,['diabetic','halal','nokitchen'],['rice','seaweed','cucumber','carrot','avocado']),
 D('Miso tofu soup','miso',['protein','calcium'],3,620,['diabetic','gluten','halal','nokitchen'],['tofu','seaweed','spinach','carrot','herbs']),
 D('Teriyaki chicken bento','teriyaki-bento',['protein','iron'],14,780,['nokitchen'],['rice','chicken','broccoli' in ING?'broccoli':'greens','carrot','sweet-sauce']),
 D('Salmon rice bowl','salmon-rice',['protein','vitamin D'],5,390,['diabetic','gluten','nokitchen'],['rice','salmon','edamame','cucumber','seaweed']),
 D('Japanese curry rice','japanese-curry',['fibre','iron'],9,640,['halal','nokitchen'],['rice','potato','carrot','chickpeas','curry-sauce']),
 D('Tamagoyaki bento','tamagoyaki',['protein','vitamin D'],7,480,['diabetic','nokitchen'],['rice','egg','spinach','carrot','edamame']),
 D('Edamame soba bowl','salmon-rice',['protein','fibre','iron'],4,310,['diabetic','lowsod','halal','nokitchen'],['noodles','edamame','cucumber','carrot','lemon-dressing']),
 D('Matcha yogurt cup','pavlova',['calcium','protein'],16,70,['lowsod','gluten','halal','nokitchen'],['yogurt-sauce','granola','melon','strawberries','blueberries'])],
china:[
 D('Chicken congee','congee',['protein','iron'],2,380,['diabetic','gluten','nokitchen'],['rice','chicken','carrot','greens','herbs']),
 D('Veggie dumplings','dumplings',['fibre','protein'],4,560,['diabetic','halal','nokitchen'],['dumpling','cabbage' in ING?'cabbage':'greens','carrot','soy-sauce']),
 D('Mapo tofu bowl','mapo',['protein','calcium','iron'],5,720,['diabetic','gluten','nokitchen'],['rice','tofu','peppers','chilli-sauce','greens']),
 D('Bok choy rice bowl','salmon-rice',['fibre','calcium','iron'],4,290,['diabetic','lowsod','gluten','halal','nokitchen'],['rice','spinach','tofu','carrot','herbs']),
 D('Tomato egg rice','tamagoyaki',['protein','vitamin D'],6,340,['diabetic','gluten','halal','nokitchen'],['rice','egg','tomato','greens','herbs']),
 D('Dan dan noodle cup','pad-thai',['protein','iron'],6,860,['nokitchen'],['noodles','peanut-sauce','chilli-sauce','greens','carrot']),
 D('Steamed bun box','dumplings',['fibre'],8,430,['diabetic','halal','nokitchen'],['roti','spinach','carrot','tofu','herbs'],'roll'),
 D('Citrus fruit cup','mango-cup',['fibre'],15,15,['lowsod','gluten','halal','nokitchen'],['melon','grapes','strawberries','blueberries'])],
korea:[
 D('Bibimbap bowl','bibimbap',['fibre','iron','protein'],8,590,['nokitchen'],['rice','egg','spinach','carrot','beans','kimchi']),
 D('Kimbap rolls','kimbap',['fibre','iron'],6,460,['diabetic','halal','nokitchen'],['rice','seaweed','egg','carrot','spinach']),
 D('Kimchi tofu stew','kimchi-stew',['protein','calcium'],5,810,['diabetic','gluten','nokitchen'],['tofu','kimchi','spinach','carrot','herbs']),
 D('Japchae bowl','pad-thai',['fibre','iron'],9,420,['diabetic','halal','nokitchen'],['noodles','spinach','carrot','peppers','egg']),
 D('Doenjang veggie soup','miso',['protein','fibre'],4,680,['diabetic','gluten','halal','nokitchen'],['tofu','potato','spinach','carrot','herbs']),
 D('Bulgogi rice bowl','shawarma',['protein','iron'],11,700,['nokitchen'],['rice','chicken','carrot','greens','sweet-sauce']),
 D('Pajeon veggie box','spanish-tortilla',['fibre','protein'],4,390,['diabetic','halal','nokitchen'],['flatbread','egg','greens','carrot','peppers'],'flat'),
 D('Yuja yogurt cup','pavlova',['calcium','protein'],17,65,['lowsod','gluten','halal','nokitchen'],['yogurt-sauce','granola','melon','strawberries','blueberries'])],
india:[
 D('Chana masala bowl','chana',['fibre','iron','protein'],6,430,['diabetic','gluten','halal','nokitchen'],['chickpeas','tomato','spinach','rice','curry-sauce']),
 D('Dal tadka rice','chana',['fibre','iron','protein'],4,360,['diabetic','gluten','halal','nokitchen'],['dal','rice','tomato','spinach','herbs']),
 D('Vegetable biryani','biryani',['fibre','iron'],7,520,['diabetic','gluten','halal','nokitchen'],['rice','carrot','peppers','beans','egg']),
 D('Aloo gobi roti box','couscous',['fibre','iron'],5,340,['diabetic','halal','nokitchen'],['roti','potato','carrot','peppers','dal'],'roll'),
 D('Rajma bean bowl','beans' in {}?'x':'chana',['fibre','iron','protein'],5,410,['diabetic','gluten','halal','nokitchen'],['beans','rice','tomato','greens','curry-sauce']),
 D('Palak paneer bowl','palak-paneer',['calcium','protein','iron'],4,390,['diabetic','gluten','halal','nokitchen'],['paneer','spinach','rice','tomato','herbs']),
 D('Sambar idli box','miso',['fibre','protein'],5,470,['diabetic','gluten','halal','nokitchen'],['dal','rice','carrot','peppers','herbs']),
 D('Mango lassi cup','mango-cup',['calcium','protein'],22,60,['lowsod','gluten','halal','nokitchen'],['yogurt-sauce','mango','melon','strawberries'])],
mideast:[
 D('Falafel wrap','falafel-wrap',['fibre','protein','iron'],6,540,['diabetic','halal','nokitchen'],['pita','falafel','greens','tomato','yogurt-sauce'],'roll'),
 D('Chicken shawarma bowl','shawarma',['protein','iron'],7,690,['nokitchen'],['rice','chicken','greens','tomato','yogurt-sauce']),
 D('Lentil soup bowl','pumpkin-soup',['fibre','iron','protein'],4,380,['diabetic','gluten','halal','nokitchen'],['lentils','carrot','tomato','herbs','lemon-dressing']),
 D('Fattoush salad bowl','fattoush',['fibre','calcium'],5,330,['diabetic','halal','nokitchen'],['greens','cucumber','tomato','pita','feta']),
 D('Mujadara bowl','biryani',['fibre','iron','protein'],4,260,['diabetic','lowsod','gluten','halal','nokitchen'],['lentils','rice','carrot','greens','herbs']),
 D('Hummus pita box','fattoush',['fibre','protein'],5,450,['diabetic','halal','nokitchen'],['pita','hummus','cucumber','carrot','olives' in ING?'olives':'tomato'],'roll'),
 D('Shakshuka box','kimchi-stew',['protein','iron'],7,520,['diabetic','gluten','halal','nokitchen'],['egg','tomato','peppers','spinach','herbs']),
 D('Date yogurt cup','pavlova',['calcium','fibre'],19,70,['lowsod','gluten','halal','nokitchen'],['yogurt-sauce','grapes','strawberries','blueberries'])],
europe:[
 D('Ratatouille bowl','ratatouille',['fibre','iron'],6,310,['diabetic','lowsod','gluten','halal','nokitchen'],['tomato','peppers','carrot','greens','herbs']),
 D('Greek salad bowl','greek-salad',['calcium','fibre'],5,480,['diabetic','gluten','halal','nokitchen'],['cucumber','tomato','feta','greens','lemon-dressing']),
 D('Minestrone soup','minestrone',['fibre','iron','protein'],6,560,['diabetic','halal','nokitchen'],['beans','pasta','tomato','carrot','spinach']),
 D('Spanish tortilla box','spanish-tortilla',['protein','fibre'],3,360,['diabetic','gluten','halal','nokitchen'],['egg','potato','peppers','greens','tomato'],'flat'),
 D('Nordic salmon bowl','nordic-salmon',['protein','vitamin D'],4,420,['diabetic','gluten','nokitchen'],['salmon','potato','greens','cucumber','lemon-dressing']),
 D('Italian pasta salad','pad-thai',['fibre','protein'],5,440,['diabetic','halal','nokitchen'],['pasta','tomato','peppers','feta','greens']),
 D('German potato salad','greek-salad',['fibre'],6,510,['diabetic','gluten','halal','nokitchen'],['potato','egg','cucumber','herbs','lemon-dressing']),
 D('Berry muesli cup','pavlova',['calcium','fibre'],18,80,['lowsod','halal','nokitchen'],['yogurt-sauce','granola','strawberries','blueberries','grapes'])],
latin:[
 D('Burrito bowl','burrito-bowl',['fibre','iron','protein'],6,620,['diabetic','gluten','nokitchen'],['rice','beans','corn','avocado','tomato','greens']),
 D('Black bean tacos','bean-tacos',['fibre','iron','protein'],5,480,['diabetic','halal','nokitchen'],['tortilla','beans','greens','tomato','avocado'],'roll'),
 D('Arepa box','arepa',['fibre','protein'],4,520,['diabetic','gluten','nokitchen'],['roti','chicken','avocado','tomato','greens'],'roll'),
 D('Quinoa ceviche cup','poke',['protein','fibre'],5,540,['diabetic','gluten','nokitchen'],['quinoa','salmon','cucumber','tomato','avocado']),
 D('Sancocho soup','minestrone',['fibre','iron'],5,580,['diabetic','gluten','halal','nokitchen'],['potato','carrot','corn','chicken','herbs']),
 D('Pupusa box','arepa',['fibre','protein'],4,560,['diabetic','gluten','nokitchen'],['roti','beans','cheese','greens','tomato'],'flat'),
 D('Elote salad bowl','burrito-bowl',['fibre','calcium'],8,390,['diabetic','gluten','halal','nokitchen'],['corn','feta','greens','tomato','lemon-dressing']),
 D('Mango fruit cup','mango-cup',['fibre'],18,20,['lowsod','gluten','halal','nokitchen'],['mango','melon','strawberries','grapes'])],
africa:[
 D('Jollof rice bowl','jollof',['fibre','iron','protein'],7,650,['diabetic','gluten','halal','nokitchen'],['rice','tomato','peppers','chicken','plantain']),
 D('Groundnut stew bowl','chana',['protein','iron'],6,540,['diabetic','gluten','halal','nokitchen'],['peanut-sauce','potato','carrot','spinach','rice']),
 D('Injera veggie platter','injera',['fibre','iron','protein'],5,420,['diabetic','gluten','halal','nokitchen'],['injera','dal','spinach','carrot','beans'],'flat'),
 D('Couscous tagine bowl','couscous',['fibre','iron'],8,460,['diabetic','halal','nokitchen'],['couscous','chickpeas','carrot','peppers','tomato']),
 D('Sukuma wiki ugali','injera',['fibre','iron','calcium'],3,330,['diabetic','lowsod','gluten','halal','nokitchen'],['rice','spinach','tomato','beans','herbs']),
 D('Misir lentil bowl','chana',['fibre','iron','protein'],4,390,['diabetic','gluten','halal','nokitchen'],['dal','rice','tomato','spinach','curry-sauce']),
 D('Plantain bean bowl','jollof',['fibre','iron','protein'],12,410,['gluten','halal','nokitchen'],['plantain','beans','rice','peppers','greens']),
 D('Hibiscus fruit cup','mango-cup',['fibre'],16,25,['lowsod','gluten','halal','nokitchen'],['melon','grapes','strawberries','mango'])],
seasia:[
 D('Pad thai bowl','pad-thai',['protein','iron'],12,820,['nokitchen'],['noodles','egg','peanut-sauce','carrot','greens']),
 D('Pho veggie bowl','pho',['fibre','protein'],5,760,['diabetic','gluten','nokitchen'],['noodles','tofu','greens','carrot','herbs']),
 D('Nasi lemak box','jollof',['protein','iron'],8,690,['diabetic','gluten','nokitchen'],['rice','egg','peanut-sauce','cucumber','chicken']),
 D('Laksa cup','pho',['protein','calcium'],6,840,['diabetic','nokitchen'],['noodles','egg','tofu','spinach','curry-sauce']),
 D('Banh mi box','falafel-wrap',['fibre','protein'],7,720,['nokitchen'],['pita','chicken','carrot','cucumber','greens'],'roll'),
 D('Gado gado bowl','gado-gado',['fibre','protein','iron'],7,480,['diabetic','gluten','halal','nokitchen'],['egg','tofu','beans','carrot','peanut-sauce']),
 D('Tom yum soup','pho',['protein','fibre'],5,790,['diabetic','gluten','nokitchen'],['salmon','tomato','peppers','greens','herbs']),
 D('Mango sticky rice cup','mango-cup',['fibre'],21,90,['lowsod','gluten','halal','nokitchen'],['rice','mango','melon','strawberries'])],
oceania:[
 D('Poke rice bowl','poke',['protein','vitamin D','fibre'],7,560,['diabetic','gluten','nokitchen'],['rice','salmon','edamame','avocado','cucumber']),
 D('Kumara salad bowl','greek-salad',['fibre','iron'],8,300,['diabetic','lowsod','gluten','halal','nokitchen'],['potato','greens','feta','carrot','lemon-dressing']),
 D('Pumpkin soup bowl','pumpkin-soup',['fibre','iron'],7,420,['diabetic','gluten','halal','nokitchen'],['potato','carrot','lentils','herbs','yogurt-sauce']),
 D('Barramundi greens bowl','nordic-salmon',['protein','vitamin D'],3,380,['diabetic','gluten','nokitchen'],['salmon','greens','potato','cucumber','lemon-dressing']),
 D('Beetroot salad bowl','fattoush',['fibre','iron'],7,340,['diabetic','lowsod','gluten','halal','nokitchen'],['carrot','greens','feta','quinoa','herbs']),
 D('Sausage roll box','arepa',['protein'],4,780,['nokitchen'],['flatbread','chicken','carrot','greens','tomato'],'roll'),
 D('Muesli yogurt cup','pavlova',['calcium','fibre','protein'],17,75,['lowsod','halal','nokitchen'],['yogurt-sauce','granola','blueberries','strawberries','grapes']),
 D('Pavlova fruit cup','pavlova',['fibre'],24,60,['lowsod','gluten','halal','nokitchen'],['melon','strawberries','blueberries','grapes'])]};
Object.values(MENUS).forEach(menu=>{if(menu)menu.forEach(d=>{RECIPES[d.name]=d.recipe;});});
const MENU_BY_REGION={markham:'canada',scarborough:'canada',toronto:'canada',vancouver:'canada',america:'canada',newyork:'canada',mexicocity:'latin',bogota:'latin',saopaulo:'latin',buenosaires:'latin',london:'europe',paris:'europe',berlin:'europe',madrid:'europe',rome:'europe',lagos:'africa',nairobi:'africa',johannesburg:'africa',cairo:'mideast',dubai:'mideast',delhi:'india',mumbai:'india',bangkok:'seasia',singapore:'seasia',jakarta:'seasia',hongkong:'china',shanghai:'china',beijing:'china',seoul:'korea',tokyo:'japan',sydney:'oceania',auckland:'oceania'};
Object.entries(REGIONS).forEach(([k,R])=>{R.menu=MENU_BY_REGION[k]||'canada';});


// Impact needs: derived from known recipe ingredients. Unknown allergen stays blocked by proof wording.
const NEED_RULES={
 meat:/beef|chicken|pork|sausage|bacon|ham|turkey|lamb|meat/,
 fish:/salmon|fish|tuna|shrimp|prawn|shellfish/,
 dairy:/cheese|feta|yogurt|milk|cream|paneer|lassi|butter/,
 egg:/egg/,
 peanut:/peanut|groundnut/,
 glutenIng:/tortilla|flatbread|bun|pita|roti|noodle|pasta|dumpling|granola|couscous|bread|flour/,
 soy:/tofu|edamame|soy|miso|tempeh/,
 pork:/pork|bacon|ham|sausage/,
 spicy:/chilli|chili|kimchi|curry|mapo|laksa|tom yum|spicy|pepper sauce/,
 highPot:/potato|beans|lentils|dal|tomato|spinach|avocado|salmon|yogurt|banana|plantain|chickpeas/,
 pregnancyRisk:/salmon|matcha|feta|soft cheese|sprout|raw|caffeine|coffee/
};
function dishText(d){return ((RECIPES[d.name]||d.recipe||[]).join(' ')).toLowerCase();}
function addImpactTags(d,i=0){
 const x=dishText(d),n=d.name.toLowerCase(),has=re=>re.test(x),hasN=re=>re.test(n),tags=new Set(d.tags||[]);
 const meat=has(NEED_RULES.meat)||hasN(/beef|chicken|pork|sausage|bacon|ham|turkey|lamb/);
 const fish=has(NEED_RULES.fish)||hasN(/salmon|fish|tuna|shrimp|prawn/);
 const dairy=has(NEED_RULES.dairy)||hasN(/yogurt|lassi|cheese|paneer/);
 const egg=has(/egg|tamagoyaki/)||hasN(/tamagoyaki/);
 if(!has(NEED_RULES.peanut)&&!dairy&&!egg&&!has(NEED_RULES.glutenIng)&&!has(NEED_RULES.soy))tags.add('allergy');
 if(!meat&&!fish)tags.add('vegetarian');
 if(!meat&&!fish&&!dairy&&!egg)tags.add('vegan');
 if(!has(NEED_RULES.pork)&&!hasN(/pork|sausage|bacon|ham/)&&!fish&&!(meat&&dairy))tags.add('kosher');
 if(hasN(/\b(soup|stew|congee|yogurt|parfait|fruit|dal|miso|porridge|pumpkin|lassi|cup|muesli)\b/))tags.add('soft');
 if(!has(NEED_RULES.highPot))tags.add('lowpot');
 if(!has(/salmon|matcha|feta/)&&!hasN(/salmon|matcha/))tags.add('pregnancy');
 if(!has(NEED_RULES.pork)&&!hasN(/pork|sausage|bacon|ham/))tags.add('nopork');
 if(!has(/chilli|chili|kimchi|curry-sauce/)&&!hasN(/curry|mapo|laksa|tom yum|spicy/))tags.add('nospicy');
 d.tags=[...tags];
 d.regularPrice=d.regularPrice||[12.99,10.49,11.99,13.49,8.99,7.49,6.99,11.49][i%8];
 d.portionsLeft=d.portionsLeft||[4,6,5,3,7,8,6,5][i%8];
 return d;
}
ITEMS.forEach(addImpactTags);
Object.values(MENUS).forEach(menu=>{if(menu)menu.forEach(addImpactTags);});
Object.entries(ING).forEach(([id,g])=>{
 const x=(id+' '+g.name).toLowerCase(),bad=new Set(g.bad||[]);
 if(NEED_RULES.peanut.test(x)||NEED_RULES.dairy.test(x)||NEED_RULES.egg.test(x)||NEED_RULES.glutenIng.test(x)||NEED_RULES.soy.test(x))bad.add('allergy');
 if(NEED_RULES.meat.test(x)||NEED_RULES.fish.test(x))bad.add('vegetarian');
 if(NEED_RULES.meat.test(x)||NEED_RULES.fish.test(x)||NEED_RULES.dairy.test(x)||NEED_RULES.egg.test(x))bad.add('vegan');
 if(NEED_RULES.pork.test(x)||NEED_RULES.fish.test(x))bad.add('kosher');
 if(/patty|flatbread|tortilla|bun|granola|carrot|peppers|cucumber|pickles|onion|lettuce|greens/.test(x))bad.add('soft');
 if(NEED_RULES.highPot.test(x))bad.add('lowpot');
 if(NEED_RULES.pregnancyRisk.test(x))bad.add('pregnancy');
 if(NEED_RULES.pork.test(x))bad.add('nopork');
 if(NEED_RULES.spicy.test(x))bad.add('nospicy');
 g.bad=[...bad];
});
export {ITEMS,FILTERS,MORE_FILTERS,FILTER_ICONS,WHO,LKEYS,LANGS,REGIONS,EQUIV,PX,ING,ING_GAPS,RECIPES,MENUS};
 