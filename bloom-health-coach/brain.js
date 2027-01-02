/* Plan maker: fixed rules, no AI. Based on the Fit Bharat method (GONI3, 6 pillars, Magic Plate),
   WHO salt limit (below 5 g a day) and general BP / sugar lifestyle guidance. Never diagnoses, never changes medicine. */
window.Brain = (() => {
  // r: region S south, N north, A any. d: 0 plant, 1 dairy, 2 egg, 3 non-veg. x: allergy groups. leafy: for blood thinner. j:0 not Jain
  const M = {
    breakfast: [
      {r:'S',d:0,en:'2 idli, 1 bowl vegetable sambar and mint chutney',kn:'2 ಇಡ್ಲಿ, 1 ಬಟ್ಟಲು ತರಕಾರಿ ಸಾಂಬಾರ್, ಪುದೀನ ಚಟ್ನಿ',hi:'2 इडली, 1 कटोरी सब्ज़ी वाला सांभर, पुदीना चटनी'},
      {r:'S',d:0,en:'2 green moong dosa (pesarattu) with mint chutney',kn:'2 ಹೆಸರುಕಾಳು ದೋಸೆ, ಪುದೀನ ಚಟ್ನಿ',hi:'2 हरी मूंग डोसा, पुदीना चटनी'},
      {r:'S',d:0,en:'2 small ragi dosa with 1 bowl vegetable sambar',kn:'2 ಸಣ್ಣ ರಾಗಿ ದೋಸೆ, 1 ಬಟ್ಟಲು ತರಕಾರಿ ಸಾಂಬಾರ್',hi:'2 छोटे रागी डोसा, 1 कटोरी सब्ज़ी वाला सांभर'},
      {r:'A',d:1,x:['milk'],en:'2 moong dal chilla with vegetables and 1 small bowl curd',kn:'2 ಹೆಸರುಬೇಳೆ ತರಕಾರಿ ದೋಸೆ, 1 ಸಣ್ಣ ಬಟ್ಟಲು ಮೊಸರು',hi:'2 मूंग दाल सब्ज़ी चीला, 1 छोटी कटोरी दही'},
      {r:'N',d:0,en:'2 besan chilla with vegetables and mint chutney',kn:'2 ಕಡಲೆ ಹಿಟ್ಟಿನ ತರಕಾರಿ ದೋಸೆ, ಪುದೀನ ಚಟ್ನಿ',hi:'2 बेसन सब्ज़ी चीला, पुदीना चटनी'},
      {r:'N',d:1,x:['milk'],en:'1 jowar roti, 1 bowl vegetable sabzi and 1 small bowl curd',kn:'1 ಜೋಳದ ರೊಟ್ಟಿ, 1 ಬಟ್ಟಲು ತರಕಾರಿ ಪಲ್ಯ, 1 ಸಣ್ಣ ಬಟ್ಟಲು ಮೊಸರು',hi:'1 ज्वार रोटी, 1 कटोरी सब्ज़ी, 1 छोटी कटोरी दही'},
      {r:'A',d:2,x:['egg'],en:'2 egg omelette with vegetables and 1 small millet roti',kn:'2 ಮೊಟ್ಟೆಯ ತರಕಾರಿ ಆಮ್ಲೆಟ್, 1 ಸಣ್ಣ ಸಿರಿಧಾನ್ಯ ರೊಟ್ಟಿ',hi:'2 अंडे का सब्ज़ी ऑमलेट, 1 छोटी मिलेट रोटी'}],
    lunch: [
      {r:'S',d:0,en:'1 big bowl salad, 1 bowl vegetable palya, 1 bowl sambar with dal, 1 small cup rice',kn:'1 ದೊಡ್ಡ ಬಟ್ಟಲು ಸಲಾಡ್, 1 ಬಟ್ಟಲು ಪಲ್ಯ, 1 ಬಟ್ಟಲು ಬೇಳೆ ಸಾಂಬಾರ್, 1 ಸಣ್ಣ ಕಪ್ ಅನ್ನ',hi:'1 बड़ी कटोरी सलाद, 1 कटोरी सब्ज़ी, 1 कटोरी दाल सांभर, 1 छोटा कप चावल'},
      {r:'S',d:0,leafy:1,en:'Salad, 1 small ragi mudde, 1 bowl greens and dal saaru, 1 bowl vegetable palya',kn:'ಸಲಾಡ್, 1 ಸಣ್ಣ ರಾಗಿ ಮುದ್ದೆ, 1 ಬಟ್ಟಲು ಸೊಪ್ಪು ಬೇಳೆ ಸಾರು, 1 ಬಟ್ಟಲು ಪಲ್ಯ',hi:'सलाद, 1 छोटी रागी मुद्दे, 1 कटोरी साग वाली दाल, 1 कटोरी सब्ज़ी'},
      {r:'A',d:0,en:'1 big bowl salad, 1 bowl vegetable sabzi, 1 bowl dal, 1 jowar roti',kn:'1 ದೊಡ್ಡ ಬಟ್ಟಲು ಸಲಾಡ್, 1 ಬಟ್ಟಲು ಪಲ್ಯ, 1 ಬಟ್ಟಲು ಬೇಳೆ, 1 ಜೋಳದ ರೊಟ್ಟಿ',hi:'1 बड़ी कटोरी सलाद, 1 कटोरी सब्ज़ी, 1 कटोरी दाल, 1 ज्वार रोटी'},
      {r:'N',d:0,en:'Salad, 1 small bowl cooked millet, 1 bowl rajma or chana curry, 1 bowl vegetable sabzi',kn:'ಸಲಾಡ್, 1 ಸಣ್ಣ ಬಟ್ಟಲು ಸಿರಿಧಾನ್ಯ ಅನ್ನ, 1 ಬಟ್ಟಲು ರಾಜ್ಮಾ ಅಥವಾ ಕಡಲೆ ಸಾರು, 1 ಬಟ್ಟಲು ಪಲ್ಯ',hi:'सलाद, 1 छोटी कटोरी मिलेट, 1 कटोरी राजमा या चना, 1 कटोरी सब्ज़ी'},
      {r:'N',d:1,x:['milk'],leafy:1,en:'Salad, 1 bowl palak paneer with little oil, 1 jowar roti',kn:'ಸಲಾಡ್, 1 ಬಟ್ಟಲು ಪಾಲಕ್ ಪನೀರ್ (ಕಡಿಮೆ ಎಣ್ಣೆ), 1 ಜೋಳದ ರೊಟ್ಟಿ',hi:'सलाद, 1 कटोरी कम तेल का पालक पनीर, 1 ज्वार रोटी'},
      {r:'A',d:2,x:['egg'],en:'Salad, egg curry with 2 eggs and little oil, 1 bowl vegetable sabzi, 1 jowar roti',kn:'ಸಲಾಡ್, 2 ಮೊಟ್ಟೆ ಸಾರು (ಕಡಿಮೆ ಎಣ್ಣೆ), 1 ಬಟ್ಟಲು ಪಲ್ಯ, 1 ಜೋಳದ ರೊಟ್ಟಿ',hi:'सलाद, कम तेल की 2 अंडे की करी, 1 कटोरी सब्ज़ी, 1 ज्वार रोटी'},
      {r:'A',d:3,x:['chicken'],en:'Salad, 1 bowl chicken curry with little oil, 1 bowl vegetables, 1 small cup rice',kn:'ಸಲಾಡ್, 1 ಬಟ್ಟಲು ಚಿಕನ್ ಸಾರು (ಕಡಿಮೆ ಎಣ್ಣೆ), 1 ಬಟ್ಟಲು ತರಕಾರಿ, 1 ಸಣ್ಣ ಕಪ್ ಅನ್ನ',hi:'सलाद, 1 कटोरी कम तेल की चिकन करी, 1 कटोरी सब्ज़ी, 1 छोटा कप चावल'}],
    snack: [
      {r:'A',d:0,en:'1 handful roasted chana without salt, and herbal tea without sugar',kn:'1 ಹಿಡಿ ಹುರಿದ ಕಡಲೆ (ಉಪ್ಪಿಲ್ಲದೆ), ಸಕ್ಕರೆ ಇಲ್ಲದ ಹರ್ಬಲ್ ಟೀ',hi:'1 मुट्ठी बिना नमक भुना चना, बिना चीनी की हर्बल चाय'},
      {r:'A',d:0,en:'1 small bowl boiled chana with cucumber and lemon',kn:'1 ಸಣ್ಣ ಬಟ್ಟಲು ಬೇಯಿಸಿದ ಕಡಲೆ, ಸೌತೆಕಾಯಿ, ನಿಂಬೆ',hi:'1 छोटी कटोरी उबला चना, खीरा और नींबू'},
      {r:'A',d:0,x:['nut'],en:'1 small guava or apple with 5 soaked almonds',kn:'1 ಸಣ್ಣ ಸೀಬೆ ಅಥವಾ ಸೇಬು, 5 ನೆನೆಸಿದ ಬಾದಾಮಿ',hi:'1 छोटा अमरूद या सेब, 5 भीगे बादाम'},
      {r:'A',d:0,en:'1 bowl roasted makhana without salt',kn:'1 ಬಟ್ಟಲು ಹುರಿದ ಮಖಾನಾ (ಉಪ್ಪಿಲ್ಲದೆ)',hi:'1 कटोरी बिना नमक भुना मखाना'},
      {r:'A',d:1,x:['milk'],en:'1 glass plain buttermilk without salt',kn:'1 ಲೋಟ ಉಪ್ಪಿಲ್ಲದ ಮಜ್ಜಿಗೆ',hi:'1 गिलास बिना नमक की छाछ'}],
    dinner: [
      {r:'S',d:0,en:'2 moong dal dosa with 1 bowl vegetable sambar',kn:'2 ಹೆಸರುಬೇಳೆ ದೋಸೆ, 1 ಬಟ್ಟಲು ತರಕಾರಿ ಸಾಂಬಾರ್',hi:'2 मूंग दाल डोसा, 1 कटोरी सब्ज़ी वाला सांभर'},
      {r:'A',d:0,en:'1 bowl moong dal khichdi with many vegetables, and 1 bowl vegetable soup',kn:'1 ಬಟ್ಟಲು ತರಕಾರಿ ಹೆಸರುಬೇಳೆ ಕಿಚಡಿ, 1 ಬಟ್ಟಲು ತರಕಾರಿ ಸೂಪ್',hi:'1 कटोरी सब्ज़ी वाली मूंग दाल खिचड़ी, 1 कटोरी सब्ज़ी सूप'},
      {r:'A',d:1,x:['milk'],en:'1 bowl paneer bhurji with vegetables and 1 small jowar roti',kn:'1 ಬಟ್ಟಲು ತರಕಾರಿ ಪನೀರ್ ಬುರ್ಜಿ, 1 ಸಣ್ಣ ಜೋಳದ ರೊಟ್ಟಿ',hi:'1 कटोरी सब्ज़ी वाली पनीर भुर्जी, 1 छोटी ज्वार रोटी'},
      {r:'N',d:0,en:'1 bowl dal, 1 bowl lauki or mixed vegetable sabzi, 1 small jowar roti',kn:'1 ಬಟ್ಟಲು ಬೇಳೆ, 1 ಬಟ್ಟಲು ಸೋರೆಕಾಯಿ ಅಥವಾ ತರಕಾರಿ ಪಲ್ಯ, 1 ಸಣ್ಣ ಜೋಳದ ರೊಟ್ಟಿ',hi:'1 कटोरी दाल, 1 कटोरी लौकी या मिक्स सब्ज़ी, 1 छोटी ज्वार रोटी'},
      {r:'A',d:0,x:['soy'],en:'1 bowl vegetable soup and 1 bowl tofu with vegetables',kn:'1 ಬಟ್ಟಲು ತರಕಾರಿ ಸೂಪ್, 1 ಬಟ್ಟಲು ತರಕಾರಿ ತೋಫು',hi:'1 कटोरी सब्ज़ी सूप, 1 कटोरी सब्ज़ी वाला टोफू'},
      {r:'A',d:3,x:['chicken'],en:'1 bowl vegetable soup, grilled chicken with vegetables, 1 small jowar roti',kn:'1 ಬಟ್ಟಲು ತರಕಾರಿ ಸೂಪ್, ತರಕಾರಿ ಜೊತೆ ಗ್ರಿಲ್ಡ್ ಚಿಕನ್, 1 ಸಣ್ಣ ಜೋಳದ ರೊಟ್ಟಿ',hi:'1 कटोरी सब्ज़ी सूप, सब्ज़ी के साथ ग्रिल्ड चिकन, 1 छोटी ज्वार रोटी'}]
  };
  const TIME={breakfast:'8:30 am',lunch:'1:00 pm',snack:'5:00 pm',dinner:'7:30 pm'};
  const WHY={breakfast:'Protein in the morning keeps you full and reduces cravings.',lunch:'Vegetables first, then protein, then a small portion of rice or roti. Sugar rises slowly.',snack:'A planned snack stops biscuits and mixture at 5 o\'clock.',dinner:'A light and early dinner helps sleep, sugar and digestion.'};
  const GROUP={milk:[/milk|dairy|lactose|curd|paneer|cheese|buttermilk/i,/milk|curd|paneer/i],peanut:[/peanut|groundnut|shenga|kadlekai|moongfali|moongphali|singdana/i,/peanut|groundnut/i],nut:[/\bnuts?\b|almond|cashew|walnut|badam|kaju|akhrot/i,/almond|walnut|\bnuts?\b/i],soy:[/soya?|tofu/i,/soy|tofu/i],egg:[/\beggs?\b/i,/egg/i],chicken:[/chicken/i,/chicken/i],fish:[/fish|prawn|seafood/i,/fish/i],seed:[/sesame|\btil\b|seeds?\b/i,/sesame|seed|flax/i],gram:[/chana|chickpea|besan|\bgram\b/i,/chana|besan/i],ferment:[/ferment/i,/idli|dosa/i]};
  // what each problem needs
  const P = {
    'High BP':{inside:'Blood is pushing hard on the walls of the blood tubes, like a water pipe with the tap opened too much. Over time this tires the heart, kidneys and eyes.',link:'Extra salt, extra weight, poor sleep and stress all keep the pressure up.',focus:'Less salt. More vegetables, fruit and dal.',eat:['Lauki, ridge gourd, cucumber and beans','Green leafy vegetables','Dal and sprouts','Plain curd without salt','Guava, apple or papaya in small portions','Garlic, lemon, jeera and coriander for taste'],avoid:['Pickle, papad and chutney powder','Mixture, chips and namkeen','Packaged soup, noodles and sauces','Extra salt on the plate','Bakery food'],test:'BP record at home for 7 days, kidney test, ECG if the doctor advises'},
    'High sugar / diabetes':{inside:'Insulin is the key that opens the door of the body cells for sugar. The lock has become rusty, so sugar cannot enter easily and stays in the blood.',link:'Belly fat, less muscle, poor sleep and stress make the lock more rusty.',focus:'Smaller rice and roti portion. Protein and fibre in every meal.',eat:['Chana, rajma and whole moong','Paneer, tofu or curd','Methi, beans, bitter gourd, lady finger','Jowar, ragi or bajra in a small portion','Guava, apple or jamun in small portions','Soaked methi seeds in food'],avoid:['Sugar, jaggery, honey and sweets','Fruit juice and cold drinks','Big plate of white rice','Maida, biscuits and bread','Deep fried food'],test:'HbA1c, fasting and after-food sugar, kidney and eye check'},
    'Pre-diabetes':{inside:'Sugar is a little above normal. The body is making more and more insulin to push sugar into the cells, like pushing a rusty lock.',link:'This is the best time to act. Food, walking and sleep can help a lot at this stage.',focus:'Smaller carbs, more protein and fibre, walk after meals.',eat:['Dal, chana, sprouts','Curd, paneer or tofu','Salad before every meal','Jowar and ragi in small portions','Guava or apple with the peel'],avoid:['Sugar and jaggery','Juice and cold drinks','Maida and bakery food','Rice or roti eaten alone'],test:'HbA1c and fasting sugar again in 3 months'},
    'PCOS / PCOD':{inside:'In many women with PCOS, insulin goes high. High insulin tells the ovaries to make more male-type hormones. This can disturb periods, skin, hair and weight.',link:'When insulin comes down with food, muscle and sleep, hormones get support too.',focus:'Keep sugar steady. Protein first. Build muscle.',eat:['Protein in each meal','Flax and pumpkin seeds','Vegetables of many colours','Ragi and jowar in small portions','Curd or buttermilk'],avoid:['Sugar and bakery food','Cold drinks and juice','Fried snacks','Skipping breakfast and eating a lot at night'],test:'Hormone tests, fasting insulin and thyroid test, as the doctor advises'},
    'Thyroid':{inside:'The thyroid is a small gland in the neck that sets the speed of the body. When it is slow, weight and tiredness can increase. When it is fast, weight can drop and the heart can beat fast.',link:'The report shows which type it is, so the tablet and food timing must follow the doctor.',focus:'Regular meals, enough protein, normal iodised salt within the daily limit.',eat:['Protein in each meal','Cooked vegetables','Pumpkin seeds','Fruit in small portions'],avoid:['Tea, coffee or food just after the thyroid tablet','Calcium or iron close to the thyroid tablet','Packaged and bakery food'],test:'TSH, T3 and T4'},
    'Weight gain / belly fat':{inside:'Extra food energy is stored as fat. Fat around the belly is active. It sends signals that make insulin work poorly and raise BP.',link:'It is not only about willpower. Sleep, stress, hormones and food timing matter.',focus:'Protein first, half plate vegetables, strength exercise.',eat:['Half plate vegetables','Dal, sprouts, paneer or tofu','Clear vegetable soup','Small portion of millet'],avoid:['Sugar in tea and coffee','Fried snacks','Late night eating','Second helping of rice'],test:'Waist size every 2 weeks, thyroid and sugar test'},
    'High cholesterol':{inside:'Extra bad cholesterol can stick inside the blood tubes, like dirt inside a pipe. The path for blood slowly becomes narrow.',link:'Fried food, less fibre and less movement increase it.',focus:'More fibre, less fried food, good fats in small amounts.',eat:['Oats, barley and beans','Dal and chana','Flax seeds','Vegetables and whole fruit'],avoid:['Deep fried food','Bakery food and vanaspati','Reused oil','Too much ghee, butter and coconut'],test:'Lipid profile'},
    'Fatty liver':{inside:'The liver is storing extra fat, like a store room that is too full. So it cannot do its cleaning work well.',link:'Sugar, fried food, alcohol and less movement fill the store room.',focus:'Stop sugar and sweet drinks. Lose belly fat slowly.',eat:['Vegetables and salad','Dal and sprouts','Whole fruit in small portions','Plain curd or buttermilk'],avoid:['Alcohol completely','Sugar, juice and cold drinks','Maida and bakery food','Fried food'],test:'Liver function test and ultrasound'},
    'Gas, acidity or constipation':{inside:'The gut is like a garden. Fast eating, stress, less water and less fibre disturb the good bacteria and slow the digestion.',link:'A poor gut also gives low energy, less absorption and more swelling in the body.',focus:'Eat slowly, more fibre little by little, enough water.',eat:['Cooked vegetables','Curd or buttermilk, if it suits','Jeera, ajwain, ginger and hing in cooking','Papaya or guava','Warm water'],avoid:['Very spicy and fried food','Too much tea and coffee','Eating late at night','Lying down just after food'],test:'See a doctor for blood in stool, black stool, repeated vomiting, or weight loss without trying'},
    'Joint pain':{inside:'The cushion and muscles around the joint are under stress. Weak muscles and extra weight put more load on the joint.',link:'Body swelling (inflammation), extra weight and low vitamin D can add to pain.',focus:'Less swelling-causing food, more protein, gentle strength work.',eat:['Haldi, ginger and garlic in cooking','Flax seeds and walnuts','Ragi, curd and sesame for calcium','Colourful vegetables'],avoid:['Fried food and reused oil','Sugar and bakery food','Sitting for long hours'],test:'Vitamin D, calcium and uric acid'},
    'Poor sleep':{inside:'At night the body repairs itself. With less sleep, the hunger hormone goes up, the full-stomach hormone goes down and stress hormone stays high.',link:'Poor sleep raises sugar, BP, cravings and weight.',focus:'Same sleep time, early dinner, no screen before bed.',eat:['Light and early dinner','Pumpkin seeds and almonds','Warm caffeine-free herbal tea'],avoid:['Tea and coffee after 2 pm','Heavy or spicy dinner','Phone in bed'],test:'Loud snoring or stopping breath in sleep needs a doctor check'},
    'Hair fall / skin':{inside:'Hair and skin are made from protein and need iron, zinc and vitamins. When these are low, the body saves them for important organs first.',link:'Low iron, low protein, thyroid, hormones and stress are common reasons.',focus:'More protein, iron foods with lemon.',eat:['Dal, sprouts, paneer or tofu','Green leafy vegetables with lemon','Amla, guava','Pumpkin and sesame seeds'],avoid:['Tea or coffee with meals','Crash dieting','Sugar and fried food'],test:'Hb, ferritin, B12, vitamin D and thyroid'},
    'Low energy':{inside:'The body makes energy from food using iron, B12 and other vitamins. If these are low, or sugar goes up and down, you feel tired.',link:'Poor sleep, stress, low iron and skipping meals add to it.',focus:'Regular meals with protein and iron foods.',eat:['Protein breakfast','Green leafy vegetables with lemon','Dates are only for those without sugar problem','Nuts and seeds'],avoid:['Skipping meals','Too much tea and coffee','Sweet snacks for quick energy'],test:'Hb, B12, vitamin D, thyroid and sugar'},
    'Irregular periods':{inside:'Periods follow signals between the brain and the ovaries. Stress, weight change, thyroid and high insulin can disturb the signals.',link:'Food timing, sleep and stress support these signals.',focus:'Steady meals, enough protein and good fats.',eat:['Protein in each meal','Flax and sesame seeds','Green leafy vegetables','Nuts'],avoid:['Crash dieting','Sugar and bakery food','Late nights'],test:'Pregnancy test if possible, thyroid and hormone tests. Very heavy bleeding needs a doctor'},
    'Low BP':{inside:'Blood is moving with less force, so the brain may get less blood for a moment when you stand up. This can cause dizziness.',link:'Less water, skipping meals and some tablets can cause it.',focus:'Regular meals and enough water. Do not cut salt without the doctor.',eat:['3 proper meals with protein','Dal, curd and vegetables','Water through the day'],avoid:['Skipping meals','Standing up fast','Standing in hot sun for long'],test:'BP lying down and standing, Hb'}
  };
  // habits found in the client's normal day
  const H=[
    [/sugar|sweet coffee|sweet tea/i,'Sugar in tea or coffee','half the sugar this week, then no sugar','sugar'],
    [/biscuit|cookie|rusk|bread|bun|bakery|puff|cake/i,'Biscuits, bread or bakery food','roasted chana or a small fruit','sugar'],
    [/pickle|achar|uppinakayi/i,'Pickle','lemon and fresh coriander','salt'],[/papad|happala/i,'Papad','cucumber slices','salt'],
    [/mixture|namkeen|chips|farsan|kurkure|bhujia/i,'Mixture or chips','roasted chana or makhana without salt','salt'],
    [/fried|bajji|bonda|vada|samosa|pakora|puri|poori/i,'Fried snacks','steamed or roasted snacks','fat'],
    [/juice|cold drink|cola|soft drink/i,'Juice or cold drinks','lemon water without sugar or salt','sugar'],
    [/sweets?\b|mithai|chocolate|jaggery|bella|gud\b|ice ?cream/i,'Sweets or jaggery','one small fruit','sugar'],
    [/maggi|noodles|pizza|burger/i,'Noodles, pizza or burger','vegetable upma or dosa at home','salt'],
    [/alcohol|beer|wine|whisky/i,'Alcohol','please stop, and ask the doctor for help if it is difficult','all']];
  const NO=/(?:\bno|\bnot|\bnever|without|don'?t (?:eat|take|have)|avoid)\s+(?:\w+\s+){0,2}$/i;
  const has=(re,t)=>{const g=new RegExp(re.source,'ig');let m;while((m=g.exec(t)))if(!NO.test(t.slice(0,m.index)))return true;return false};
  const first=o=>o.name.trim().split(/\s+/)[0];
  const uniq=a=>[...new Set(a)];
  // returns a sentence when the app should not make a plan by itself
  function stop(o){
    const s=o.safety;
    if(s.includes('ed'))return'This app does not make a food plan for a person with a past eating disorder, because food rules can harm them. Please connect them with a doctor or mental health professional. Support them with listening, sleep and calm.';
    if(s.includes('preg'))return'This app does not make a food plan in pregnancy. Her pregnancy doctor or a dietitian must guide the food, BP and sugar. You can support her with rest, calm breathing and doctor visits.';
    if(+o.age<18)return'This app is for adults above 18. Please guide the parents to a children\'s doctor.';
    return''
  }
  // problems the client shared, plus what the readings show
  function problems(o){
    const S=k=>o.safety.includes(k),b=+o.weight/Math.pow(+o.height/100,2),thin=b<18.5,sy=+o.sys_,di=+o.dia,fb=+o.fbs,pp=+o.pps,hb=+o.hba;
    let pr=o.problems.slice();const add=x=>pr.includes(x)||pr.push(x);
    if((sy>=130||di>=80)&&!(sy&&sy<90))add('High BP');
    if(fb>=126||pp>=200||hb>=6.5){if(!pr.includes('Pre-diabetes'))add('High sugar / diabetes')}else if((fb>=100||hb>=5.7)&&!pr.includes('High sugar / diabetes'))add('Pre-diabetes');
    if(b>=25&&!S('bf'))add('Weight gain / belly fat');if(+o.stress>=4||/^(1[12]|12|1|2)\b.*(am|night)/i.test(o.sleep||''))add('Poor sleep');
    if(thin)pr=pr.filter(x=>x!=='Weight gain / belly fat');
    const lowBP=pr.includes('Low BP')||(sy&&sy<90);if(lowBP)pr=pr.filter(x=>x!=='High BP');
    if(!pr.length)pr=['Low energy'];
    return pr
  }
  function make(o,f){
    const S=k=>o.safety.includes(k),kid=S('kid'),n=first(o),b=+o.weight/Math.pow(+o.height/100,2),thin=b<18.5,day=o.today||'',sy=+o.sys_,di=+o.dia,fb=+o.fbs,pp=+o.pps,hb=+o.hba;
    const pr=problems(o),lowBP=pr.includes('Low BP')||(sy&&sy<90);
    const bp=pr.includes('High BP'),su=pr.some(x=>/sugar|diabetes|PCOS/.test(x));
    // allergy filter: known groups, plus any food word the coach typed
    const al=o.allergy||'',g=Object.values(GROUP).filter(x=>has(x[0],al)).map(x=>x[1]);
    const words=al.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>3&&!/^(food|foods|does|suit|none|allergy|allergic|with|that|from|nothing|cannot|after|eating|causes?|gives?|problem|skin|rash|stomach|pain|loose|motion|have|very|mild|severe|little)$/.test(w)).map(w=>w.replace(/(oes|s)$/,m=>m==='oes'?'o':''));
    const dietMax={'Vegetarian':1,'Eggetarian':2,'Non-vegetarian':3,'Vegan':0}[o.diet]??1;
    const okText=t=>!g.some(r=>r.test(t))&&!words.some(w=>t.toLowerCase().includes(w));
    const okDiet=t=>dietMax>0||!/curd|paneer|milk|ghee/i.test(t);
    const north=/north|punjab|gujar|rajasth|marath|mahar|hindi|delhi|bihar|uttar|\bup\b|bengal|madhya/i.test(o.region||''),reg=north?'N':'S';
    const meals=[],tr={};
    for(const s of Object.keys(M)){
      let c=M[s].filter(m=>m.d<=dietMax&&okText(m.en)&&!(S('thin')&&m.leafy));
      if(!c.length)return{error:'No safe '+s+' found in the list for this food type and allergy. Please check the allergy box, or take help from a dietitian.'};
      const score=m=>(m.r===reg?2:m.r==='A'?1:0)+(dietMax>=2&&m.d===dietMax&&s!=='breakfast'?1.5:0);
      c=c.map((m,i)=>[m,score(m)-i*.01]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);
      if(s==='dinner'&&/dosa/.test(c[0].en)&&/dosa/.test(tr.breakfast.en)&&c[1])c.push(c.shift());
      meals.push({slot:s,time:TIME[s],eat:c[0].en,options:c.slice(1,3).map(m=>m.en),why:WHY[s]});tr[s]={en:c[0].en,kn:c[0].kn,hi:c[0].hi};
    }
    const fl=a=>a.filter(t=>okText(t)&&okDiet(t)&&!(S('thin')&&/leafy/i.test(t)&&true)&&!(su&&/dates/i.test(t))&&!(lowBP&&/salt/i.test(t)));
    const found=H.filter(h=>has(h[0],day)),want=found.filter(h=>h[3]!=='salt'||!lowBP).map(h=>okText(h[2])?h:[h[0],h[1],'one small fruit, or cucumber slices',h[3]]);
    const late=/\b(9[:.][3-5]\d|9 ?[:.]?30|10|11)([:.]\d\d)?\s*pm/i.test(day),pair=bp&&su,habits=want.map(h=>h[1].toLowerCase());
    // coach analysis
    const nums=[sy&&di?`BP is ${sy}/${di}`:'',fb?`fasting sugar is ${fb}`:'',hb?`HbA1c is ${hb}%`:'',b?`BMI is ${b.toFixed(1)}`:''].filter(Boolean);
    const roots=[];const root=(c,w)=>roots.push({cause:c,why:w});
    if(su||pr.includes('Fatty liver')||+o.waist>(o.sex==='Male'?90:80))root('Insulin resistance',[fb>=100||hb>=5.7?'sugar reading is above normal':'',+o.waist>(o.sex==='Male'?90:80)?`waist is ${o.waist} cm`:'',pr.includes('PCOS / PCOD')?'PCOS often goes with it':''].filter(Boolean).join(', ')||'the problems she or he shared often go with it');
    if(b>=25)root('Obesity',`BMI is ${b.toFixed(1)}. For Indians, 25 and above is in the obese range`);
    if(pr.includes('Gas, acidity or constipation'))root('Gut health','gas, acidity or constipation is present');
    if(pr.some(x=>/Hair|Low energy/.test(x))||+o.energy===1||+o.energy===2)root('Nutrient deficiency','low energy or hair and skin changes. Blood tests can confirm it');
    if(+o.stress>=4||pr.some(x=>/Joint|Poor sleep/.test(x)))root('Inflammation','stress, poor sleep or pain keep the body under load');
    if(/cold|cough|infection|sick often|allerg/i.test(o.other||''))root('Immunity','frequent illness or allergy was shared');
    if(!roots.length)root('Nutrient deficiency','no strong clue from the answers. Start with food variety and ask more');
    const combine=[];const C=(point,doit)=>combine.push({point,do:doit});
    if(pair){C('Salt and sugar together','Each meal must be low in both. Taste comes from lemon, jeera, coriander, garlic and mint.');C('Banana, coconut water and fruit juice','They are often told for BP, but they raise sugar. Choose one small guava or apple.');C('Salted buttermilk and salted nuts','They look fine for sugar, but the salt is bad for BP. Take them plain.');C('Rock salt (sendha namak)','It also has sodium like normal salt. Count it in the same daily limit.');C('Jaggery in place of sugar','It raises sugar almost like white sugar. Avoid both.');C('Plate order','Salad first, then dal or paneer, then rice or roti. This helps sugar, BP and weight together.')}
    else{if(bp)C('Salt','Keep total salt below 1 small teaspoon (5 g) a day, for all food together. Rock salt counts too.');if(su)C('Rice and roti','Take one grain in one meal, in a small portion, and never alone.');C('Plate order','Salad first, then protein, then rice or roti.')}
    if(pr.includes('Poor sleep'))C('Sleep','Fix sleep time first. It helps food cravings, sugar and BP.');
    if(S('dm'))C('Sugar tablet or insulin','Do not skip meals and do not fast. Keep the small rice or roti portion in the meal. Inform the doctor about the food change.');
    if(S('bpm'))C('BP tablet','Keep taking it. Note the BP at home and show the record to the doctor.');
    if(S('thin'))C('Blood thinner','Keep green leafy vegetables the same amount each week. Ask the doctor before any big change.');
    if(kid)C('Kidney problem','The kidney doctor must decide dal, protein, fruit and water. Show this plan to the doctor before starting.');
    if(lowBP&&su)C('Low BP','Do not cut salt. Only reduce sugar.');
    if(o.allergy)C('Allergy: '+o.allergy,'Foods matched with this are removed. Please check the meals once yourself before sending.');
    const ask=[!sy&&'What is your BP reading?',!fb&&!hb&&'Did you check sugar or HbA1c in the last 3 months?',!o.meds&&'Which medicines and supplements do you take?',!day&&'What did you eat yesterday, from morning to night?',!o.allergy&&'Any food allergy or food that does not suit you?',!o.sleep&&'What time do you sleep and wake up?',!o.goal&&'How do you want to feel after 30 days?'].filter(Boolean).slice(0,5);
    const a={summary:`${n} has shared ${pr.map(x=>x.toLowerCase().replace('bp','BP').replace('pcos / pcod','PCOS / PCOD')).join(', ')}. ${nums.length?nums.join(', ')+'. ':''}${habits.length?`In the daily food, ${habits.join(', ')} ${habits.length>1?'are':'is'} adding to the problem. `:''}${late?'Dinner is also late. ':''}Food, movement, sleep and calm together can support the body.`,
      body:pr.map(x=>({problem:x,inside:P[x].inside,link:P[x].link})),roots,
      separate:pr.slice(0,6).map(x=>({problem:x,focus:P[x].focus,eat:kid?['As the kidney doctor allows']:fl(P[x].eat),avoid:P[x].avoid.filter(t=>!(lowBP&&/salt|pickle/i.test(t)))})),combine,ask,
      session:[`Welcome ${n} and ask how the week was. Listen without judging.`,'Ask: "What worries you the most about your health now?"','Explain what is happening in the body with the simple example given above.','Show the plate: half vegetables, quarter protein, quarter rice or roti.',want.length?`Talk about one food first: ${want[0][1].toLowerCase()}. Suggest ${want[0][2]}.`:'Choose one small food change together.','Ask: "Which one step feels easy for you this week?"','Show how to open the daily link and add one food photo.','Fix the next call date and end with one good thing they are already doing.'],
      doctor:uniq([...f.u,...f.d,...pr.map(x=>`For ${x}: ${P[x].test}.`)])};
    // client plan
    const eat=kid?['Foods your kidney doctor allows']:uniq(pr.flatMap(x=>fl(P[x].eat).slice(0,3))).filter(t=>!/^Protein in|dinner|breakfast/i.test(t)).slice(0,6);
    const avoid=uniq([...want.map(h=>`${h[1]}: change to ${h[2]}`),...(bp?['Extra salt on the plate. Keep total salt below 1 small teaspoon a day']:[]),...(su?['Sugar, jaggery, honey and fruit juice']:[]),...pr.flatMap(x=>P[x].avoid.slice(0,2))]).filter(t=>okDiet(t)||true).filter(t=>!(lowBP&&/salt|pickle/i.test(t))).slice(0,7);
    const heart=S('heart'),jain=/Jain|Satvik/.test(o.diet);
    const p={hello:`Dear ${n}, thank you for taking this step for your health. We will go slowly, one small change at a time.${kid?' Please show this plan to your kidney doctor before you start.':''}`,
      what:pr.slice(0,3).map(x=>P[x].inside.split('. ').slice(0,2).join('. ').replace(/\.?$/,'.')).join(' '),
      morning:kid?'After waking up: water, in the amount your kidney doctor told you.':`After waking up: 1 glass of plain warm water.${pr.includes('Thyroid')?' If you take a thyroid tablet, take it exactly as your doctor told you, and wait before tea or food.':''}`,
      meals:kid?meals.map(m=>({...m,why:'Please ask your kidney doctor about the amount of dal, curd, fruit and water.'})):meals,
      eat_more:eat,stop:avoid,
      how:['Eat salad first, then dal or other protein, then rice or roti.','Sit down and eat slowly. Take about 20 minutes for a meal.',thin||S('dm')?'Do not skip any meal.':'Stop when you are comfortably full, not heavy.',...(jain?['Cook these dishes without onion and garlic.']:[]),...(o.diet==='Jain / no onion garlic'?['Also leave out root vegetables, if you follow that.']:[])],
      move:heart?['Ask your heart doctor before starting any exercise.','Until then, walk slowly inside the house for 5 minutes after meals, only if it feels comfortable.']:['Walk slowly for 10 minutes after lunch and dinner.','Stand up and move for 3 minutes every 30 to 45 minutes.',pr.includes('Joint pain')?'Do gentle chair exercises and stretching 3 days a week. Stop if pain increases.':'From week 3, do simple strength exercises 2 days a week, like sitting and standing from a chair 10 times.'],
      sleep:['Sleep at the same time every day, by 11 pm.','No phone or TV for 1 hour before sleep.','No tea or coffee after 2 pm.'],
      calm:['Sit quietly and breathe slowly for 5 minutes, morning and night. Breathe out longer than you breathe in.','Write 3 good things of the day, or do your prayer or japa.'],
      weeks:[{title:'Week 1',do:[want.length?`${want[0][1]}: ${want[0][2]}.`:'Drink water instead of one tea or coffee.','Add 1 bowl of salad at lunch.','Share your food photo every day.']},
        {title:'Week 2',do:[kid?'Follow the food amounts from your kidney doctor.':'Add protein in all 3 meals.',want[1]?`${want[1][1]}: ${want[1][2]}.`:'Take a healthy snack at 5 pm.',heart?'Take your doctor\'s advice about walking.':'Walk 10 minutes after lunch and dinner.']},
        {title:'Week 3',do:[late?'Finish dinner by 8 pm.':'Finish dinner 2 to 3 hours before sleep.','Keep the same sleep time every night.',heart?'Do 5 minutes of slow breathing twice a day.':'Start simple strength exercises 2 days a week.']},
        {title:'Week 4',do:[`Check ${[bp&&'BP',su&&'sugar',!thin&&!S('bf')&&'weight'].filter(Boolean).join(', ')||'how you feel'} and share it.`,'Choose the 3 habits that helped you most, and continue them.','Visit your doctor with your readings.']}],
      doctor:uniq([...(bp||S('bpm')?['BP is 140/90 or above many times. If it is 180/120 or above, get help the same day.']:[]),...(su||S('dm')?['Sugar is below 70 or above 300.']:[]),...(S('dm')?['You feel shaky, sweaty, very hungry or confused. This can be low sugar. Take 3 teaspoons of sugar in water immediately, then call your doctor.']:[]),'You feel very weak, faint, or any problem is increasing.'])};
    if(lowBP)p.doctor.unshift('You feel dizzy often or you faint.');
    return{a,p,meals:tr}
  }
  return{make,stop,problems,foods:Object.values(M).flat()};
})();
