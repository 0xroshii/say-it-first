// Pinyin: "." joins syllables of one word, a space separates words. Five cards = one day.
const DECK = [
 // Day 1: starters
 {id:'bukeqi',hz:'不客气',py:'bú kè.qi',en:"you're welcome",pic:'🙏',cue:'Someone thanks you. Answer them.',hear:'谢谢！',ex:['谢谢！不客气！','Xièxie! Bú kèqi!','Thanks! You’re welcome!'],tip:'bú rises here because kè falls right after it.'},
 {id:'liu',hz:'六',py:'liù',en:'six',dots:6,cue:'How many dots?',ex:['六点','liù diǎn','six o’clock'],tip:'One quick falling sound. Not liǎng (two of something), not jiǔ (nine).'},
 {id:'jia',hz:'加',py:'jiā',en:'plus',pic:'3 + 4',cue:'Say only the sign in the middle.',ex:['三加四','sān jiā sì','3 + 4'],tip:'High and level, with no n at the end. Minus is jiǎn.'},
 {id:'jian',hz:'减',py:'jiǎn',en:'minus',pic:'9 − 5',cue:'Say only the sign in the middle.',ex:['九减五','jiǔ jiǎn wǔ','9 − 5'],tip:'Low dip, and finish on the n. Plus is jiā.'},
 {id:'ling',hz:'零',py:'líng',en:'zero',pic:'10 − 10',cue:'Say the answer.',ex:['十减十是零','shí jiǎn shí shì líng','10 − 10 is 0'],tip:'Rises, like asking “líng?”'},
 // Day 2: numbers that get swapped
 {id:'si',hz:'四',py:'sì',en:'four',dots:4,cue:'How many dots?',ex:['四个人','sì ge rén','four people'],tip:'Sharp fall, tongue flat behind the teeth. Ten is shí.'},
 {id:'shi',hz:'十',py:'shí',en:'ten',dots:10,cue:'How many dots?',ex:['十块钱','shí kuài qián','ten yuan'],tip:'Rises, tongue curled back for sh. Four is sì.'},
 {id:'jiu',hz:'九',py:'jiǔ',en:'nine',dots:9,cue:'How many dots?',ex:['九点','jiǔ diǎn','nine o’clock'],tip:'Low dip. Six is liù, which falls.'},
 {id:'qi',hz:'七',py:'qī',en:'seven',dots:7,cue:'How many dots?',ex:['七点','qī diǎn','seven o’clock'],tip:'High and level from start to finish.'},
 {id:'liang',hz:'两',py:'liǎng',en:'two (of something)',pic:'🥤🥤',cue:'You want two cups. Say the “two” that goes before bēi.',ex:['请给我两杯水','Qǐng gěi wǒ liǎng bēi shuǐ','Please give me two cups of water'],tip:'Use liǎng before a measure word like bēi. Use èr for counting.'},
 // Day 3: polite phrases
 {id:'xiexie',hz:'谢谢',py:'xiè.xie',en:'thank you',pic:'🎁',cue:'A friend hands you a gift. What do you say?',ex:['谢谢你','xièxie nǐ','thank you'],tip:'Fall on the first, then a short light second.'},
 {id:'duibuqi',hz:'对不起',py:'duì.bu.qǐ',en:'sorry',pic:'🫢',cue:'You step on someone’s foot. Apologise.',ex:['对不起，我不知道','Duìbuqǐ, wǒ bù zhīdào','Sorry, I don’t know'],tip:'The middle bu is short and light.'},
 {id:'meiguanxi',hz:'没关系',py:'méi guān.xi',en:'it’s okay, no problem',pic:'🙂',cue:'Someone apologises to you. Tell them it’s fine.',hear:'对不起！',ex:['没关系，再见','Méi guānxi, zàijiàn','It’s okay, goodbye'],tip:'This answers “sorry”. Bú kèqi answers “thanks”.'},
 {id:'qingwen',hz:'请问',py:'qǐng.wèn',en:'excuse me, may I ask',pic:'🙋',cue:'You want to ask a stranger a question. How do you start?',ex:['请问，超市在哪儿？','Qǐngwèn, chāoshì zài nǎr?','Excuse me, where is the supermarket?'],tip:'Dip low, then fall.'},
 {id:'zaijian',hz:'再见',py:'zài.jiàn',en:'goodbye',pic:'👋',cue:'You are leaving. What do you say?',ex:['再见，明天见','Zàijiàn, míngtiān jiàn','Goodbye, see you tomorrow'],tip:'Two falls in a row.'},
 // Day 4: wanting and paying
 {id:'yao',hz:'要',py:'yào',en:'want',pic:'👉🥤',cue:'“I ___ a cup of water.” Say the missing word.',ex:['我要一杯水','Wǒ yào yì bēi shuǐ','I want a cup of water'],tip:'Pick wǒ yào or qǐng gěi wǒ, never both together.'},
 {id:'xihuan',hz:'喜欢',py:'xǐ.huan',en:'like',pic:'😊🐱',cue:'“I ___ cats.” Say the missing word.',ex:['我喜欢猫','Wǒ xǐhuan māo','I like cats'],tip:'Dip, then a light huan. No shì before it.'},
 {id:'buyao',hz:'不要',py:'bú.yào',en:'don’t want',pic:'🙅🍵',cue:'“I ___ tea.” You do not want any.',ex:['我不要茶','Wǒ búyào chá','I don’t want tea'],tip:'bú rises here because yào falls right after it.'},
 {id:'duoshao',hz:'多少',py:'duō.shao',en:'how much, how many',pic:'🏷️❓',cue:'You want the price. Say “how much”, without the word for money.',ex:['多少钱？','Duōshao qián?','How much money?'],tip:'High and level, then a light shao.'},
 {id:'gui',hz:'贵',py:'guì',en:'expensive',pic:'💸',cue:'A bottle of water costs ¥200. Describe the price.',ex:['太贵了','Tài guì le','Too expensive'],tip:'One falling sound, close to “gway”.'},
 // Day 5: food and drink
 {id:'shui',hz:'水',py:'shuǐ',en:'water',pic:'💧',cue:'Name it. You drink it.',ex:['我想喝水','Wǒ xiǎng hē shuǐ','I’d like to drink water'],tip:'Low dip, close to “shway”.'},
 {id:'cha',hz:'茶',py:'chá',en:'tea',pic:'🍵',cue:'Name this drink.',ex:['我想喝茶','Wǒ xiǎng hē chá','I’d like to drink tea'],tip:'Rises.'},
 {id:'mifan',hz:'米饭',py:'mǐ.fàn',en:'cooked rice',pic:'🍚',cue:'Name this food.',ex:['我吃米饭','Wǒ chī mǐfàn','I eat rice'],tip:'Dip low, then fall.'},
 {id:'haochi',hz:'好吃',py:'hǎo.chī',en:'tasty',pic:'😋🥟',cue:'The food is great. Describe it.',ex:['这个很好吃','Zhège hěn hǎochī','This is tasty'],tip:'Low dip, then high and level.'},
 {id:'beizi',hz:'杯子',py:'bēi.zi',en:'cup',pic:'☕',cue:'Name the cup, not the drink.',ex:['这是我的杯子','Zhè shì wǒ de bēizi','This is my cup'],tip:'bēi is high and level. Not bǎi, a hundred.'},
 // Day 6: pointing and describing
 {id:'zhege',hz:'这个',py:'zhè.ge',en:'this one',pic:'👇🍎',cue:'Point at the apple right next to you. “I want ___.”',ex:['我要这个','Wǒ yào zhège','I want this one'],tip:'zhè is near you. nà is over there.'},
 {id:'nage',hz:'那个',py:'nà.ge',en:'that one',pic:'👉　　🍎',cue:'Point at the apple far away. “I want ___.”',ex:['我不要那个','Wǒ búyào nàge','I don’t want that one'],tip:'nà is over there. zhè is near you.'},
 {id:'mao',hz:'猫',py:'māo',en:'cat',pic:'🐱',cue:'Name this animal.',ex:['这只猫很可爱','Zhè zhī māo hěn kě’ài','This cat is cute'],tip:'High and level. In the sentence, no duō after hěn.'},
 {id:'gou',hz:'狗',py:'gǒu',en:'dog',pic:'🐶',cue:'Name this animal.',ex:['那只狗很可爱','Nà zhī gǒu hěn kě’ài','That dog is cute'],tip:'Low dip.'},
 {id:'piaoliang',hz:'漂亮',py:'piào.liang',en:'pretty',pic:'👗✨',cue:'The dress looks lovely. Describe it. Two syllables.',ex:['这件衣服很漂亮','Zhè jiàn yīfu hěn piàoliang','This piece of clothing is pretty'],tip:'Fall, then a light liang.'},
 // Day 7: time
 {id:'jintian',hz:'今天',py:'jīn.tiān',en:'today',pic:'📅',cue:'Not yesterday, not tomorrow. Which day?',ex:['今天很冷','Jīntiān hěn lěng','Today is cold'],tip:'Both high and level.'},
 {id:'mingtian',hz:'明天',py:'míng.tiān',en:'tomorrow',pic:'📅➡️',cue:'The day after today.',ex:['明天见','Míngtiān jiàn','See you tomorrow'],tip:'Rise, then stay high.'},
 {id:'zuotian',hz:'昨天',py:'zuó.tiān',en:'yesterday',pic:'⬅️📅',cue:'The day before today.',ex:['昨天下雨了','Zuótiān xià yǔ le','It rained yesterday'],tip:'Rise, then stay high.'},
 {id:'xianzai',hz:'现在',py:'xiàn.zài',en:'now',pic:'⏱️',cue:'Not later. At this moment.',ex:['现在几点？','Xiànzài jǐ diǎn?','What time is it now?'],tip:'Two falls in a row.'},
 {id:'zaoshang',hz:'早上',py:'zǎo.shang',en:'early morning',pic:'🌅',cue:'The sun is coming up. Which part of the day?',ex:['早上好','Zǎoshang hǎo','Good morning'],tip:'Dip, then a light shang.'},
 // Day 8: getting around
 {id:'qu',hz:'去',py:'qù',en:'go',pic:'🚶➡️🏪',cue:'“I ___ to the supermarket.” Say the missing word.',ex:['我去超市','Wǒ qù chāoshì','I’m going to the supermarket'],tip:'Say “chee”, then round your lips. Falls.'},
 {id:'che',hz:'车',py:'chē',en:'car, vehicle',pic:'🚗',cue:'Name it with the short everyday word.',ex:['我的车在这儿','Wǒ de chē zài zhèr','My car is here'],tip:'High and level, close to “chuh”.'},
 {id:'yiyuan',hz:'医院',py:'yī.yuàn',en:'hospital',pic:'🏥',cue:'Name this place.',ex:['医院在哪儿？','Yīyuàn zài nǎr?','Where is the hospital?'],tip:'High and level, then fall.'},
 {id:'chaoshi',hz:'超市',py:'chāo.shì',en:'supermarket',pic:'🛒',cue:'Where do you buy groceries?',ex:['我在超市','Wǒ zài chāoshì','I’m at the supermarket'],tip:'High and level, then fall.'},
 {id:'nar',hz:'哪儿',py:'nǎr',en:'where',pic:'📍❓',cue:'You are lost. Which question word do you need? One syllable.',ex:['你在哪儿？','Nǐ zài nǎr?','Where are you?'],tip:'Low dip asks “where”. A falling nàr means “there”.'}
];
