// 영어로 말하기: 장소를 배경으로 두고, 한 판에 표현 하나만 다섯 상황에서 되풀이한다.
// 아이가 글을 못 읽어도 되도록 고르는 답을 두지 않는다. 표현을 고른 근거 자료는 README에 있다.
// x: 표현들. ko: 보호자가 볼 뜻, t: [짧은 말(1~2단계), 보통(3~4단계), 긴 말(5~6단계)], s: [그림, 동물의 말, 아이가 말한 뒤 동물의 대답]
const DAY = [
  { k: "camp", nm: "캠핑", who: "bear", bye: "What a fun day! Good night!", x: [
    { ko: "도와줘!", t: ["Help me!", "Help me, please!", "Can you help me, please?"], s: [
      ["⛺", "The tent is so big!", "Sure! Let's do it together!"],
      ["🎒", "Your bag is so heavy!", "Okay! I will carry it!"],
      ["🔦", "Oh no! The light is off!", "Here! I turned it on!"],
      ["👢", "Your boot is stuck!", "One, two, three! It's off!"],
      ["🍳", "It's time to cook dinner!", "Sure! I will hold the pan!"]] },
    { ko: "정말 예쁘다!", t: ["So pretty!", "It's so pretty!", "Wow! It's so pretty!"], s: [
      ["✨", "Look up! So many stars!", "Yes! Twinkle, twinkle!"],
      ["🌙", "Look! The big moon!", "Yes! Hello, moon!"],
      ["🌼", "I found a yellow flower!", "Yes! It smells so good!"],
      ["🦋", "Look! A butterfly!", "Yes! Fly, fly, butterfly!"],
      ["🔥", "Look at the campfire!", "Yes! And it's so warm!"]] },
    { ko: "추워!", t: ["I'm cold!", "I'm so cold!", "I'm cold. Can you hug me?"], s: [
      ["🌬️", "Brr! The wind is blowing!", "Here is a warm blanket!"],
      ["🌧️", "Oh no! It's raining!", "Come into the tent!"],
      ["🧦", "Your socks are wet!", "Here are dry socks!"],
      ["🌙", "The sun went down!", "Come near the fire!"],
      ["🛌", "It's time to sleep!", "Here is a big bear hug!"]] }] },
  { k: "park", nm: "놀이터", who: "rabbit", bye: "That was so fun! Bye bye!", x: [
    { ko: "밀어 줘!", t: ["Push me!", "Push me, please!", "Can you push me, please?"], s: [
      ["🛝", "You are on the swing!", "Here we go! Whee!"],
      ["🚲", "You are on the bike!", "Okay! Hold on tight!"],
      ["🚗", "You are in the toy car!", "Beep beep! Let's go!"],
      ["🎠", "You are on the merry-go-round!", "Round and round we go!"],
      ["🛴", "You are on the scooter!", "One, two, three! Zoom!"]] },
    { ko: "나 좀 봐!", t: ["Look at me!", "Look at me! I did it!", "Look at me! I can do it!"], s: [
      ["🦘", "Can you jump high?", "Wow! That was so high!"],
      ["🐰", "Can you hop like a rabbit?", "Hop, hop, hop! Great!"],
      ["🏃", "Can you run fast?", "Wow! You are so fast!"],
      ["🦩", "Can you stand on one foot?", "Wow! You did not fall!"],
      ["🧗", "Can you climb up?", "Wow! You are at the top!"]] },
    { ko: "기다려 줘!", t: ["Wait for me!", "Please wait for me!", "Wait! Please wait for me!"], s: [
      ["🛝", "I'm going to the slide!", "Okay! I will wait!"],
      ["🫧", "I see bubbles! I'm going!", "Okay! Let's catch them together!"],
      ["🐶", "A puppy! I want to see it!", "Okay! Let's go together!"],
      ["🚲", "I'm riding my bike! Bye!", "Oops! I will stop here!"],
      ["🏠", "It's time to go home!", "Okay! Hold my hand!"]] }] },
  { k: "eat", nm: "식당", who: "pig", bye: "I am so full! Bye bye!", x: [
    { ko: "더 주세요!", t: ["More, please!", "Some more, please!", "Can I have some more, please?"], s: [
      ["🍜", "The noodles are all gone!", "Here are more noodles!"],
      ["🥛", "Your milk is all gone!", "Here is more milk!"],
      ["🍓", "The strawberries are all gone!", "Here are more strawberries!"],
      ["🍚", "Your rice is all gone!", "Here is more rice!"],
      ["🍕", "The pizza is all gone!", "Here is more pizza!"]] },
    { ko: "고마워!", t: ["Thank you!", "Thank you so much!", "Thank you! You are so kind!"], s: [
      ["🍝", "Here are your noodles!", "You're welcome! Yum yum!"],
      ["🥄", "Here is your spoon!", "You're welcome! It's a clean one!"],
      ["💧", "Here is your water!", "You're welcome! Drink slowly!"],
      ["🧻", "Here is a napkin!", "You're welcome! Wipe, wipe!"],
      ["🍰", "Here is a cake for you!", "You're welcome! Let's eat!"]] },
    { ko: "너무 뜨거워!", t: ["It's hot!", "It's too hot!", "Be careful! It's too hot!"], s: [
      ["🍲", "Here is some soup!", "Let's blow on it! Whoo!"],
      ["🍵", "Here is some tea!", "Okay! Let's wait a little!"],
      ["🍕", "The pizza is here!", "Okay! Let's make it cool!"],
      ["🌽", "Do you want some corn?", "Okay! Not yet! Let's wait!"],
      ["🥟", "Look! Yummy dumplings!", "Blow, blow! Now it's just right!"]] }] },
  { k: "mart", nm: "마트", who: "bear", bye: "Shopping is fun! Bye bye!", x: [
    { ko: "이거 좋아!", t: ["I like this!", "I like this one!", "I like this one so much!"], s: [
      ["🍎", "Look! Red apples!", "Me too! Let's buy apples!"],
      ["🧸", "Look! A teddy bear!", "Me too! It's so soft!"],
      ["👕", "Look! A blue shirt!", "Me too! It looks good on you!"],
      ["🍪", "Look! Cookies!", "Me too! Let's buy cookies!"],
      ["🎈", "Look! A big balloon!", "Me too! It's so shiny!"]] },
    { ko: "어디 있어?", t: ["Where is it?", "Where is it, bear?", "Excuse me! Where is it?"], s: [
      ["🥛", "We need some milk!", "Here it is! Cold milk!"],
      ["🍞", "We need some bread!", "Here it is! Soft bread!"],
      ["🥚", "We need some eggs!", "Here they are! Be careful!"],
      ["🍌", "We need some bananas!", "Here they are! Yellow bananas!"],
      ["🧀", "We need some cheese!", "Here it is! Yummy cheese!"]] },
    { ko: "무거워!", t: ["It's heavy!", "It's so heavy!", "It's too heavy! Help me!"], s: [
      ["🍉", "Can you hold the watermelon?", "Let me help you!"],
      ["🛍️", "Can you hold this bag?", "I will take one side!"],
      ["🥔", "Can you hold the potatoes?", "Let's carry them together!"],
      ["📦", "Can you hold this box?", "One, two, three! Lift!"],
      ["🛒", "Can you push the cart?", "Let's push it together!"]] }] },
  { k: "beach", nm: "바닷가", who: "penguin", bye: "I love the beach! Bye bye!", x: [
    { ko: "가자!", t: ["Let's go!", "Let's go together!", "Come on! Let's go together!"], s: [
      ["🌊", "The water is so blue!", "Yay! Splash, splash!"],
      ["🏰", "I want to make a sand castle!", "Yay! Dig, dig, dig!"],
      ["🐚", "I see shells over there!", "Yay! So many shells!"],
      ["🏐", "I have a beach ball!", "Yay! Catch the ball!"],
      ["🍦", "I see an ice cream truck!", "Yay! Yummy ice cream!"]] },
    { ko: "무서워!", t: ["I'm scared!", "I'm so scared!", "I'm scared! Hold my hand!"], s: [
      ["🌊", "Here comes a big wave!", "It's okay! I am here!"],
      ["🦀", "A crab is coming!", "It's okay! It's a baby crab!"],
      ["💨", "The wind is so strong!", "It's okay! I got you!"],
      ["🐟", "Something is in the water!", "It's okay! It's a little fish!"],
      ["⛈️", "Boom! That was thunder!", "It's okay! Let's go inside!"]] },
    { ko: "찾았다!", t: ["I found it!", "Look! I found it!", "Yay! Look! I found it!"], s: [
      ["🐚", "Where is the pink shell?", "Wow! Good job!"],
      ["👒", "Where is my hat?", "Wow! That's my hat!"],
      ["🦀", "Where is the little crab?", "Wow! Hello, little crab!"],
      ["🪣", "Where is my bucket?", "Wow! Thank you so much!"],
      ["🏐", "Where is the ball?", "Wow! Let's play again!"]] }] },
  { k: "room", nm: "놀이방", who: "rabbit", bye: "You are a good friend! Bye bye!", x: [
    { ko: "내 차례야!", t: ["My turn!", "My turn, please!", "Can I have a turn, please?"], s: [
      ["🚗", "I have a toy car! Vroom!", "Here you go! Your turn!"],
      ["🎨", "I am painting a rainbow!", "Here you go! Paint with me!"],
      ["🥁", "I am playing the drum!", "Here you go! Boom, boom, boom!"],
      ["🧩", "I am doing a puzzle!", "Here you go! Find the piece!"],
      ["🫧", "I am blowing bubbles!", "Here you go! Blow, blow!"]] },
    { ko: "미안해!", t: ["I'm sorry!", "I'm so sorry!", "I'm sorry! Are you okay?"], s: [
      ["🧱", "Oh no! My tower fell down!", "It's okay! Let's build it again!"],
      ["🎨", "Oh no! You stepped on my picture!", "It's okay! I can draw again!"],
      ["🧸", "Hey! That's my teddy bear!", "It's okay! We can share!"],
      ["💦", "Oops! The water spilled!", "It's okay! Let's clean it up!"],
      ["🩹", "Ouch! You bumped my head!", "I'm okay now! Thank you!"]] },
    { ko: "같이 놀자!", t: ["Let's play!", "Let's play together!", "Can I play with you, please?"], s: [
      ["⚽", "I have a ball!", "Yes! Kick the ball!"],
      ["🧱", "I have so many blocks!", "Yes! Let's make a house!"],
      ["🎲", "I have a board game!", "Yes! You go first!"],
      ["🙈", "I like hide and seek!", "Yes! You hide! One, two, three!"],
      ["🪁", "I made a kite!", "Yes! Let's fly the kite!"]] }] },
  { k: "home", nm: "아침의 우리 집", who: "cat", bye: "Have a good day! Bye bye!", x: [
    { ko: "할 수 있어!", t: ["I can do it!", "I can do it myself!", "Don't worry! I can do it myself!"], s: [
      ["🪥", "Can you brush your teeth?", "Wow! So clean!"],
      ["👕", "Can you put on your shirt?", "Wow! You look great!"],
      ["🧦", "Can you put on your socks?", "Wow! One, two! Good job!"],
      ["👟", "Can you put on your shoes?", "Wow! Now you can run!"],
      ["🎒", "Can you carry your bag?", "Wow! You are so strong!"]] },
    { ko: "배고파!", t: ["I'm hungry!", "I'm so hungry!", "I'm so hungry! Let's eat!"], s: [
      ["🥣", "It's breakfast time!", "Me too! Here is your bowl!"],
      ["🍞", "I smell warm bread!", "Me too! Here is some bread!"],
      ["🍌", "Look! A yellow banana!", "Me too! Let's share it!"],
      ["🥞", "The pancakes are ready!", "Me too! Here is a big one!"],
      ["😋", "I hear your tummy! Rumble, rumble!", "Me too! Let's eat something yummy!"]] },
    { ko: "다 했어!", t: ["All done!", "I'm all done!", "Look! I'm all done!"], s: [
      ["🧼", "Please wash your hands!", "Good job! So clean!"],
      ["🥛", "Please drink your milk!", "Good job! You drank it all!"],
      ["🪮", "Please comb your hair!", "Good job! So pretty!"],
      ["🧦", "Please find your socks!", "Good job! There are two!"],
      ["🎒", "Please pack your bag!", "Good job! Let's go!"]] }] },
  { k: "bed", nm: "잠자는 방", who: "pig", bye: "Good night! Sweet dreams!", x: [
    { ko: "한 번 더!", t: ["One more time!", "One more time, please!", "Can we do it one more time?"], s: [
      ["📖", "The story is over!", "Okay! Let's read it again!"],
      ["🎵", "The song is over!", "Okay! La la la!"],
      ["🤗", "That was a big hug!", "Okay! Another big hug!"],
      ["🫧", "The bubbles are all gone!", "Okay! Here are more bubbles!"],
      ["🦆", "The duck went quack, quack!", "Okay! Quack, quack, quack!"]] },
    { ko: "졸려!", t: ["I'm sleepy!", "I'm so sleepy!", "I'm so sleepy. Good night!"], s: [
      ["🌙", "Look! The moon is up!", "Me too! Let's go to bed!"],
      ["🥱", "Oh! A big yawn!", "Me too! Let's lie down!"],
      ["🛏️", "Your bed is so soft!", "Me too! Close your eyes!"],
      ["🧸", "Your teddy bear is sleeping!", "Me too! Shh! Be quiet!"],
      ["💡", "I will turn off the light!", "Me too! Sweet dreams!"]] },
    { ko: "잘 자!", t: ["Good night!", "Good night! Sleep well!", "Good night! See you tomorrow!"], s: [
      ["🌙", "The moon is in the sky!", "The moon says good night!"],
      ["⭐", "The stars are in the sky!", "The stars say good night!"],
      ["🧸", "Teddy bear is in the bed!", "Teddy bear says good night!"],
      ["🦉", "The owl is in the tree!", "The owl says good night!"],
      ["🐷", "And I am in my bed!", "I say good night to you!"]] }] }];
// 녹음 이름: en_x_ 표현, en_xs_ 천천히 말한 표현, en_q_ 동물의 말, en_r_ 동물의 대답, en_by_ 인사
for (const d of DAY) { LINES['en_by_' + d.k] = d.bye; d.x.forEach((x, n) => { const id = d.k + n; x.t.forEach((t, l) => LINES['en_x_' + id + l] = LINES['en_xs_' + id + l] = t); x.s.forEach((s, i) => { LINES['en_q_' + id + i] = s[1]; LINES['en_r_' + id + i] = s[2] }) }) }

// 장소 배경. i: 몇 번째 이야기인지 (캠핑은 낮에서 밤으로 바뀐다)
const PLACE = (() => {
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`, c = (x, y, a, f, b = a) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`, p = (d, f, s = '') => `<path d="${d}" fill="${f}" ${s}/>`, ln = (d, k, w) => p(d, 'none', `stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`), at = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  const cloud = (x, y, s = 1) => at(x, y, s, c(0, 0, 70, '#fff', 30) + c(-20, -24, 38, '#fff') + c(28, -16, 30, '#fff')), pine = (x, y, s, k = '#2f8a57') => at(x, y, s, r(-10, -30, 20, 40, '#7a5230') + p('M0-230L-80-20H80Z', k) + p('M0-280L-62-110H62Z', k) + p('M0-320L-44-190H44Z', k)), bush = (x, y, s, k = '#4fae5a') => at(x, y, s, c(0, 0, 90, k, 55) + c(-60, 15, 60, k, 40) + c(60, 15, 60, k, 40));
  const wall = (a, b, f, l) => r(0, 0, 1600, 760, a) + r(0, 745, 1600, 255, f) + r(0, 735, 1600, 18, l) + [...Array(8)].map((_, i) => r(i * 200 + 90, 0, 20, 735, b)).join('');
  const win = (x, y, w, h, sky, g = '') => r(x - 14, y - 14, w + 28, h + 28, '#fff', 16) + r(x, y, w, h, sky, 6) + g + r(x + w / 2 - 6, y, 12, h, '#fff') + r(x, y + h / 2 - 6, w, 12, '#fff');
  const star = n => [...Array(n)].map((_, i) => c((i * 377 + 60) % 1600, (i * 149 + 30) % 420, 3 + i % 3 * 2, '#fff6c9')).join('');
  const D = {
    camp(i) {
      const s = [['#8fdcf0', '#9bd28b', '#6fbf68', '#57a857'], ['#a9d8ea', '#93c985', '#68b562', '#519e52'], ['#f7b27a', '#a58a86', '#7d8f5c', '#64804c'], ['#26346b', '#3b4d7c', '#35614f', '#2b5243'], ['#1c2858', '#33446f', '#2e5647', '#25483b']][Math.min(4, i)], n = i > 2;
      return r(0, 0, 1600, 1000, s[0]) + (n ? star(46) + c(1330, 150, 70, '#fff3b0') + c(1300, 130, 60, s[0]) : c(1380, 170, 85, i === 2 ? '#ff8a4c' : '#ffd447') + cloud(620, 130) + cloud(1040, 210, .8)) + p('M0 560L260 300L470 500L760 240L1060 520L1290 340L1600 580V700H0Z', s[1]) + [60, 190, 560, 700, 1010, 1470, 1570].map((x, j) => pine(x, 690, .8 + j % 3 * .16, n ? '#234c48' : j % 2 ? '#2f8a57' : '#3b9c62')).join('') + p('M0 660Q420 590 820 650T1600 640V1000H0Z', s[2]) + p('M0 820Q520 740 1000 830T1600 800V1000H0Z', s[3]) +
        at(1200, 690, 1.15, p('M0-210L-210 30H210Z', n ? '#d9822b' : '#ff9a3c') + p('M0-210L-62 30H62Z', n ? '#ffe08a' : '#7a4a22') + p('M0-210L-210 30H-130Z', '#e07a1f') + ln('M0-210V-236', '#7a4a22', 8)) + (i ? at(610, 800, 1.1, (i > 1 ? c(0, -10, 190, '#ffb34744', 110) : '') + ln('M-62 20L62-8M62 20L-62-8', '#7a4a22', 20) + p('M0-120Q62-50 44-12Q0 16-44-12Q-60-50-22-74Q-14-60-8-62Q-16-96 0-120Z', '#ff7a2f') + p('M2-66Q32-34 20-10Q0 4-20-10Q-26-34 2-66Z', '#ffd447')) : '')
    },
    park: () => r(0, 0, 1600, 1000, '#8fdcf0') + c(1400, 150, 85, '#ffd447') + cloud(480, 130) + cloud(980, 190, .8) + p('M0 600Q400 480 860 590T1600 560V1000H0Z', '#b8e68f') + bush(90, 640, 1.2) + bush(1520, 640, 1.1) + p('M0 700Q600 640 1600 700V1000H0Z', '#7cc962') + p('M300 860Q800 760 1380 850T1100 980H420Z', '#f3dca2') +
      at(1180, 720, 1, ln('M-150 40V-300M-40 40V-300', '#e5533d', 20) + r(-170, -190, 150, 22, '#ffc928', 8) + p('M-170-300L-95-390L-20-300Z', '#2f7de1') + p('M-25-180Q110-150 210 30H262Q150-190-25-222Z', '#ffc928') + ln('M-150-20H-40M-150-80H-40M-150-136H-40', '#e5533d', 12)) + at(640, 700, 1, ln('M-170 50L-120-260L-70 50M130 50L180-260L230 50M-120-260H180', '#3bab4b', 18) + ln('M-20-256V-40M60-256V-40', '#6b5a7a', 6) + r(-34, -44, 108, 18, '#e5533d', 8)),
    eat: () => wall('#ffe9c7', '#ffe0b3', '#d99a5b', '#b9763c') + win(230, 130, 330, 260, '#a9e2f4', cloud(380, 250, .7)) + win(1040, 130, 330, 260, '#a9e2f4', cloud(1230, 230, .6)) + [500, 800, 1100].map(x => ln(`M${x} 0V90`, '#6b4a2f', 6) + p(`M${x - 70} 150Q${x} 40 ${x + 70} 150Z`, '#e5533d') + c(x, 152, 22, '#fff3b0', 16)).join('') + r(690, 230, 220, 150, '#3f5d4c', 10) + ln('M724 270H850M724 305H876M724 340H820', '#fff', 8) + p('M0 830H1600V1000H0Z', '#e5533d') + [...Array(16)].map((_, i) => r(i * 100, 830, 50, 170, '#fff5e6')).join('') + r(0, 815, 1600, 24, '#b9402c'),
    mart: () => wall('#e3f3fb', '#d6ebf6', '#e9edf2', '#b9c6d4') + [[120, 0], [620, 1], [1120, 2]].map(([x, j]) => r(x, 170, 380, 565, '#c98d55', 12) + [0, 1, 2].map(y => r(x + 18, 200 + y * 178, 344, 150, '#8f5f34', 6) + [...Array(5)].map((_, q) => (y + j) % 3 === 0 ? c(x + 58 + q * 66, 306 + y * 178, 30, ['#e5352b', '#ff9a3c', '#8ccf4d'][j]) : (y + j) % 3 === 1 ? r(x + 36 + q * 66, 240 + y * 178, 46, 104, ['#2f7de1', '#ffc928', '#f2738a'][q % 3], 8) : r(x + 32 + q * 66, 268 + y * 178, 54, 76, ['#3bab4b', '#fff', '#a77be0'][q % 3], 6)).join('')).join('')).join('') + r(0, 40, 1600, 70, '#e5533d') + [...Array(16)].map((_, i) => p(`M${i * 100} 110h100q0 46-50 46t-50-46`, i % 2 ? '#fff' : '#e5533d')).join(''),
    beach: () => r(0, 0, 1600, 1000, '#8fdcf0') + c(1380, 160, 90, '#ffd447') + cloud(420, 140) + cloud(900, 200, .8) + r(0, 440, 1600, 300, '#3aa7dd') + p('M0 520q50-26 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V760H0Z', '#57bdea') + at(980, 440, .9, p('M-90 0H90L60 44H-60Z', '#e5533d') + ln('M0 0V-170', '#7a4a22', 10) + p('M10-165L110-20H10Z', '#fff')) + p('M0 690Q300 640 640 700T1200 690T1600 670V1000H0Z', '#fff') + p('M0 715Q300 665 640 725T1200 715T1600 695V1000H0Z', '#f7dfa0') + at(1400, 850, 1.2, ln('M0 20L-30-260', '#fff', 14) + p('M-210-170Q-170-340-34-300Q110-330 140-220Z', '#e5533d') + p('M-130-188Q-110-310-34-300Q30-300 40-206Z', '#fff')) + at(250, 880, 1, r(-90, -90, 180, 90, '#e5bf6b', 6) + p('M-90-90v-34h34v20h34v-20h44v20h34v-20h34v34Z', '#e5bf6b') + p('M-20 0v-40a20 20 0 0 1 40 0V0Z', '#b98d42')),
    room: () => wall('#fff0d6', '#ffe8c2', '#f0c98d', '#d7a35c') + win(620, 120, 360, 270, '#a9e2f4', cloud(780, 240, .7)) + ln('M0 60Q400 150 800 60T1600 60', '#b98d5a', 5) + [...Array(12)].map((_, i) => p(`M${i * 136 + 30} 88h70l-35 62Z`, ['#e5533d', '#ffc928', '#3bab4b', '#2f7de1'][i % 4])).join('') + r(120, 430, 360, 305, '#fff', 14) + [0, 1].map(y => [0, 1, 2].map(x => r(138 + x * 112, 450 + y * 140, 100, 124, ['#f2738a', '#57bdea', '#ffd447', '#8ccf4d', '#a77be0', '#ff9a3c'][y * 3 + x], 8)).join('')).join('') + c(900, 900, 560, '#bfe3f7', 90) + at(1330, 740, 1, r(-150, -80, 90, 90, '#e5533d', 8) + r(-50, -80, 90, 90, '#2f7de1', 8) + r(50, -80, 90, 90, '#ffc928', 8) + r(-100, -174, 90, 90, '#3bab4b', 8) + r(0, -174, 90, 90, '#a77be0', 8) + p('M-60-182L-5-262L50-182Z', '#e5533d')),
    home: () => wall('#fff6cf', '#ffefb5', '#e9c08d', '#cf9a5c') + win(560, 110, 440, 320, '#a9e2f4', c(880, 210, 58, '#ffd447') + cloud(690, 300, .7)) + p('M520 80H640Q630 300 540 470H520Z', '#ff9f8a') + p('M1040 80H920Q930 300 1020 470H1040Z', '#ff9f8a') + r(500, 66, 560, 20, '#b9763c', 10) + r(1180, 250, 260, 485, '#a86a3c', 10) + r(1204, 276, 212, 200, '#bd7c4a', 8) + r(1204, 496, 212, 215, '#bd7c4a', 8) + c(1400, 500, 14, '#ffd447') + r(90, 560, 420, 175, '#fff', 20) + r(70, 480, 40, 270, '#b9763c', 12) + r(120, 530, 150, 70, '#d8ecf9', 30) + r(240, 570, 280, 165, '#7cc3ee', 20) + c(820, 890, 420, '#ffd9a0', 66),
    bed: () => wall('#56629f', '#5b68a8', '#6b5a8c', '#47406e') + win(600, 110, 400, 300, '#1f2a5c', star(0) + [[640, 150], [720, 220], [680, 330], [930, 160], [960, 300], [860, 360]].map(([x, y]) => c(x, y, 6, '#fff6c9')).join('') + c(900, 220, 48, '#fff3b0') + c(880, 206, 42, '#1f2a5c')) + r(1060, 440, 470, 300, '#a86a3c', 24) + r(1080, 560, 440, 190, '#fff', 24) + r(1060, 620, 480, 130, '#f2a0b5', 20) + r(1350, 530, 150, 70, '#eaf3fb', 30) + at(300, 735, 1, r(-90, -170, 180, 170, '#a86a3c', 10) + c(0, -96, 10, '#ffd447') + ln('M0-170V-250', '#ffd447', 12) + c(0, -280, 190, '#ffe08a33', 150) + p('M-70-240L-40-340H40L70-240Z', '#ffe08a')) + c(760, 890, 430, '#8779b5', 66),
  };
  return (k, i = 0) => `<svg id="bd" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${D[k](i)}</svg>`;
})();
