(function(root){const COLORS=['#ff876f','#75c8ed','#f7d36f','#88d7a9','#bb9ce9','#f39cbf'];
const events=[["新しい街で人生を始めよう","start",0],["近所の犬の散歩を手伝った","income",8],["学校の映画祭で友達ができた","happy",2],["自転車のタイヤがパンクした","cost",-6],["手作りのアクセサリーが売れた","income",15],["合唱コンクールで大成功","happy",3],["部活の合宿に参加した","cost",-18],["自由研究がコンテストで入賞","income",25],["初めて一人で電車の旅をした","happy",2],["新しいパソコンを購入した","cost",-20],["地域のお祭りで屋台を手伝った","income",15],["将来の仕事を選ぶ","job",0],["初めての給料日","pay",0],["通勤用の靴を買い替えた","cost",-8],["仕事のアイデアが採用された","income",35],["市民スポーツ大会に出場！","sport",0],["最初の人生の分かれ道","fork",0],["同僚の仕事を助けて報奨金","income",30],["資格試験の受験料を払った","cost",-12],["資格を取得して担当が増えた","raise",0],["旅先の古道具店で宝物発見","treasure",0],["夜の天体観測会に参加した","happy",3],["友人の結婚祝いを贈った","cost",-15],["今月の給料日","pay",0],["結婚・暮らしの選択","family",0],["料理レシピが雑誌に掲載された","income",35],["冷蔵庫が故障して買い替えた","cost",-38],["地域の運動会で大活躍","sport",0],["写真展で作品が売れた","income",45],["旅行先で荷物を追加購入した","cost",-22],["住まいを購入するチャンス","house",0],["空き部屋を貸して収入を得た","income",46],["将来に備える保険に入る？","insurance",0],["地域の花壇づくりに参加した","happy",3],["仕事の給料を受け取る","pay",0],["動画の編集依頼を引き受けた","income",48],["車検と消耗品の費用がかかった","cost",-45],["別の仕事に挑戦するチャンス","transfer",0],["昔の友達と偶然再会した","happy",4],["小さな会社に投資する？","invest",0],["温泉旅館に家族を招待した","cost",-36],["家族に新しい命が誕生？","child",0],["山頂から美しい朝日を見た","happy",5],["思わぬ事故で修理が必要に","cost",-48],["新商品の企画がヒットした","income",90],["今月もお疲れさま！給料日","pay",0],["起業コンテストに挑戦した","chance",0],["ペットの健康診断を受けた","cost",-18],["特別な記念品を手に入れた","treasure",0],["町のマラソン大会に挑戦！","sport",0],["海外旅行のチケットを購入","cost",-52],["保有資産の価格が上がった","growth",0],["古い楽器が高値で売れた","income",55],["島の夕日を家族と楽しんだ","happy",4],["第二の人生の分かれ道","fork",0],["待ちに待った給料日","pay",0],["仕事仲間と作ったアプリが人気に","income",95],["台風で自宅の屋根が壊れた","cost",-90],["子どもたちに工作を教えた","happy",3],["長年の経験が評価された","raise",0],["貸した機材の使用料を受け取った","income",42],["大切な友人に旅行をプレゼント","cost",-44],["新技術の事業に出資する？","invest",0],["旅行先の市場で珍しい品を発見","treasure",0],["地域の観光案内を作って表彰","income",50],["家族が増えるチャンス","child",0],["給料日、貯金を増やそう","pay",0],["発明のアイデアを応募した","chance",0],["古いアルバムを整理した","happy",3],["新しい働き方を選ぶチャンス","transfer",0],["家の外壁を塗り直した","cost",-70],["チャリティー競技会に参加","sport",0],["趣味の木工家具が注文された","income",65],["持っている資産を見直した","growth",0],["親戚の集まりを主催した","cost",-35],["最後の仕事も順調、給料日","pay",0],["書いた旅行記が出版された","income",90],["船旅のオークションで掘り出し物","treasure",0],["健康のため運動器具を購入","cost",-22],["貯めたポイントを商品券に交換","income",20],["地域のビジネス講座で発表した","chance",0],["長年の夢だった絵画を完成した","happy",5],["大切な道具を修理した","cost",-43],["資産の運用が実を結んだ","growth",0],["古民家の活用を手伝って謝礼","income",70],["記念の家族写真を撮影した","cost",-18],["最後の給料を受け取る","pay",0],["長年の勤務に感謝の報奨金","income",120],["仲間と卒業旅行の思い出を語った","happy",5],["故郷の大会で腕試し！","sport",0],["思い出の品を整理して収入","income",30],["大切な人たちと食卓を囲んだ","happy",6],["長年集めた記念品を譲ってもらった","treasure",0],["のんびり暮らす準備をした","cost",-40],["新しい季節を迎えた","happy",5],["人生の旅を完走！","finish",0]];
// Additional original events extend both branch sections and the main journey.
const extra={
16:[['駅前のカフェで新しい仲間に出会う','happy',2],['職場の研修旅行に参加','cost',-15],['小さな企画が採用された','income',28],['夜間講座で資格を取得','raise',0],['週末の野球大会へ','sport',0],['遊園地の年間パスを購入','cost',-18],['新しい仕事道具を購入','cost',-22],['街のフェスで臨時収入','income',32],['自分の得意分野を見つけた','happy',4]],
54:[['海辺のホテルで休暇','cost',-30],['地元の野球チームを応援','happy',3],['観光ガイドの依頼を受ける','income',45],['山の展望台で記念撮影','happy',4],['新しい事業の相談を受ける','chance',0],['家族と遊園地に出かけた','cost',-24],['海産物の販売を手伝う','income',38]],
27:[['観覧車から街を一望した','happy',3]],
36:[['商店街の抽選会で当選','income',36]],
43:[['登山用の装備を購入','cost',-28]],
48:[['自然公園でボランティア','happy',4]],
70:[['港のマルシェで作品を販売','income',48]],
76:[['海沿いの別荘で休暇','cost',-42]],
82:[['古い友人と海岸を散歩した','happy',5]],
89:[['町のスポーツ教室を開いた','income',55]]
};
const original=events.splice(0), remap=[];
original.forEach((e,i)=>{remap[i]=events.length;events.push(e,...(extra[i]||[]))});
const branches=[
 {id:'career',start:16,end:23,label:'挑戦の道',main:'安定の道',description:'仕事・資格・堅実な収入',altDescription:'事業の成功と失敗、大きな賞金を狙う',controls:[[115,-85],[80,40]],events:[['新会社の立ち上げ','chance',0],['新しい技術を学ぶ費用','cost',-40],['ビジネスコンテスト優勝','income',100],['夢のオーディションに挑戦','chance',0],['新しいスポンサーを獲得','income',85],['仕事の仲間と成功を祝う','happy',5]]},
 {id:'travel',start:54,end:63,label:'冒険の道',main:'街の道',description:'給料・昇進・資産形成',altDescription:'世界旅行、宝物、スポーツ大会を巡る',controls:[[115,-12],[110,60]],events:[['海外へ出発！航空券を購入','cost',-55],['現地の競技大会に参加','sport',0],['秘境の市場で珍しい宝物','treasure',0],['山岳ガイドの仕事を体験','income',62],['世界遺産の街で感動','happy',7],['船の旅で思わぬ出費','cost',-48],['旅の写真がコンテスト入賞','income',95],['知らない街で新しい挑戦','chance',0]]}
];
branches[0].events.push(['遊園地の企画を立ち上げた','chance',0],['イベント会場の設備費','cost',-45],['新商品の口コミが広がる','income',88],['スポーツ選手のスポンサーになる','cost',-40],['仕事の成果が評価された','raise',0],['アートフェスで作品が売れた','income',78],['新しい仲間と事業を始めた','chance',0],['地域の企業から契約金','income',92],['展望レストランで友人と祝う','happy',5]);
branches[1].events.push(['山のロッジで宿泊','cost',-32],['海岸の写真が雑誌に掲載','income',68],['海のアクティビティを楽しむ','happy',5],['船の整備に費用がかかった','cost',-45],['港のスポーツ大会で腕試し','sport',0],['海辺の古い工房で宝物発見','treasure',0],['旅先で出会った仲間と再会','happy',6]);
branches.forEach(b=>{b.start=remap[b.start];b.end=remap[b.end]});
// Replay variants: keep all tile types, junctions and mandatory stops unchanged.
const templates=[events,...branches.map(b=>b.events)].map(list=>list.map(e=>e.slice()));
const variableTypes=new Set(['income','cost','happy','chance','sport','treasure']);
const variantBank={
 school:{
 income:['文化祭の作品が売れた','読書感想文で賞を取った','近所の花屋を手伝った','プログラミング大会で入賞','フリーマーケットでお小遣い'],
 cost:['修学旅行のお土産を買った','新しい部活のユニフォーム','図鑑と文房具を購入','遠足でお弁当を忘れた','ゲームの大会に参加'],
 happy:['放課後に友達と遊んだ','学校の劇で拍手をもらった','初めて星座を見つけた','動物園で大好きな動物に会った','夏休みに秘密基地を作った']},
 work:{
 income:['商店街の動画が話題に','副業のイラストが売れた','職場の改善提案で表彰','週末のパン販売が好評','ネットショップで注文殺到','地元の大会で賞金獲得','自作の家具が売れた','写真素材の利用料が入った','地域イベントの司会を務めた','新商品の試作が採用された','カフェの手伝いで謝礼','会社の社内賞を受賞'],
 cost:['新しいスーツを仕立てた','引っ越しの費用がかかった','スマホを落として修理','仕事の研修に参加した','ライブのチケットを購入','自転車を買い替えた','友人の新築祝いを贈った','料理教室に通い始めた','洗濯機の修理代を払った','家電の保証が切れていた','旅先で財布をなくした','人気レストランで食事した'],
 happy:['休日に海辺でピクニック','友人と小さなバンドを結成','街のイルミネーションを見た','初めて陶芸に挑戦した','公園で保護犬と触れ合った','野外映画祭を楽しんだ','夜景のきれいな展望台へ','地元の花火大会を満喫','休日にパンを焼いた','新しい趣味の仲間ができた'],
 chance:['地域の新サービスを提案','自作アプリを発表した','新ブランドの企画に挑戦','世界の料理コンテストに挑戦'],
 sport:['テニスの市民大会に参加','フットサル大会に出場','スケート大会に挑戦','バスケットボール大会へ'],
 treasure:['古書店で希少な本を発見','蚤の市で素敵な時計を発見','小さな工房で限定品を発見']},
 mature:{
 income:['手作りジャムが人気商品に','長年の研究が地域で表彰','趣味の教室で講師を務めた','農園の収穫物を販売した','旅行の記事を執筆した','地域の工芸品を海外に販売','空き時間の相談業が好評','楽器の演奏依頼を受けた','古いカメラが高値で売れた','親しい人から仕事の紹介','庭の手入れの依頼を受けた','写真集の注文が増えた'],
 cost:['庭のウッドデッキを修理','給湯器の交換が必要に','家族旅行の宿を予約した','大切な楽器をメンテナンス','台風で庭の柵が壊れた','友人と温泉旅行に出発','車のバッテリーを交換した','記念日に花束を購入','地域のお祭りに寄付した','古い家具を修復した','新しい趣味の道具を購入','旅先でコートを買った'],
 happy:['家族で手作りの夕食を楽しむ','久しぶりに同窓会に出席','庭で初めて花が咲いた','紅葉のトンネルを散歩','海辺で日の出を眺めた','地域の音楽会で感動した','昔の友人と手紙を交換','小さな畑で野菜を収穫','湖畔でゆったり過ごした','家族と夜空の流星群を見た','思い出の街を訪ねた','犬と一緒に山道を散歩'],
 chance:['地域の観光企画に応募','趣味の作品で展覧会に挑戦','手作り商品の販売に挑戦','古民家再生プロジェクトへ'],
 sport:['地域の卓球大会に参加','湖畔のサイクリング大会へ','ボウリング大会に出場','ウォーキング大会に挑戦'],
 treasure:['骨董市で珍しい陶器を発見','旅先の工房で限定品を発見','古道具店で思い出の品に出会う']},
 career:{
 income:['新サービスの利用者が急増','音楽フェスの企画が成功','広告コンテストで受賞','地域企業と大型契約','発明品の予約販売が好調','新しい教室の生徒が増えた','デザインの依頼が殺到'],
 cost:['試作品の製作費がかかった','事務所の設備を買い替え','展示会へ出展する費用','新店舗の看板を制作','広告の費用が予算超過','海外研修の費用を払った'],
 happy:['新しいチームで夢を語った','仲間とプロジェクト完成を祝う','初舞台で大きな拍手','仕事の合間に展望台へ'],
 chance:['新商品の発表会に挑戦','全国の起業大会へ応募','国際デザイン賞に挑戦','新しい店の開業に挑戦']},
 travel:{
 income:['旅先の写真が広告に採用','海辺の市場で作品を販売','山の案内ツアーを手伝った','旅の記録が雑誌に掲載','港のイベントで演奏した'],
 cost:['船のチケットを買い直した','雪山の装備をレンタル','島へのフェリーが欠航','旅先のホテルを延泊','登山靴を買い替えた'],
 happy:['森で野生のシカに出会った','イルカが跳ねる海を眺めた','見晴らしの良い岬を訪れた','満天の星の下でキャンプ','旅先の祭りで踊った','滝のそばで記念写真'],
 sport:['ビーチバレー大会に出場','山岳トレイル大会に参加','カヌーのレースに挑戦'],
 treasure:['港の骨董市で宝物を見つけた','山の工房で珍しい木彫りを発見','海辺の店で限定のガラス細工'],
 chance:['旅先のフォトコンテストに応募','島の料理大会に挑戦','世界の技術展へ参加']}
};
function groupFor(l,i){return l===1?'career':l===2?'travel':i<11?'school':i<64?'work':'mature'}
function snapshotBoard(){return [events,...branches.map(b=>b.events)].map(list=>list.map(e=>e.slice()))}
function validBoard(snapshot){return Array.isArray(snapshot)&&snapshot.length===templates.length&&templates.every((list,l)=>Array.isArray(snapshot[l])&&snapshot[l].length===list.length&&list.every((e,i)=>{let v=snapshot[l][i];return Array.isArray(v)&&typeof v[0]==='string'&&v[0].length>0&&v[0].length<=100&&v[1]===e[1]&&Number.isFinite(v[2])&&(variableTypes.has(e[1])? (e[1]==='income'?v[2]>0:e[1]==='cost'?v[2]<0:e[1]==='happy'?v[2]>0:v[2]===e[2]):v[0]===e[0]&&v[2]===e[2])}))}
function applyBoard(snapshot){const next=validBoard(snapshot)?snapshot:templates;[events,...branches.map(b=>b.events)].forEach((list,l)=>{list.splice(0,list.length,...next[l].map(e=>e.slice()))});return validBoard(snapshot)}
function randomizeBoard(rng=Math.random,previous=snapshotBoard()){
 const used=new Set(),prior=validBoard(previous)?previous:templates;
 const result=templates.map((list,l)=>list.map((e,i)=>{
  const [title,type,value]=e;if(!variableTypes.has(type))return e.slice();
  const group=groupFor(l,i),base=list.filter((a,j)=>a[1]===type&&groupFor(l,j)===group).map(a=>a[0]);
  const pool=[...new Set([...base,...(variantBank[group]?.[type]||[])])];
  const old=prior[l][i][0];let candidates=pool.filter(t=>t!==old&&!used.has(t));if(!candidates.length)candidates=pool.filter(t=>t!==old);if(!candidates.length)candidates=pool;
  const chosen=candidates[Math.floor(rng()*candidates.length)]||title;used.add(chosen);
  let amount=value;if(type==='income'||type==='cost'){let abs=Math.abs(value),step=abs<20?1:5;amount=Math.sign(value)*Math.max(step,Math.round(abs*(.85+rng()*.30)/step)*step)}else if(type==='happy')amount=Math.max(1,value+(rng()<.25?-1:rng()<.5?1:0));
  return [chosen,type,amount]
 }));
 applyBoard(result);return snapshotBoard()
}

const mandatory=events.map((e,i)=>['job','fork','family','child'].includes(e[1])?i:-1).filter(i=>i>=0);
function eventAt(p,i=p.pos){let b=branches.find(b=>i>b.start&&i<b.end&&p.branches?.[b.id]==='alt');return b?b.events[i-b.start-1]:events[i]}
function branchAt(p,i=p.pos){return branches.find(b=>i>b.start&&i<b.end&&p.branches?.[b.id]==='alt')?.id||null}
const jobs=[{"name":"プロ野球選手","salary":85,"happy":2,"category":"スポーツ"},{"name":"サッカー選手","salary":80,"happy":3,"category":"スポーツ"},{"name":"バスケットボール選手","salary":77,"happy":4,"category":"スポーツ"},{"name":"テニス選手","salary":72,"happy":5,"category":"スポーツ"},{"name":"レーシングドライバー","salary":88,"happy":1,"category":"スポーツ"},{"name":"水泳選手","salary":66,"happy":6,"category":"スポーツ"},{"name":"スポーツトレーナー","salary":62,"happy":7,"category":"スポーツ"},{"name":"俳優","salary":77,"happy":3,"category":"芸能・芸術"},{"name":"ミュージシャン","salary":68,"happy":6,"category":"芸能・芸術"},{"name":"イラストレーター","salary":60,"happy":8,"category":"芸能・芸術"},{"name":"ゲームクリエイター","salary":73,"happy":5,"category":"芸能・芸術"},{"name":"映像ディレクター","salary":75,"happy":4,"category":"芸能・芸術"},{"name":"写真家","salary":62,"happy":7,"category":"芸能・芸術"},{"name":"医師","salary":92,"happy":1,"category":"専門職"},{"name":"看護師","salary":67,"happy":6,"category":"専門職"},{"name":"獣医師","salary":78,"happy":3,"category":"専門職"},{"name":"建築家","salary":80,"happy":2,"category":"専門職"},{"name":"研究者","salary":71,"happy":5,"category":"専門職"},{"name":"弁護士","salary":88,"happy":1,"category":"専門職"},{"name":"エンジニア","salary":78,"happy":3,"category":"技術・ビジネス"},{"name":"起業家","salary":90,"happy":0,"category":"技術・ビジネス"},{"name":"会社員","salary":70,"happy":5,"category":"技術・ビジネス"},{"name":"宇宙開発技術者","salary":84,"happy":2,"category":"技術・ビジネス"},{"name":"パイロット","salary":85,"happy":2,"category":"技術・ビジネス"},{"name":"料理人","salary":62,"happy":7,"category":"暮らし・サービス"},{"name":"教師","salary":65,"happy":7,"category":"暮らし・サービス"},{"name":"旅行ガイド","salary":58,"happy":8,"category":"暮らし・サービス"},{"name":"農業経営者","salary":63,"happy":7,"category":"暮らし・サービス"},{"name":"消防士","salary":69,"happy":5,"category":"暮らし・サービス"},{"name":"パン職人","salary":60,"happy":8,"category":"暮らし・サービス"},{"name":"鉄道運転士","salary":72,"happy":5,"category":"暮らし・サービス"}];
const treasures=[['アンティークカメラ',70],['希少な鉄道模型',55],['一点ものの陶器',40],['古い星座図',48],['サイン入り野球ボール',95],['職人の腕時計',100],['手作りのギター',75],['記念メダル',45],['初版本の絵本',60],['銀細工のブローチ',52],['ヴィンテージ自転車',84],['限定版の版画',90],['手織りのじゅうたん',66],['木彫りのオブジェ',38],['昔の航海日誌',120],['小さな宝石箱',105]];
function jobOptions(){return jobs.map(j=>({label:j.name+' / 給料 '+money(j.salary)+' / 幸福 +'+j.happy,job:j}))}
const money=n=>Math.round(n).toLocaleString('ja-JP')+'万円';const HAPPINESS_VALUE=15;const score=p=>p.cash+p.assets+HAPPINESS_VALUE*p.happy;
function createPlayer(name,cpu,i){return {name,cpu,color:COLORS[i],pos:0,cash:100,assets:0,happy:0,job:'学生',salary:0,family:0,partner:false,children:0,houses:0,branches:{},done:false,category:'',rank:0,treasures:[],insurance:false}}
function move(p,n){const old=p.pos;let next=Math.min(events.length-1,old+n);let stop=mandatory.find(i=>old<i&&next>=i);if(stop!==undefined)next=stop;p.pos=next;let salary=0;for(let i=old+1;i<=next;i++)if(eventAt(p,i)[1]==='pay'){p.cash+=p.salary;salary+=p.salary}return salary}
function careerPool(n){let cats=['スポーツ','芸能・芸術','専門職','技術・ビジネス','暮らし・サービス'];return jobs.filter(j=>j.category===cats[Math.min(4,Math.floor((n-1)/2))])}
function careerJob(n1,n2){let pool=careerPool(n1);return pool[Math.floor((n2-1)*pool.length/10)]}
function resolve(p,rng=Math.random){let [title,type,v]=eventAt(p),detail='',choice=null,delta=0;switch(type){case 'start':break;case 'income':case 'cost':if(type==='cost'&&p.insurance&&v<=-40){v=Math.round(v*.5);detail='保険が適用されました。'}p.cash+=v;delta=v;detail+=type==='income'?'臨時収入を獲得！':'支払いが発生しました。';break;case 'happy':p.happy+=v;detail='幸福度が '+v+' 上がりました。';break;case 'pay':detail='給料 '+money(p.salary)+' を受け取りました。';break;case 'raise':p.salary+=15;p.rank=(p.rank||0)+1;detail=p.job+'としてランクアップ！ 今後の給料が15万円増えます。';break;case 'growth':v=Math.round(p.assets*.2);p.assets+=v;detail='資産が '+money(v)+' 増えました。';break;case 'job':choice={title:'職業ルーレット',text:'1回目は職業分野、2回目は職業を決定！',options:jobOptions(),career:true};break;
case 'transfer':choice={title:'転職のチャンス',text:'現在の仕事を続けるか、新たな職業にチャレンジできます。',options:[{label:'今の仕事を続ける（給料 +10万円）',keep:true},...jobOptions()],career:true};break;
case 'sport':{let sports=p.category==='スポーツ';v=rng()<(sports?.84:.45)?(sports?120:55):(-15);p.cash+=v;delta=v;p.happy+=2;detail=v>0?(sports?'得意競技で優勝！ 賞金を獲得。':'大会で好成績！ 賞金を獲得。'):'参加費を支払い、楽しい時間を過ごした。';break}
case 'treasure':{let [name,value]=treasures[Math.floor(rng()*treasures.length)];p.treasures??=[];p.treasures.push(name);p.assets+=value;detail='宝物カード「'+name+'」を獲得！ 資産 '+money(value);break}
case 'insurance':choice={title:'保険に加入しますか？',text:'保険料30万円。今後40万円以上の支払いが半額になります。',options:[{label:'保険に入る（−30万円）',cash:-30,insurance:true},{label:'今回は見送る',happy:1}]};if(p.insurance){choice=null;detail='すでに保険に加入しています。'}break;
case 'fork':{let b=branches.find(b=>b.start===p.pos);choice={title:'どちらの道へ進む？',text:'選んだ道によって異なるマスとイベントを体験します。',options:[{label:b.main+'｜'+b.description,branch:b.id,path:'main'},{label:b.label+'｜'+b.altDescription,branch:b.id,path:'alt'}],fork:true};break}
case 'child':{if(p.children>=4){detail='家族と幸せな時間を過ごしました。';p.happy+=3;break}if(p.partner&&rng()<.85){let n=rng()<.14?2:1;n=Math.min(n,4-(p.children||0));p.children=(p.children||0)+n;p.family=(p.partner?1:0)+p.children;p.happy+=n*8;p.cash-=n*20;delta=-n*20;detail=n===2?'双子が生まれた！ 車に2人乗りました。':'子どもが生まれた！ 車に1人乗りました。'}else if(!p.partner){choice={title:'新しい家族を迎える？',text:'子ども1人につき他のプレイヤー全員から各50万円のお祝いを受け取ります。',options:[{label:'子どもを迎える（−20万円 / 幸福 +8）',children:1,cash:-20,happy:8},{label:'今の暮らしを続ける',happy:2}]}}else{p.happy+=2;detail='家族との時間を楽しんだ。'}break}
case 'family':if(p.partner){p.happy+=3;detail='パートナーと幸せな時間を過ごしました。';break}choice={title:'結婚・これからの暮らし',text:'結婚すると、他のプレイヤー全員から各60万円の結婚祝いを受け取ります。',options:[{label:'結婚する（−40万円 / 幸福 +10）',cash:-40,happy:10,partner:true},{label:'自由な暮らし（幸福 +3）',happy:3}]};break;case 'house':choice={title:'家を購入する？',text:'家を建てると、他のプレイヤー全員から祝儀40万円を受け取ります。',options:[{label:'家を建てる（−120万円 / 資産 +160万円）',cash:-120,assets:160,happy:2,house:true},{label:'賃貸を続ける（幸福 +1）',happy:1}]};break;case 'invest':choice={title:'投資する？',text:'100万円を投資し、成功なら資産180万円、失敗なら40万円。',options:[{label:'投資する（−100万円）',cash:-100,investment:true},{label:'見送る',happy:1}]};break;case 'chance':v=rng()<.55?120:-70;p.cash+=v;delta=v;detail=v>0?'思いがけないチャンスをつかんだ！':'挑戦は失敗。次の機会に期待！';break;case 'finish':p.done=true;detail='人生の旅を完走しました！';break}return {title,type,detail,delta,choice}}
function choose(p,o,rng=Math.random){if(o.branch){p.branches??={};p.branches[o.branch]=o.path;return o.label+' に進みます。'}if(o.partner){p.partner=true;p.family=(p.children||0)+1}if(o.children){p.children=(p.children||0)+o.children;p.family=(p.partner?1:0)+p.children}if(o.keep){p.salary+=10;return '現在の仕事を続け、給料が10万円アップ。'}if(o.insurance)p.insurance=true;if(o.house)p.houses=(p.houses||0)+1;if(o.job){p.job=o.job.name;p.category=o.job.category;p.salary=o.job.salary;p.rank=0;p.happy+=o.job.happy;return o.job.name+' として働き始めました。'}p.cash+=o.cash||0;p.assets+=o.assets||0;p.happy+=o.happy||0;p.family+=o.family||0;if(o.investment){let gain=rng()<.62?180:40;p.assets+=gain;return '投資結果：資産 '+money(gain)+' を獲得。'}return o.label}
function cpuChoice(p,opts,difficulty,rng=Math.random){if(difficulty==='easy')return opts[Math.floor(rng()*opts.length)];if(opts.some(o=>o.job)){return {job:careerJob(1+Math.floor(rng()*10),1+Math.floor(rng()*10))}}if(p.cash<Math.abs(opts[0].cash||0)+50)return opts[1];return difficulty==='hard'||rng()<.65?opts[0]:opts[1]}
function tileText(e){const [t,k,v]=e;return k==='income'?'+'+money(v):k==='cost'?'−'+money(Math.abs(v)):k==='happy'?'幸福度 +'+v:k==='pay'?'給料を受け取る':k==='raise'?'給料 +15万円':k==='growth'?'資産 +20%':k==='fork'?'ルートを選択':k==='child'?'家族が増える？':k==='job'?'職業ルーレット':k==='transfer'?'転職を選択':k==='treasure'?'宝物カード獲得':k==='sport'?'賞金チャンス':k==='insurance'?'保険に加入？':k==='house'?'購入を選択':k==='invest'?'投資を選択':k==='family'?'暮らしを選択':k==='chance'?'成功 +120 / 失敗 −70万円':k==='finish'?'総資産を集計':'旅を始める'}
const GIFT_CHILD=50,GIFT_MARRIAGE=60,GIFT_HOME=40;
function celebration(players,p,before){let child=Math.max(0,(p.children||0)-(before.children||0)),home=Math.max(0,(p.houses||0)-(before.houses||0)),marriage=p.partner&&!before.partner?1:0,each=child*GIFT_CHILD+home*GIFT_HOME+marriage*GIFT_MARRIAGE;if(!each)return {each:0,total:0,payers:[]};let payers=players.filter(a=>a!==p);payers.forEach(a=>{a.cash-=each;p.cash+=each});return{each,total:each*payers.length,payers:payers.map(a=>a.name),child,home,marriage}}
const api={snapshotBoard,applyBoard,randomizeBoard,validBoard,GIFT_CHILD,GIFT_MARRIAGE,GIFT_HOME,celebration,HAPPINESS_VALUE,tileText,COLORS,events,branches,eventAt,branchAt,careerPool,careerJob,jobs,money,score,createPlayer,move,resolve,choose,cpuChoice};if(typeof module!=='undefined')module.exports=api;else root.Engine=api})(globalThis);
