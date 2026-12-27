// Thai (th-TH) pack for Say It First: 120 spoken words & phrases (24 days x 5) + 6 grammar chapters (24 drills).
// Romanization: Paiboon-style with tone marks (mid unmarked, low à, falling â, high á, rising ǎ) and hyphens between syllables.
var LANG_PACKS = LANG_PACKS || {};
LANG_PACKS['th-TH'] = {
  name: 'Thai',
  scriptName: 'Thai script',
  voiceHint: 'Thai (Thailand)',
  manifest: 'audio/manifest-th.json',
  audioDir: 'audio/th/',
  deck: [
    // Day 1: First words
    {id:'th_sawasdee',hz:'สวัสดีครับ',py:'sà-wàt-dii khráp',en:'hello (polite)',pic:'👋🙂',cue:'You walk into a shop and greet someone politely.',ex:['สวัสดีครับ สบายดีไหม','sà-wàt-dii khráp, sà-baai-dii mǎi','Hello, how are you?'],tip:'Men end with khráp (high); women end with khâ (falling).'},
    {id:'th_khopkhun',art:'xiexie',hz:'ขอบคุณ',py:'khɔ̀ɔp-khun',en:'thank you',pic:'🎁',cue:'A friend hands you a gift. What do you say?',ex:['ขอบคุณมากครับ','khɔ̀ɔp-khun mâak khráp','Thank you very much'],tip:'Low tone on khɔ̀ɔp, mid tone on khun. Add khráp/khâ to be extra polite.'},
    {id:'th_yindii',art:'bukeqi',hz:'ยินดีครับ',py:'yin-dii khráp',en:'you’re welcome, happy to help',pic:'🙏',cue:'Someone thanks you warmly. Answer them.',hear:'ขอบคุณมากครับ',ex:['ขอบคุณครับ ยินดีครับ','khɔ̀ɔp-khun khráp, yin-dii khráp','Thanks! You’re welcome!'],tip:'Two steady mid tones (yin-dii), literally “glad / pleased”. Women say yin-dii khâ.'},
    {id:'th_khothot',art:'duibuqi',hz:'ขอโทษ',py:'khɔ̌ɔ-thôot',en:'sorry, excuse me',pic:'🫢',cue:'You bump into someone on the sidewalk. Apologise.',ex:['ขอโทษครับ ผมไม่รู้','khɔ̌ɔ-thôot khráp, phǒm mâi rúu','Sorry, I don’t know'],tip:'Rising khɔ̌ɔ, then falling thôot. Works for both “sorry” and “excuse me”.'},
    {id:'th_maipenrai',art:'meiguanxi',hz:'ไม่เป็นไร',py:'mâi pen rai',en:'no problem, it’s okay',pic:'🙂',cue:'Someone apologises to you. Tell them it’s totally fine.',hear:'ขอโทษครับ',ex:['ไม่เป็นไรครับ','mâi pen rai khráp','No problem at all'],tip:'Falling mâi, then two smooth mid tones. Also answers “thank you” casually.'},

    // Day 2: Polite essentials
    {id:'th_khothaam',art:'qingwen',hz:'ขอถามหน่อย',py:'khɔ̌ɔ thǎam nɔ̀i',en:'excuse me, may I ask?',pic:'🙋',cue:'You want to ask a stranger a quick question. How do you open?',ex:['ขอถามหน่อยครับ ห้องน้ำอยู่ที่ไหน','khɔ̌ɔ thǎam nɔ̀i khráp, hɔ̂ng-náam yùu thîi-nǎi','Excuse me, where is the bathroom?'],tip:'Rising khɔ̌ɔ, rising thǎam, low nɔ̀i (“a little” softens any request).'},
    {id:'th_laakon',art:'zaijian',hz:'ลาก่อน',py:'laa-kɔ̀ɔn',en:'goodbye',pic:'👋',cue:'You are heading off and saying goodbye.',ex:['ลาก่อน เจอกันใหม่','laa-kɔ̀ɔn, jəə kan mài','Goodbye, see you again'],tip:'Mid laa, low kɔ̀ɔn. Between friends, “pai kɔ̀ɔn ná” (going first!) is also common.'},
    {id:'th_chai',hz:'ใช่',py:'châi',en:'yes, that’s right',pic:'✅',cue:'Someone asks if this is your bag. Confirm: “Yes, right.”',ex:['ใช่ครับ อันนี้','châi khráp, an níi','Yes, this one'],tip:'Sharp falling tone. Opposite is mâi châi (not right).'},
    {id:'th_mai',hz:'ไม่',py:'mâi',en:'no, not',pic:'🙅',cue:'Put this word before any verb or adjective to say “not”.',ex:['ไม่เอาครับ','mâi ao khráp','No thanks (I don’t want it)'],tip:'Falling tone. Watch out: rising mǎi at the end of a sentence turns it into a question!'},
    {id:'th_karuna',hz:'กรุณา',py:'kà-rú-naa',en:'please (polite)',pic:'🙏✨',cue:'Make a polite request sound extra courteous: “___ wait a moment.”',ex:['กรุณารอสักครู่','kà-rú-naa rɔɔ sàk-khrûu','Please wait a moment'],tip:'Low, high, mid. In casual speech, adding nɔ̀i at the end also means “please”.'},

    // Day 3: Rescue phrases
    {id:'th_maikhaojai',hz:'ไม่เข้าใจ',py:'mâi khâo-jai',en:'I don’t understand',pic:'👂😵‍💫',cue:'Someone speaks fast Thai to you. Tell them you don’t understand.',hear:'วันนี้คุณอยากไปกินข้าวที่ไหนครับ',ex:['ขอโทษครับ ผมไม่เข้าใจ','khɔ̌ɔ-thôot khráp, phǒm mâi khâo-jai','Sorry, I don’t understand'],tip:'Falling mâi, falling khâo, mid jai (“enter the heart”).'},
    {id:'th_phuutchaa',hz:'พูดช้าๆ หน่อย',py:'phûut cháa-cháa nɔ̀i',en:'speak a bit slower please',pic:'🐢🗣️',cue:'They are speaking too fast. Ask them to slow down.',hear:'คุณมาจากประเทศไหนครับ มาเที่ยวเมืองไทยกี่วันแล้ว',ex:['ช่วยพูดช้าๆ หน่อยครับ','chûai phûut cháa-cháa nɔ̀i khráp','Please help speak a bit slower'],tip:'Falling phûut, two high cháa-cháa, low nɔ̀i. Repeating cháa makes it softer.'},
    {id:'th_iikthii',hz:'พูดอีกครั้งได้ไหม',py:'phûut ìik khráng dâi mǎi',en:'can you say it again?',pic:'🔁🗣️',cue:'You missed what they said. Ask them to repeat it.',ex:['ขอโทษ พูดอีกครั้งได้ไหม','khɔ̌ɔ-thôot, phûut ìik khráng dâi mǎi','Sorry, can you say that again?'],tip:'ìik khráng = one more time; dâi mǎi = can you?'},
    {id:'th_anniiarai',hz:'อันนี้คืออะไร',py:'an níi khʉʉ à-rai',en:'what is this?',pic:'📝❓',cue:'You point at a dish on the menu and ask what it is.',ex:['อันนี้คืออะไรครับ','an níi khʉʉ à-rai khráp','What is this?'],tip:'an níi = this thing, khʉʉ = is, à-rai = what.'},
    {id:'th_nidnoi',hz:'นิดหน่อย',py:'nít-nɔ̀i',en:'a little bit',pic:'🤏',cue:'Someone asks if you speak Thai. Answer “just a little bit”.',hear:'พูดภาษาไทยได้ไหมครับ',ex:['พูดได้นิดหน่อยครับ','phûut dâi nít-nɔ̀i khráp','I can speak a little bit'],tip:'High nít, low nɔ̀i. Very handy for spice level too: phèt nít-nɔ̀i (a little spicy).'},

    // Day 4: Wanting & choosing
    {id:'th_yaak',hz:'อยาก',py:'yàak',en:'want (to do)',pic:'👉✨',cue:'“I ___ to eat Thai food.” Say the “want to” word.',ex:['ผมอยากกินข้าว','phǒm yàak kin khâao','I want to eat'],tip:'Low tone. Use yàak before verbs; use ao for things you want to take or order.'},
    {id:'th_maiao',hz:'ไม่เอา',py:'mâi ao',en:'don’t want, no thanks',pic:'🙅🍵',cue:'A street vendor offers you something you don’t want. Politely decline.',ex:['ไม่เอาครับ ขอบคุณ','mâi ao khráp, khɔ̀ɔp-khun','No thanks'],tip:'Falling mâi, mid ao. Add khráp/khâ so it sounds friendly, never abrupt.'},
    {id:'th_choop',hz:'ชอบ',py:'chɔ̂ɔp',en:'like',pic:'😊❤️',cue:'“I ___ Thai tea.” Say the missing verb.',ex:['ผมชอบชาไทยมาก','phǒm chɔ̂ɔp chaa thai mâak','I really like Thai tea'],tip:'Long falling vowel chɔ̂ɔp.'},
    {id:'th_annii',hz:'อันนี้',py:'an níi',en:'this one',pic:'👇🍎',cue:'Point at the item right in front of you. “I’ll take ___.”',ex:['เอาอันนี้ครับ','ao an níi khráp','I’ll take this one'],tip:'Mid an (generic classifier), high níi (this).'},
    {id:'th_annan',hz:'อันนั้น',py:'an nán',en:'that one',pic:'👉　　🍎',cue:'Point at the item farther away. “Not this, ___.”',ex:['เอาอันนั้นสองอัน','ao an nán sɔ̌ɔng an','I’ll take two of that one'],tip:'Mid an, high nán (that).'},

    // Day 5: Everyday drinks
    {id:'th_naam',art:'shui',hz:'น้ำ',py:'náam',en:'water',pic:'💧',cue:'Name it. Essential in Thai heat.',ex:['ขอน้ำเปล่าหนึ่งขวด','khɔ̌ɔ náam plào nʉ̀ng khùat','One bottle of plain water please'],tip:'High tone náam. Plain drinking water is náam plào.'},
    {id:'th_chaa',art:'cha',hz:'ชา',py:'chaa',en:'tea',pic:'🍵',cue:'Name this drink.',ex:['ขอชาเย็นหนึ่งแก้ว','khɔ̌ɔ chaa yen nʉ̀ng kɛ̂ɛo','One iced tea please'],tip:'Long mid tone chaa. Hot is rɔ́ɔn, iced is yen.'},
    {id:'th_kaafae',hz:'กาแฟ',py:'kaa-fɛɛ',en:'coffee',pic:'☕',cue:'Your morning pick-me-up.',ex:['ขอกาแฟเย็นไม่หวาน','khɔ̌ɔ kaa-fɛɛ yen mâi wǎan','One iced coffee, not sweet'],tip:'Two long mid tones. Add mâi wǎan if you don’t want sugar.'},
    {id:'th_nom',art:'niunai',hz:'นม',py:'nom',en:'milk',pic:'🥛',cue:'Name this drink.',ex:['ไม่ใส่นมครับ','mâi sài nom khráp','No milk, please'],tip:'Short mid tone nom.'},
    {id:'th_kaeo',art:'beizi',hz:'แก้ว',py:'kɛ̂ɛo',en:'glass, cup',pic:'🥤',cue:'Name the cup or glass (also the classifier for drinks).',ex:['ขอน้ำสองแก้ว','khɔ̌ɔ náam sɔ̌ɔng kɛ̂ɛo','Two glasses of water please'],tip:'Long falling tone kɛ̂ɛo. Order drinks with number + kɛ̂ɛo.'},

    // Day 6: Cold drinks & bar
    {id:'th_bia',art:'pijiu',hz:'เบียร์',py:'bia',en:'beer',pic:'🍺',cue:'Name this cold bar drink.',ex:['ขอเบียร์เย็นหนึ่งขวด','khɔ̌ɔ bia yen nʉ̀ng khùat','One cold beer please'],tip:'Smooth mid tone bia.'},
    {id:'th_khoolaa',art:'kele',hz:'โคล่า',py:'khoo-lâa',en:'cola',pic:'🥤',cue:'Name this fizzy dark soda.',ex:['ขอโคล่าใส่น้ำแข็ง','khɔ̌ɔ khoo-lâa sài náam-khɛ̌ng','Cola with ice please'],tip:'Mid khoo, falling lâa.'},
    {id:'th_naam_at_lom',art:'qishui',hz:'น้ำอัดลม',py:'náam àt-lom',en:'soda, soft drink',pic:'🫧🥤',cue:'General word for any fizzy soft drink.',ex:['มีน้ำอัดลมไหมครับ','mii náam àt-lom mǎi khráp','Do you have soft drinks?'],tip:'Literally “water packed with air”: high náam, low àt, mid lom.'},
    {id:'th_naam_rae_mii_fong',art:'qipaoshui',hz:'น้ำแร่มีฟอง',py:'náam-rɛ̂ɛ mii fɔɔng',en:'sparkling water',pic:'✨💧',cue:'Mineral water with bubbles.',ex:['ขอน้ำแร่มีฟองหนึ่งขวด','khɔ̌ɔ náam-rɛ̂ɛ mii fɔɔng nʉ̀ng khùat','One bottle of sparkling water please'],tip:'náam-rɛ̂ɛ = mineral water; mii fɔɔng = has bubbles.'},
    {id:'th_soodaa',art:'sudashui',hz:'โซดา',py:'soo-daa',en:'soda water, club soda',pic:'🫧',cue:'Plain carbonated mixer water, super common in Thailand.',ex:['ขอโซดามะนาว','khɔ̌ɔ soo-daa má-naao','Lime soda please'],tip:'Two long mid tones. soo-daa má-naao (lime soda) is a Thai café classic.'},

    // Day 7: Staples & dishes
    {id:'th_khaao',art:'mifan',hz:'ข้าว',py:'khâao',en:'rice; meal',pic:'🍚',cue:'Name this staple food (also means a meal in general).',ex:['กินข้าวหรือยัง','kin khâao rʉ̌ʉ yang','Have you eaten yet?'],tip:'Long falling khâao. White (color) is rising khǎao.'},
    {id:'th_kiao',art:'jiaozi',hz:'เกี๊ยว',py:'kíao',en:'dumplings, wontons',pic:'🥟',cue:'Name these filled pockets.',ex:['ขอเกี๊ยวน้ำหนึ่งชาม','khɔ̌ɔ kíao náam nʉ̀ng chaam','One bowl of wonton soup please'],tip:'High tone kíao. Boiled in soup is kíao náam; fried is kíao thɔ̂ɔt.'},
    {id:'th_saalaapao',art:'baozi',hz:'ซาลาเปา',py:'saa-laa-pao',en:'steamed bun',pic:'🥯',cue:'Name this soft steamed bun.',ex:['เอาซาลาเปาสองลูก','ao saa-laa-pao sɔ̌ɔng lûuk','Two steamed buns please'],tip:'Three steady mid tones: saa-laa-pao.'},
    {id:'th_kuaitiao',hz:'ก๋วยเตี๋ยว',py:'kǔai-tǐao',en:'noodles, noodle soup',pic:'🍜',cue:'Thailand’s iconic street-food noodle dish.',ex:['ก๋วยเตี๋ยวอร่อยมาก','kǔai-tǐao à-rɔ̀i mâak','The noodles are delicious'],tip:'Two rising tones: kǔai-tǐao.'},
    {id:'th_kai',hz:'ไก่',py:'kài',en:'chicken',pic:'🍗',cue:'Name this meat.',ex:['ขอข้าวผัดไก่','khɔ̌ɔ khâao-phàt kài','Chicken fried rice please'],tip:'Low tone kài. Egg is khài (aspirated k, low tone).'},

    // Day 8: Fruit & sweets
    {id:'th_aeppoen',art:'pingguo',hz:'แอปเปิ้ล',py:'ɛ́ɛp-pə̂n',en:'apple',pic:'🍎',cue:'Name this fruit.',ex:['แอปเปิ้ลนี้หวานมาก','ɛ́ɛp-pə̂n níi wǎan mâak','This apple is very sweet'],tip:'High ɛ́ɛp, falling pə̂n.'},
    {id:'th_phonlamai',art:'shuiguo',hz:'ผลไม้',py:'phǒn-lá-mái',en:'fruit',pic:'🍉🥭',cue:'One word for all fresh fruit at a market stall.',ex:['ผมชอบกินผลไม้','phǒm chɔ̂ɔp kin phǒn-lá-mái','I like eating fruit'],tip:'Rising phǒn, high lá, high mái.'},
    {id:'th_chokkolat',art:'qiaokeli',hz:'ช็อกโกแลต',py:'chɔ́k-koo-lɛ́t',en:'chocolate',pic:'🍫',cue:'Name this sweet treat.',ex:['ขอไอศกรีมช็อกโกแลต','khɔ̌ɔ ai-sà-kriim chɔ́k-koo-lɛ́t','Chocolate ice cream please'],tip:'High chɔ́k, mid koo, high lɛ́t.'},
    {id:'th_waan',hz:'หวาน',py:'wǎan',en:'sweet',pic:'🍯',cue:'Describe the taste of sugar or ripe mango.',ex:['เอาหวานน้อยครับ','ao wǎan nɔ́ɔi khráp','Less sweet, please'],tip:'Rising wǎan. wǎan nɔ́ɔi (“less sweet”) is magic at Thai drink stalls.'},
    {id:'th_naamkhaeng',hz:'น้ำแข็ง',py:'náam-khɛ̌ng',en:'ice',pic:'🧊',cue:'You want your drink chilled. Name what goes in the glass.',ex:['ไม่ใส่น้ำแข็งครับ','mâi sài náam-khɛ̌ng khráp','No ice, please'],tip:'High náam (water) + rising khɛ̌ng (hard).'},

    // Day 9: At the table
    {id:'th_aroi',hz:'อร่อย',py:'à-rɔ̀i',en:'delicious, tasty',pic:'😋🍜',cue:'The food is amazing. Tell the cook!',ex:['อาหารนี้อร่อยมาก','aa-hǎan níi à-rɔ̀i mâak','This food is delicious'],tip:'Two low tones: à-rɔ̀i.'},
    {id:'th_phet',hz:'เผ็ด',py:'phèt',en:'spicy',pic:'🌶️',cue:'Describe chili heat. Use with mâi for “not spicy”.',ex:['ไม่เผ็ดนะครับ','mâi phèt ná khráp','Not spicy, please'],tip:'Short low tone with a puff of air: phèt.'},
    {id:'th_hiu',hz:'หิว',py:'hǐu',en:'hungry',pic:'🍽️😋',cue:'Your stomach is growling. How do you feel?',ex:['ผมหิวข้าวมาก','phǒm hǐu khâao mâak','I’m very hungry'],tip:'Rising tone hǐu. Thirsty is hǐu náam (“hungry for water”).'},
    {id:'th_im',hz:'อิ่ม',py:'ìm',en:'full (after eating)',pic:'😌🍽️',cue:'You can’t eat another bite. How do you feel?',ex:['อิ่มแล้วครับ','ìm lɛ́ɛo khráp','I’m full already'],tip:'Short low tone ìm. Add lɛ́ɛo for “already full”.'},
    {id:'th_kheptang',hz:'เก็บตังค์',py:'kèp-tang',en:'the bill please',pic:'🧾',cue:'You finished your meal and want to pay. Call the server.',ex:['เก็บตังค์ด้วยครับ','kèp-tang dûai khráp','Bill please'],tip:'Low kèp, mid tang. Very natural everyday Thai (also chék-bin).'},

    // Day 10: Numbers 1-5
    {id:'th_nueng',hz:'หนึ่ง',py:'nʉ̀ng',en:'one',dots:1,cue:'How many dots?',ex:['หนึ่งแก้วครับ','nʉ̀ng kɛ̂ɛo khráp','One glass please'],tip:'Low tone nʉ̀ng. Smile wide without rounding your lips for ʉ.'},
    {id:'th_song',hz:'สอง',py:'sɔ̌ɔng',en:'two',dots:2,cue:'How many dots?',ex:['สองคนครับ','sɔ̌ɔng khon khráp','Two people please'],tip:'Long rising tone sɔ̌ɔng.'},
    {id:'th_saam',hz:'สาม',py:'sǎam',en:'three',dots:3,cue:'How many dots?',ex:['สามร้อยบาท','sǎam rɔ́ɔi bàat','Three hundred baht'],tip:'Long rising tone sǎam.'},
    {id:'th_sii',hz:'สี่',py:'sìi',en:'four',dots:4,cue:'How many dots?',ex:['สี่โมงเย็น','sìi moong yen','Four in the afternoon'],tip:'Long low tone sìi.'},
    {id:'th_haa',hz:'ห้า',py:'hâa',en:'five',dots:5,cue:'How many dots?',ex:['ห้าสิบบาท','hâa-sìp bàat','Fifty baht'],tip:'Long falling tone hâa. That’s why Thai texts laugh with “555”!'},

    // Day 11: Numbers 6-10
    {id:'th_hok',hz:'หก',py:'hòk',en:'six',dots:6,cue:'How many dots?',ex:['หกโมงเช้า','hòk moong cháo','Six in the morning'],tip:'Short low tone hòk.'},
    {id:'th_jet',hz:'เจ็ด',py:'jèt',en:'seven',dots:7,cue:'How many dots?',ex:['เจ็ดวัน','jèt wan','Seven days'],tip:'Short low tone jèt.'},
    {id:'th_paet',hz:'แปด',py:'pɛ̀ɛt',en:'eight',dots:8,cue:'How many dots?',ex:['แปดโมง','pɛ̀ɛt moong','Eight o’clock'],tip:'Long low tone pɛ̀ɛt, unaspirated p.'},
    {id:'th_kao',hz:'เก้า',py:'kâo',en:'nine',dots:9,cue:'How many dots?',ex:['เก้าสิบบาท','kâo-sìp bàat','Ninety baht'],tip:'Falling tone kâo. Unaspirated k (no puff of air).'},
    {id:'th_sip',hz:'สิบ',py:'sìp',en:'ten',dots:10,cue:'How many dots?',ex:['สิบนาที','sìp naa-thii','Ten minutes'],tip:'Short low tone sìp.'},

    // Day 12: Big numbers & zero
    {id:'th_suun',hz:'ศูนย์',py:'sǔun',en:'zero',pic:'0️⃣',cue:'Say the number zero.',ex:['ศูนย์แปดหนึ่ง','sǔun pɛ̀ɛt nʉ̀ng','0-8-1 (phone prefix)'],tip:'Long rising tone sǔun.'},
    {id:'th_yiisip',hz:'ยี่สิบ',py:'yîi-sìp',en:'twenty',pic:'20',cue:'Say this number. Careful: not sɔ̌ɔng-sìp!',ex:['ยี่สิบบาท','yîi-sìp bàat','Twenty baht'],tip:'Twenty uses yîi (falling), never sɔ̌ɔng!'},
    {id:'th_haasip',hz:'ห้าสิบ',py:'hâa-sìp',en:'fifty',pic:'50',cue:'Say this number.',ex:['ห้าสิบบาทครับ','hâa-sìp bàat khráp','Fifty baht'],tip:'Falling hâa, low sìp.'},
    {id:'th_nuengroi',hz:'หนึ่งร้อย',py:'nʉ̀ng rɔ́ɔi',en:'one hundred',pic:'💯',cue:'Say the number on the sign.',ex:['หนึ่งร้อยบาท','nʉ̀ng rɔ́ɔi bàat','One hundred baht'],tip:'Low nʉ̀ng, high rɔ́ɔi.'},
    {id:'th_nuengphan',hz:'หนึ่งพัน',py:'nʉ̀ng phan',en:'one thousand',pic:'1000',cue:'Say this number.',ex:['หนึ่งพันบาท','nʉ̀ng phan bàat','One thousand baht'],tip:'Low nʉ̀ng, mid phan.'},

    // Day 13: Shopping & prices
    {id:'th_thaorai',hz:'เท่าไหร่',py:'thâo-rài',en:'how much?',pic:'🏷️❓',cue:'You point at mangoes at the market and ask the price.',ex:['อันนี้เท่าไหร่ครับ','an níi thâo-rài khráp','How much is this?'],tip:'Falling thâo, low rài. The #1 shopping question.'},
    {id:'th_ngoen',hz:'เงิน',py:'ngən',en:'money',pic:'💵',cue:'You pay with it. Name it.',ex:['มีเงินสดไหม','mii ngən sòt mǎi','Do you have cash?'],tip:'Starts with the “ng” sound from “sing”, mid tone.'},
    {id:'th_phaeng',hz:'แพง',py:'phɛɛng',en:'expensive',pic:'💸',cue:'A souvenir costs way too much. Describe the price.',ex:['แพงไปหน่อยครับ','phɛɛng pai nɔ̀i khráp','A bit too expensive'],tip:'Long mid tone phɛɛng.'},
    {id:'th_thuuk',hz:'ถูก',py:'thùuk',en:'cheap; correct',pic:'🏷️⬇️',cue:'A street-food meal is only 40 baht. Describe the price.',ex:['ที่นี่ราคาถูกมาก','thîi-nîi raa-khaa thùuk mâak','Prices here are very cheap'],tip:'Long low tone thùuk. Opposite of phɛɛng.'},
    {id:'th_sue',hz:'ซื้อ',py:'sʉ́ʉ',en:'buy',pic:'🛍️',cue:'“I want to ___ this.” Say the missing verb.',ex:['อยากซื้ออันนี้','yàak sʉ́ʉ an níi','I want to buy this'],tip:'Long high tone sʉ́ʉ.'},

    // Day 14: Pronouns
    {id:'th_phom',hz:'ผม',py:'phǒm',en:'I, me (male speaker)',pic:'🙋‍♂️',cue:'Polite “I / me” used by men.',ex:['ผมชื่อเล็กครับ','phǒm chʉ̂ʉ Lék khráp','My name is Lek'],tip:'Rising phǒm. Women say chǎn (casual) or dì-chǎn (formal).'},
    {id:'th_khun',hz:'คุณ',py:'khun',en:'you (polite)',pic:'👉🧑',cue:'Polite “you” for someone you just met.',ex:['คุณสบายดีไหม','khun sà-baai-dii mǎi','How are you?'],tip:'Mid tone khun. Also goes before someone’s first name like Mr/Ms.'},
    {id:'th_khao',hz:'เขา',py:'khǎo',en:'he, she, they',pic:'👨👩',cue:'Talk about someone else: one pronoun for both he and she.',ex:['เขาเป็นเพื่อนผม','khǎo pen phʉ̂an phǒm','He/She is my friend'],tip:'Rising khǎo (often pronounced high kháo in fast speech).'},
    {id:'th_rao',hz:'เรา',py:'rao',en:'we, us',pic:'👫',cue:'You and your friend together. Say “we”.',ex:['เราไปกันเถอะ','rao pai kan thə̀','Let’s go together'],tip:'Smooth mid tone rao.'},
    {id:'th_phuakkhao',hz:'พวกเขา',py:'phûak-khǎo',en:'they, them (group)',pic:'👥➡️',cue:'Talk about that group of people over there.',ex:['พวกเขามาจากไทย','phûak-khǎo maa jàak Thai','They are from Thailand'],tip:'Falling phûak (group) + rising khǎo.'},

    // Day 15: Family & friends
    {id:'th_mae',hz:'แม่',py:'mɛ̂ɛ',en:'mom',pic:'👩',cue:'Introduce your mother.',ex:['นี่คือแม่ของผม','nîi khʉʉ mɛ̂ɛ khɔ̌ɔng phǒm','This is my mom'],tip:'Long falling tone mɛ̂ɛ.'},
    {id:'th_phoo',hz:'พ่อ',py:'phɔ̂ɔ',en:'dad',pic:'👨',cue:'Introduce your father.',ex:['พ่ออยู่บ้าน','phɔ̂ɔ yùu bâan','Dad is at home'],tip:'Long falling tone phɔ̂ɔ.'},
    {id:'th_phuean',hz:'เพื่อน',py:'phʉ̂an',en:'friend',pic:'🧑‍🤝‍🧑',cue:'Introduce your buddy: “This is my ___.”',ex:['เขาเป็นเพื่อนสนิท','khǎo pen phʉ̂an sà-nìt','They are a close friend'],tip:'Falling tone phʉ̂an.'},
    {id:'th_dek',hz:'เด็ก',py:'dèk',en:'child, kid',pic:'🧒',cue:'Name a young child.',ex:['เด็กคนนี้น่ารัก','dèk khon níi nâa-rák','This kid is cute'],tip:'Short low tone dèk.'},
    {id:'th_chue',hz:'ชื่อ',py:'chʉ̂ʉ',en:'name; be named',pic:'📛',cue:'“What is your ___?”',ex:['คุณชื่ออะไรครับ','khun chʉ̂ʉ à-rai khráp','What is your name?'],tip:'Long falling tone chʉ̂ʉ. Works as both noun and verb.'},

    // Day 16: Home & pets
    {id:'th_baan',art:'home',hz:'บ้าน',py:'bâan',en:'home, house',pic:'🏠',cue:'Where you live and head back to at night.',ex:['ผมจะกลับบ้าน','phǒm jà klàp bâan','I’m going home'],tip:'Long falling tone bâan.'},
    {id:'th_maeo',art:'mao',hz:'แมว',py:'mɛɛo',en:'cat',pic:'🐱',cue:'Name this animal.',ex:['แมวตัวนี้น่ารักมาก','mɛɛo tua níi nâa-rák mâak','This cat is so cute'],tip:'Long mid tone mɛɛo — sounds just like “meow”!'},
    {id:'th_maa',art:'gou',hz:'หมา',py:'mǎa',en:'dog',pic:'🐶',cue:'Name this animal (the everyday spoken word).',ex:['ผมชอบหมา','phǒm chɔ̂ɔp mǎa','I like dogs'],tip:'Rising mǎa = dog. High máa = horse. Mid maa = come!'},
    {id:'th_hong',hz:'ห้อง',py:'hɔ̂ng',en:'room',pic:'🚪🛏️',cue:'Your space in a house or hotel.',ex:['ห้องนี้ใหญ่มาก','hɔ̂ng níi yài mâak','This room is very big'],tip:'Falling tone hɔ̂ng. Bathroom is hɔ̂ng-náam (water room).'},
    {id:'th_sueaphaa',art:'yifu',hz:'เสื้อผ้า',py:'sʉ̂a-phâa',en:'clothes',pic:'👕👖',cue:'One word for shirts, pants, and outfits.',ex:['อยากซื้อเสื้อผ้าใหม่','yàak sʉ́ʉ sʉ̂a-phâa mài','I want to buy new clothes'],tip:'Two falling tones: sʉ̂a (shirt) + phâa (cloth).'},

    // Day 17: Daily objects
    {id:'th_thoorasap',art:'dianhua',hz:'โทรศัพท์',py:'thoo-rá-sàp',en:'phone',pic:'📱',cue:'Name the device in your pocket.',ex:['โทรศัพท์อยู่ไหน','thoo-rá-sàp yùu nǎi','Where is the phone?'],tip:'Mid thoo, high rá, low sàp. Shortened to thoo when saying “call”.'},
    {id:'th_nang',art:'dianying',hz:'หนัง',py:'nǎng',en:'movie, film',pic:'🎬',cue:'What you watch at the cinema.',ex:['คืนนี้ไปดูหนังกัน','khʉʉn níi pai duu nǎng kan','Let’s go watch a movie tonight'],tip:'Rising tone nǎng. Everyday word for movies.'},
    {id:'th_nangsue',hz:'หนังสือ',py:'nǎng-sʉ̌ʉ',en:'book',pic:'📖',cue:'What you open and read.',ex:['ผมชอบอ่านหนังสือ','phǒm chɔ̂ɔp àan nǎng-sʉ̌ʉ','I like reading books'],tip:'Two rising tones: nǎng-sʉ̌ʉ.'},
    {id:'th_kunjae',hz:'กุญแจ',py:'kun-jɛɛ',en:'key',pic:'🔑',cue:'You need it to unlock your hotel door.',ex:['ลืมกุญแจไว้ในห้อง','lʉʉm kun-jɛɛ wái nai hɔ̂ng','I left the key in the room'],tip:'Two mid tones: kun-jɛɛ.'},
    {id:'th_krapao',hz:'กระเป๋า',py:'krà-pǎo',en:'bag, wallet',pic:'🎒',cue:'What you carry your things in.',ex:['กระเป๋านี้หนักมาก','krà-pǎo níi nàk mâak','This bag is very heavy'],tip:'Low krà, rising pǎo.'},

    // Day 18: Transport & places
    {id:'th_rot',art:'che',hz:'รถ',py:'rót',en:'car, vehicle',pic:'🚗',cue:'The short everyday word for any car or vehicle.',ex:['วันนี้รถติดมาก','wan-níi rót tìt mâak','Traffic is really bad today'],tip:'Short high tone rót. rót tìt = traffic jam!'},
    {id:'th_khrueangbin',art:'feiji',hz:'เครื่องบิน',py:'khrʉ̂ang-bin',en:'airplane',pic:'✈️',cue:'What flies you between cities.',ex:['ขึ้นเครื่องบินกี่โมง','khʉ̂n khrʉ̂ang-bin kìi moong','What time do you board the plane?'],tip:'Falling khrʉ̂ang (machine) + mid bin (fly).'},
    {id:'th_rotfai',hz:'รถไฟ',py:'rót-fai',en:'train',pic:'🚆',cue:'Rides on rails (skytrain is rót-fai-fáa).',ex:['ไปรถไฟเร็วกว่า','pai rót-fai reo kwàa','Going by train is faster'],tip:'High rót + mid fai (“fire vehicle”).'},
    {id:'th_roongraem',hz:'โรงแรม',py:'roong-rɛɛm',en:'hotel',pic:'🏨',cue:'Where travellers stay the night.',ex:['โรงแรมอยู่ที่ไหน','roong-rɛɛm yùu thîi-nǎi','Where is the hotel?'],tip:'Two long mid tones: roong-rɛɛm.'},
    {id:'th_raanaahaan',hz:'ร้านอาหาร',py:'ráan aa-hǎan',en:'restaurant',pic:'🍽️🏪',cue:'A place to sit down and order food.',ex:['ร้านอาหารนี้อร่อย','ráan aa-hǎan níi à-rɔ̀i','This restaurant is tasty'],tip:'High ráan (shop) + mid aa + rising hǎan (food).'},

    // Day 19: Directions
    {id:'th_thiinai',hz:'ที่ไหน',py:'thîi-nǎi',en:'where?',pic:'📍❓',cue:'You are looking for a place. Ask “where?”',ex:['สถานีอยู่ที่ไหน','sà-thǎa-nii yùu thîi-nǎi','Where is the station?'],tip:'Falling thîi, rising nǎi. Goes at the END of the sentence.'},
    {id:'th_thiinii',hz:'ที่นี่',py:'thîi-nîi',en:'here',pic:'📍👇',cue:'Right at this spot.',ex:['จอดที่นี่ครับ','jɔ̀ɔt thîi-nîi khráp','Stop right here please'],tip:'Two falling tones: thîi-nîi.'},
    {id:'th_thiinan',hz:'ที่นั่น',py:'thîi-nân',en:'there',pic:'📍👉',cue:'Over at that spot.',ex:['เจอกันที่นั่นนะ','jəə kan thîi-nân ná','See you there!'],tip:'Two falling tones: thîi-nân.'},
    {id:'th_saai',hz:'ซ้าย',py:'sáai',en:'left',pic:'⬅️',cue:'Tell the taxi driver to turn ___.',ex:['เลี้ยวซ้ายข้างหน้า','líao sáai khâang-nâa','Turn left up ahead'],tip:'Long high tone sáai.'},
    {id:'th_khwaa',hz:'ขวา',py:'khwǎa',en:'right',pic:'➡️',cue:'Tell the taxi driver to turn ___.',ex:['เลี้ยวขวาตรงนี้','líao khwǎa trong níi','Turn right right here'],tip:'Long rising tone khwǎa.'},

    // Day 20: Useful places
    {id:'th_hongnaam',hz:'ห้องน้ำ',py:'hɔ̂ng-náam',en:'bathroom, toilet',pic:'🚻',cue:'The place you always need to find quickly.',ex:['ห้องน้ำอยู่ที่ไหนครับ','hɔ̂ng-náam yùu thîi-nǎi khráp','Where is the bathroom?'],tip:'Falling hɔ̂ng (room) + high náam (water).'},
    {id:'th_roongphayaabaan',hz:'โรงพยาบาล',py:'roong-phá-yaa-baan',en:'hospital',pic:'🏥',cue:'Where you go in a medical emergency.',ex:['พาไปโรงพยาบาลหน่อย','phaa pai roong-phá-yaa-baan nɔ̀i','Please take me to the hospital'],tip:'Mid roong, high phá, mid yaa, mid baan.'},
    {id:'th_talaat',hz:'ตลาด',py:'tà-làat',en:'market',pic:'🛒',cue:'Where you buy fresh fruit and street food.',ex:['ตอนเย็นไปตลาดกัน','tɔɔn-yen pai tà-làat kan','Let’s go to the market this evening'],tip:'Two low tones: tà-làat.'},
    {id:'th_sanaambin',hz:'สนามบิน',py:'sà-nǎam-bin',en:'airport',pic:'🛫',cue:'Tell the driver where your flight leaves from.',ex:['ไปสนามบินครับ','pai sà-nǎam-bin khráp','To the airport, please'],tip:'Low sà, rising nǎam (field), mid bin (fly).'},
    {id:'th_klai',hz:'ไกล',py:'klai',en:'far',pic:'🛣️',cue:'Ask if the beach is ___ from here.',ex:['จากที่นี่ไกลไหม','jàak thîi-nîi klai mǎi','Is it far from here?'],tip:'Mid tone klai = far. Falling klâi = near!'},

    // Day 21: Time
    {id:'th_wannii',hz:'วันนี้',py:'wan-níi',en:'today',pic:'📅',cue:'Not yesterday, not tomorrow. Which day?',ex:['วันนี้อากาศดี','wan-níi aa-kàat dii','The weather is nice today'],tip:'Mid wan (day) + high níi (this).'},
    {id:'th_phrungnii',hz:'พรุ่งนี้',py:'phrûng-níi',en:'tomorrow',pic:'📅➡️',cue:'The day after today.',ex:['พรุ่งนี้เจอกัน','phrûng-níi jəə kan','See you tomorrow'],tip:'Falling phrûng, high níi.'},
    {id:'th_mueawaan',hz:'เมื่อวาน',py:'mʉ̂a-waan',en:'yesterday',pic:'⬅️📅',cue:'The day before today.',ex:['เมื่อวานฝนตก','mʉ̂a-waan fǒn tòk','It rained yesterday'],tip:'Falling mʉ̂a, mid waan.'},
    {id:'th_toonnii',hz:'ตอนนี้',py:'tɔɔn-níi',en:'now',pic:'⏱️',cue:'At this very moment.',ex:['ตอนนี้กี่โมงแล้ว','tɔɔn-níi kìi moong lɛ́ɛo','What time is it now?'],tip:'Mid tɔɔn, high níi.'},
    {id:'th_kiimoong',hz:'กี่โมง',py:'kìi moong',en:'what time?',pic:'🕒❓',cue:'Ask someone what time it is or when a shop opens.',ex:['ร้านเปิดกี่โมง','ráan pə̀ət kìi moong','What time does the shop open?'],tip:'Low kìi (how many) + mid moong (hour).'},

    // Day 22: Core actions
    {id:'th_pai',hz:'ไป',py:'pai',en:'go',pic:'🚶➡️',cue:'“I’m ___ing to the market.” Say the verb.',ex:['ไปตลาดครับ','pai tà-làat khráp','Going to the market'],tip:'Mid tone pai, unaspirated p. Works for directions and “let’s go”.'},
    {id:'th_maacome',hz:'มา',py:'maa',en:'come',pic:'🚶⬅️',cue:'“Please ___ here.” Say the verb.',ex:['มานี่หน่อย','maa nîi nɔ̀i','Come here a second'],tip:'Long mid tone maa. Never mix with rising mǎa (dog)!'},
    {id:'th_kin',hz:'กิน',py:'kin',en:'eat, drink (everyday)',pic:'🍽️',cue:'Everyday word for eating (and even drinking).',ex:['ไปกินข้าวกัน','pai kin khâao kan','Let’s go eat'],tip:'Mid tone kin, unaspirated k. Polite formal word is thaan.'},
    {id:'th_duem',hz:'ดื่ม',py:'dʉ̀ʉm',en:'drink',pic:'🥤',cue:'Polite verb specifically for drinking.',ex:['ดื่มน้ำเยอะๆ นะ','dʉ̀ʉm náam yə́-yə́ ná','Drink plenty of water'],tip:'Long low tone dʉ̀ʉm.'},
    {id:'th_noon',hz:'นอน',py:'nɔɔn',en:'sleep, lie down',pic:'💤',cue:'You’re exhausted and heading to bed.',ex:['ผมจะไปนอนแล้ว','phǒm jà pai nɔɔn lɛ́ɛo','I’m going to sleep now'],tip:'Long mid tone nɔɔn.'},

    // Day 23: More actions
    {id:'th_duu',hz:'ดู',py:'duu',en:'look, watch',pic:'👀',cue:'“Can I take a ___?”',ex:['ขอดูหน่อยครับ','khɔ̌ɔ duu nɔ̀i khráp','May I have a look?'],tip:'Long mid tone duu.'},
    {id:'th_phuut',hz:'พูด',py:'phûut',en:'speak, say',pic:'🗣️',cue:'“Can you ___ English?” Say the verb.',ex:['คุณพูดภาษาอังกฤษได้ไหม','khun phûut phaa-sǎa ang-krìt dâi mǎi','Can you speak English?'],tip:'Long falling tone phûut.'},
    {id:'th_ruu',hz:'รู้',py:'rúu',en:'know (a fact)',pic:'💡',cue:'“I don’t ___.” Say the “know” verb.',ex:['ผมไม่รู้ครับ','phǒm mâi rúu khráp','I don’t know'],tip:'Long high tone rúu. To know a person is rúu-jàk.'},
    {id:'th_roo',hz:'รอ',py:'rɔɔ',en:'wait',pic:'⏳',cue:'Ask your friend to ___ a second.',ex:['รอแป๊บหนึ่งนะ','rɔɔ pɛ́p nʉ̀ng ná','Wait just a sec!'],tip:'Long mid tone rɔɔ.'},
    {id:'th_chuai',hz:'ช่วย',py:'chûai',en:'help',pic:'🤝',cue:'Ask someone to ___ you out.',ex:['ช่วยหน่อยได้ไหมครับ','chûai nɔ̀i dâi mǎi khráp','Could you help me please?'],tip:'Falling tone chûai. Also softens requests: chûai + verb.'},

    // Day 24: Feelings & describing
    {id:'th_dii',hz:'ดี',py:'dii',en:'good, fine',pic:'👍',cue:'Everything is going great. One syllable.',ex:['ดีมากครับ','dii mâak khráp','Very good!'],tip:'Long mid tone dii.'},
    {id:'th_nueai',hz:'เหนื่อย',py:'nʉ̀ai',en:'tired',pic:'😮‍💨',cue:'After a long walk in the sun, how do you feel?',ex:['วันนี้เหนื่อยมาก','wan-níi nʉ̀ai mâak','I’m very tired today'],tip:'Low tone nʉ̀ai.'},
    {id:'th_roon',hz:'ร้อน',py:'rɔ́ɔn',en:'hot',pic:'☀️🔥',cue:'Describe Bangkok’s midday weather or hot tea.',ex:['วันนี้อากาศร้อนมาก','wan-níi aa-kàat rɔ́ɔn mâak','It’s very hot today'],tip:'Long high tone rɔ́ɔn.'},
    {id:'th_naao',hz:'หนาว',py:'nǎao',en:'cold (weather / feeling)',pic:'🥶',cue:'The AC is blasting on the bus. How do you feel?',ex:['ข้างในนี้หนาวมาก','khâang-nai níi nǎao mâak','It’s freezing in here'],tip:'Long rising tone nǎao. For cold drinks use yen (cool/iced).'},
    {id:'th_suai',hz:'สวย',py:'sǔai',en:'beautiful, pretty',pic:'✨🌸',cue:'You see a stunning temple or sunset. Describe it!',ex:['ที่นี่สวยมาก','thîi-nîi sǔai mâak','It’s so beautiful here'],tip:'Rising tone sǔai. For cute things/pets/kids use nâa-rák.'}
  ],
  days: [
    'First words', 'Polite essentials', 'Rescue phrases', 'Wanting & choosing',
    'Everyday drinks', 'Cold drinks & bar', 'Staples & dishes', 'Fruit & sweets', 'At the table',
    'Numbers 1–5', 'Numbers 6–10', 'Big numbers & zero', 'Shopping & prices',
    'Pronouns', 'Family & friends', 'Home & pets', 'Daily objects',
    'Transport & places', 'Directions', 'Useful places', 'Time',
    'Core actions', 'More actions', 'Feelings & describing'
  ],
  packs: [
    ['Starters & politeness', 1, 4],
    ['Drinks & food', 5, 9],
    ['Numbers & money', 10, 13],
    ['People & home', 14, 17],
    ['Getting around & time', 18, 21],
    ['Everyday actions & feelings', 22, 24]
  ],
  grammar: [
    {ch:1,title:'Questions & Politeness',key:'Add ไหม (mǎi) to ask yes/no. Question words stay at the end.',drills:[
      {id:'tg1a',base:['คุณชอบกาแฟ','khun chɔ̂ɔp kaa-fɛɛ','you like coffee'],do:'Turn it into a yes/no question with ไหม',hz:'คุณชอบกาแฟไหม',py:'khun chɔ̂ɔp kaa-fɛɛ mǎi',en:'Do you like coffee?',note:'Just add mǎi at the end; word order never changes.'},
      {id:'tg1b',base:['อาหารเผ็ด','aa-hǎan phèt','the food is spicy'],do:'Ask: Is the food spicy?',hz:'อาหารเผ็ดไหม',py:'aa-hǎan phèt mǎi',en:'Is the food spicy?',note:'Statement + mǎi works with adjectives too.'},
      {id:'tg1c',base:['กินข้าว','kin khâao','eat a meal'],do:'Ask: Have you eaten yet? (หรือยัง)',hz:'กินข้าวหรือยัง',py:'kin khâao rʉ̌ʉ yang',en:'Have you eaten yet?',note:'rʉ̌ʉ yang at the end means “yet / or not yet”.'},
      {id:'tg1d',base:['ห้องน้ำอยู่','hɔ̂ng-náam yùu','the bathroom is at...'],do:'Ask where: Where is the bathroom?',hz:'ห้องน้ำอยู่ที่ไหน',py:'hɔ̂ng-náam yùu thîi-nǎi',en:'Where is the bathroom?',note:'thîi-nǎi goes at the end, right where the answer sits.'}
    ]},
    {ch:2,title:'Negation & Wanting',key:'Put ไม่ (mâi) right before the verb or adjective. อยาก + verb = want to.',drills:[
      {id:'tg2a',base:['ผมกินเผ็ด','phǒm kin phèt','I eat spicy food'],do:'Negate it: I don’t eat spicy food',hz:'ผมไม่กินเผ็ด',py:'phǒm mâi kin phèt',en:'I don’t eat spicy food',note:'Put mâi straight before the verb.'},
      {id:'tg2b',base:['อันนี้แพง','an níi phɛɛng','this one is expensive'],do:'Negate it: This one isn’t expensive',hz:'อันนี้ไม่แพง',py:'an níi mâi phɛɛng',en:'This one is not expensive',note:'No “is” needed — mâi goes right before the adjective.'},
      {id:'tg2c',base:['ผมไปตลาด','phǒm pai tà-làat','I go to the market'],do:'Add want to: I want to go to the market',hz:'ผมอยากไปตลาด',py:'phǒm yàak pai tà-làat',en:'I want to go to the market',note:'yàak goes right before the action verb.'},
      {id:'tg2d',base:['ผมอยากกลับบ้าน','phǒm yàak klàp bâan','I want to go home'],do:'Negate it: I don’t want to go home',hz:'ผมไม่อยากกลับบ้าน',py:'phǒm mâi yàak klàp bâan',en:'I don’t want to go home',note:'mâi goes before yàak: mâi yàak + verb.'}
    ]},
    {ch:3,title:'Time & Aspect',key:'Verbs never conjugate: กำลัง (-ing), จะ (will), แล้ว (already), เคย (ever).',drills:[
      {id:'tg3a',base:['ผมกินข้าว','phǒm kin khâao','I eat'],do:'Make it right now: I am eating',hz:'ผมกำลังกินข้าว',py:'phǒm kam-lang kin khâao',en:'I am eating right now',note:'kam-lang before the verb = happening right now.'},
      {id:'tg3b',base:['ผมไปสนามบิน','phǒm pai sà-nǎam-bin','I go to the airport'],do:'Make it future: I will go to the airport',hz:'ผมจะไปสนามบิน',py:'phǒm jà pai sà-nǎam-bin',en:'I will go to the airport',note:'jà before the verb marks future.'},
      {id:'tg3c',base:['ผมกินข้าว','phǒm kin khâao','I eat'],do:'Mark it done: I already ate',hz:'ผมกินข้าวแล้ว',py:'phǒm kin khâao lɛ́ɛo',en:'I already ate',note:'lɛ́ɛo at the end marks completed or new state.'},
      {id:'tg3d',base:['คุณไปไทย','khun pai Thai','you go to Thailand'],do:'Ask: Have you ever been to Thailand?',hz:'คุณเคยไปไทยไหม',py:'khun khəəi pai Thai mǎi',en:'Have you ever been to Thailand?',note:'khəəi before the verb = have ever experienced.'}
    ]},
    {ch:4,title:'Classifiers & Ordering',key:'Noun + number + classifier (or noun + classifier + นี้/นั้น).',drills:[
      {id:'tg4a',base:['น้ำ / สองแก้ว','náam / sɔ̌ɔng kɛ̂ɛo','water / two glasses'],do:'Order politely with ขอ: Two glasses of water please',hz:'ขอน้ำสองแก้ว',py:'khɔ̌ɔ náam sɔ̌ɔng kɛ̂ɛo',en:'Two glasses of water, please',note:'khɔ̌ɔ + item + number + classifier.'},
      {id:'tg4b',base:['แมว / ตัว','mɛɛo / tua','cat / classifier'],do:'Point at it: This cat is cute',hz:'แมวตัวนี้น่ารัก',py:'mɛɛo tua níi nâa-rák',en:'This cat is cute',note:'Noun + classifier (tua for animals) + níi.'},
      {id:'tg4c',base:['คน / กี่','khon / kìi','person / how many'],do:'Ask at a restaurant: How many people?',hz:'กี่คนครับ',py:'kìi khon khráp',en:'How many people?',note:'kìi + classifier asks “how many?”.'},
      {id:'tg4d',base:['กาแฟเย็น / หนึ่งแก้ว','kaa-fɛɛ yen / nʉ̀ng kɛ̂ɛo','iced coffee / one cup'],do:'Add “not sweet”: One iced coffee, not sweet',hz:'ขอกาแฟเย็นไม่หวานหนึ่งแก้ว',py:'khɔ̌ɔ kaa-fɛɛ yen mâi wǎan nʉ̀ng kɛ̂ɛo',en:'One unsweetened iced coffee, please',note:'Descriptions (yen, mâi wǎan) follow the noun.'}
    ]},
    {ch:5,title:'Describing & Comparing',key:'Adjective + มาก (very), กว่า (more than), ที่สุด (most).',drills:[
      {id:'tg5a',base:['ที่นี่สวย','thîi-nîi sǔai','here is pretty'],do:'Boost it: It’s very pretty here',hz:'ที่นี่สวยมาก',py:'thîi-nîi sǔai mâak',en:'It’s very pretty here',note:'mâak (very) goes AFTER the adjective.'},
      {id:'tg5b',base:['รถไฟเร็ว / รถ','rót-fai reo / rót','train fast / car'],do:'Compare: The train is faster than a car',hz:'รถไฟเร็วกว่ารถ',py:'rót-fai reo kwàa rót',en:'The train is faster than a car',note:'A + adjective + kwàa + B.'},
      {id:'tg5c',base:['ร้านนี้อร่อย','ráan níi à-rɔ̀i','this shop is tasty'],do:'Superlative: This shop is the tastiest',hz:'ร้านนี้อร่อยที่สุด',py:'ráan níi à-rɔ̀i thîi-sùt',en:'This shop is the most delicious',note:'Adjective + thîi-sùt = the most.'},
      {id:'tg5d',base:['วันนี้อากาศร้อน','wan-níi aa-kàat rɔ́ɔn','today is hot'],do:'Soften it: Today isn’t very hot (ไม่ค่อย)',hz:'วันนี้อากาศไม่ค่อยร้อน',py:'wan-níi aa-kàat mâi khɔ̂i rɔ́ɔn',en:'Today isn’t very hot',note:'mâi khɔ̂i before an adjective = not very / not really.'}
    ]},
    {ch:6,title:'Can, Must & Connectors',key:'ได้ (can) goes at the end. ต้อง (must) before the verb. เพราะ (because), แต่ (but).',drills:[
      {id:'tg6a',base:['พูดไทย','phûut Thai','speak Thai'],do:'Say: I can speak a little Thai',hz:'ผมพูดไทยได้นิดหน่อย',py:'phǒm phûut Thai dâi nít-nɔ̀i',en:'I can speak a little Thai',note:'dâi (can) comes AFTER the verb phrase.'},
      {id:'tg6b',base:['ผมไปสนามบิน','phǒm pai sà-nǎam-bin','I go to the airport'],do:'Add must: I have to go to the airport',hz:'ผมต้องไปสนามบิน',py:'phǒm tɔ̂ng pai sà-nǎam-bin',en:'I have to go to the airport',note:'tɔ̂ng (must / have to) sits right before the verb.'},
      {id:'tg6c',base:['แพง / อร่อย','phɛɛng / à-rɔ̀i','expensive / delicious'],do:'Contrast with แต่: Expensive, but delicious',hz:'แพงแต่อร่อย',py:'phɛɛng tɛ̀ɛ à-rɔ̀i',en:'Expensive, but delicious',note:'tɛ̀ɛ links two contrasting qualities cleanly.'},
      {id:'tg6d',base:['ผมนอน / เหนื่อย','phǒm nɔɔn / nʉ̀ai','I sleep / tired'],do:'Give the reason with เพราะ: I’m sleeping because I’m tired',hz:'ผมจะนอนเพราะเหนื่อย',py:'phǒm jà nɔɔn phráw nʉ̀ai',en:'I’m going to sleep because I’m tired',note:'phráw (because) introduces the reason clause.'}
    ]}
  ]
};
