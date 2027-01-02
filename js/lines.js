// 게임에서 말하는 모든 대사. 키 이름이 voice*.json의 k와 같고, d는 그 대사의 MP3(base64)입니다.
// en_ 으로 시작하면 영어(voice-en.json), add/sub+숫자는 식(voice-eq.json), 나머지는 voice.json.
const LINES={};
const SUMS={add:[],sub:[]}; // 단계별로 낼 수 있는 문제 [단계, a, b]
for(let a=1;a<21;a++)for(let b=1;b<10;b++){
  const t=a+b;
  if(t<6)SUMS.add.push([0,a,b]);else if(a>=b&&t<11&&b<6)SUMS.add.push([1,a,b]);else if(a>=b&&t>10&&t<21)SUMS.add.push([2,a,b]);
  if(a>b){if(a<6)SUMS.sub.push([0,a,b]);else if(a<11){if(b<6)SUMS.sub.push([1,a,b])}else SUMS.sub.push([2,a,b])}
}
// 층마다 다른 가게: [한국어 이름, 영어 이름, 한국어 세기, 영어 세기]
const SHOPS=[['선물 가게','the gift shop','선물이 모두 몇 개일까?','How many gifts?'],['과일 가게','the fruit shop','사과가 모두 몇 개일까?','How many apples?'],['빵집','the bakery','빵이 모두 몇 개일까?','How many loaves of bread?'],['장난감 가게','the toy shop','공이 모두 몇 개일까?','How many balls?'],['공룡 전시관','the dinosaur hall','공룡이 모두 몇 마리일까?','How many dinosaurs?'],['모자 가게','the hat shop','모자가 모두 몇 개일까?','How many hats?'],['아이스크림 가게','the ice cream shop','아이스크림이 모두 몇 개일까?','How many ice creams?'],['수족관','the aquarium','물고기가 모두 몇 마리일까?','How many fish?'],['풍선 가게','the balloon shop','풍선이 모두 몇 개일까?','How many balloons?'],['별나라 전망대','the star deck','별이 모두 몇 개일까?','How many stars?']];
// 파닉스 그림 단어와 세 글자 단어
const WORDS=['bear','bus','ball','bed','cat','cup','carrot','dog','duck','fish','fan','gift','hat','house','leaf','lemon','moon','milk','net','nose','pig','penguin','pen','rabbit','ring','sun','sock','tent','van','web','zip'];
const CVC=['cat','pig','sun','hat','bus','cup','bed','dog','box','pen','bag','fan','net','van'];
// 그림 이름 (영어 놀이)
const NAMES={car:'car',truck:'truck',train:'train',airplane:'airplane',boat:'boat',rocket:'rocket',firetruck:'fire truck',bike:'bike',trex:'T-Rex',triceratops:'triceratops',stegosaurus:'stegosaurus',lion:'lion',elephant:'elephant',frog:'frog',turtle:'turtle',apple:'apple',banana:'banana',strawberry:'strawberry',egg:'egg',cake:'cake',icecream:'ice cream',bread:'bread',pizza:'pizza',cheese:'cheese',crown:'crown',sunglasses:'sunglasses',scarf:'scarf',ribbon:'bow tie',boots:'boots',shoes:'shoes',balloon:'balloon',flower:'flower'};
const DOES={jump:'Jump! Jump!',dance:"Let's dance!",spin:'Turn around!',wave:'Wave your hand!',clap:'Clap your hands!',sleep:'Go to sleep!',cheer:'Hands up!',run:'Run! Run!',stomp:'Stomp your feet!',fly:'Fly like a bird!'};
const COLORS=['red','blue','yellow','green','orange','purple','pink'];
const WANTS={apple:'an apple',banana:'a banana',carrot:'a carrot',strawberry:'a strawberry',egg:'an egg',milk:'some milk',cake:'some cake',icecream:'some ice cream',bread:'some bread',pizza:'some pizza',cheese:'some cheese'};
const POPS=['car','truck','train','airplane','rocket','firetruck','bus','trex','triceratops','lion','frog','turtle','banana','pizza'];
const WEARS={hat:'Put on the hat!',crown:'Put on the crown!',sunglasses:'Put on the sunglasses!',scarf:'Put on the scarf!',ribbon:'Put on the bow tie!',boots:'Put on the boots!',shoes:'Put on the shoes!',balloon:'Hold the balloon!',flower:'Hold the flower!'};
{
const L=LINES,N=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'],F=['','한','두','세','네',...N.slice(5)];
const num=n=>n==20?'스물':(n>9?'열':'')+N[n%10],few=n=>n==20?'스무':(n>9?'열':'')+F[n%10],J=n=>'은는은은은은은은은은'[n%10];
for(let n=1;n<21;n++){L['n'+n]=num(n)+'!';L['all'+n]=`모두 ${few(n)} 마리야!`}
const A={bear:'곰이',rabbit:'토끼가',cat:'고양이가',chick:'병아리가',pig:'돼지가',penguin:'펭귄이'};
for(const k in A){L['many_'+k]=`${A[k]} 모두 몇 마리일까? 하나씩 눌러서 세어 봐!`;L['more_'+k]=`${A[k]} 더 많아!`;L['less_'+k]=`${A[k]} 더 적어!`;L['nm_'+k]=A[k].slice(0,-1)+'!'}
for(const k in A){L['most_'+k]=`${k==='bear'?'곰 친구가':A[k]} 가장 많아!`;L['least_'+k]=`${k==='bear'?'곰 친구가':A[k]} 가장 적어!`}
L.more_bear='곰 친구가 더 많아!';L.less_bear='곰 친구가 더 적어!';
Object.assign(L,{hello:'안녕! 우리 같이 놀자. 어떤 놀이를 할까?',counted:'다 세었다! 이제 숫자를 골라 봐.',recount:'괜찮아! 하나씩 다시 세어 볼까?',together:'우리 같이 세어 보자!',glow:'반짝이는 걸 눌러 봐!',
qmore:'누가 더 많을까? 더 많은 쪽을 눌러 봐!',qless:'누가 더 적을까? 더 적은 쪽을 눌러 봐!',qmost:'누가 가장 많을까? 가장 많은 쪽을 눌러 봐!',qleast:'누가 가장 적을까? 가장 적은 쪽을 눌러 봐!',again:'괜찮아! 다시 한번 잘 봐.',

yes0:'딩동댕! 맞았어!',yes1:'우와, 정말 잘했어!',yes2:'최고야! 참 잘했어!',yes3:'맞았어! 정말 대단한데?',
qall:'모두 몇 마리일까?',qleft:'몇 마리 남았을까?',qallg:'이제 모두 몇 개일까?',qleftg:'이제 몇 개 남았을까?',qhide:'몇 마리가 숨었을까?',yum:'냠냠! 맛있다!',
up1:'우와, 이제 열까지 더 큰 수에 도전해 보자!',up2:'정말 대단해! 이제 스물까지 도전해 보자!',
e1:'이 소리로 시작하는 그림은 무엇일까?',e2:'잘 듣고 글자를 찾아봐!',e3:'작은 글자 짝은 어디 있을까?',e4:'글자를 차례대로 눌러서 단어를 만들어 보자!',e5:'괜찮아! 다시 한번 잘 들어 봐.'});
for(let n=1;n<21;n++){
 L['bus'+n]=`버스에 친구가 ${few(n)} 마리 타고 있어.`;L['apple'+n]=`접시에 사과가 ${few(n)} 개 있어.`;L['carrot'+n]=`접시에 당근이 ${few(n)} 개 있어.`;L['berry'+n]=`접시에 딸기가 ${few(n)} 개 있어.`;
 if(n>1){L['play'+n]=`친구 ${few(n)} 마리가 숨바꼭질을 해. 꼭꼭 숨어라!`;L['bal'+n]=`풍선이 ${few(n)} 개 있어.`}
 if(n<20)L['see'+n]=`지금은 ${few(n)} 마리만 보여.`;
 if(n<10){L['on'+n]=`${few(n)} 마리가 더 탔어!`;L['off'+n]=`${few(n)} 마리가 내렸어!`;L['give'+n]=`바구니에서 ${few(n)} 개를 더 줘 볼까?`;L['feed'+n]=`친구한테 ${few(n)} 개를 먹여 줘!`;L['here'+n]=`찾았다! ${few(n)} 마리가 숨어 있었어!`;L['pop'+n]=`${few(n)} 개를 눌러서 터뜨려 봐!`}
}
// 식은 일, 이, 삼으로 읽는다. 사 빼기 이는, 이!
const SN=n=>n==20?'이십':(n>9?'십':'')+['','일','이','삼','사','오','육','칠','팔','구'][n%10];const JS=n=>SN(n)+('2459'.includes(n%10)&&n%10?'는':'은');
SUMS.add.forEach(([,a,b])=>L[`add${a}${b}`]=`${SN(a)} 더하기 ${JS(b)}, ${SN(a+b)}!`);
SUMS.sub.forEach(([l,a,b])=>L[`sub${a}${b}`]=`${SN(a)} 빼기 ${JS(b)}, ${SN(a-b)}!`);
// 숨바꼭질은 전체에서 '보이는 수'를 빼므로 그 식도 필요합니다
SUMS.sub.forEach(([l,a,b])=>L[`sub${a}-${a-b}`]=`${SN(a)} 빼기 ${JS(a-b)}, ${SN(b)}!`);
// 마무리 인사: 공통 10가지 + 놀이마다 하나 (g번호)
['와, 끝까지 해냈구나! 동물 친구들이 신나서 춤을 추네!','다섯 문제를 모두 풀었어! 정말 멋지다!','별을 다섯 개나 모았네! 반짝반짝 빛난다!','포기하지 않고 끝까지 했구나! 정말 자랑스러워!','우와, 오늘도 생각 주머니가 쑥쑥 자랐어!','친구들이 박수를 치고 있어! 짝짝짝!','너랑 같이 놀아서 정말 즐거웠어! 또 놀자!','어려운 문제도 잘 풀었네! 정말 최고야!','만세! 모두 다 해냈다! 우리 같이 춤추자!','열심히 하는 모습이 정말 멋있어! 하이파이브!'].forEach((t,i)=>L['end'+i]=t);
['버스가 잘 도착했어! 태워 줘서 고마워!','냠냠, 배가 부르다! 맛있는 간식 고마워!','숨은 친구를 다 찾았네! 숨바꼭질 대장이야!','펑펑! 풍선 놀이 정말 재미있었어!','하나도 빼놓지 않고 잘 세었어! 숫자 박사님이네!','많은 것도 적은 것도 척척 알아내는구나!','모양도 규칙도 모두 찾았어! 눈이 정말 밝구나!','첫소리를 모두 찾았어! 귀가 정말 밝구나!','알파벳 친구들을 다 찾았네! 정말 대단해!','큰 글자와 작은 글자가 모두 만났어! 고마워!','영어 단어를 다섯 개나 만들었어! 정말 놀라워!'].forEach((t,i)=>L['endg'+i]=t);
['정답이야! 아주 잘했어!','그렇지! 바로 그거야!','역시! 잘할 줄 알았어!','와, 똑똑한데?','참 잘했어요! 짝짝짝!','좋았어! 계속 가 보자!'].forEach((t,i)=>L['yes'+(i+4)]=t);
['Hooray! You finished!','You are a superstar!','Amazing work! High five!','That was fun! Let us play again!','You are so smart! Well done!'].forEach((t,i)=>L['en_end'+i]=t);
Object.assign(L,{i11:'잘 듣고, 어떤 동작인지 찾아서 눌러 봐!',i12:'색깔을 잘 듣고 풍선을 터뜨려 봐!',i13:'누가 나오는지 잘 보고 얼른 눌러 봐!',i14:'무엇을 먹고 싶은지 잘 듣고 먹여 줘!',i15:'똑같은 그림을 두 장씩 찾아봐!',i16:'잘 듣고 친구를 멋지게 꾸며 줘!',
endg11:'친구가 네 말을 정말 잘 듣네! 신난다!',endg12:'펑펑펑! 색깔 박사님이 되었네!',endg13:'우와, 정말 빠르다! 하나도 안 놓쳤어!',endg14:'아, 배부르다! 맛있게 먹었어!',endg15:'짝꿍 그림을 모두 찾았어! 기억력이 최고야!',endg16:'우와, 정말 멋쟁이가 되었네!',
en_no:'No, thank you!',en_yum:'Yummy! Thank you!',en_look:'Wow! You look great!'});
// 하루 놀이 제한
Object.assign(L,{half:'벌써 반이나 놀았네! 조금만 더 놀아 보자.',lim3:'이제 세 번만 더 하자!',lim2:'이제 두 번 남았어!',lim1:'이게 마지막이야! 끝까지 힘내 보자.',soon:'이제 곧 끝날 시간이야. 조금만 더 놀자!',
bye0:'아쉽지만, 내일 또 하자! 안녕!',bye1:'오늘 정말 재미있었어! 내일 또 만나자!',bye2:'오늘은 여기까지! 푹 쉬고 내일 또 놀자!',bye3:'벌써 헤어질 시간이네. 내일 또 기다릴게!',bye4:'같이 놀아 줘서 고마워! 내일 또 만나, 안녕!'});
// 생각 놀이: 저울, 다른 하나, 두 가지 규칙, 단서
Object.assign(L,{w1:'시소를 잘 봐! 누가 더 무거울까?',w2:'시소를 모두 잘 봐! 가장 무거운 친구는 누구일까?',w3:'시소를 모두 잘 봐! 가장 가벼운 친구는 누구일까?',w4:'내려간 쪽이 더 무거워. 다시 생각해 봐!',
odd:'이 중에 다른 하나는 무엇일까?',why:'맞아! 그런데 왜 다를까? 나머지는 모두 어떤 걸까?',odd2:'세 개는 서로 닮은 점이 있어. 무엇이 같을까?',
rule:'차례대로 잘 봐! 빈칸에는 무엇이 올까?',ruleS:'색깔은 맞았어! 이번에는 모양을 차례대로 봐.',ruleC:'모양은 맞았어! 이번에는 색깔을 차례대로 봐.',ruleB:'모양과 색깔을 하나씩 따로 살펴봐!',
crime:'앗, 누가 케이크를 먹었지? 단서를 잘 듣고 찾아봐!',crime2:'이번엔 누가 피자를 먹었을까? 단서를 들어 봐!',caught:'찾았다! 바로 이 친구였어!',clue:'단서를 다시 들어 봐!',
i19:'시소가 어느 쪽으로 내려갔는지 잘 봐!',endg19:'무게 탐정님, 정말 대단해!',endg20:'다른 점을 척척 찾아내는구나!',endg21:'규칙을 모두 알아냈어! 정말 똑똑해!',endg22:'범인을 모두 찾았어! 최고의 탐정이야!',f1:'이 소리는 어떤 글자일까?',ten:'열 묶음!'});
for(const k in A){L['heavier_'+k]=`${A[k]} 더 무거워!`;L['heavy_'+k]=`${A[k]} 가장 무거워!`;L['light_'+k]=`${A[k]} 가장 가벼워!`}
const WHY={food:'모두 먹는 거야!',ride:'모두 타는 거야!',animal:'모두 동물이야!',wear:'모두 몸에 입는 거야!',red:'모두 빨간색이야!',wheel:'모두 바퀴가 있어!'};for(const k in WHY)L['rs_'+k]=WHY[k];
const CL={hat:['모자를 썼어!','모자는 안 썼어!'],crown:['왕관을 썼어!','왕관은 안 썼어!'],sunglasses:['안경을 썼어!','안경은 안 썼어!'],scarf:['목도리를 했어!','목도리는 안 했어!'],ribbon:['나비넥타이를 했어!','나비넥타이는 안 했어!'],boots:['장화를 신었어!','장화는 안 신었어!'],balloon:['풍선을 들었어!','풍선은 안 들었어!'],flower:['꽃을 들었어!','꽃은 안 들었어!']};
for(const k in CL){L['has_'+k]=CL[k][0];L['no_'+k]=CL[k][1]}
// 시소 추리 연습과 차례로 보기, 길이와 높이 비교
Object.assign(L,{w5:'시소를 잘 봐! 누가 더 가벼울까?',w6:'올라간 쪽이 더 가벼워. 다시 생각해 봐!',sc_demo:'무거운 친구는 아래로 쿵 내려가고, 가벼운 친구는 위로 올라가!',sc_try:'아래로 내려간 친구를 눌러 봐!',sc_go:'그렇지! 이제 진짜로 해 보자!',sc_one:'시소를 하나씩 차례대로 볼 거야.',sc_nx:'이번에는 다른 시소야!',sc_all:'이제 시소를 모두 봤어! 위에 있는 그림을 잘 봐.',
ql_m:'어느 것이 더 길까? 더 긴 것을 눌러 봐!',ql_l:'어느 것이 더 짧을까? 더 짧은 것을 눌러 봐!',ql_xm:'어느 것이 가장 길까? 가장 긴 것을 눌러 봐!',ql_xl:'어느 것이 가장 짧을까? 가장 짧은 것을 눌러 봐!',
qh_m:'어느 것이 더 높을까? 더 높은 것을 눌러 봐!',qh_l:'어느 것이 더 낮을까? 더 낮은 것을 눌러 봐!',qh_xm:'어느 것이 가장 높을까? 가장 높은 것을 눌러 봐!',qh_xl:'어느 것이 가장 낮을까? 가장 낮은 것을 눌러 봐!',
tl_m:'이게 더 길어!',tl_l:'이게 더 짧아!',tl_xm:'이게 가장 길어!',tl_xl:'이게 가장 짧아!',th_m:'이게 더 높아!',th_l:'이게 더 낮아!',th_xm:'이게 가장 높아!',th_xl:'이게 가장 낮아!',
ms_ln:'앞을 나란히 맞추고, 끝이 어디까지 가는지 봐!',ms_hn:'꼭대기가 어디까지 올라가는지 봐!'});
// 둥글게 둥글게
L.t_ai='지금부터는 컴퓨터 에이아이랑 이야기해! 진짜 사람은 아니야. 이름이나 집 이야기는 하지 말자!';
// 무궁화 꽃이 피었습니다
Object.assign(L,{mg_i:'티쳐가 나무 뒤에 숨으면 초록 발을 콩콩 눌러서 걸어와! 티쳐가 나오면 꼼짝 마!',mg_go:'초록 발을 눌러서 걸어와!',mg_s:'무궁화 꽃이 피었습니다!',mg_f:'무궁화꽃이피었습니다!',mg_stop:'멈춰!',mg_ok:'우와, 꼼짝도 안 했네!',mg_oops:'앗, 움직였다! 조금만 뒤로!',mg_win:'나무까지 다 왔어! 티쳐를 잡았다!',endg25:'무궁화 꽃 놀이 정말 재미있었어! 멈추기 대장이야!'});
// 모양 조각
Object.assign(L,{sh_i:'조각을 손가락으로 끌어서, 그림자에 쏙 넣어 봐!',sh_rot:'조각을 톡 누르면 빙글 돌아가! 돌려서 맞춰 봐!',sh_no:'거기는 모양이 조금 다른데? 다른 자리를 찾아봐!',sh_house:'집이 됐어!',sh_rocket:'로켓이 됐어! 슝!',sh_boat:'배가 됐어! 둥실둥실!',sh_tree:'나무가 됐어!',sh_fish:'물고기가 됐어! 뻐끔뻐끔!',sh_train:'기차가 됐어! 칙칙폭폭!',sh_car:'자동차가 됐어! 부릉부릉!',sh_castle:'멋진 성이 됐어!',endg26:'조각을 쏙쏙 잘 맞췄어! 모양 박사님이네!'});
// 이야기 순서
Object.assign(L,{st_i:'무슨 일이 먼저 일어났을까? 차례대로 눌러 봐!',st_next:'그다음에는 어떻게 됐을까?',st_no:'그건 조금 더 있다가 일어나! 다시 찾아볼까?',st_odd:'그건 다른 이야기 그림이야!',st_ok:'이야기가 완성됐어!',endg27:'이야기를 차례대로 잘 만들었어! 이야기꾼이네!',
st_plant0:'흙 속에 씨앗을 심었어!',st_plant1:'쏙! 새싹이 나왔어!',st_plant2:'쑥쑥 자라서 꽃봉오리가 생겼어!',st_plant3:'활짝! 예쁜 꽃이 피었어!',
st_chick0:'동그란 알이 있었어!',st_chick1:'톡톡! 알에 금이 갔어!',st_chick2:'병아리가 얼굴을 쏙 내밀었어!',st_chick3:'삐악삐악! 병아리가 밖으로 나왔어!',
st_snow0:'데굴데굴, 눈덩이를 굴렸어!',st_snow1:'눈덩이 위에 눈덩이를 올렸어!',st_snow2:'모자를 쓴 눈사람이 됐어!',st_snow3:'해님이 나와서 눈사람이 녹았어!',
st_apple0:'나무에 사과가 열렸어!',st_apple1:'사과를 따서 접시에 올렸어!',st_apple2:'아삭! 한 입 먹었어!',st_apple3:'냠냠, 다 먹고 속만 남았어!',
st_balloon0:'작은 풍선이 있었어!',st_balloon1:'후, 바람을 불어 넣었어!',st_balloon2:'풍선이 아주 커졌어!',st_balloon3:'펑! 풍선이 터졌어!',
st_ice0:'아이스크림이 세 덩이 있었어!',st_ice1:'한 덩이를 먹어서 두 덩이가 남았어!',st_ice2:'또 먹어서 한 덩이가 남았어!',st_ice3:'다 먹고 과자만 남았어!',
st_bath0:'돼지가 진흙에서 놀아서 더러워졌어!',st_bath1:'물을 받고 목욕통에 들어갔어!',st_bath2:'보글보글, 거품으로 씻었어!',st_bath3:'반짝반짝! 깨끗해졌어!',
st_fly0:'나뭇잎에 작은 알이 있었어!',st_fly1:'꼬물꼬물, 애벌레가 나왔어!',st_fly2:'애벌레가 번데기가 됐어!',st_fly3:'훨훨! 나비가 되어 날아갔어!',
st_cake0:'케이크에 촛불을 켰어!',st_cake1:'후! 촛불을 껐어!',st_cake2:'케이크를 잘라서 먹었어!',st_cake3:'냠냠, 다 먹고 빈 접시만 남았어!'});
// 숫자 길
Object.assign(L,{bd_i:'숫자 길 놀이야! 주사위에 나온 수만큼 한 칸씩 걸어가자!',bd_roll:'네 차례야! 주사위를 눌러 봐!',bd1:'한 칸!',bd2:'두 칸!',bd3:'세 칸!',bd_go:'반짝이는 칸을 하나씩 눌러서 가 봐!',bd_go2:'다음 숫자를 하나씩 눌러서 가 봐!',bd_f:'이번에는 친구 차례야!',bd_no:'바로 다음 숫자가 어디 있을까?',bd_win10:'열까지 다 왔어! 도착!',bd_win20:'스물까지 다 왔어! 도착!'});
Object.assign(L,{rd_i:'빙글빙글 돌다가 음악이 멈추면, 티쳐가 부르는 수를 잘 들어 봐!',rd_chk:'다 모였으면 초록 단추를 눌러 줘!',rd_less:'조금 모자라! 친구를 더 불러 보자!',rd_over:'앗, 너무 많아! 하나씩 다시 세어 볼까?',rd_ok:'모두 모였다! 한 모둠 완성!',endg24:'친구들을 척척 잘 모았네! 모둠 대장이야!'});
for(let n=2;n<11;n++)L['rd_'+n]=`${few(n)} 명!`;
// 꼴레리나 티쳐: 소개와 눌렀을 때 하는 말
L.t_intro='안녕! 나는 꼴레리나 티쳐야! 동물 친구들이랑 재미있는 퀴즈 놀이를 할 거야. 꼴레리나 티쳐랑 같이 놀자!';
const TC={tap:['히히, 간지러워! 나는 간지럼을 잘 타!','내 별 요술봉 예쁘지? 반짝반짝!','오늘은 어떤 놀이를 해 볼까? 마음에 드는 걸 눌러 봐!','틀려도 괜찮아. 꼴레리나 티쳐가 도와줄게!','꼴레리나 티쳐는 퀴즈를 정말 좋아해! 너도 좋아하지?','오늘 기분이 어때? 꼴레리나 티쳐는 너를 만나서 최고야!','동물 친구들 중에 누가 제일 좋아? 나는 모두 다 좋아!','꼴레리나, 꼴레리나, 재미있는 퀴즈야 나와라! 얍!','천천히 생각해도 돼. 내가 기다려 줄게!','우와, 또 만났네! 나야 나, 꼴레리나 티쳐!'],
hi:['꼴레리나 티쳐랑 또 놀자! 이번에는 무슨 놀이를 할까?','다음 놀이는 뭐가 좋을까? 꼴레리나 티쳐는 다 좋아!'],
yes:['우와! 꼴레리나 티쳐가 깜짝 놀랐어! 정말 잘했어!','맞았어! 꼴레리나 티쳐가 반짝반짝 별을 줄게!','딩동댕! 꼴레리나 티쳐도 신난다!'],
no:['괜찮아! 꼴레리나 티쳐랑 다시 해 보자!'],
end:['꼴레리나 티쳐랑 끝까지 해냈구나! 정말 자랑스러워!','오늘의 퀴즈왕은 바로 너야! 꼴레리나 티쳐가 박수를 보낼게. 짝짝짝!'],
bye:['꼴레리나 티쳐는 여기서 기다릴게! 내일 또 만나, 안녕!','오늘도 꼴레리나 티쳐랑 놀아 줘서 고마워! 내일 또 하자!']};
for(const g in TC)TC[g].forEach((t,i)=>L['t_'+g+i]=t);
// 엘리베이터: 한국어와 영어
const EN=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'],cap=t=>t[0].toUpperCase()+t.slice(1);
Object.assign(L,{i18:'엘리베이터 미션 놀이야! 층마다 숨어 있는 퀴즈를 풀어 보자!',en_i18:"Let's ride the elevator! Solve a quiz on every floor!",endg18:'딩동! 층마다 미션을 모두 해냈어! 정말 대단해!',en_end18:'Ding dong! You solved every quiz!',en_howmany:'How many friends are in the elevator now?',en_together:"Let's count together!",en_again:'Try again!',en_glow:'Press the shiny one!',
m_cmp:'어느 쪽이 더 많을까? 더 많은 쪽을 눌러 봐!',en_m_cmp:'Which side has more?',m_cmpl:'어느 쪽이 더 적을까? 더 적은 쪽을 눌러 봐!',en_m_cmpl:'Which side has fewer?',
m_gap:'숫자가 하나 빠졌어! 물음표에는 어떤 숫자가 들어갈까?',en_m_gap:'One number is missing! What is it?',m_big:'가장 큰 숫자를 찾아서 눌러 봐!',en_m_big:'Find the biggest number!',
endg23:'영어로 이야기를 나눴어! 목소리가 정말 멋졌어!',g_chk:'다 줬으면 초록 단추를 눌러 줘!',g_over:'앗, 너무 많아! 다시 하나씩 세면서 줘 볼까?',g_more:'조금 모자라! 더 주면 돼!',m_chk:'다 담았으면 초록 단추를 눌러 줘!',en_m_chk:'All done? Press the green button!'});
for(let n=1;n<11;n++){const s=SHOPS[n-1],o=n>1;
 L['f_'+n]=`${SN(n)} 층!`;L['go_'+n]=`다음 미션은 ${SN(n)} 층이야! ${SN(n)} 층을 눌러 봐!`;L['m_a'+n]=`정답은 ${SN(n)}${'2459'.includes(n)?'였':'이었'}지? 정답이랑 똑같은 층으로 가 보자!`;
 L['m_s'+n]=`딩동! ${SN(n)} 층, ${s[0]}에 도착!`;L['m_c'+n]=s[2];if(o)L['m_o'+n]=`${few(n)} 개 주세요! 바구니에 담아 줘!`;
 L['en_num_'+n]=cap(EN[n])+'!';L['en_go_'+n]=`Next, go to floor ${EN[n]}!`;L['en_m_a'+n]=`The answer was ${EN[n]}! Go to that floor!`;
 L['en_m_s'+n]=`Ding dong! Floor ${EN[n]}, ${s[1]}!`;L['en_m_c'+n]=s[3];if(o)L['en_m_o'+n]=`${cap(EN[n])}, please! Put them in the basket!`;
 if(n<6){L['m_p'+n]=`${few(n)} 개를 더 놓았어! 이제 모두 몇 개일까?`;L['m_t'+n]=`${few(n)} 개가 팔렸어! 이제 몇 개 남았을까?`;L['en_m_p'+n]=`${cap(EN[n])} more! How many now?`;L['en_m_t'+n]=`${cap(EN[n])} sold! How many are left?`}
 if(n<10){L['en_on_n'+n]=`${cap(EN[n])} more get${o?'':'s'} on!`;L['en_off_n'+n]=`${cap(EN[n])} get${o?'':'s'} off!`}}
// 말하기 놀이: 묻는 말(tk_), 따라 할 표현(mk_), 맞장구(tr_)
Object.assign(L,Object.fromEntries(Object.entries({tk_pick:'Who do you want to talk to?',tk_say:'You can say...',tk_turn:'Your turn!',tk_close:'Almost! One more time!',tk_loud:'I want to hear your voice!',tk_try:'Say it with me!',
tk_shop1:'Hello! Welcome to my shop!',tk_shop2:'What do you want?',tk_shop3:'How many do you want?',tk_shop4:'Here you are! This is for you!',tk_shop5:'Bye bye! Come again!',
tk_hi1:'Hello, my friend!',tk_hi2:"What's your name?",tk_hi3:'How are you today?',tk_hi4:'What animal do you like?',tk_hi5:'I had so much fun! Bye bye!',
tk_sn1:"I'm hungry! Are you hungry?",tk_sn2:'What do you want to eat?',tk_sn3:'Yum yum! Is it yummy?',tk_sn4:'Do you want more?',tk_sn5:'I am so full! Bye bye!',
mk_hello:'Hello!',mk_thanks:'Thank you!',mk_bye:'Bye bye!',mk_name:'My name is...',mk_happy:"I'm happy!",mk_hungry:"I'm hungry!",mk_sleepy:"I'm sleepy!",mk_yes:'Yes!',mk_no:'No!',mk_yummy:'Yummy!',mk_more:'More, please!',mk_nomore:'No, thank you!',
mk_cat:'I like cats!',mk_rabbit:'I like rabbits!',mk_bear:'I like bears!',mk_trex:'I like dinosaurs!',mk_penguin:'I like penguins!',mk_pig:'I like pigs!',
tr_hello:'I am so happy to see you!',tr_item:'Okay! Good choice!',tr_num:'Okay! Let me count!',tr_thanks:"You're welcome!",tr_bye:'See you next time!',tr_name:'What a nice name! Nice to meet you!',tr_happy:'Yay! I am happy too!',tr_hungry:"Me too! Let's eat!",tr_sleepy:"Oh! Let's take a little nap!",tr_like:'I like them too!',tr_yes:"Me too! Let's eat!",tr_no:'Okay! Just one little bite!',tr_yummy:'Yay! I am so glad!',tr_more:'Here is some more!',tr_nomore:'Okay! You are full!'}).map(([k,v])=>['en_'+k,v])));
for(const [k,v] of Object.entries({apple:'Apple',banana:'Banana',strawberry:'Strawberry',milk:'Milk',bread:'Bread',cake:'Cake',pizza:'Pizza',icecream:'Ice cream',ball:'Ball',car:'Car',hat:'Hat'}))L['en_mk_'+k]=v+', please!';
for(const k in NAMES)L['en_w_'+k]=NAMES[k][0].toUpperCase()+NAMES[k].slice(1)+'!';
for(const k in DOES)L['en_do_'+k]=DOES[k];
COLORS.forEach(c=>{L['en_c_'+c]=c[0].toUpperCase()+c.slice(1)+'!';L['en_pop_'+c]=`Pop the ${c} balloon!`});
for(const k in WANTS)L['en_want_'+k]=`I want ${WANTS[k]}!`;
POPS.forEach(k=>L['en_at_'+k]=`Where is the ${NAMES[k]||k}?`);
for(const k in WEARS)L['en_on_'+k]=WEARS[k];
// 영어
for(const c of 'abcdefghijklmnopqrstuvwxyz'){const C=c.toUpperCase();L['en_nm_'+c]=`${C}!`;L['en_find_'+c]=`Where is the letter ${C}?`;L['en_big_'+c]=`Big ${C}, little ${C}!`}
// 첫소리: 실제 단어(아래)에서 잘라 낸 첫소리 두 번 + 글자 이름
const S={b:'bug',c:'cow',d:'dust',f:'farm',g:'gum',h:'hug',l:'luck',m:'mud',n:'nut',p:'pan',r:'run',s:'sunny',t:'tub',v:'very',w:'wig',z:'zoo'};
for(const c in S)L['en_bs_'+c]=`${c}, ${c}, ${c.toUpperCase()}!`;
for(const w of new Set([...WORDS,...CVC])){L['en_w_'+w]=w[0].toUpperCase()+w.slice(1)+'!';if(WORDS.includes(w))L['en_is_'+w]=`${w[0].toUpperCase()} is for ${w}!`}
CVC.forEach(w=>L['en_sp_'+w]=`${[...w.toUpperCase()].join(', ')}. ${w[0].toUpperCase()+w.slice(1)}!`);
Object.assign(L,{en_yes0:'Great job!',en_yes1:'Excellent!',en_yes2:'Wow! You did it!',en_yes3:'Very good!',en_yes4:'Yes! That is right!',en_yes5:'Awesome!',en_yes6:'Well done!',en_yes7:'Perfect!'});
// 별 조각 이야기. 이름이 들어간 진짜 대사와 녹음은 비공개 꾸러미(pack)의 lines, voice가 덮어쓴다. 여기에는 이름을 넣지 않는다
Object.assign(L,{p_in0:'안녕! 나야 나, 꼴레리나 티쳐!',p_in1:'큰일 났어! 내 요술봉의 별빛이 세 조각으로 나뉘어서 멀리멀리 날아가 버렸어!',p_in2:'별 조각이 세 곳에 하나씩 숨어 있대. 같이 찾으러 가 줄래?',
p_map0:'어디부터 가 볼까? 가고 싶은 곳을 눌러 봐!',p_map1:'별 조각을 하나 찾았어! 이제 두 개 남았네. 다음은 어디로 갈까?',p_map2:'우와, 별 조각이 두 개나 모였어! 이제 하나만 더 찾으면 돼!',p_map3:'별 조각을 다 모았어! 이제 가고 싶은 곳에서 마음껏 놀자!',
p_go0:'도착했어! 티쳐랑 재미있게 배워 보자!',p_go1:'도착했어! 동물 친구들을 돌봐 주자!',p_go2:'놀이방에 도착했어! 신나게 놀아 볼까?',
p_star0:'찾았다! 별 조각이야! 정말 고마워!',p_star1:'찾았다! 별 조각이야! 정말 잘했어!',p_star2:'찾았다! 별 조각이야! 최고야!',p_fin:'우와! 별 조각 세 개가 다 모였어! 요술봉이 다시 반짝반짝 빛나! 우리 다 같이 춤추자!'});
}
