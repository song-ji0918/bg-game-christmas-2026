'use strict';
const holidayLanguage = (() => {
  const supported = {'zh-CN':'简体中文',en:'English',ko:'한국어','zh-Hant':'繁體中文'};
  const strings = new Map(`
。|.|.|。
首档条件：|First-tier eligibility:|1단계 조건:|首檔條件：
，且有效流水达到|and eligible wagering of|및 유효 베팅|，且有效流水達到
领取方式：|How to claim:|수령 방법:|領取方式：
符合活动条件后，请联系 BG.GAME 官方客服。|Contact official BG.GAME support once you meet the event requirements.|이벤트 조건을 충족한 후 BG.GAME 공식 고객센터에 문의하세요.|符合活動條件後，請聯絡 BG.GAME 官方客服。
两项均达标后，联系官方客服领取。|Meet both requirements, then contact official support to claim.|두 조건을 모두 충족한 후 공식 고객센터에 문의하여 받으세요.|兩項均達標後，聯絡官方客服領取。
有效流水|Eligible wagering|유효 베팅|有效流水
达标后请联系官方客服领取。|Contact official support to claim once you qualify.|조건을 충족하면 공식 고객센터에 문의하여 받으세요.|達標後請聯絡官方客服領取。
达标后怎么领取奖励？|How do I claim rewards once I qualify?|조건을 충족하면 보상을 어떻게 받나요?|達標後怎麼領取獎勵？
每日抽奖券和里程碑奖励达标后，均需联系 BG.GAME 官方客服领取。本页不办理领奖。|Contact official BG.GAME support to claim daily draw tickets or milestone rewards once you qualify. Rewards cannot be claimed on this page.|조건을 충족한 일일 추첨권과 마일스톤 보상은 BG.GAME 공식 고객센터에 문의하여 받으세요. 이 페이지에서는 보상을 받을 수 없습니다.|每日抽獎券和里程碑獎勵達標後，均需聯絡 BG.GAME 官方客服領取。本頁不辦理領獎。
活动期间累计充值和相应的有效流水均达标后，请联系 BG.GAME 官方客服领取对应奖励。每档仅可领取一次。|Once both the total deposit and eligible wagering requirements are met, contact official BG.GAME support to claim the corresponding reward. Each tier can be claimed only once.|누적 충전액과 해당 유효 베팅 요건을 모두 충족하면 BG.GAME 공식 고객센터에 문의하여 해당 보상을 받으세요. 각 단계의 보상은 한 번만 받을 수 있습니다.|活動期間累計充值和相應的有效流水均達標後，請聯絡 BG.GAME 官方客服領取對應獎勵。每檔僅可領取一次。
每日抽奖券：满足单笔充值及 2 倍有效流水要求后，请联系 BG.GAME 官方客服领取。核定后的抽奖券发至 BG.GAME 每日抽奖，转盘奖品沿用每日抽奖规则。|Daily draw tickets: Once a single deposit and the 2× eligible wagering requirement are met, contact official BG.GAME support to claim your tickets. Approved tickets go to the BG.GAME Daily Draw, under its existing prize rules.|일일 추첨권: 단일 충전과 2배 유효 베팅 조건을 충족한 후 BG.GAME 공식 고객센터에 문의하여 받으세요. 확인된 추첨권은 BG.GAME 일일 추첨에 지급되며, 경품은 기존 일일 추첨 규칙을 따릅니다.|每日抽獎券：滿足單筆充值及 2 倍有效流水要求後，請聯絡 BG.GAME 官方客服領取。核定後的抽獎券發至 BG.GAME 每日抽獎，轉盤獎品沿用每日抽獎規則。
倍有效流水均达标后，请联系 BG.GAME 官方客服领取对应档位奖励，每档只能领一次。|times that tier’s threshold in eligible wagers. Then contact official BG.GAME support to claim that tier’s reward. Each tier can be claimed only once.|배에 해당하는 유효 베팅 조건을 모두 충족하면 BG.GAME 공식 고객센터에 문의하여 해당 단계의 보상을 받으세요. 각 단계의 보상은 한 번만 받을 수 있습니다.|倍有效流水均達標後，請聯絡 BG.GAME 官方客服領取對應檔位獎勵，每檔只能領一次。
当日单笔到账充值满 US$20，并完成该笔充值金额 2 倍的有效流水。|Make a single credited deposit of at least US$20 that day and complete eligible wagering equal to twice that deposit.|당일 한 건의 충전액이 US$20 이상 입금되고 해당 충전액의 2배에 해당하는 유효 베팅을 완료해야 합니다.|當日單筆入帳充值滿 US$20，並完成該筆充值金額 2 倍的有效流水。
每日可获抽奖券（张）|Daily draw tickets available|일일 획득 가능 추첨권(장)|每日可獲抽獎券（張）
里程碑奖励合计|Total milestone rewards|마일스톤 보상 합계|里程碑獎勵合計
首档奖励|First-tier reward|1단계 보상|首檔獎勵
累计充值门槛|Total deposit requirement|누적 충전 기준|累計充值門檻
有效流水要求|Eligible wagering requirement|유효 베팅 기준|有效流水要求
BG.GAME 圣诞节充值冲刺活动视觉预览|BG.GAME Christmas Deposit Sprint preview|BG.GAME 크리스마스 충전 스프린트 미리보기|BG.GAME 聖誕節充值衝刺活動視覺預覽
BG.GAME · 圣诞节充值冲刺|BG.GAME · Christmas Deposit Sprint|BG.GAME · 크리스마스 충전 스프린트|BG.GAME · 聖誕節充值衝刺
BG.GAME 回到顶部|BG.GAME: back to top|BG.GAME: 맨 위로|BG.GAME 回到頂端
登录|Log in|로그인|登入
注册|Sign up|가입|註冊
蓝色雪夜中的 BG.GAME 小鳄鱼、圣诞帽和礼盒|BG.GAME mascot, Santa hat and gifts on a snowy night|눈 내리는 밤의 BG.GAME 마스코트, 산타 모자와 선물|藍色雪夜中的 BG.GAME 小鱷魚、聖誕帽和禮盒
圣诞背景音乐|Christmas background music|크리스마스 배경 음악|聖誕背景音樂
开启圣诞音乐|Play Christmas music|크리스마스 음악 재생|播放聖誕音樂
关闭圣诞音乐|Pause Christmas music|크리스마스 음악 일시 정지|暫停聖誕音樂
音乐|Music|음악|音樂
配乐：此次预览使用的圣诞背景音乐。|Music credits for this Christmas preview.|미리보기에 사용된 크리스마스 배경 음악 정보입니다.|配樂：此次預覽使用的聖誕背景音樂。
圣诞节|Christmas|크리스마스|聖誕節
充值冲刺|Deposit Sprint|충전 스프린트|充值衝刺
高达|Up to|최대|最高
解锁奖励|Unlock Rewards|보상 잠금 해제|解鎖獎勵
运作机制|How It Works|참여 방법|活動方式
规则|Rules|규칙|規則
我的奖励|My Rewards|내 보상|我的獎勵
活动尚未开始|Event not yet started|이벤트 시작 전|活動尚未開始
待体验免费旋转|Free spin not yet available|무료 스핀 대기 중|免費旋轉尚未開放
已领取里程碑奖励|Milestone rewards claimed|받은 마일스톤 보상|已領取的里程碑獎勵
今日礼物|Today's Gift|오늘의 선물|今日禮物
单笔充值达到每日目标，即可领取免费旋转。|Meet your daily target in a single deposit to claim a free spin.|한 번의 충전으로 일일 목표를 달성하면 무료 스핀을 받을 수 있습니다.|單筆充值達到每日目標，即可領取免費旋轉。
免费旋转|Free Spin|무료 스핀|免費旋轉
每日抽奖|Daily Prize Draw|일일 추첨|每日抽獎
当日任意一笔充值达标即可，多笔不可合并。|Only one qualifying deposit is needed per day. Deposits cannot be combined.|당일 충전 한 건이 목표를 충족해야 합니다. 여러 건은 합산되지 않습니다.|當日任一筆充值達標即可，多筆不可合併。
每日 00:00 UTC 刷新，剩余|Resets daily at 00:00 UTC. Time left:|매일 00:00 UTC 초기화 · 남은 시간:|每日 00:00 UTC 重設，剩餘
日历|Calendar|달력|行事曆
充值|Deposit|충전|充值
● 已收集|● Claimed|● 받음|● 已領取
– 错过|– Missed|– 놓침|– 錯過
◆ 今日|◆ Today|◆ 오늘|◆ 今日
跨越 6 个里程碑赢取奖励|Reach 6 Milestones to Earn Rewards|마일스톤 6단계를 달성하고 보상 받기|達成 6 個里程碑，贏取獎勵
累计充值并完成有效流水，最高领取|Build up deposits and meet eligible wagering requirements to earn up to|누적 충전액과 유효 베팅 요건을 충족하면 최대 다음 금액을 받을 수 있습니다:|累計充值並達成有效投注額，最高可領取
六档奖励|Six reward tiers|6단계 보상|六個獎勵級別
模拟充值进度|Demo deposit progress|충전 데모 진행률|模擬充值進度
累计充值|Total Deposits|누적 충전액|累計充值
活动内充值计入累计里程碑；单笔充值也可解锁每日礼物。|Event deposits count toward milestones. A single qualifying deposit can also unlock the daily gift.|이벤트 기간 충전액은 마일스톤에 누적됩니다. 한 번의 충전으로 일일 선물도 받을 수 있습니다.|活動期間的充值計入里程碑；單筆達標亦可解鎖每日禮物。
每天获得礼物|Collect Daily Gifts|매일 선물 받기|每日領取禮物
当日任意一笔充值达到个人目标，即可领取一次免费旋转。|Meet your personal target in one deposit that day to claim one free spin.|당일 한 번의 충전으로 개인 목표를 달성하면 무료 스핀 1회를 받을 수 있습니다.|當日任一筆充值達到個人目標，即可領取一次免費旋轉。
完成|Complete|총|完成
× 流水，领取奖励|× wagering to claim rewards|배 베팅을 완료하고 보상 받기| 倍投注額，領取獎勵
达到累计充值档位，并完成该档充值额|Meet the deposit threshold and wager|누적 충전 기준을 충족하고 해당 기준 금액의|達到累計充值門檻，並完成該級充值額
倍的有效流水，即可解锁对应奖励。|times that threshold in eligible wagers to unlock the reward.|배에 해당하는 유효 베팅을 완료하면 보상을 받을 수 있습니다.|倍的有效投注額，即可解鎖對應獎勵。
常见问题|FAQ|자주 묻는 질문|常見問題
我的每日目标是什么，可以领取什么？|What is my daily target, and what can I claim?|일일 목표와 받을 수 있는 보상은 무엇인가요?|我的每日目標是什麼，可以領取什麼？
正式活动的每日目标按账户显示。本页使用|Your account shows your daily target in the live event. This preview uses|실제 이벤트의 일일 목표는 계정에서 확인할 수 있습니다. 이 미리보기에서는|正式活動的每日目標會顯示在帳戶中。本頁使用
的模拟目标；当天任意一笔达标即可领取一次免费旋转。|as the demo target. One qualifying deposit that day earns one free spin.|를 데모 목표로 사용합니다. 당일 한 번의 충전으로 목표를 달성하면 무료 스핀을 1회 받을 수 있습니다.|作為模擬目標；當天任一筆達標即可領取一次免費旋轉。
每日礼物可以更换吗？|Can I change the daily gift?|일일 선물을 바꿀 수 있나요?|每日禮物可以更換嗎？
BG.GAME 本活动仅有免费旋转，不需要另选礼物。多笔充值不合并计算，错过当天不补发。|The only gift in this BG.GAME event is a free spin. Deposits cannot be combined, and missed gifts are not reissued.|이 BG.GAME 이벤트의 선물은 무료 스핀뿐입니다. 충전은 합산되지 않으며 놓친 선물은 다시 지급되지 않습니다.|BG.GAME 本活動僅提供免費旋轉，無須另選禮物。多筆充值不合併，錯過當天不補發。
免费旋转多久有效？|How long do free spins last?|무료 스핀의 유효기간은 얼마인가요?|免費旋轉的有效期限是多久？
自发放起|Free spins are valid for|무료 스핀은 지급일로부터|自發放起
天内有效，超过期限未使用的免费旋转不补发。|days from issuance. Expired spins are not reissued.|일간 유효하며, 만료된 스핀은 다시 지급되지 않습니다.|天內有效，逾期未使用的免費旋轉不補發。
里程碑的流水要求怎么计算？|How are milestone wagering requirements calculated?|마일스톤 베팅 요건은 어떻게 계산하나요?|里程碑的投注額要求如何計算？
例如第一档需累计充值|For example, Tier 1 requires total deposits of|예를 들어 1단계의 누적 충전 요건은|例如第一級需累計充值
，再完成|and eligible wagering of|이며, 유효 베팅 요건은|，再完成
有效流水，方可领取|to claim|입니다. 두 요건을 충족하면|有效投注額，才可領取
。活动期间首次充值后，符合条件的流水同步计入六档。|. Eligible wagers made after your first event deposit count toward all six tiers.|의 보상을 받습니다. 첫 이벤트 충전 이후의 유효 베팅은 6단계 모두에 반영됩니다.|。活動期間首次充值後，符合資格的投注額會同步計入六級。
活动期间的所有充值都计入里程碑吗？|Do all event deposits count toward milestones?|이벤트 기간의 모든 충전이 마일스톤에 포함되나요?|活動期間的所有充值都計入里程碑嗎？
活动期间的充值均计入里程碑总额，不限笔数或单笔金额。每日礼物另按当天单笔充值判断。|: All event deposits count toward milestones, with no limits on deposit count or individual amounts. Daily gifts are based on one deposit made that day.|: 이벤트 중 모든 충전이 마일스톤에 반영되며 횟수와 건별 금액에 제한이 없습니다. 일일 선물은 당일 충전 한 건을 기준으로 합니다.|活動期間的充值皆計入里程碑總額，不限筆數或單筆金額。每日禮物則按當天單筆充值判定。
BG.GAME · 玩有所乐，玩有所得。|BG.GAME · Play for Fun, Play for Value.|BG.GAME · 즐겁게 플레이하고 가치를 얻으세요.|BG.GAME · 玩有所樂，玩有所得。
参与前请查看活动规则和资格要求。请理性娱乐。|Review the rules and eligibility requirements before taking part. Play responsibly.|참여 전 이벤트 규칙과 자격 요건을 확인하세요. 책임감 있게 플레이하세요.|參與前請查看活動規則與資格要求。請理性娛樂。
页脚导航|Footer navigation|하단 탐색|頁尾導覽
BG.GAME 圣诞活动|BG.GAME Christmas Event|BG.GAME 크리스마스 이벤트|BG.GAME 聖誕活動
里程碑奖励|Milestone Rewards|마일스톤 보상|里程碑獎勵
活动规则|Event Rules|이벤트 규칙|活動規則
关闭|Close|닫기|關閉
活动时间|Event Dates|이벤트 기간|活動時間
活动概览|Event Overview|이벤트 개요|活動概覽
每日礼物和里程碑奖励分别计算，两项都满足就可以分别领取。|Daily gifts and milestone rewards are tracked separately. You can claim both if you meet both sets of requirements.|일일 선물과 마일스톤 보상은 별도로 집계됩니다. 두 요건을 모두 충족하면 각각 받을 수 있습니다.|每日禮物與里程碑獎勵分開計算，符合兩項條件即可分別領取。
每日礼物：免费旋转|Daily Gift: Free Spin|일일 선물: 무료 스핀|每日禮物：免費旋轉
当日任意一笔充值达到个人目标，即可领取一次免费旋转，多笔充值不可合并。每日 00:00 UTC 刷新，错过当天不补发。免费旋转自发放起|One deposit meeting your personal target that day earns one free spin. Deposits cannot be combined. Gifts reset at 00:00 UTC daily and are not reissued. Free spins are valid for|당일 충전 한 건으로 개인 목표를 달성하면 무료 스핀 1회를 받을 수 있습니다. 충전은 합산되지 않습니다. 매일 00:00 UTC에 초기화되며 놓친 선물은 재지급되지 않습니다. 무료 스핀은 지급일로부터|當日一筆充值達到個人目標，即可領取一次免費旋轉，多筆充值不可合併。每日 00:00 UTC 重設，錯過當天不補發。免費旋轉自發放起
天内有效。|days from issuance.|일간 유효합니다.|天內有效。
活动期内的充值计入累计充值额。活动内首次充值后的有效流水计入全部六档；每一档须同时达到充值与流水门槛，每档只可领取一次。|Deposits made during the event count toward your total. Eligible wagers after your first event deposit count toward all six tiers. Each tier requires both thresholds and can be claimed only once.|이벤트 기간의 충전액은 누적 충전액에 포함됩니다. 첫 이벤트 충전 이후의 유효 베팅은 6단계 모두에 반영됩니다. 각 단계의 충전 및 베팅 요건을 모두 충족해야 하며, 보상은 단계당 한 번만 받을 수 있습니다.|活動期間的充值計入累計金額。首次活動充值後的有效投注額會計入全部六級；每級須同時達到充值及投注門檻，且只能領取一次。
档位|Tier|단계|級別
奖励|Reward|보상|獎勵
有效流水（|Eligible wagering (|유효 베팅 (|有效投注額（
奖励合计|Total Rewards|총 보상|獎勵合計
参照活动口径，充值截止后可继续补足有效流水，截止时间为|After deposits close, you can still meet the wagering requirement until|충전 기간 종료 후에도 다음 시각까지 유효 베팅 요건을 충족할 수 있습니다:|充值截止後仍可補足有效投注額，截止時間為
本页是私有演示|Private Preview|비공개 미리보기|本頁為私人預覽
本页展示的充值、流水和奖励进度仅为演示，和官网账户不互通。充值、注册等入口会跳转 BG.GAME 官网。|Deposit, wagering and reward progress on this page are simulations and are not linked to your account. Deposit and sign-up links take you to the official BG.GAME site.|이 페이지의 충전, 베팅 및 보상 진행률은 데모이며 공식 사이트 계정과 연동되지 않습니다. 충전과 가입 링크는 BG.GAME 공식 사이트로 이동합니다.|本頁的充值、投注額與獎勵進度僅供演示，不會與官網帳戶連動。充值、註冊等入口會前往 BG.GAME 官網。
查看常见问题|View FAQ|자주 묻는 질문 보기|查看常見問題
快速解锁奖励|Quick access to rewards|보상 바로가기|快速解鎖獎勵
背景音乐 · BG.GAME|Background Music · BG.GAME|배경 음악 · BG.GAME|背景音樂 · BG.GAME
背景音乐|Background Music|배경 음악|背景音樂
此次私密预览使用你提供的 MP3 音频。文件未注明曲名或演奏者。|This private preview uses the MP3 you supplied. The file does not identify the track or performer.|이 비공개 미리보기에는 제공하신 MP3를 사용했습니다. 파일에는 곡명이나 연주자 정보가 없습니다.|此次私人預覽使用你提供的 MP3 音訊，檔案未註明曲名或演奏者。
返回圣诞活动|Back to the Christmas event|크리스마스 이벤트로 돌아가기|返回聖誕活動
活动已结束|Event ended|이벤트 종료|活動已結束
尚未开始 / 共 {0} 天|Not started / {0} days total|시작 전 / 총 {0}일|尚未開始 / 共 {0} 天
第 {0} 天 / 共 {1} 天|Day {0} of {1}|{0}일차 / 총 {1}일|第 {0} 天 / 共 {1} 天
· 还剩 {0} 天|· {0} days left|· {0}일 남음|· 尚餘 {0} 天
六档充值门槛均已达成。|All six deposit thresholds reached.|6개 충전 기준을 모두 충족했습니다.|已達到全部六級充值門檻。
再充值 {0} 即可解锁 {1}。|Deposit {0} more to unlock {1}.|{0} 추가 충전 시 {1} 보상을 받을 수 있습니다.|再充值 {0} 即可解鎖 {1}。
再充值 {0} 可达充值门槛，档位奖励 {1}。|Deposit {0} more to meet the deposit threshold for the {1} reward.|{0} 더 충전하면 {1} 보상의 충전 기준을 충족합니다.|再充值 {0} 可達充值門檻，該級獎勵為 {1}。
{0} 档还需 {1} 有效流水。|The {0} tier requires {1} more in eligible wagers.|{0} 단계에 유효 베팅 {1}이 더 필요합니다.|{0} 級還需 {1} 有效投注額。
{0} 档已达标，可以模拟领取。|The {0} tier is ready to claim in the demo.|{0} 단계를 달성해 데모에서 보상을 받을 수 있습니다.|{0} 級已達標，可以模擬領取。
六档均已模拟领取，共 {0}。|All six tiers claimed in the demo for {0} total.|데모에서 6단계 보상 총 {0}을 받았습니다.|六級均已模擬領取，合計 {0}。
模拟领取 {0}。|Claimed {0} in the demo.|데모에서 {0}을 받았습니다.|已模擬領取 {0}。
已模拟领取|Claimed (demo)|수령 완료 (데모)|已模擬領取
可模拟领取|Ready (demo)|수령 가능 (데모)|可模擬領取
流水待达标|Wagering pending|베팅 요건 미충족|投注額待達標
待解锁|Locked|잠김|待解鎖
已体验免费旋转|Free spin used|무료 스핀 사용 완료|已體驗免費旋轉
可体验免费旋转|Free spin available|무료 스핀 사용 가능|可體驗免費旋轉
待领取的免费旋转|Free spin unclaimed|무료 스핀 미수령|待領取的免費旋轉
今日已模拟领取|Claimed today (demo)|오늘 수령 완료 (데모)|今日已模擬領取
领取礼物|Claim Gift|선물 받기|領取禮物
今日礼物已标记为领取。|Today's gift was marked as claimed.|오늘의 선물이 수령 완료로 표시되었습니다.|今日禮物已標記為領取。
已清空演示进度。|Demo progress cleared.|데모 진행률을 초기화했습니다.|已清除演示進度。
音乐暂未开启，可以再试一次。|Music could not start. Please try again.|음악을 재생하지 못했습니다. 다시 시도해 주세요.|暫時無法播放音樂，請再試一次。
{0} – {1}（UTC）|{0} – {1} (UTC)|{0} ~ {1} (UTC)|{0} 至 {1}（UTC）
{0} — {1}|{0} – {1}|{0} ~ {1}|{0} 至 {1}
{0} 00:00 至 {1} 23:59（UTC），共 {2} 天。|{0} at 00:00 to {1} at 23:59 (UTC), {2} days in total.|{0} 00:00부터 {1} 23:59까지 (UTC), 총 {2}일.|{0} 00:00 至 {1} 23:59（UTC），共 {2} 天。
{0} 23:59（UTC）|{0} at 23:59 (UTC)|{0} 23:59 (UTC)|{0} 23:59（UTC）
个人目标登录后查看|Log in to see your personal target|로그인 후 개인 목표 확인|登入後查看個人目標
当天任意一笔充值达到个人目标，即可领取免费旋转。|Meet your personal target with one deposit that day to get a free spin.|당일 충전 한 건으로 개인 목표를 달성하면 무료 스핀을 받을 수 있습니다.|當天任一筆充值達到個人目標，即可領取免費旋轉。
累计充值和有效流水同时达标后，可领取对应档位奖励。|Meet both the total deposit and eligible wagering thresholds to unlock the tier reward.|누적 충전액과 유효 베팅 요건을 모두 충족하면 해당 단계 보상을 받을 수 있습니다.|累計充值與有效投注額同時達標後，即可領取對應級別的獎勵。
活动期间所有充值计入里程碑；每日礼物只看单笔是否达标。|All event deposits count toward milestones. Daily gifts require a separate single-deposit check.|모든 이벤트 기간 충전액은 마일스톤에 반영됩니다. 일일 선물은 충전 한 건을 기준으로 합니다.|活動期間所有充值皆計入里程碑；每日禮物則以單筆充值是否達標為準。
每位用户的每日目标和礼物可能不同。正式活动以登录后显示为准，本预览不会读取你的账户。|Daily targets and gifts can vary by player. Check your account in the live event. This preview does not access your account.|일일 목표와 선물은 사용자마다 다를 수 있습니다. 실제 이벤트에서 로그인 후 확인하세요. 이 미리보기는 계정 정보를 조회하지 않습니다.|每位使用者的每日目標與禮物可能不同。正式活動以登入後顯示為準；本預覽不讀取帳戶資料。
BG.GAME 本活动仅提供免费旋转，不设礼物类型选择。多笔充值不合并计算。|This BG.GAME event offers free spins only. There is no gift selection, and multiple deposits cannot be combined for the daily target.|이 BG.GAME 이벤트의 선물은 무료 스핀뿐입니다. 선물 종류를 선택할 수 없으며, 일일 목표에 여러 충전 건을 합산할 수 없습니다.|BG.GAME 本活動僅提供免費旋轉，不設禮物類型選擇，多筆充值不合併計算。
本活动充值结束后，仍可补足有效流水，截止时间为|The deadline to meet this event's wagering requirement after deposits close is|이벤트 충전 기간이 끝난 뒤에도 다음 시각까지 유효 베팅 요건을 충족할 수 있습니다:|本活動充值結束後仍可補足有效投注額，截止時間為
本页不读取官网账户，不会产生实际充值、投注或发奖。示例每日目标为|This page does not access your account or process real deposits, wagers or rewards. The demo daily target is|이 페이지는 공식 계정에 접근하지 않으며 실제 충전, 베팅 또는 보상 지급이 발생하지 않습니다. 데모 일일 목표는|本頁不讀取官網帳戶，亦不會實際充值、投注或發獎。範例每日目標為
，不是正式门槛。|, not the live requirement.|이며 실제 목표가 아닙니다.|，並非正式門檻。
US$ 为活动金额的展示单位，不代表可提现余额。|US$ is the display currency for event amounts, not a withdrawable balance.|US$는 이벤트 금액의 표시 단위이며, 출금 가능한 잔액을 의미하지 않습니다.|US$ 為活動金額的顯示單位，不代表可提領餘額。
演示模式|Demo mode|데모 모드|演示模式
记录演示操作|Add demo activity|데모 활동 기록|記錄演示操作
退出演示|Exit demo|데모 종료|離開演示
打开本地演示|Open local demo|로컬 데모 열기|開啟本機演示
模拟领取免费旋转|Claim a demo free spin|데모 무료 스핀 받기|模擬領取免費旋轉
有效演示礼物：{0} 份|Active demo gifts: {0}|유효한 데모 선물: {0}개|有效演示禮物：{0} 份
今日已达标，可模拟领取。|Daily target reached. Ready to claim in the demo.|일일 목표 달성. 데모에서 받을 수 있습니다.|今日已達標，可模擬領取。
今日礼物已模拟领取。|Today's gift was claimed in the demo.|오늘의 선물을 데모에서 받았습니다.|今日禮物已模擬領取。
今日需要一笔达标的模拟充值。|One qualifying demo deposit is still needed today.|오늘 목표를 충족하는 데모 충전 한 건이 필요합니다.|今日仍需要一筆達標的模擬充值。
每日礼物活动已结束。|The daily gift period has ended.|일일 선물 기간이 종료되었습니다.|每日禮物活動已結束。
仅使用虚拟记录。可以分别录入单笔充值和已结算流水，或只推进演示日期。|Use sample data only. Add individual deposits or settled wagers, or simply move the demo date forward.|가상 기록만 사용합니다. 충전 한 건이나 정산된 유효 베팅을 기록하거나 날짜만 앞으로 이동할 수 있습니다.|僅使用虛擬紀錄。可分別輸入單筆充值與已結算投注額，也可只往後調整演示日期。
演示日期（UTC）|Demo date (UTC)|데모 날짜 (UTC)|演示日期（UTC）
操作|Action|작업|操作
记录单笔模拟充值|Add one demo deposit|데모 충전 한 건 기록|記錄單筆模擬充值
记录模拟有效流水|Add demo eligible wagers|데모 유효 베팅 기록|記錄模擬有效投注額
仅推进日期|Advance the date only|날짜만 이동|僅往後調整日期
模拟金额（US$）|Demo amount (US$)|데모 금액 (US$)|模擬金額（US$）
应用到演示|Apply to demo|데모에 적용|套用至演示
该日期不在活动充值期内。|This date is outside the event's deposit period.|이 날짜는 이벤트 충전 기간에 포함되지 않습니다.|該日期不在活動充值期間。
先记录活动期内的首笔模拟充值，再记录有效流水。|Record a first demo deposit in the deposit period before adding wagering.|유효 베팅을 기록하려면 먼저 이벤트 기간의 첫 데모 충전을 기록하세요.|請先記錄活動期間的首筆模擬充值，再記錄有效投注額。
已更新演示进度。|Demo progress updated.|데모 진행률을 업데이트했습니다.|已更新演示進度。
{0}（UTC）|{0} (UTC)|{0} (UTC)|{0}（UTC）
BG.GAME 圣诞节充值冲刺活动介绍与规则|BG.GAME Christmas Deposit Sprint: overview and rules|BG.GAME 크리스마스 충전 스프린트 안내 및 규칙|BG.GAME 聖誕節充值衝刺活動介紹與規則
活动奖励|Event Rewards|이벤트 보상|活動獎勵
每日礼物|Daily Gift|일일 선물|每日禮物
里程碑奖励上限|Maximum milestone rewards|최대 마일스톤 보상|里程碑獎勵上限
◆ 今日（UTC）|◆ Today (UTC)|◆ 오늘 (UTC)|◆ 今日（UTC）
每日目标和礼物以 BG.GAME 官网活动说明为准。此页不显示个人账户数据。|Check the event details on the official BG.GAME website for daily targets and gifts. This page does not show personal account data.|일일 목표와 선물은 BG.GAME 공식 사이트의 이벤트 안내를 확인하세요. 이 페이지에는 개인 계정 정보가 표시되지 않습니다.|每日目標與禮物以 BG.GAME 官網活動說明為準。本頁不顯示個人帳戶資料。
关于本页|About this page|이 페이지 안내|關於本頁
本页仅展示活动内容和规则，不办理充值、投注或领奖。请通过 BG.GAME 官网参与。|This page only provides event information and rules. It does not process deposits, bets or reward claims. Visit the official BG.GAME site to participate.|이 페이지는 이벤트 안내와 규칙만 제공합니다. 충전, 베팅, 보상 수령은 여기에서 처리되지 않습니다. 참여하려면 BG.GAME 공식 사이트를 이용하세요.|本頁僅展示活動內容及規則，不辦理充值、投注或領獎。請前往 BG.GAME 官網參與。
此页配乐为圣诞主题背景音乐。|This page features Christmas-themed background music.|이 페이지에는 크리스마스 테마의 배경 음악이 사용됩니다.|本頁配樂為聖誕主題背景音樂。
我的每日目标是什么，我会得到什么礼物？|What is my daily target, and what gift will I receive?|제 일일 목표는 무엇이고 어떤 선물을 받나요?|我的每日目標是什麼，我會得到什麼禮物？
每日目标和礼物奖励因玩家而异。请以 BG.GAME 官网公布的个人每日目标和礼物详情为准。|Daily targets and gifts vary by player. Refer to the official BG.GAME site for your personal daily target and gift details.|일일 목표와 선물은 사용자마다 다릅니다. 개인별 일일 목표와 선물 상세 정보는 BG.GAME 공식 사이트의 안내를 확인하세요.|每日目標與禮物獎勵因玩家而異。請以 BG.GAME 官網公布的個人每日目標與禮物詳情為準。
我可以更换礼物类型吗？|Can I change the gift type?|선물 유형을 변경할 수 있나요?|我可以更換禮物類型嗎？
不可以。本活动仅提供免费旋转。|No. This event offers free spins only.|아니요. 이 이벤트에서는 무료 스핀만 제공됩니다.|不可以。本活動僅提供免費旋轉。
免费旋转的有效期有多长？|How long are free spins valid?|무료 스핀의 유효기간은 얼마인가요?|免費旋轉的有效期有多長？
免费旋转自发放之时起|Free spins are valid for|무료 스핀은 지급 시점부터|免費旋轉自發放之時起
天内有效。未使用的免费旋转将过期且不会补发，请及时使用。|days from issuance. Unused free spins expire and are not reissued, so use them before they expire.|일간 유효합니다. 사용하지 않은 무료 스핀은 만료되며 재지급되지 않으므로 기한 내에 사용해 주세요.|天內有效。未使用的免費旋轉將過期且不會補發，請及時使用。
里程碑流水要求是什么意思？|What does the milestone wagering requirement mean?|마일스톤 베팅 요건은 무엇인가요?|里程碑投注額要求是什麼意思？
要领取里程碑奖励，您需要完成相当于该里程碑充值金额|To claim a milestone reward, you must complete real-money wagers totaling|마일스톤 보상을 받으려면 해당 마일스톤의 충전 기준액의|要領取里程碑獎勵，您需要完成相當於該里程碑充值金額
x 的真实货币投注。例如，里程碑 1 需要总充值|× the milestone's deposit threshold. For example, Milestone 1 requires total deposits of|배에 해당하는 실제 현금 베팅을 완료해야 합니다. 예를 들어 마일스톤 1의 누적 충전 기준액은|x 的真實貨幣投注。例如，里程碑 1 需要累計充值
，因此您需要投注|and wagering of|이며, 베팅 요건은|，因此您需要投注
才能领取。在您活动期间首次充值后，您的投注将同时计入全部六个里程碑。|to claim the reward. After your first deposit during the event, your wagers count toward all six milestones at once.|입니다. 이벤트 기간의 첫 충전 이후 베팅은 마일스톤 6단계 모두에 동시에 반영됩니다.|才能領取。您在活動期間首次充值後，投注將同時計入全部六個里程碑。
是的。活动期间（|Yes. All deposits made during the event (|네. 이벤트 기간(|是的。活動期間（
）的所有充值都计入您的总额，无论充值次数或每笔金额多少。|) count toward your total, regardless of the number or size of deposits.|)에 이루어진 모든 충전은 횟수와 건별 금액에 관계없이 누적 충전액에 반영됩니다.|）的所有充值都計入您的總額，無論充值次數或每筆金額多少。
充值、游玩并领取，最高可达|Deposit, play, and claim up to|충전하고 플레이하면 받을 수 있는 최대 보상:|充值、遊玩並領取，最高可達
充值示例|Deposit example|충전 예시|充值範例
示例|Example|예시|範例
再充值|Deposit|추가 충전:|再充值
即可解锁|more to unlock|으로 잠금 해제:|即可解鎖
活动期间的每笔充值均计入里程碑，也可用于达成每日充值目标。|Each event deposit counts toward milestones and can also qualify for the daily target.|이벤트 기간의 모든 충전은 마일스톤에 반영되며, 일일 목표 충전으로도 인정될 수 있습니다.|活動期間的每筆充值均計入里程碑，也可用於達成每日充值目標。
当日任意一笔充值达到每日目标，即可领取免费旋转。|Make one deposit that meets your daily target to claim free spins.|당일 한 번의 충전으로 일일 목표를 달성하면 무료 스핀을 받을 수 있습니다.|當日任一筆充值達到每日目標，即可領取免費旋轉。
达到充值里程碑后，完成相当于该里程碑充值金额|Reach a deposit milestone and complete eligible wagers totaling|충전 마일스톤을 달성하고 해당 기준 금액의|達到充值里程碑後，完成相當於該里程碑充值金額
倍的有效流水，即可解锁并领取奖励。|times its deposit threshold to unlock and claim the reward.|배에 해당하는 유효 베팅을 완료하면 보상을 받을 수 있습니다.|倍的有效投注額，即可解鎖並領取獎勵。
每日目标和礼物奖励因玩家而异。|Daily targets and gifts vary by player.|일일 목표와 선물 보상은 플레이어마다 다릅니다.|每日目標與禮物獎勵因玩家而異。
请登录|Log in|로그인|請登入
并访问活动页面查看您的个人每日目标和礼物详情。| and visit the event page to see your personal daily target and gift details.| 후 이벤트 페이지에서 개인별 일일 목표와 선물 상세 정보를 확인하세요.|並前往活動頁面查看您的個人每日目標與禮物詳情。
活动期间|Event Period|이벤트 기간|活動期間
圣诞节充值冲刺包含两项同时进行的独立奖励。只要满足要求，您就可以同时获得两项。|The Christmas Deposit Sprint has two separate rewards running at the same time. You can earn both if you meet both sets of requirements.|크리스마스 충전 스프린트는 두 종류의 보상이 동시에 진행됩니다. 두 보상의 요건을 모두 충족하면 각각 받을 수 있습니다.|聖誕節充值衝刺包含兩項同時進行的獨立獎勵。只要符合要求，您就可以同時獲得兩項。
每日礼物 – 免费旋转|Daily Gift – Free Spins|일일 선물 – 무료 스핀|每日禮物 – 免費旋轉
进行一笔达到您每日目标的充值即可解锁当日礼物。不必是当日的首次充值，但多笔充值不可合并计算。|Make a single deposit that meets your daily target to unlock that day's gift. It does not have to be your first deposit of the day, but multiple deposits cannot be combined.|일일 목표를 충족하는 충전 한 건으로 당일 선물을 받을 수 있습니다. 당일 첫 충전일 필요는 없지만 여러 건은 합산되지 않습니다.|進行一筆達到您每日目標的充值即可解鎖當日禮物。不必是當日的首次充值，但多筆充值不可合併計算。
每日目标和礼物奖励因玩家而异。您的个人目标和奖励以 BG.GAME 官网活动页面为准，并在整个活动期间保持不变。|Daily targets and gifts vary by player. Refer to the event page on the official BG.GAME site for your goal and gift, which stay the same throughout the event.|일일 목표와 선물은 플레이어마다 다릅니다. 개인 목표와 선물은 BG.GAME 공식 이벤트 페이지에서 확인할 수 있으며, 이벤트 기간에는 변경되지 않습니다.|每日目標與禮物獎勵因玩家而異。您的個人目標與獎勵以 BG.GAME 官網活動頁面為準，並在整個活動期間保持不變。
每日礼物每天可领取一次，并在 00:00 UTC 重置。错过日期的礼物将不会补发。|The daily gift can be claimed once per day and resets at 00:00 UTC. Missed gifts are not reissued.|일일 선물은 하루 한 번 받을 수 있으며 00:00 UTC에 초기화됩니다. 놓친 선물은 다시 지급되지 않습니다.|每日禮物每天可領取一次，並於 00:00 UTC 重設。錯過日期的禮物不會補發。
在活动期间达到以下充值总额，并完成相应的有效流水，即可解锁奖励。每个里程碑达标后自动解锁，且仅可领取一次。|Meet the total deposit threshold and the corresponding eligible wagering requirement to unlock a reward. Each milestone unlocks automatically when both conditions are met and can be claimed once.|아래의 누적 충전 기준과 해당 유효 베팅 요건을 충족하면 보상이 해제됩니다. 각 마일스톤은 두 조건을 모두 달성하면 자동으로 해제되며, 보상은 한 번만 받을 수 있습니다.|在活動期間達到以下充值總額，並完成相應的有效投注額，即可解鎖獎勵。每個里程碑達標後自動解鎖，且僅可領取一次。
里程碑|Milestone|마일스톤|里程碑
充值总额|Total Deposits|누적 충전액|充值總額
投注领取（|Wager to Claim (|수령 요건 (|投注領取（
x）|×)|배)|x）
活动期间的所有充值均计入总额，无论充值次数或每笔金额多少。|All event deposits count toward your total, regardless of the number or size of deposits.|이벤트 기간의 모든 충전은 횟수와 건별 금액에 관계없이 누적 금액에 반영됩니다.|活動期間的所有充值皆計入總額，無論充值次數或每筆金額多少。
活动期间首次充值后，符合条件的真实货币投注同时计入全部六个里程碑。|Eligible real-money wagers placed after your first event deposit count toward all six milestones at the same time.|이벤트 기간의 첫 충전 이후에 이루어진 유효 현금 베팅은 마일스톤 6단계 모두에 동시에 반영됩니다.|活動期間首次充值後，符合資格的真實貨幣投注會同時計入全部六個里程碑。
请在 00:00 UTC+0 之前达成每日目标，礼物将以免费旋转形式发放。|Meet your daily target before 00:00 UTC+0 to receive your gift as free spins.|00:00 UTC+0 전에 일일 목표를 달성하면 무료 스핀으로 선물이 지급됩니다.|請在 00:00 UTC+0 之前達成每日目標，禮物將以免費旋轉形式發放。
此处为公开展示，不读取个人领奖记录。|This public page does not read your personal reward history.|이 공개 페이지는 개인 보상 수령 내역을 조회하지 않습니다.|此處為公開展示，不讀取個人領獎紀錄。
社交媒体|Social Media|소셜 미디어|社群媒體
Discord 首页|Discord homepage|Discord 홈페이지|Discord 首頁
YouTube 首页|YouTube homepage|YouTube 홈페이지|YouTube 首頁
如何领取|How to Claim|받는 방법|如何領取
每日礼物：当天有一笔充值达到个人目标后，可前往 BG.GAME 官网查看并领取免费旋转。免费旋转自发放起|Daily gift: Once one deposit meets your personal target that day, visit the official BG.GAME site to view and claim your free spins. They are valid for|일일 선물: 당일 충전 한 건으로 개인 목표를 달성한 후 BG.GAME 공식 사이트에서 무료 스핀을 확인하고 받을 수 있습니다. 무료 스핀은 지급 시점부터|每日禮物：當天有一筆充值達到個人目標後，可前往 BG.GAME 官網查看並領取免費旋轉。免費旋轉自發放起
天内有效；适用游戏和使用条件以领取时的说明为准。|days from issuance. Check the rules displayed at claim time for eligible games and use conditions.|일 동안 유효합니다. 이용 가능 게임과 이용 조건은 수령 시 안내를 확인하세요.|天內有效；適用遊戲及使用條件以領取時的說明為準。
里程碑奖励：累计充值和该档|Milestone rewards: Reach the deposit threshold and complete|마일스톤 보상: 누적 충전 기준을 달성하고 해당 기준 금액의|里程碑獎勵：累計充值和該級
倍有效流水均达标后，可前往 BG.GAME 官网领取对应档位奖励，每档只能领一次。|times that threshold in eligible wagers to claim the reward on the official BG.GAME site. Each tier can be claimed once.|배에 해당하는 유효 베팅을 완료한 후 BG.GAME 공식 사이트에서 보상을 받을 수 있습니다. 단계당 한 번만 수령할 수 있습니다.|倍有效投注額均達標後，可前往 BG.GAME 官網領取該級獎勵，每級僅可領取一次。
补足流水：充值活动结束后不再计入新充值，但仍可补足已有充值档位的有效流水，截止至|Wagering extension: New deposits do not count after the deposit period ends. Eligible wagering for reached deposit tiers may continue until|베팅 완료 기간: 충전 기간이 끝나면 신규 충전은 반영되지 않습니다. 충전 기준을 이미 달성한 단계의 유효 베팅은 다음 시각까지 완료할 수 있습니다:|補足投注額：充值活動結束後不再計入新充值，但仍可補足已達充值門檻的有效投注額，截止至
条款与条件|Terms and Conditions|이벤트 약관|條款與條件
充值和奖励门槛以 US$ 显示。非美元币种的充值按 BG.GAME 官网的折算规则计入；US$ 金额不代表可提现余额。|Deposit thresholds and rewards are displayed in US$. Deposits in other currencies are counted under the conversion rules on the official BG.GAME site. Displayed amounts are not a withdrawable balance.|충전 기준 및 보상은 US$로 표시됩니다. 다른 통화의 충전은 BG.GAME 공식 사이트의 환산 규칙을 따릅니다. 표시 금액은 출금 가능한 잔액이 아닙니다.|充值門檻與獎勵以 US$ 顯示。非美元幣別充值依 BG.GAME 官網的折算規則計入；US$ 金額不代表可提領餘額。
只有活动期间实际到账的充值计入里程碑累计金额，不限笔数。未到账或已撤销的充值不计入。|Only deposits credited during the event count toward the milestone total, with no limit on the number of deposits. Pending or reversed deposits do not count.|이벤트 기간에 실제 입금된 충전만 마일스톤에 합산되며 충전 횟수는 제한되지 않습니다. 대기 중이거나 취소된 충전은 제외됩니다.|僅於活動期間實際入帳的充值計入里程碑累計金額，不限筆數。未入帳或已撤銷的充值不計入。
每日礼物只看一笔达标充值，不合并多笔。每天限领一次，00:00 UTC 重置；错过当天不补发。|Only one qualifying deposit counts toward the daily gift; multiple deposits cannot be combined. It can be claimed once per day, resets at 00:00 UTC and is not reissued if missed.|일일 선물은 기준을 충족하는 충전 한 건만 인정되며 여러 건은 합산되지 않습니다. 하루 한 번 수령 가능하며 00:00 UTC에 초기화됩니다. 놓친 선물은 재지급되지 않습니다.|每日禮物只看一筆達標充值，不合併多筆。每天限領一次，於 00:00 UTC 重設；錯過當天不補發。
首次活动充值前的投注不计入流水。首笔充值后，已结算且符合资格的真实资金投注同时计入六个里程碑，包括尚未达到充值门槛的档位。|Wagers before your first event deposit do not count. After that deposit, eligible settled real-money wagers count toward all six milestones at once, including tiers whose deposit thresholds you have not yet reached.|이벤트의 첫 충전 이전에 한 베팅은 인정되지 않습니다. 첫 충전 이후 정산된 유효 실자금 베팅은 충전 기준에 아직 도달하지 못한 단계를 포함해 마일스톤 6단계 모두에 반영됩니다.|首次活動充值前的投注不計入投注額。首筆充值後，已結算且符合資格的真實資金投注會同時計入六個里程碑，包括尚未達到充值門檻的級別。
赠金、免费旋转或免费试玩产生的投注不计入真实资金流水。已取消或未结算的投注不计入有效流水。|Wagers made with bonus funds, free spins or free play do not count as real-money wagering. Canceled and unsettled wagers do not count.|보너스 자금, 무료 스핀 또는 무료 플레이로 한 베팅은 실자금 베팅으로 인정되지 않습니다. 취소되었거나 미정산된 베팅도 제외됩니다.|贈金、免費旋轉或免費試玩產生的投注不計入真實資金投注額。已取消或未結算的投注不計入有效投注額。
已计入的有效流水不会因领取某一档奖励而清零。补流水截止后，不再累计活动流水。|Claiming a tier does not reset eligible wagers already counted. Event wagering progress stops accumulating at the wagering deadline.|한 단계의 보상을 수령해도 이미 반영된 유효 베팅은 초기화되지 않습니다. 베팅 기한이 지나면 이벤트 실적이 더 이상 누적되지 않습니다.|已計入的有效投注額不會因領取某級獎勵而歸零。補足投注額截止後，不再累計活動投注額。
奖励领取及使用条件以 BG.GAME 官网的正式活动说明为准。本页不显示账户余额或领取记录。|For reward claims and use conditions, refer to the official BG.GAME event details. This page does not show account balances or reward claim history.|보상 수령 및 이용 조건은 BG.GAME 공식 이벤트 안내를 따릅니다. 이 페이지는 계정 잔액이나 수령 내역을 표시하지 않습니다.|獎勵領取及使用條件以 BG.GAME 官網的正式活動說明為準。本頁不顯示帳戶餘額或領取紀錄。
每日 00:00 UTC+0 重置，达标即送免费旋转。|Resets at 00:00 UTC+0. Meet the target to get free spins.|00:00 UTC+0 초기화. 목표를 달성하면 무료 스핀을 받습니다.|每日 00:00 UTC+0 重設，達標即送免費旋轉。
当天任意一笔充值达到个人目标，即可领取|Meet your personal target with one deposit that day to get a |당일 충전 한 건으로 개인 목표를 달성하면 |當天任一筆充值達到個人目標，即可領取
张 / 日|tickets / day|장 / 일|張 / 日
每日抽奖券上限|Daily Ticket Limit|일일 추첨권 한도|每日抽獎券上限
单笔充值达档并完成 2× 有效流水，每天最多可获 4 张抽奖券。|Meet a single-deposit tier and its 2× eligible wagering requirement to earn up to 4 draw tickets per day.|한 번의 충전으로 기준 금액을 충족하고 해당 충전액의 2배 유효 베팅을 완료하면 하루 최대 4장의 추첨권을 받을 수 있습니다.|單筆充值達檔並完成 2× 有效流水，每天最多可獲 4 張抽獎券。
2–4 张抽奖券|2–4 Draw Tickets|추첨권 2–4장|2–4 張抽獎券
1 张券可转 1 次|1 ticket = 1 spin|추첨권 1장 = 스핀 1회|1 張券可轉 1 次
按当天最高单笔到账充值计算|Based on the day's largest credited deposit|당일 입금 완료된 충전 중 가장 큰 한 건 기준|按當天最高單筆入帳充值計算
1 张|1 ticket|1장|1 張
2 张|2 tickets|2장|2 張
3 张|3 tickets|3장|3 張
每日 00:00 UTC 重置，券自发放起 7 天有效。|Resets at 00:00 UTC. Tickets expire 7 days after issuance.|매일 00:00 UTC에 초기화되며 추첨권은 발급 후 7일간 유효합니다.|每日 00:00 UTC 重設，券自發放起 7 天有效。
活动期间到账充值计入里程碑；每日抽奖券另按单笔到账充值及其对应有效流水核定。|Event deposits count toward milestones. Daily ticket eligibility is checked separately using one credited deposit and its associated eligible wagering.|이벤트 기간에 입금된 충전은 마일스톤에 반영됩니다. 일일 추첨권은 입금된 충전 한 건과 그에 해당하는 유효 베팅을 별도로 확인합니다.|活動期間入帳充值計入里程碑；每日抽獎券另按單筆入帳充值及其對應有效流水核定。
每天获得抽奖券|Earn Tickets Daily|매일 추첨권 받기|每天獲得抽獎券
完成该笔充值金额 2 倍的有效流水后，按充值档位可获 2、3 或 4 张券。每张券可在每日抽奖转盘转 1 次。|Complete eligible wagering equal to twice the deposit amount to earn 2, 3 or 4 tickets based on the deposit tier. Each ticket is valid for one daily wheel spin.|해당 충전액의 2배에 해당하는 유효 베팅을 완료하면 충전 단계에 따라 추첨권 2장, 3장 또는 4장을 받습니다. 추첨권 한 장으로 일일 룰렛을 한 번 돌릴 수 있습니다.|完成該筆充值金額 2 倍的有效流水後，按充值檔位可獲 2、3 或 4 張券。每張券可在每日抽獎轉盤轉 1 次。
获得每日抽奖券需要满足哪些条件？|How do I earn daily draw tickets?|일일 추첨권을 받으려면 어떤 조건을 충족해야 하나요?|獲得每日抽獎券需要滿足哪些條件？
按当天最高单笔到账充值计算。完成该笔充值金额 2 倍的有效流水后，达到 US$20 得 2 张，达到 US$50 得 3 张，达到 US$100 得 4 张。每天最多 4 张。|The day’s largest credited deposit determines your tier. Once you complete eligible wagering equal to twice that deposit, US$20 earns 2 tickets, US$50 earns 3, and US$100 earns 4. The daily maximum is 4 tickets.|당일 입금된 충전 중 가장 큰 한 건을 기준으로 합니다. 해당 충전액의 2배에 해당하는 유효 베팅을 완료하면 US$20 이상은 2장, US$50 이상은 3장, US$100 이상은 4장을 받습니다. 하루 최대 4장입니다.|按當天最高單筆入帳充值計算。完成該筆充值金額 2 倍的有效流水後，達到 US$20 得 2 張，達到 US$50 得 3 張，達到 US$100 得 4 張。每天最多 4 張。
多笔充值可以合并计算吗？|Can multiple deposits be combined?|여러 충전을 합산할 수 있나요?|多筆充值可以合併計算嗎？
不合并。当天如果有一笔充值达到更高档，且完成对应的 2 倍有效流水，只补发差额，不重复发整档。|No. If another deposit that day reaches a higher tier and meets its 2× eligible wagering requirement, only the ticket difference is issued.|합산하지 않습니다. 당일 다른 충전이 더 높은 단계에 도달하고 해당 충전액의 2배 유효 베팅을 충족하면 추첨권 차이만 지급됩니다.|不合併。當天如果有一筆充值達到更高檔，且完成對應的 2 倍有效流水，只補發差額，不重複發整檔。
抽奖券怎么用？有效期多久？|How do I use tickets, and when do they expire?|추첨권은 어떻게 사용하며 언제 만료되나요?|抽獎券怎麼用？有效期限多久？
1 张券可在 BG.GAME 每日抽奖转盘转 1 次。券自发放起|Each ticket is good for one spin on the BG.GAME Daily Prize Draw wheel. Tickets are valid for|추첨권 1장으로 BG.GAME 일일 추첨 휠을 한 번 돌릴 수 있습니다. 발급 시점부터|1 張券可在 BG.GAME 每日抽獎轉盤轉 1 次。券自發放起
天内有效，过期不补。活动结束后，未过期的券仍可使用。|days after issuance. Expired tickets are not replaced. Unexpired tickets can still be used after the event ends.|일간 유효하며 만료된 추첨권은 다시 지급되지 않습니다. 이벤트가 끝나도 유효기간이 남은 추첨권은 사용할 수 있습니다.|天內有效，逾期不補。活動結束後，未逾期的券仍可使用。
每日礼物 – 抽奖券|Daily Gift – Draw Tickets|일일 선물 – 추첨권|每日禮物 – 抽獎券
按当天最高单笔到账充值计算。完成该笔实际充值金额 2 倍的有效流水后，达到 US$20／US$50／US$100 分别可获 2／3／4 张抽奖券。低于 US$20 不发券。|Use the day’s largest credited deposit. After eligible wagering reaches twice the actual deposit amount, the US$20 / US$50 / US$100 tiers earn 2 / 3 / 4 tickets respectively. Deposits below US$20 do not qualify.|당일 입금된 충전 중 가장 큰 한 건을 기준으로 합니다. 실제 충전액의 2배에 해당하는 유효 베팅을 완료하면 US$20 / US$50 / US$100 기준에서 각각 2장 / 3장 / 4장의 추첨권을 받습니다. US$20 미만은 지급되지 않습니다.|按當天最高單筆入帳充值計算。完成該筆實際充值金額 2 倍的有效流水後，達到 US$20／US$50／US$100 分別可獲 2／3／4 張抽獎券。低於 US$20 不發券。
不要求是当天首笔，不合并多笔。充值和有效流水均满足更高档条件时只补差额，每位用户每天最多 4 张。|It need not be the first deposit of the day. Deposits cannot be combined. If both requirements are met for a higher tier, only the difference is issued, up to 4 tickets per user per day.|당일 첫 충전일 필요는 없으며 여러 충전을 합산할 수 없습니다. 높은 단계의 충전 및 유효 베팅 기준을 모두 충족하면 차이만 지급되며 사용자당 하루 최대 4장입니다.|不要求是當天首筆，不合併多筆。充值和有效流水均滿足更高檔條件時只補差額，每位用戶每天最多 4 張。
每日 00:00 UTC 重置。只计活动期间实际到账的外部充值；站内划转、赠金、未到账或已撤销的充值不计。|The day resets at 00:00 UTC. Only external deposits credited during the event qualify. Internal transfers, bonus funds, pending and reversed deposits do not count.|매일 00:00 UTC에 초기화됩니다. 이벤트 기간에 입금 완료된 외부 충전만 인정됩니다. 내부 이체, 보너스, 미입금 및 취소된 충전은 제외됩니다.|每日 00:00 UTC 重設。僅計活動期間實際入帳的外部充值；站內劃轉、贈金、未入帳或已撤銷的充值不計。
每张券可转 1 次。券自发放起|Each ticket gives one spin and is valid for|추첨권 1장당 한 번 돌릴 수 있으며 발급 시점부터|每張券可轉 1 次。券自發放起
天内有效，过期不补；活动结束后，未过期的券仍可使用。|days from issuance. Expired tickets are not replaced, and unexpired tickets can be used after the event ends.|일간 유효합니다. 만료된 추첨권은 다시 지급되지 않으며 이벤트 종료 후에도 유효기간이 남은 추첨권은 사용할 수 있습니다.|天內有效，逾期不補；活動結束後，未逾期的券仍可使用。
每日抽奖券：按活动规则核定后发至 BG.GAME 每日抽奖。具体发放时间以官网公告为准；转盘奖品沿用每日抽奖规则。|Daily tickets are credited to the BG.GAME Daily Prize Draw after eligibility is verified. See the official site for issuance timing. The usual Daily Prize Draw prize rules apply.|일일 추첨권은 자격을 확인한 후 BG.GAME 일일 추첨에 지급됩니다. 지급 시점은 공식 사이트 공지를 확인하세요. 경품은 기존 일일 추첨 규칙을 따릅니다.|每日抽獎券：按活動規則核定後發至 BG.GAME 每日抽獎。具體發放時間以官網公告為準；轉盤獎品沿用每日抽獎規則。
每日抽奖券和里程碑独立计算。同一笔符合条件的充值可同时用于两项奖励。|Daily tickets and milestones are calculated independently. The same qualifying deposit can count toward both.|일일 추첨권과 마일스톤은 별도로 계산됩니다. 조건을 충족하는 충전 한 건은 두 보상에 모두 반영될 수 있습니다.|每日抽獎券和里程碑獨立計算。同一筆符合條件的充值可同時用於兩項獎勵。
赠金、免费奖励或免费试玩产生的投注不计入真实资金流水。已取消或未结算的投注不计入有效流水。|Wagers made with bonus funds, free rewards or free play do not count as real-money wagering. Canceled and unsettled bets are excluded.|보너스 자금, 무료 보상 및 무료 플레이를 이용한 베팅은 실자금 베팅으로 인정되지 않습니다. 취소되었거나 미정산된 베팅은 제외됩니다.|贈金、免費獎勵或免費試玩產生的投注不計入真實資金投注額。已取消或未結算的投注不計入有效投注額。
当日任意一笔充值达到|Make one deposit of at least|당일 한 번에|當日任一筆充值達到
即可参与。| to participate.| 이상 충전하면 참여할 수 있습니다.|即可參與。
每日 00:00 UTC 重置。|Resets daily at 00:00 UTC.|매일 00:00 UTC에 초기화됩니다.|每日 00:00 UTC 重設。
已收集抽奖券|Draw Tickets Collected|모은 추첨권|已收集抽獎券
每次抽奖价值 US$0.50|US$0.50 value per draw|추첨 1회 가치 US$0.50|每次抽獎價值 US$0.50
语言：{0}|Language: {0}|언어: {0}|語言：{0}
选择语言|Choose language|언어 선택|選擇語言
`.trim().split('\n').map(line => {
    const [key,en,ko,zhHant] = line.split('|');
    return [key,{en,ko,'zh-Hant':zhHant}];
  }));
  const excluded = '[data-event-dates],[data-event-short],[data-event-full],[data-wager-deadline],[data-day-summary],[data-days-remaining],#language';
  const staticText = [], staticAttributes = [];
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, key = node.data.trim();
    if (!strings.has(key) || node.parentElement.closest(excluded)) continue;
    staticText.push({node,key,prefix:node.data.match(/^\s*/)[0],suffix:node.data.match(/\s*$/)[0]});
  }
  for (const el of document.querySelectorAll('[aria-label],[title],meta[name="description"]')) {
    if (el.id==='langToggle' || (el.id==='sound' && !el.hasAttribute('title'))) continue;
    for (const attr of ['aria-label','title','content']) {
      const key=el.getAttribute(attr);
      if (strings.has(key) && !(el.id==='sound' && attr==='aria-label')) staticAttributes.push({el,attr,key});
    }
  }
  const isValid = lang => Object.hasOwn(supported,lang);
  let current='zh-CN';
  try {const saved=localStorage.getItem('bg-noel-language'); if(isValid(saved))current=saved;} catch {}
  const t = (key,...values) => (strings.get(key)?.[current] ?? key).replace(/\{(\d+)\}/g,(_,i)=>values[i]??'');
  function date(timestamp,year=false) {
    const d = new Date(timestamp);
    if(current==='zh-CN'||current==='zh-Hant')return (year?d.getUTCFullYear()+' 年 ':'')+(d.getUTCMonth()+1)+' 月 '+d.getUTCDate()+' 日';
    return new Intl.DateTimeFormat(current,{timeZone:'UTC',month:current==='en'?'short':'long',day:'numeric',...(year?{year:'numeric'}:{})}).format(d);
  }
  function apply() {
    document.documentElement.lang=current;
    const needsSpaces=current==='en'||current==='ko';
    for (const {node,key,prefix,suffix} of staticText) {
      const before=node.previousSibling, after=node.nextSibling;
      const startsSentence=/^[.。:,，]/.test(t(key));
      const padLeft=needsSpaces && before?.nodeType===1 && before.hasAttribute('data-spin-valid') && current==='en'
        || needsSpaces && before?.nodeType===1 && (before.hasAttribute('data-first-mark')||before.hasAttribute('data-first-flow')||(before.hasAttribute('data-daily-min')&&current==='en')||(before.hasAttribute('data-multiplier')&&current==='en'&&!t(key).startsWith('×')));
      const padRight=needsSpaces && after?.nodeType===1 && ['total-prize','daily-min','spin-valid','first-mark','first-flow','first-prize','multiplier','wager-deadline'].some(k=>after.hasAttribute('data-'+k));
      node.data=(prefix||((padLeft&&!startsSentence)?' ':''))+t(key)+(suffix||(padRight?' ':''));
    }
    for (const {el,attr,key} of staticAttributes)el.setAttribute(attr,t(key));
  }
  function set(lang) {
    if(!isValid(lang))return;
    current=lang;
    try{localStorage.setItem('bg-noel-language',lang)}catch{}
    apply();
  }
  apply();
  return {supported,t,date,set,get current(){return current}};
})();
