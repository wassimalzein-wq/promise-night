/* SCOUTVENTURE content: question banks and reference tables.
   Each question: [question, [correct, wrong, wrong, wrong], hard?, explanation] — options are shuffled at play time. */
var MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'};
/* Semaphore: arm angles in degrees clockwise from straight up, as the viewer sees the signaller */
var SEMA={A:[180,225],B:[180,270],C:[180,315],D:[180,0],E:[180,45],F:[180,90],G:[180,135],H:[225,270],I:[225,315],K:[225,0],L:[225,45],M:[225,90],N:[225,135],O:[270,315],P:[270,0],Q:[270,45],R:[270,90],S:[270,135],T:[315,0],U:[315,45],Y:[315,90],J:[0,90],V:[0,135],W:[45,90],X:[45,135],Z:[90,135]};
var PHON={A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu'};
var WORDS=['CAMP','TENT','FIRE','SCOUT','TRAIL','NORTH','ROPE','KNOT','BADGE','PATROL','FOREST','RIVER','MAP','HIKE','STAR','SOS','WOLF','EAGLE','OWL','LAKE','MOON','CANOE','CABIN','TORCH','LANTERN','SUMMIT','BRIDGE','SIGNAL'];
var DIRS=[['N',0],['NNE',22.5],['NE',45],['ENE',67.5],['E',90],['ESE',112.5],['SE',135],['SSE',157.5],['S',180],['SSW',202.5],['SW',225],['WSW',247.5],['W',270],['WNW',292.5],['NW',315],['NNW',337.5]];
var KNOTS=[
 ['Reef knot','Joining two ropes of the same thickness'],
 ['Sheet bend','Joining two ropes of different thickness'],
 ['Bowline','A fixed loop that will not slip, e.g. for rescue'],
 ['Clove hitch','Starting and finishing lashings on a pole'],
 ['Round turn & two half hitches','Securing a rope to a post or ring under load'],
 ['Sheepshank','Shortening a rope without cutting it'],
 ['Figure of eight','A stopper knot at the end of a rope'],
 ['Timber hitch','Dragging logs or starting a diagonal lashing'],
 ['Taut-line hitch','An adjustable loop for tent guy lines'],
 ['Fisherman\'s knot','Joining two slippery lines such as fishing line']
];
var KIM_ITEMS=['Compass','Whistle','Torch','Map','Rope','Pocket knife','Water bottle','Matches','Plaster','Pencil','Mug','Tent peg','Badge','Woggle','Spoon','Candle'];

var BANK={
history:[
 ['In which year did Baden-Powell hold the experimental camp on Brownsea Island?',['1907','1899','1912','1920'],0,'The Brownsea Island camp in August 1907 is seen as the start of Scouting.'],
 ['Which book, first published in 1908, launched the Scout movement?',['Scouting for Boys','The Jungle Book','Aids to Scouting','Kim'],0,'Scouting for Boys came out in fortnightly parts in 1908.'],
 ['Where and when was the first World Scout Jamboree held?',['London, 1920','Paris, 1925','Brownsea Island, 1907','Gilwell Park, 1930'],1,'It was held at Olympia in London in 1920.'],
 ['In which year was the Girl Guides movement founded?',['1910','1907','1920','1935'],0,'Girls had joined Scouting from the start; the Guides were formally founded in 1910.'],
 ['Which story collection inspired the Cub Scout (Wolf Cub) programme?',['The Jungle Book','Treasure Island','Robinson Crusoe','Kim'],0,'Akela, Baloo and the pack come from Kipling\'s The Jungle Book.'],
 ['About how many boys attended the Brownsea Island camp?',['About 20','About 200','About 2,000','Only 5'],0,'Around twenty boys from different backgrounds took part, split into patrols.'],
 ['What does WOSM stand for?',['World Organization of the Scout Movement','World Order of Scout Members','Worldwide Outdoor Scout Mission','World Office of Scout Masters'],0,''],
 ['Which organisation unites Girl Guides and Girl Scouts worldwide?',['WAGGGS','WOSM','UNICEF','The Red Cross'],1,'The World Association of Girl Guides and Girl Scouts was founded in 1928.'],
 ['Gilwell Park, near London, is famous as the home of which training?',['Wood Badge leader training','Cub Scout camps','The first Jamboree','Sea Scout sailing'],1,'The first Wood Badge course was run there in 1919.'],
 ['How often is the World Scout Jamboree normally held?',['Every 4 years','Every year','Every 2 years','Every 10 years'],0,'']
],
bp:[
 ['What was Baden-Powell\'s first name?',['Robert','William','Arthur','George'],0,'Robert Stephenson Smyth Baden-Powell.'],
 ['In which year was Baden-Powell born?',['1857','1807','1880','1901'],0,'He was born on 22 February 1857 in London.'],
 ['Baden-Powell became famous for defending which town during a siege?',['Mafeking','Gibraltar','Brownsea','Ladysmith'],0,'The Siege of Mafeking lasted 217 days in 1899–1900.'],
 ['Where is Baden-Powell buried?',['Nyeri, Kenya','London, England','Cape Town, South Africa','Paris, France'],1,'He spent his last years in Kenya and died there in 1941.'],
 ['Who was Olave Baden-Powell?',['His wife, the World Chief Guide','His sister','His daughter','His teacher'],0,''],
 ['Which sister of Baden-Powell helped start the Girl Guides?',['Agnes','Olave','Mary','Heather'],1,''],
 ['What title did Baden-Powell receive at the 1920 Jamboree?',['Chief Scout of the World','King of Scouts','Grand Ranger','Master of the Trail'],0,''],
 ['Complete Baden-Powell\'s last message: "Try and leave this world a little ___ than you found it."',['better','cleaner','happier','greener'],0,''],
 ['Guides celebrate 22 February, the birthday of both Robert and Olave Baden-Powell, as…',['World Thinking Day','Jamboree Day','Founders\' Feast','Earth Day'],0,''],
 ['Which military book by Baden-Powell was used by boys before Scouting began?',['Aids to Scouting','Scouting for Boys','Rovering to Success','The Art of War'],1,'Aids to Scouting (1899) was written for soldiers but boys loved it.']
],
laws:[
 ['What is the Scout motto?',['Be Prepared','Always Ready','Never Give Up','Lead the Way'],0,'Its initials match the founder\'s: B-P.'],
 ['What is the Scout slogan?',['Do a good turn daily','Leave no trace','Friends forever','Higher and further'],0,''],
 ['What was the first law in Baden-Powell\'s original Scout Law?',['A Scout\'s honour is to be trusted','A Scout is clean','A Scout is thrifty','A Scout is brave'],0,''],
 ['The three fingers of the Scout sign stand for…',['The three parts of the Scout Promise','Three patrols','Body, mind and soul only','North, east and west'],0,''],
 ['How many laws were in Baden-Powell\'s original 1908 Scout Law?',['9','10','12','6'],1,'A tenth law was added in 1911.'],
 ['Which law was added to the original list in 1911?',['A Scout is clean in thought, word and deed','A Scout is loyal','A Scout is thrifty','A Scout is courteous'],1,''],
 ['Complete the law: "A Scout smiles and whistles under all…"',['difficulties','circumstances','storms','skies'],0,''],
 ['Complete the law: "A Scout is a friend to all and a brother/sister to every other…"',['Scout','person','patrol','animal'],0,''],
 ['When do Scouts make their Promise for the first time?',['At their investiture ceremony','At their first jamboree','On their 18th birthday','At every meeting'],0,''],
 ['The Scout Law says a Scout is kind to…',['animals','only friends','teachers','leaders only'],0,'"A Scout is a friend to animals" was part of the original law.']
],
signs:[
 ['Scouts traditionally shake hands with which hand?',['Left','Right','Both','Either'],0,'The left hand is closer to the heart, a sign of trust.'],
 ['In trail signs, what does an arrow mean?',['This is the way to go','Danger','Water nearby','Go home'],0,''],
 ['In trail signs, what does a large X mean?',['Do not go this way','Treasure is here','Camp here','Turn right'],0,''],
 ['A trail sign of a circle with a dot in the middle means…',['I have gone home / end of trail','Water this way','Danger ahead','Camp here'],0,''],
 ['A small stone placed on top of a larger stone means…',['This is the trail','Danger','Turn back','Water'],0,''],
 ['A Scout leader raises one hand in the Scout sign. What should everyone do?',['Fall silent and raise their hand too','Start a game','Run to their tents','Shout their patrol yell'],0,''],
 ['The fleur-de-lis in the Scout emblem comes from…',['The north point on a compass or map','A French flag','A lily from Brownsea','A medal'],0,'It shows the right way to go, like the needle points north.'],
 ['The rope around the World Scout emblem is tied in which knot, a symbol of unity?',['Reef knot','Bowline','Clove hitch','Sheepshank'],1,''],
 ['Three fires, three whistle blasts or three flashes of light usually mean…',['A call for help','All is well','Dinner is ready','Breaking camp'],0,''],
 ['In Morse code, which famous signal is ... --- ...?',['SOS','OK','HELP','SAS'],0,'']
],
traditions:[
 ['What is a woggle used for?',['Holding the neckerchief in place','Tying tents','Lighting fires','Carrying water'],0,''],
 ['What is a jamboree?',['A large gathering of Scouts','A camp song','A type of knot','A badge level'],0,''],
 ['In the patrol system, a patrol is…',['A small team of about 6–8 Scouts with a Patrol Leader','The whole troop','Only the leaders','A night-time guard'],0,''],
 ['What is JOTA?',['Jamboree On The Air, a Scout radio event','A cooking contest','A jungle trek','A badge for juniors'],0,'It runs every October together with JOTI (on the Internet).'],
 ['Kim\'s Game, a classic memory game, takes its name from…',['Rudyard Kipling\'s novel Kim','A famous Scout leader','A Korean tradition','The Jungle Book'],1,''],
 ['A "Scout\'s Own" is…',['A simple, reflective gathering planned by Scouts','A badge you design','Your own tent','A personal campfire'],1,''],
 ['The Wood Badge is awarded to…',['Adult leaders who finish advanced training','The best cook at camp','New Cubs','The fastest hiker'],0,''],
 ['Why do Scouts sit around a campfire at the end of the day?',['To share songs, stories and skits together','To guard the camp','It is required to sleep','To dry tents only'],0,''],
 ['A good turn is…',['A helpful act done without expecting a reward','A dance move','A compass turn of 90°','A camp game'],0,''],
 ['What does "Leave No Trace" ask Scouts to do?',['Leave places as they found them, or better','Hide their tracks from others','Never return to a campsite','Burn all rubbish'],0,'']
],
general:[
 ['Which star stays almost fixed above the North Pole?',['Polaris','Sirius','Vega','Betelgeuse'],0,''],
 ['Which star pattern\'s "pointer stars" lead you to the North Star?',['The Plough / Big Dipper','Orion\'s Belt','Cassiopeia','The Southern Cross'],0,''],
 ['In the southern hemisphere, which constellation helps you find south?',['The Southern Cross','The Plough','Orion','Leo'],1,''],
 ['Is moss on trees a reliable way to find north?',['No — it grows wherever it is damp and shady','Yes, always','Only in summer','Only on pine trees'],0,''],
 ['Roughly where does the sun rise?',['In the east','In the west','In the north','Straight overhead'],0,''],
 ['You see lightning and count 9 seconds until the thunder. About how far away is the storm?',['3 km','9 km','1 km','30 km'],1,'Sound travels about 1 km every 3 seconds.'],
 ['How long should water be kept at a rolling boil to make it safe to drink?',['At least 1 minute','5 seconds','Until it steams','10 seconds'],1,'Boil longer (3 minutes) at high altitude.'],
 ['What is hypothermia?',['A dangerous drop in body temperature','Too much sun','Dehydration','A sprained ankle'],0,''],
 ['Which of these is a leave-no-trace saying?',['Take only pictures, leave only footprints','Finders keepers','Carve your name to remember','The more fire, the better'],0,''],
 ['How many points does a compass rose with N, NE, E, SE… (no in-betweens) have?',['8','4','16','32'],0,'']
],
firstaid:[
 ['In DRSABCD, what does the first D stand for?',['Danger','Doctor','Dial','Drink'],0,'Always check the scene is safe for you first.'],
 ['In adult CPR, what is the ratio of chest compressions to rescue breaths?',['30 : 2','15 : 1','5 : 5','100 : 2'],0,''],
 ['How fast should CPR chest compressions be?',['100–120 per minute','30 per minute','200 per minute','60 per minute'],1,''],
 ['What should you do for a nosebleed?',['Sit, lean forward and pinch the soft part of the nose','Tilt the head back','Lie flat','Blow the nose hard'],0,''],
 ['First thing to do for a minor burn?',['Cool it under cool running water for about 20 minutes','Put butter on it','Hold ice on it','Pop any blisters'],0,''],
 ['What does RICE stand for when treating a sprain?',['Rest, Ice, Compression, Elevation','Run, Ice, Cream, Exercise','Rest, Iodine, Cast, Exercise','Relax, Ignore, Continue, Exercise'],0,''],
 ['A casualty is unconscious but breathing normally. What do you do?',['Place them in the recovery position and call for help','Give them water','Sit them up','Start CPR immediately'],0,''],
 ['An adult is choking and cannot cough or speak. First steps?',['Firm back blows, then abdominal thrusts','Give them water','Wait for it to pass','Lay them down to rest'],1,''],
 ['How do you control severe bleeding?',['Apply firm, direct pressure on the wound','Wash it with soap first','Let it bleed to clean it','Apply ice only'],0,''],
 ['Signs of shock include…',['Pale, cold, clammy skin and a fast pulse','Red, hot face','Slow, strong pulse','Feeling very hungry'],1,''],
 ['A bee sting is left in the skin. Best way to remove it?',['Scrape it out sideways with a card or fingernail','Squeeze it with fingers','Leave it in','Pour hot water on it'],1,''],
 ['A Scout shows heat exhaustion on a hike. What do you do?',['Move them into shade, cool them and give water','Make them run to camp','Give them hot tea','Ignore it'],0,'']
],
camping:[
 ['By the "rule of threes", about how long can a person survive without water?',['3 days','3 hours','3 weeks','3 months'],0,''],
 ['Where is the best place to pitch a tent?',['On high, flat ground away from dead branches','In a dry riverbed','Under a lone tall tree','At the bottom of a valley'],0,''],
 ['How far from lakes and streams should you camp under Leave No Trace?',['At least 60 metres (200 ft)','2 metres','Right on the bank','10 metres'],1,''],
 ['If you get lost, what does STOP stand for?',['Stop, Think, Observe, Plan','Shout, Turn, Open, Pray','Sit, Take, Off, Pause','Search, Track, Orient, Proceed'],0,''],
 ['Why is cotton a poor choice for cold, wet hikes?',['It stays wet and loses its warmth','It is too heavy','It is too bright','It attracts insects'],0,''],
 ['What is the right order to build a fire?',['Tinder, kindling, then fuel wood','Fuel, kindling, tinder','Kindling, fuel, tinder','Only big logs'],0,''],
 ['Why do you need a sleeping mat under your sleeping bag?',['It insulates you from the cold ground','It keeps insects out','It is only for comfort','It stops the tent blowing away'],0,''],
 ['Where should food be stored at camp in wild-animal areas?',['Sealed and away from the tents','Inside your sleeping bag','In your tent porch','Buried next to the tent'],0,''],
 ['What is the main job of a tent\'s flysheet?',['Keeping rain off the inner tent','Holding pegs','Letting light in','Keeping it warm by fire'],0,''],
 ['Which is the safest way to treat water from a stream?',['Boil it, filter it or use purifying tablets','Drink it if it looks clear','Add salt','Let it sit for an hour'],0,'']
],
fire:[
 ['What three things make up the fire triangle?',['Heat, fuel and oxygen','Wood, paper and matches','Heat, water and air','Smoke, flame and ash'],0,'Remove one side and the fire goes out.'],
 ['How do you put out a campfire properly?',['Drown it, stir it and feel it until cold','Cover it with leaves','Let it burn out alone','Kick sand over it and leave'],0,''],
 ['Never put water on which kind of fire?',['A burning cooking-oil fire','A wood campfire','Burning paper','Grass'],0,'Water makes burning oil explode. Smother it with a lid or fire blanket.'],
 ['Your clothes catch fire. What do you do?',['Stop, drop and roll','Run for water','Wave your arms','Take them off while running'],0,''],
 ['How large an area around a campfire should be clear of anything that can burn?',['About 3 metres','10 centimetres','No space needed','30 metres'],1,''],
 ['A building fills with smoke. How should you move?',['Stay low and get out','Stand tall to see','Hide in a cupboard','Open all doors to look'],0,''],
 ['Is it OK to leave a campfire unattended for a short time?',['Never','Yes, for a few minutes','Yes, if it is small','Yes, at night'],0,''],
 ['What should always be ready next to a campfire?',['A bucket of water or sand','A bag of crisps','Spare fuel','A tent'],0,'']
],
radio:[
 ['On the radio, what does "Over" mean?',['I have finished; I am waiting for your reply','The conversation is finished','Please repeat','I agree'],0,''],
 ['What does "Out" mean?',['The conversation is finished; no reply expected','Please wait','I am outside','Repeat'],0,''],
 ['Why is "Over and out" incorrect radio procedure?',['"Over" asks for a reply but "Out" ends the call','It is too long','It is rude','It is only for pilots'],1,''],
 ['What does "Roger" mean?',['Message received and understood','Yes, I will obey','Emergency','Say again'],0,''],
 ['What does "Wilco" mean?',['Will comply','Wild call','Wait a moment','Wrong channel'],0,''],
 ['How do you ask someone to repeat a message?',['"Say again"','"Repeat"','"What?"','"Over and out"'],1,'"Repeat" can be confused with other meanings; "say again" is standard.'],
 ['What is "Mayday" used for?',['A life-threatening emergency','A holiday greeting','Checking the radio','An urgent but not life-threatening problem'],0,'It is said three times: Mayday, Mayday, Mayday.'],
 ['"Pan-pan" signals…',['An urgent situation that is not yet life-threatening','A cooking break','The end of a message','Good news'],1,''],
 ['Before speaking after pressing the push-to-talk button, you should…',['Wait about a second','Shout immediately','Whistle','Release it'],0,'']
],
riddles:[
 ['What has hands but cannot clap?',['A clock','A tree','A glove','A statue'],0,''],
 ['The more you take, the more you leave behind. What are they?',['Footsteps','Photos','Sweets','Breaths'],0,''],
 ['I have a needle but never sew. I point the way wherever you go. What am I?',['A compass','A pine tree','A sign post','A map'],0,''],
 ['What can you catch but not throw?',['A cold','A ball','A fish','A bus'],0,''],
 ['What gets wetter the more it dries?',['A towel','The sun','A sponge cake','Sand'],0,''],
 ['What runs but never walks, has a bed but never sleeps?',['A river','A clock','A nose','A road'],0,''],
 ['I am light as a feather, yet the strongest Scout cannot hold me for five minutes. What am I?',['Breath','A shadow','A balloon','A leaf'],1,''],
 ['What has many keys but cannot open a single lock?',['A piano','A janitor','A map','A keyboard lock'],0,''],
 ['Forward I am heavy, backward I am not. What am I?',['TON','LOG','ROCK','STONE'],1,'TON reversed is NOT.'],
 ['What has a neck but no head, and wears a cap?',['A bottle','A shirt','A guitar','A giraffe'],0,'']
],
logic:[
 ['Six Scouts in a patrol each shake hands with every other Scout once. How many handshakes?',['15','36','12','30'],1,'6 × 5 ÷ 2 = 15'],
 ['A torch and a battery cost 1.10 together. The torch costs 1.00 more than the battery. How much is the battery?',['0.05','0.10','0.01','0.15'],1,''],
 ['3 Scouts pitch 3 tents in 3 minutes. How long do 6 Scouts take to pitch 6 tents?',['3 minutes','6 minutes','12 minutes','1 minute'],0,''],
 ['In a race you overtake the runner in 2nd place. What place are you in?',['2nd','1st','3rd','It depends'],0,''],
 ['Facing north you turn right 90°, then turn around 180°, then turn left 90°. Which way do you face?',['South','North','East','West'],1,'N → E → W → S'],
 ['A farmer must cross a river with a wolf, a goat and a cabbage, one at a time. What goes first?',['The goat','The wolf','The cabbage','Nothing can be done'],0,'The wolf will not eat the cabbage.'],
 ['Lily pads double every day and cover the pond on day 48. When was it half covered?',['Day 47','Day 24','Day 46','Day 12'],1,''],
 ['You enter a dark cabin with one match, a candle, a lamp and a stove. What do you light first?',['The match','The candle','The lamp','The stove'],0,''],
 ['A clock shows 3:15. What is the angle between the hands?',['7.5°','0°','15°','90°'],1,'The hour hand has moved a quarter of the way to 4.'],
 ['If all Eagles are Scouts and some Scouts are cooks, must some Eagles be cooks?',['No, not necessarily','Yes, always','Only on camp','Yes, exactly half'],1,'']
]
};
var BANK_INFO={history:['Scouting History','hist'],bp:['Baden-Powell & Origins','hist'],laws:['Laws & Promise','hist'],signs:['Signs & Signals','signs'],traditions:['Scout Traditions','hist'],general:['General Knowledge','gen'],firstaid:['First Aid','fa'],camping:['Camping & Survival','camp'],fire:['Fire Safety','fire'],radio:['Radio Communication','radio'],riddles:['Riddles','mind'],logic:['Logic Puzzles','mind']};
