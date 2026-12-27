// Greek (el-GR) pack for Say It First: 120 spoken words & phrases (24 days x 5) + 6 grammar chapters (24 drills).
// Romanization: clear stressed Latin syllables with acute accent on the stressed vowel and hyphens within words.
var LANG_PACKS = LANG_PACKS || {};
LANG_PACKS['el-GR'] = {
  name: 'Greek',
  scriptName: 'Greek script',
  voiceHint: 'Greek (Greece)',
  manifest: 'audio/manifest-el.json',
  audioDir: 'audio/el/',
  deck: [
    // Day 1: First words
    {id:'el_yiasou',hz:'γεια σου',py:'yá sou',en:'hello, hi (informal)',pic:'👋🙂',cue:'You meet a friend or café server casually. Greet them.',ex:['Γεια σου, τι κάνεις;','Yá sou, ti ká-nis?','Hi, how are you?'],tip:'Stress on yá. For polite or plural “hello”, say yá sas (γεια σας).'},
    {id:'el_efharisto',art:'xiexie',hz:'ευχαριστώ',py:'ef-ha-ri-stó',en:'thank you',pic:'🎁',cue:'Someone hands you a coffee. Thank them.',ex:['Ευχαριστώ πολύ!','Ef-ha-ri-stó po-lí!','Thank you very much!'],tip:'Stress the final -stó. The ευ sounds like “ef” before h.'},
    {id:'el_parakalo',art:'bukeqi',hz:'παρακαλώ',py:'pa-ra-ka-ló',en:'you’re welcome; please',pic:'🙏',cue:'Someone thanks you. Answer them warmly.',hear:'Ευχαριστώ πολύ!',ex:['Ευχαριστώ! Παρακαλώ!','Ef-ha-ri-stó! Pa-ra-ka-ló!','Thanks! You’re welcome!'],tip:'Stress the last syllable -ló. Works for both “please” and “you’re welcome”.'},
    {id:'el_signomi',art:'duibuqi',hz:'συγγνώμη',py:'si-gnó-mi',en:'sorry, excuse me',pic:'🫢',cue:'You bump someone’s arm on the bus. Apologise.',ex:['Συγγνώμη, δεν κατάλαβα.','Si-gnó-mi, den ka-tá-la-va.','Sorry, I didn’t understand.'],tip:'Stress the middle -gnó-. Used for “sorry” and getting attention.'},
    {id:'el_denpirazi',art:'meiguanxi',hz:'δεν πειράζει',py:'den pi-rá-zi',en:'no problem, it doesn’t matter',pic:'🙂',cue:'Someone apologises to you. Tell them it’s completely fine.',hear:'Συγγνώμη!',ex:['Δεν πειράζει, όλα καλά.','Den pi-rá-zi, ó-la ka-lá.','No problem, all good.'],tip:'δ is a soft “th” like in “this”. Stress on -rá-.'},

    // Day 2: Polite essentials
    {id:'el_mesinhorite',art:'qingwen',hz:'με συγχωρείτε',py:'me sin-ho-rí-te',en:'excuse me (polite)',pic:'🙋',cue:'You want to ask a stranger for directions politely. How do you start?',ex:['Με συγχωρείτε, πού είναι το μετρό;','Me sin-ho-rí-te, pou í-ne to me-tró?','Excuse me, where is the metro?'],tip:'Stress on -rí-. More formal and polite than si-gnó-mi.'},
    {id:'el_adio',art:'zaijian',hz:'αντίο',py:'a-dí-o',en:'goodbye',pic:'👋',cue:'You are parting ways. Say goodbye.',ex:['Αντίο, τα λέμε αύριο!','A-dí-o, ta lé-me áv-ri-o!','Goodbye, see you tomorrow!'],tip:'ντ together sounds like “d” (or “nd”). Stress on -dí-. Casually people also say yá sou!'},
    {id:'el_ne',hz:'ναι',py:'ne',en:'yes',pic:'✅',cue:'Careful — this short word sounds like “no” in English, but means YES!',ex:['Ναι, παρακαλώ.','Ne, pa-ra-ka-ló.','Yes, please.'],tip:'Classic Greek trap: ne = YES! Don’t nod yes and say ó-hi.'},
    {id:'el_ohi',hz:'όχι',py:'ó-hi',en:'no',pic:'🙅',cue:'Politely decline an offer with the word for “no”.',ex:['Όχι, ευχαριστώ.','Ó-hi, ef-ha-ri-stó.','No, thank you.'],tip:'Stress on ó, followed by a soft throaty h.'},
    {id:'el_kalimera',hz:'καλημέρα',py:'ka-li-mé-ra',en:'good morning',pic:'🌅',cue:'Greet the baker in the morning.',ex:['Καλημέρα σας!','Ka-li-mé-ra sas!','Good morning to you!'],tip:'Literally “good day” (used until noon). Stress on -mé-.'},

    // Day 3: Rescue phrases
    {id:'el_denkatalaveno',hz:'δεν καταλαβαίνω',py:'den ka-ta-la-vé-no',en:'I don’t understand',pic:'👂😵‍💫',cue:'Someone speaks rapid Greek to you. Tell them you can’t follow.',hear:'Μήπως ξέρετε τι ώρα φεύγει το επόμενο πλοίο;',ex:['Συγγνώμη, δεν καταλαβαίνω.','Si-gnó-mi, den ka-ta-la-vé-no.','Sorry, I don’t understand.'],tip:'Stress on -vé-. To say “I didn’t catch that” (past): den ka-tá-la-va.'},
    {id:'el_pioarga',hz:'πιο αργά παρακαλώ',py:'pió ar-gá pa-ra-ka-ló',en:'slower, please',pic:'🐢🗣️',cue:'They are talking too fast. Ask them to slow down.',hear:'Από πού είστε και πόσες μέρες θα μείνετε στην Ελλάδα;',ex:['Μιλάτε πιο αργά, παρακαλώ.','Mi-lá-te pió ar-gá, pa-ra-ka-ló.','Please speak more slowly.'],tip:'pió = more, ar-gá = slowly.'},
    {id:'el_xana',hz:'ξανά παρακαλώ',py:'xa-ná pa-ra-ka-ló',en:'again, please',pic:'🔁🗣️',cue:'You missed a word. Ask them to repeat it.',ex:['Πείτε το ξανά, παρακαλώ.','Pí-te to xa-ná, pa-ra-ka-ló.','Say it again, please.'],tip:'xa-ná starts with “ks” and stresses the second syllable -ná.'},
    {id:'el_tiineafto',hz:'τι είναι αυτό',py:'ti í-ne af-tó',en:'what is this?',pic:'📝❓',cue:'You see an unfamiliar Greek pastry. Point and ask what it is.',ex:['Τι είναι αυτό το γλυκό;','Ti í-ne af-tó to gli-kó?','What is this sweet?'],tip:'ει and αι both sound clean: í-ne (“is”), af-tó (“this”).'},
    {id:'el_ligo',hz:'λίγο',py:'lí-go',en:'a little',pic:'🤏',cue:'Someone asks if you speak Greek. Answer “just a little”.',hear:'Μιλάτε ελληνικά;',ex:['Μιλάω λίγο ελληνικά.','Mi-lá-o lí-go e-li-ni-ká.','I speak a little Greek.'],tip:'Stress on lí-. Very useful everywhere.'},

    // Day 4: Wanting & choosing
    {id:'el_thelo',hz:'θέλω',py:'thé-lo',en:'I want',pic:'👉✨',cue:'“I ___ a coffee.” Say the verb.',ex:['Θέλω έναν καφέ.','Thé-lo é-nan ka-fé.','I want a coffee.'],tip:'θ sounds like “th” in “think”. More polite: tha í-the-la (I would like).'},
    {id:'el_denthelo',hz:'δεν θέλω',py:'den thé-lo',en:'I don’t want',pic:'🙅🍵',cue:'Tell someone you don’t want any.',ex:['Δεν θέλω ζάχαρη.','Den thé-lo zá-ha-ri.','I don’t want sugar.'],tip:'Just put den right in front of the verb.'},
    {id:'el_mouaresi',hz:'μου αρέσει',py:'mou a-ré-si',en:'I like (it)',pic:'😊❤️',cue:'“I ___ Greece!” Say “it pleases me”.',ex:['Μου αρέσει πολύ η Αθήνα.','Mou a-ré-si po-lí i A-thí-na.','I really like Athens.'],tip:'Literally “to me it pleases”. For plural things: mou a-ré-soun.'},
    {id:'el_afto',hz:'αυτό',py:'af-tó',en:'this one (neuter)',pic:'👇🍎',cue:'Point at the pastry right in front of you. “I want ___.”',ex:['Θέλω αυτό, παρακαλώ.','Thé-lo af-tó, pa-ra-ka-ló.','I want this one, please.'],tip:'αυ sounds like “af” before t. Stress on -tó.'},
    {id:'el_ekino',hz:'εκείνο',py:'e-kí-no',en:'that one (neuter)',pic:'👉　　🍎',cue:'Point at the item further down the counter. “___.”',ex:['Όχι αυτό, εκείνο.','Ó-hi af-tó, e-kí-no.','Not this one, that one.'],tip:'Stress the middle -kí-.'},

    // Day 5: Everyday drinks
    {id:'el_nero',art:'shui',hz:'νερό',py:'ne-ró',en:'water',pic:'💧',cue:'Name it. First thing served at every Greek taverna.',ex:['Ένα μπουκάλι νερό, παρακαλώ.','É-na bou-ká-li ne-ró, pa-ra-ka-ló.','A bottle of water, please.'],tip:'Stress on -ró. Cold water is krí-o ne-ró.'},
    {id:'el_tsai',art:'cha',hz:'τσάι',py:'tsá-i',en:'tea',pic:'🍵',cue:'Name this drink.',ex:['Θα ήθελα ένα τσάι.','Tha í-the-la é-na tsá-i.','I would like a tea.'],tip:'Two quick syllables, stress on tsá-.'},
    {id:'el_kafes',hz:'καφές',py:'ka-fés',en:'coffee',pic:'☕',cue:'Greece’s favourite daily ritual.',ex:['Έναν ελληνικό καφέ, παρακαλώ.','É-nan e-li-ni-kó ka-fé, pa-ra-ka-ló.','One Greek coffee, please.'],tip:'Stress on -fés. Drops the -s when ordered as an object (é-nan ka-fé).'},
    {id:'el_gala',art:'niunai',hz:'γάλα',py:'gá-la',en:'milk',pic:'🥛',cue:'Name this drink.',ex:['Καφέ με λίγο γάλα.','Ka-fé me lí-go gá-la.','Coffee with a little milk.'],tip:'Stress on gá-. Smooth soft g sound.'},
    {id:'el_potiri',art:'beizi',hz:'ποτήρι',py:'po-tí-ri',en:'glass, cup',pic:'🥤',cue:'Name the glass you drink from.',ex:['Ένα ποτήρι νερό, παρακαλώ.','É-na po-tí-ri ne-ró, pa-ra-ka-ló.','A glass of water, please.'],tip:'Stress on -tí-. For a coffee cup, people also say fli-tzá-ni.'},

    // Day 6: Cold drinks & bar
    {id:'el_bira',art:'pijiu',hz:'μπύρα',py:'bí-ra',en:'beer',pic:'🍺',cue:'Name this cold drink.',ex:['Μία κρύα μπύρα, παρακαλώ.','Mí-a krí-a bí-ra, pa-ra-ka-ló.','One cold beer, please.'],tip:'μπ at the start sounds like “b”. Stress on bí-.'},
    {id:'el_kola',art:'kele',hz:'κόλα',py:'kó-la',en:'cola',pic:'🥤',cue:'Name this dark fizzy drink.',ex:['Μία κόλα με πάγο.','Mí-a kó-la me pá-go.','One cola with ice.'],tip:'Stress on kó-.'},
    {id:'el_anapsiktiko',art:'qishui',hz:'αναψυκτικό',py:'a-na-psi-kti-kó',en:'soft drink, soda',pic:'🫧🥤',cue:'Menu category for any fizzy soft drink.',ex:['Έχετε αναψυκτικά;','É-he-te a-na-psi-kti-ká?','Do you have soft drinks?'],tip:'Stress on the final -kó.'},
    {id:'el_anthrakouho',art:'qipaoshui',hz:'ανθρακούχο νερό',py:'an-thra-koú-ho ne-ró',en:'sparkling water',pic:'✨💧',cue:'Water with bubbles at a restaurant.',ex:['Θέλω ανθρακούχο νερό.','Thé-lo an-thra-koú-ho ne-ró.','I want sparkling water.'],tip:'Stress on -koú-. Still water is a-pló ne-ró.'},
    {id:'el_soda',art:'sudashui',hz:'σόδα',py:'só-da',en:'soda water, club soda',pic:'🫧',cue:'Plain carbonated soda water.',ex:['Μία σόδα με λεμόνι.','Mí-a só-da me le-mó-ni.','A soda water with lemon.'],tip:'Stress on só-. Soft d sound.'},

    // Day 7: Staples & dishes
    {id:'el_rizi',art:'mifan',hz:'ρύζι',py:'rí-zi',en:'rice',pic:'🍚',cue:'Name this staple grain.',ex:['Κοτόπουλο με ρύζι.','Ko-tó-pou-lo me rí-zi.','Chicken with rice.'],tip:'Stress on rí-. Greek υ sounds just like “ee”.'},
    {id:'el_zimarika',art:'jiaozi',hz:'πιτάκια',py:'pi-tá-ki-a',en:'savory dumplings, little pies',pic:'🥟',cue:'Bite-sized filled dough pockets (like cheese or spinach pies).',ex:['Τα πιτάκια είναι ζεστά.','Ta pi-tá-ki-a í-ne ze-stá.','The little pies are warm.'],tip:'Stress on -tá-. Diminutive of píta!'},
    {id:'el_psomi',art:'baozi',hz:'ψωμί',py:'pso-mí',en:'bread, roll',pic:'🥯',cue:'Fresh warm bread served at every Greek meal.',ex:['Λίγο ψωμί ακόμα, παρακαλώ.','Lí-go pso-mí a-kó-ma, pa-ra-ka-ló.','A little more bread, please.'],tip:'Starts with “ps” (like “lips”), stress on -mí.'},
    {id:'el_salata',hz:'σαλάτα',py:'sa-lá-ta',en:'salad',pic:'🥗',cue:'Essential Greek table starter.',ex:['Μία χωριάτικη σαλάτα.','Mí-a ho-ri-á-ti-ki sa-lá-ta.','One Greek village salad.'],tip:'Stress on -lá-. ho-ri-á-ti-ki = classic Greek salad.'},
    {id:'el_psari',hz:'ψάρι',py:'psá-ri',en:'fish',pic:'🐟',cue:'Fresh seafood by the Aegean.',ex:['Έχετε φρέσκο ψάρι;','É-he-te fré-sko psá-ri?','Do you have fresh fish?'],tip:'Starts with “ps”, stress on psá-.'},

    // Day 8: Fruit & sweets
    {id:'el_milo',art:'pingguo',hz:'μήλο',py:'mí-lo',en:'apple',pic:'🍎',cue:'Name this fruit.',ex:['Ένα κόκκινο μήλο.','É-na kó-ki-no mí-lo.','One red apple.'],tip:'Stress on mí-.'},
    {id:'el_frouta',art:'shuiguo',hz:'φρούτα',py:'froú-ta',en:'fruit (plural)',pic:'🍉🍇',cue:'Fresh produce at the street market.',ex:['Μου αρέσουν τα φρούτα.','Mou a-ré-soun ta froú-ta.','I like fruit.'],tip:'Stress on froú-. Singular is to froú-to.'},
    {id:'el_sokolata',art:'qiaokeli',hz:'σοκολάτα',py:'so-ko-lá-ta',en:'chocolate',pic:'🍫',cue:'Name this sweet treat.',ex:['Παγωτό σοκολάτα, παρακαλώ.','Pa-go-tó so-ko-lá-ta, pa-ra-ka-ló.','Chocolate ice cream, please.'],tip:'Stress on -lá-.'},
    {id:'el_zahari',hz:'ζάχαρη',py:'zá-ha-ri',en:'sugar',pic:'🍯',cue:'Tell the barista whether you want it in your coffee.',ex:['Χωρίς ζάχαρη, παρακαλώ.','Ho-rís zá-ha-ri, pa-ra-ka-ló.','Without sugar, please.'],tip:'Stress the first syllable zá-.'},
    {id:'el_pagos',hz:'πάγος',py:'pá-gos',en:'ice',pic:'🧊',cue:'You want your drink chilled. Name what goes in it.',ex:['Με λίγο πάγο, παρακαλώ.','Me lí-go pá-go, pa-ra-ka-ló.','With a little ice, please.'],tip:'Stress on pá-. Drops -s after me (with): me pá-go.'},

    // Day 9: At the table
    {id:'el_nostimo',hz:'νόστιμο',py:'nó-sti-mo',en:'delicious, tasty',pic:'😋🍽️',cue:'The dish is wonderful. Compliment the food!',ex:['Είναι πολύ νόστιμο!','Í-ne po-lí nó-sti-mo!','It is very delicious!'],tip:'Stress on the first syllable nó-.'},
    {id:'el_zesto',hz:'ζεστό',py:'ze-stó',en:'hot, warm',pic:'♨️',cue:'Describe hot soup or warm bread.',ex:['Το φαγητό είναι ζεστό.','To fa-yi-tó í-ne ze-stó.','The food is hot.'],tip:'Stress on -stó. Opposite is krí-o (cold).'},
    {id:'el_pinao',hz:'πεινάω',py:'pi-ná-o',en:'I’m hungry',pic:'🍽️😋',cue:'Your stomach is rumbling. Tell your friend.',ex:['Πεινάω πολύ τώρα.','Pi-ná-o po-lí tó-ra.','I’m really hungry now.'],tip:'Stress on -ná-. Includes “I” in the verb ending -o.'},
    {id:'el_dipsao',hz:'διψάω',py:'di-psá-o',en:'I’m thirsty',pic:'💧😋',cue:'It’s a sunny afternoon and you need water.',ex:['Διψάω, θέλω νερό.','Di-psá-o, thé-lo ne-ró.','I’m thirsty, I want water.'],tip:'Soft d, stress on -psá-.'},
    {id:'el_logariasmos',hz:'τον λογαριασμό',py:'ton lo-ga-ri-a-zmó',en:'the bill, please',pic:'🧾',cue:'You finished dinner and want to pay. Ask the waiter.',ex:['Τον λογαριασμό, παρακαλώ.','Ton lo-ga-ri-a-zmó, pa-ra-ka-ló.','The bill, please.'],tip:'Stress on the final -zmó. σ before μ sounds like “z”.'},

    // Day 10: Numbers 1-5
    {id:'el_ena',hz:'ένα',py:'é-na',en:'one',dots:1,cue:'How many dots?',ex:['Ένα νερό, παρακαλώ.','É-na ne-ró, pa-ra-ka-ló.','One water, please.'],tip:'Stress on é-. For masculine nouns: é-nas; feminine: mí-a.'},
    {id:'el_dio',hz:'δύο',py:'dí-o',en:'two',dots:2,cue:'How many dots?',ex:['Δύο καφέδες, παρακαλώ.','Dí-o ka-fé-des, pa-ra-ka-ló.','Two coffees, please.'],tip:'Stress on dí-. Often pronounced dío quickly.'},
    {id:'el_tria',hz:'τρία',py:'trí-a',en:'three',dots:3,cue:'How many dots?',ex:['Τρία ευρώ.','Trí-a ev-ró.','Three euros.'],tip:'Stress on trí-. For people (masc/fem): tris.'},
    {id:'el_tesera',hz:'τέσσερα',py:'té-se-ra',en:'four',dots:4,cue:'How many dots?',ex:['Τέσσερα άτομα.','Té-se-ra á-to-ma.','Four people.'],tip:'Stress on the first syllable té-.'},
    {id:'el_pede',hz:'πέντε',py:'pé-de',en:'five',dots:5,cue:'How many dots?',ex:['Σε πέντε λεπτά.','Se pé-de le-ptá.','In five minutes.'],tip:'ντ sounds like “d” (or “nd”). Stress on pé-.'},

    // Day 11: Numbers 6-10
    {id:'el_exi',hz:'έξι',py:'é-xi',en:'six',dots:6,cue:'How many dots?',ex:['Στις έξι η ώρα.','Stis é-xi i ó-ra.','At six o’clock.'],tip:'Stress on é-, x sounds like “ks”.'},
    {id:'el_epta',hz:'εφτά',py:'ef-tá',en:'seven',dots:7,cue:'How many dots?',ex:['Εφτά μέρες.','Ef-tá mé-res.','Seven days.'],tip:'Stress on -tá. Formal spelling is ep-tá; everyday speech says ef-tá.'},
    {id:'el_ohto',hz:'οχτώ',py:'o-htó',en:'eight',dots:8,cue:'How many dots?',ex:['Οχτώ ευρώ.','O-htó ev-ró.','Eight euros.'],tip:'Stress on -htó. Also spelled o-któ.'},
    {id:'el_enea',hz:'εννιά',py:'e-ni-á',en:'nine',dots:9,cue:'How many dots?',ex:['Στις εννιά το βράδυ.','Stis e-ni-á to vrá-di.','At nine in the evening.'],tip:'Stress on -á. Everyday spoken form of e-né-a.'},
    {id:'el_deka',hz:'δέκα',py:'dé-ka',en:'ten',dots:10,cue:'How many dots?',ex:['Δέκα ευρώ.','Dé-ka ev-ró.','Ten euros.'],tip:'Soft d, stress on dé-.'},

    // Day 12: Big numbers & zero
    {id:'el_miden',hz:'μηδέν',py:'mi-dén',en:'zero',pic:'0️⃣',cue:'Say the number zero.',ex:['Μηδέν βαθμοί.','Mi-dén vath-mí.','Zero degrees.'],tip:'Stress on -dén.'},
    {id:'el_ikosi',hz:'είκοσι',py:'í-ko-si',en:'twenty',pic:'20',cue:'Say this number.',ex:['Είκοσι ευρώ.','Í-ko-si ev-ró.','Twenty euros.'],tip:'Stress on the first syllable í-.'},
    {id:'el_penida',hz:'πενήντα',py:'pe-ní-da',en:'fifty',pic:'50',cue:'Say this number.',ex:['Πενήντα ευρώ.','Pe-ní-da ev-ró.','Fifty euros.'],tip:'Stress on -ní-.'},
    {id:'el_ekato',hz:'εκατό',py:'e-ka-tó',en:'one hundred',pic:'💯',cue:'Say the number on the sign.',ex:['Εκατό μέτρα.','E-ka-tó mé-tra.','One hundred meters.'],tip:'Stress on -tó.'},
    {id:'el_hilia',hz:'χίλια',py:'hí-li-a',en:'one thousand',pic:'1000',cue:'Say this number.',ex:['Χίλια ευχαριστώ!','Hí-li-a ef-ha-ri-stó!','A thousand thanks!'],tip:'Stress on hí-.'},

    // Day 13: Shopping & prices
    {id:'el_posokani',hz:'πόσο κάνει',py:'pó-so ká-ni',en:'how much does it cost?',pic:'🏷️❓',cue:'You pick up a bottle of olive oil and ask the price.',ex:['Πόσο κάνει αυτό;','Pó-so ká-ni af-tó?','How much is this?'],tip:'Literally “how much does it make?”. For plural items: pó-so ká-noun.'},
    {id:'el_lefta',hz:'λεφτά',py:'lef-tá',en:'money (everyday)',pic:'💶',cue:'The everyday Greek word for money.',ex:['Δεν έχω λεφτά πάνω μου.','Den é-ho lef-tá pá-no mou.','I don’t have money on me.'],tip:'Stress on -tá. Formal word is hrí-ma-ta.'},
    {id:'el_akrivo',hz:'ακριβό',py:'a-kri-vó',en:'expensive',pic:'💸',cue:'The souvenir is overpriced. Describe it.',ex:['Είναι πολύ ακριβό.','Í-ne po-lí a-kri-vó.','It’s very expensive.'],tip:'Stress on -vó.'},
    {id:'el_ftino',hz:'φτηνό',py:'fti-nó',en:'cheap',pic:'🏷️⬇️',cue:'A great bargain! Describe the price.',ex:['Είναι καλό και φτηνό.','Í-ne ka-ló ke fti-nó.','It’s good and cheap.'],tip:'Stress on -nó. Opposite of a-kri-vó.'},
    {id:'el_agorazo',hz:'αγοράζω',py:'a-go-rá-zo',en:'I buy',pic:'🛍️',cue:'“I’m ___ing fruit at the market.”',ex:['Αγοράζω φρούτα.','A-go-rá-zo froú-ta.','I buy fruit.'],tip:'Stress on -rá-.'},

    // Day 14: Pronouns
    {id:'el_ego',hz:'εγώ',py:'e-gó',en:'I, me',pic:'🙋',cue:'Point at yourself for emphasis: “I”.',ex:['Εγώ είμαι από εδώ.','E-gó í-me a-pó e-dó.','I am from here.'],tip:'Stress on -gó. Often dropped since verb endings already show who!'},
    {id:'el_esi',hz:'εσύ',py:'e-sí',en:'you (singular)',pic:'👉🧑',cue:'Point at your friend: “And ___?”',ex:['Καλά, εσύ;','Ka-lá, e-sí?','Good, and you?'],tip:'Stress on -sí.'},
    {id:'el_aftos',hz:'αυτός',py:'af-tós',en:'he; this (masc.)',pic:'👨',cue:'Point at a man: “He is my friend.”',ex:['Αυτός είναι ο φίλος μου.','Af-tós í-ne o fí-los mou.','He is my friend.'],tip:'Feminine is af-tí (“she”), neuter is af-tó (“it / this”).'},
    {id:'el_emis',hz:'εμείς',py:'e-mís',en:'we',pic:'👫',cue:'You and your friends together: “we”.',ex:['Εμείς πάμε τώρα.','E-mís pá-me tó-ra.','We’re going now.'],tip:'Stress on -mís.'},
    {id:'el_afti',hz:'αυτοί',py:'af-tí',en:'they',pic:'👥➡️',cue:'Talk about that group over there.',ex:['Αυτοί είναι φίλοι μου.','Af-tí í-ne fí-li mou.','They are my friends.'],tip:'οι sounds like “ee”. Stress on -tí.'},

    // Day 15: Family & friends
    {id:'el_mama',hz:'μαμά',py:'ma-má',en:'mom',pic:'👩',cue:'Call out to your mother.',ex:['Αυτή είναι η μαμά μου.','Af-tí í-ne i ma-má mou.','This is my mom.'],tip:'Stress on the second syllable -má.'},
    {id:'el_babas',hz:'μπαμπάς',py:'ba-bás',en:'dad',pic:'👨',cue:'Introduce your father.',ex:['Ο μπαμπάς μου μένει εδώ.','O ba-bás mou mé-ni e-dó.','My dad lives here.'],tip:'μπ sounds like “b”. Stress on -bás.'},
    {id:'el_filos',hz:'φίλος',py:'fí-los',en:'friend (male)',pic:'🧑‍🤝‍🧑',cue:'Introduce your buddy.',ex:['Είναι καλός μου φίλος.','Í-ne ka-lós mou fí-los.','He’s a good friend of mine.'],tip:'Stress on fí-. Female friend is fí-li (φίλη).'},
    {id:'el_pedi',hz:'παιδί',py:'pe-dí',en:'child, kid',pic:'🧒',cue:'Name a young child.',ex:['Έχω ένα παιδί.','É-ho é-na pe-dí.','I have one child.'],tip:'αι sounds like “e”. Stress on -dí.'},
    {id:'el_onoma',hz:'όνομα',py:'ó-no-ma',en:'name',pic:'📛',cue:'What goes on a reservation list.',ex:['Ποιο είναι το όνομά σου;','Pió í-ne to ó-no-má sou?','What is your name?'],tip:'Stress on ó-. Casual way to ask: pos se lé-ne?'},

    // Day 16: Home & pets
    {id:'el_spiti',art:'home',hz:'σπίτι',py:'spí-ti',en:'home, house',pic:'🏠',cue:'Where you live.',ex:['Πάω σπίτι τώρα.','Pá-o spí-ti tó-ra.','I’m going home now.'],tip:'Stress on spí-.'},
    {id:'el_gata',art:'mao',hz:'γάτα',py:'gá-ta',en:'cat',pic:'🐱',cue:'You see one sunbathing on every Greek island step!',ex:['Τι όμορφη γάτα!','Ti ó-mor-fi gá-ta!','What a pretty cat!'],tip:'Stress on gá-.'},
    {id:'el_skilos',art:'gou',hz:'σκύλος',py:'skí-los',en:'dog',pic:'🐶',cue:'Name this animal.',ex:['Ο σκύλος είναι φιλικός.','O skí-los í-ne fi-li-kós.','The dog is friendly.'],tip:'Stress on skí-.'},
    {id:'el_domatio',hz:'δωμάτιο',py:'do-má-ti-o',en:'room',pic:'🚪🛏️',cue:'What you book at a hotel.',ex:['Έχω κλείσει ένα δωμάτιο.','É-ho klí-si é-na do-má-ti-o.','I have booked a room.'],tip:'Stress on -má-.'},
    {id:'el_rouha',art:'yifu',hz:'ρούχα',py:'roú-ha',en:'clothes',pic:'👕👖',cue:'One word for shirts, pants, and dresses.',ex:['Θέλω να αγοράσω ρούχα.','Thé-lo na a-go-rá-so roú-ha.','I want to buy clothes.'],tip:'Stress on roú-, soft h.'},

    // Day 17: Daily objects
    {id:'el_tilefono',art:'dianhua',hz:'τηλέφωνο',py:'ti-lé-fo-no',en:'phone',pic:'📱',cue:'Look familiar? English borrowed this word from Greek!',ex:['Πού είναι το τηλέφωνό μου;','Pou í-ne to ti-lé-fo-nó mou?','Where is my phone?'],tip:'Stress on -lé-. Literally “far-voice”.'},
    {id:'el_tenia',art:'dianying',hz:'ταινία',py:'te-ní-a',en:'movie, film',pic:'🎬',cue:'What you watch at an outdoor summer cinema in Athens.',ex:['Είδα μια ωραία ταινία.','Í-da mi-a o-ré-a te-ní-a.','I watched a great movie.'],tip:'Stress on -ní-.'},
    {id:'el_vivlio',hz:'βιβλίο',py:'vi-vlí-o',en:'book',pic:'📖',cue:'What you read on the ferry.',ex:['Διαβάζω ένα βιβλίο.','Di-a-vá-zo é-na vi-vlí-o.','I’m reading a book.'],tip:'β always sounds like “v”. Stress on -vlí-.'},
    {id:'el_klidi',hz:'κλειδί',py:'kli-dí',en:'key',pic:'🔑',cue:'Unlocks your door.',ex:['Να το κλειδί σας.','Na to kli-dí sas.','Here is your key.'],tip:'Stress on -dí.'},
    {id:'el_tsada',hz:'τσάντα',py:'tsá-da',en:'bag',pic:'🎒',cue:'What you carry over your shoulder.',ex:['Η τσάντα μου είναι βαριά.','I tsá-da mou í-ne va-ri-á.','My bag is heavy.'],tip:'Stress on tsá-.'},

    // Day 18: Transport & places
    {id:'el_aftokinito',art:'che',hz:'αυτοκίνητο',py:'af-to-kí-ni-to',en:'car',pic:'🚗',cue:'Literally “self-moving” — name this vehicle.',ex:['Έχουμε αυτοκίνητο.','É-hou-me af-to-kí-ni-to.','We have a car.'],tip:'Stress on -kí-. Short casual word: a-má-xi.'},
    {id:'el_aeroplano',art:'feiji',hz:'αεροπλάνο',py:'a-e-ro-plá-no',en:'airplane',pic:'✈️',cue:'What flies you to Athens or Crete.',ex:['Το αεροπλάνο φεύγει στις έξι.','To a-e-ro-plá-no fév-yi stis é-xi.','The plane leaves at six.'],tip:'Stress on -plá-.'},
    {id:'el_treno',hz:'τρένο',py:'tré-no',en:'train',pic:'🚆',cue:'Rides on rails between cities.',ex:['Πάμε με το τρένο.','Pá-me me to tré-no.','Let’s go by train.'],tip:'Stress on tré-.'},
    {id:'el_xenodohio',hz:'ξενοδοχείο',py:'xe-no-do-hí-o',en:'hotel',pic:'🏨',cue:'Literally “guest-receiver”. Where you stay.',ex:['Το ξενοδοχείο είναι κοντά.','To xe-no-do-hí-o í-ne ko-dá.','The hotel is nearby.'],tip:'Stress on -hí-.'},
    {id:'el_estiatorio',hz:'εστιατόριο',py:'e-sti-a-tó-ri-o',en:'restaurant',pic:'🍽️🏪',cue:'A sit-down restaurant (or say ta-vér-na for a classic Greek spot!).',ex:['Ένα καλό εστιατόριο.','É-na ka-ló e-sti-a-tó-ri-o.','A good restaurant.'],tip:'Stress on -tó-.'},

    // Day 19: Directions
    {id:'el_pou',hz:'πού',py:'pou',en:'where?',pic:'📍❓',cue:'You’re looking for the ferry port. Ask “where?”',ex:['Πού είναι το λιμάνι;','Pou í-ne to li-má-ni?','Where is the port?'],tip:'One syllable, sounds like “poo”.'},
    {id:'el_edo',hz:'εδώ',py:'e-dó',en:'here',pic:'📍👇',cue:'Right at this spot.',ex:['Σταματήστε εδώ, παρακαλώ.','Sta-ma-tí-ste e-dó, pa-ra-ka-ló.','Stop here, please.'],tip:'Stress on -dó.'},
    {id:'el_eki',hz:'εκεί',py:'e-kí',en:'there',pic:'📍👉',cue:'Point across the square: “Over ___.”',ex:['Είναι εκεί δεξιά.','Í-ne e-kí de-xi-á.','It’s over there on the right.'],tip:'Stress on -kí.'},
    {id:'el_aristera',hz:'αριστερά',py:'a-ri-ste-rá',en:'left',pic:'⬅️',cue:'Turn ___ at the corner.',ex:['Στρίψτε αριστερά.','Stríp-ste a-ri-ste-rá.','Turn left.'],tip:'Stress on the final -rá.'},
    {id:'el_dexia',hz:'δεξιά',py:'de-xi-á',en:'right',pic:'➡️',cue:'Turn ___ at the light.',ex:['Είναι δεξιά σας.','Í-ne de-xi-á sas.','It’s on your right.'],tip:'Stress on the final -á.'},

    // Day 20: Useful places
    {id:'el_toualeta',hz:'τουαλέτα',py:'tou-a-lé-ta',en:'bathroom, toilet',pic:'🚻',cue:'Essential café question: “Where is the ___?”',ex:['Πού είναι η τουαλέτα;','Pou í-ne i tou-a-lé-ta?','Where is the bathroom?'],tip:'Stress on -lé-.'},
    {id:'el_nosokomio',hz:'νοσοκομείο',py:'no-so-ko-mí-o',en:'hospital',pic:'🏥',cue:'Where you go for medical help.',ex:['Πού είναι το νοσοκομείο;','Pou í-ne to no-so-ko-mí-o?','Where is the hospital?'],tip:'Stress on -mí-.'},
    {id:'el_agora',hz:'αγορά',py:'a-go-rá',en:'market',pic:'🛒',cue:'Ancient and modern Greek word for the market.',ex:['Πάω στην αγορά.','Pá-o stin a-go-rá.','I’m going to the market.'],tip:'Stress on -rá.'},
    {id:'el_aerodromio',hz:'αεροδρόμιο',py:'a-e-ro-dró-mi-o',en:'airport',pic:'🛫',cue:'Tell the taxi driver where your flight departs.',ex:['Στο αεροδρόμιο, παρακαλώ.','Sto a-e-ro-dró-mi-o, pa-ra-ka-ló.','To the airport, please.'],tip:'Stress on -dró-.'},
    {id:'el_makria',hz:'μακριά',py:'ma-kri-á',en:'far',pic:'🛣️',cue:'Ask if the beach is ___ from here.',ex:['Είναι μακριά από εδώ;','Í-ne ma-kri-á a-pó e-dó?','Is it far from here?'],tip:'Stress on -á. Opposite is ko-dá (near).'},

    // Day 21: Time
    {id:'el_simera',hz:'σήμερα',py:'sí-me-ra',en:'today',pic:'📅',cue:'Not yesterday, not tomorrow. Which day?',ex:['Σήμερα έχει ήλιο.','Sí-me-ra é-hi í-li-o.','Today it’s sunny.'],tip:'Stress on the first syllable sí-.'},
    {id:'el_avrio',hz:'αύριο',py:'áv-ri-o',en:'tomorrow',pic:'📅➡️',cue:'The day after today.',ex:['Τα λέμε αύριο!','Ta lé-me áv-ri-o!','See you tomorrow!'],tip:'αυ before r sounds like “av”. Stress on áv-.'},
    {id:'el_htes',hz:'χτες',py:'htes',en:'yesterday',pic:'⬅️📅',cue:'The day before today.',ex:['Χτες πήγα στη θάλασσα.','Htes pí-ga sti thá-la-sa.','Yesterday I went to the sea.'],tip:'One crisp syllable. Also spelled hthes.'},
    {id:'el_tora',hz:'τώρα',py:'tó-ra',en:'now',pic:'⏱️',cue:'At this very moment.',ex:['Φεύγουμε τώρα.','Fév-gou-me tó-ra.','We are leaving now.'],tip:'Stress on tó-.'},
    {id:'el_tiora',hz:'τι ώρα είναι',py:'ti ó-ra í-ne',en:'what time is it?',pic:'🕒❓',cue:'You left your phone in your bag. Ask the time.',ex:['Συγγνώμη, τι ώρα είναι;','Si-gnó-mi, ti ó-ra í-ne?','Excuse me, what time is it?'],tip:'ó-ra = hour/time; í-ne = is.'},

    // Day 22: Core actions
    {id:'el_pao',hz:'πάω',py:'pá-o',en:'I go',pic:'🚶➡️',cue:'“I’m ___ing to the beach.”',ex:['Πάω στη θάλασσα.','Pá-o sti thá-la-sa.','I’m going to the beach.'],tip:'Stress on pá-. Short everyday form of pi-yé-no.'},
    {id:'el_erhome',hz:'έρχομαι',py:'ér-ho-me',en:'I come, I’m coming',pic:'🚶⬅️',cue:'Your friend calls you over. Shout “I’m coming!”',ex:['Έρχομαι σε λίγο!','Ér-ho-me se lí-go!','I’m coming in a bit!'],tip:'Stress on ér-.'},
    {id:'el_troo',hz:'τρώω',py:'tró-o',en:'I eat',pic:'🍽️',cue:'“I ___ fish.”',ex:['Δεν τρώω κρέας.','Den tró-o kré-as.','I don’t eat meat.'],tip:'Stress on tró-.'},
    {id:'el_pino',hz:'πίνω',py:'pí-no',en:'I drink',pic:'🥤',cue:'“I ___ coffee every morning.”',ex:['Πίνω καφέ κάθε πρωί.','Pí-no ka-fé ká-the pro-í.','I drink coffee every morning.'],tip:'Stress on pí-.'},
    {id:'el_kimame',hz:'κοιμάμαι',py:'ki-má-me',en:'I sleep',pic:'💤',cue:'Heading to bed early tonight.',ex:['Πάω να κοιμηθώ.','Pá-o na ki-mi-thó.','I’m going to sleep.'],tip:'Stress on -má-.'},

    // Day 23: More actions
    {id:'el_vlepo',hz:'βλέπω',py:'vlé-po',en:'I see, I watch',pic:'👀',cue:'“I ___ the sea from the window.”',ex:['Βλέπω τη θάλασσα.','Vlé-po ti thá-la-sa.','I see the sea.'],tip:'β = “v”, stress on vlé-.'},
    {id:'el_milao',hz:'μιλάω',py:'mi-lá-o',en:'I speak',pic:'🗣️',cue:'“I ___ a little Greek.”',ex:['Μιλάτε αγγλικά;','Mi-lá-te an-gli-ká?','Do you speak English?'],tip:'Stress on -lá-. Polite “you speak”: mi-lá-te.'},
    {id:'el_xero',hz:'ξέρω',py:'xé-ro',en:'I know',pic:'💡',cue:'“I don’t ___.” Say the verb.',ex:['Δεν ξέρω πού είναι.','Den xé-ro pou í-ne.','I don’t know where it is.'],tip:'Starts with “ks”, stress on xé-.'},
    {id:'el_perimeno',hz:'περιμένω',py:'pe-ri-mé-no',en:'I wait',pic:'⏳',cue:'“I’m ___ing for a friend.”',ex:['Περίμενε λίγο!','Pe-rí-me-ne lí-go!','Wait a second!'],tip:'Stress on -mé-. Command “wait!”: pe-rí-me-ne.'},
    {id:'el_voithia',hz:'βοήθεια',py:'vo-í-thi-a',en:'help',pic:'🤝',cue:'You need assistance. Say “help”.',ex:['Μπορείτε να με βοηθήσετε;','Bo-rí-te na me vo-i-thí-se-te?','Can you help me?'],tip:'Stress on -í-.'},

    // Day 24: Feelings & describing
    {id:'el_kala',hz:'καλά',py:'ka-lá',en:'good, well, fine',pic:'👍',cue:'Someone asks how you are. Answer “good!”',hear:'Τι κάνεις;',ex:['Καλά, ευχαριστώ!','Ka-lá, ef-ha-ri-stó!','Good, thank you!'],tip:'Stress on -lá. The standard reply to ti ká-nis?'},
    {id:'el_kourazmenos',hz:'κουρασμένος',py:'kou-ra-zmé-nos',en:'tired',pic:'😮‍💨',cue:'After climbing up to the Acropolis, how do you feel?',ex:['Είμαι πολύ κουρασμένος.','Í-me po-lí kou-ra-zmé-nos.','I’m very tired.'],tip:'Stress on -zmé-. Women say kou-ra-zmé-ni (κουρασμένη).'},
    {id:'el_zesti',hz:'ζέστη',py:'zé-sti',en:'heat, hot (weather)',pic:'☀️🔥',cue:'Describe the Greek summer afternoon.',ex:['Έχει πολύ ζέστη σήμερα.','É-hi po-lí zé-sti sí-me-ra.','It’s very hot today.'],tip:'Greek says “it has heat” (é-hi zé-sti). Stress on zé-.'},
    {id:'el_krio',hz:'κρύο',py:'krí-o',en:'cold',pic:'🥶',cue:'Describe chilly weather or a cold drink.',ex:['Κάνει κρύο έξω.','Ká-ni krí-o é-xo.','It’s cold outside.'],tip:'Stress on krí-.'},
    {id:'el_omorfo',hz:'όμορφο',py:'ó-mor-fo',en:'beautiful, lovely',pic:'✨🌸',cue:'You see a sunset over Santorini. Describe it!',ex:['Τι όμορφο μέρος!','Ti ó-mor-fo mé-ros!','What a beautiful place!'],tip:'Stress on the first syllable ó-.'}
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
    {ch:1,title:'Statements & Questions',key:'Yes/no questions keep the exact same word order — just raise your voice! Greek uses ; as a question mark.',drills:[
      {id:'eg1a',base:['Μιλάτε αγγλικά.','Mi-lá-te an-gli-ká.','You speak English.'],do:'Turn it into a question: Do you speak English?',hz:'Μιλάτε αγγλικά;',py:'Mi-lá-te an-gli-ká?',en:'Do you speak English?',note:'Exact same words, just lift your voice at the end.'},
      {id:'eg1b',base:['Είναι μακριά.','Í-ne ma-kri-á.','It is far.'],do:'Ask: Is it far from here?',hz:'Είναι μακριά από εδώ;',py:'Í-ne ma-kri-á a-pó e-dó?',en:'Is it far from here?',note:'No helper “do/does” — statement + rising tone.'},
      {id:'eg1c',base:['Το μετρό είναι εκεί.','To me-tró í-ne e-kí.','The metro is there.'],do:'Ask where: Where is the metro?',hz:'Πού είναι το μετρό;',py:'Pou í-ne to me-tró?',en:'Where is the metro?',note:'Question word (pou) comes first, then the verb.'},
      {id:'eg1d',base:['Αυτό κάνει δέκα ευρώ.','Af-tó ká-ni dé-ka ev-ró.','This costs ten euros.'],do:'Ask the price: How much does this cost?',hz:'Πόσο κάνει αυτό;',py:'Pó-so ká-ni af-tó?',en:'How much does this cost?',note:'pó-so ká-ni + item.'}
    ]},
    {ch:2,title:'Negation & Wanting',key:'Put δεν (den) straight before any verb. θέλω να + verb = want to.',drills:[
      {id:'eg2a',base:['Καταλαβαίνω.','Ka-ta-la-vé-no.','I understand.'],do:'Negate it: I don’t understand',hz:'Δεν καταλαβαίνω.',py:'Den ka-ta-la-vé-no.',en:'I don’t understand.',note:'den goes right before the verb.'},
      {id:'eg2b',base:['Τρώω κρέας.','Tró-o kré-as.','I eat meat.'],do:'Negate it: I don’t eat meat',hz:'Δεν τρώω κρέας.',py:'Den tró-o kré-as.',en:'I don’t eat meat.',note:'Drop “I” (e-gó) — the -o ending already says “I”.'},
      {id:'eg2c',base:['Πίνω καφέ.','Pí-no ka-fé.','I drink coffee.'],do:'Add want to: I want to drink coffee',hz:'Θέλω να πιω καφέ.',py:'Thé-lo na pió ka-fé.',en:'I want to drink coffee.',note:'Greek has no infinitive: use thé-lo na + verb.'},
      {id:'eg2d',base:['Θέλω ζάχαρη.','Thé-lo zá-ha-ri.','I want sugar.'],do:'Negate it: I don’t want sugar',hz:'Δεν θέλω ζάχαρη.',py:'Den thé-lo zá-ha-ri.',en:'I don’t want sugar.',note:'den goes directly before thé-lo.'}
    ]},
    {ch:3,title:'Articles & Gender',key:'Every noun is masculine (ο / ένας), feminine (η / μία), or neuter (το / ένα).',drills:[
      {id:'eg3a',base:['καφές (masc.)','ka-fés','coffee'],do:'Order one: One coffee, please',hz:'Έναν καφέ, παρακαλώ.',py:'É-nan ka-fé, pa-ra-ka-ló.',en:'One coffee, please.',note:'Masculine objects drop the final -s: é-nan ka-fé.'},
      {id:'eg3b',base:['μπύρα (fem.)','bí-ra','beer'],do:'Order one cold beer',hz:'Μία κρύα μπύρα, παρακαλώ.',py:'Mí-a krí-a bí-ra, pa-ra-ka-ló.',en:'One cold beer, please.',note:'Feminine uses mí-a and the adjective matches (-a).'},
      {id:'eg3c',base:['νερό (neut.)','ne-ró','water'],do:'Order one cold water',hz:'Ένα κρύο νερό, παρακαλώ.',py:'É-na krí-o ne-ró, pa-ra-ka-ló.',en:'One cold water, please.',note:'Neuter uses é-na and adjective ending -o.'},
      {id:'eg3d',base:['το ξενοδοχείο','to xe-no-do-hí-o','the hotel'],do:'Say “to the hotel” (σε + το = στο)',hz:'Πάω στο ξενοδοχείο.',py:'Pá-o sto xe-no-do-hí-o.',en:'I’m going to the hotel.',note:'se + to fuses into sto (and se + tin = stin).'}
    ]},
    {ch:4,title:'Future & Ability',key:'Put θα (tha) before a verb for future. μπορώ να = I can.',drills:[
      {id:'eg4a',base:['Πάμε αύριο.','Pá-me áv-ri-o.','We go tomorrow.'],do:'Make it future: We will go tomorrow',hz:'Θα πάμε αύριο.',py:'Tha pá-me áv-ri-o.',en:'We will go tomorrow.',note:'tha before the verb creates the future tense.'},
      {id:'eg4b',base:['Θέλω έναν καφέ.','Thé-lo é-nan ka-fé.','I want a coffee.'],do:'Make it extra polite: I would like a coffee',hz:'Θα ήθελα έναν καφέ.',py:'Tha í-the-la é-nan ka-fé.',en:'I would like a coffee.',note:'tha í-the-la is the golden polite phrase in every shop.'},
      {id:'eg4c',base:['Πληρώνω με κάρτα.','Pli-ró-no me kár-ta.','I pay by card.'],do:'Ask: Can I pay by card?',hz:'Μπορώ να πληρώσω με κάρτα;',py:'Bo-ró na pli-ró-so me kár-ta?',en:'Can I pay by card?',note:'bo-ró na + verb = can I ...?'},
      {id:'eg4d',base:['Μένω εδώ.','Mé-no e-dó.','I stay here.'],do:'Future: I will stay here',hz:'Θα μείνω εδώ.',py:'Tha mí-no e-dó.',en:'I will stay here.',note:'tha + single-action future verb stem.'}
    ]},
    {ch:5,title:'Polite Requests & Everyday Phrases',key:'Μπορείτε να... (Can you polite?), με (with), χωρίς (without), μου (my).',drills:[
      {id:'eg5a',base:['Με βοηθάτε.','Me vo-i-thá-te.','You help me.'],do:'Ask politely: Could you help me?',hz:'Μπορείτε να με βοηθήσετε;',py:'Bo-rí-te na me vo-i-thí-se-te?',en:'Could you help me?',note:'bo-rí-te na + me (me) + verb.'},
      {id:'eg5b',base:['Καφές / γάλα','ka-fés / gá-la','coffee / milk'],do:'Ask for coffee WITH milk',hz:'Καφέ με γάλα, παρακαλώ.',py:'Ka-fé me gá-la, pa-ra-ka-ló.',en:'Coffee with milk, please.',note:'me = with.'},
      {id:'eg5c',base:['Καφές / ζάχαρη','ka-fés / zá-ha-ri','coffee / sugar'],do:'Ask for coffee WITHOUT sugar',hz:'Καφέ χωρίς ζάχαρη, παρακαλώ.',py:'Ka-fé ho-rís zá-ha-ri, pa-ra-ka-ló.',en:'Coffee without sugar, please.',note:'ho-rís = without.'},
      {id:'eg5d',base:['το τηλέφωνο','to ti-lé-fo-no','the phone'],do:'Make it possessive: my phone',hz:'Το τηλέφωνό μου.',py:'To ti-lé-fo-nó mou.',en:'My phone.',note:'Possessive (mou = my, sou = your) goes AFTER the noun.'}
    ]},
    {ch:6,title:'Describing & Connecting',key:'πολύ (very), πιο ... από (more ... than), αλλά (but), γιατί (because).',drills:[
      {id:'eg6a',base:['Είναι νόστιμο.','Í-ne nó-sti-mo.','It is delicious.'],do:'Boost it: It is very delicious',hz:'Είναι πολύ νόστιμο.',py:'Í-ne po-lí nó-sti-mo.',en:'It is very delicious.',note:'po-lí goes right before the adjective.'},
      {id:'eg6b',base:['Αυτό / ακριβό / εκείνο','af-tó / a-kri-vó / e-kí-no','this / expensive / that'],do:'Compare: This is more expensive than that',hz:'Αυτό είναι πιο ακριβό από εκείνο.',py:'Af-tó í-ne pió a-kri-vó a-pó e-kí-no.',en:'This is more expensive than that.',note:'pió + adjective + a-pó = more ... than.'},
      {id:'eg6c',base:['Ακριβό / νόστιμο','a-kri-vó / nó-sti-mo','expensive / tasty'],do:'Contrast with αλλά: Expensive, but tasty',hz:'Είναι ακριβό, αλλά νόστιμο.',py:'Í-ne a-kri-vó, a-lá nó-sti-mo.',en:'It’s expensive, but tasty.',note:'a-lá = but.'},
      {id:'eg6d',base:['Πάω σπίτι / είμαι κουρασμένος','pá-o spí-ti / í-me kou-ra-zmé-nos','I go home / I’m tired'],do:'Join with γιατί: I’m going home because I’m tired',hz:'Πάω σπίτι γιατί είμαι κουρασμένος.',py:'Pá-o spí-ti ya-tí í-me kou-ra-zmé-nos.',en:'I’m going home because I’m tired.',note:'ya-tí means both “why?” and “because”.'}
    ]}
  ]
};
