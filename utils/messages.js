/**
 * utils/messages.js
 * -----------------------------------------------------------------------
 * All bossy/sarcastic alert copy lives here, one array per monitor
 * category. Every string follows the pattern "ENGLISH | বাংলা" so a
 * single source list can serve both languages — getRandomMessage()
 * picks a random line and returns only the half that matches the
 * currently selected language.
 * -----------------------------------------------------------------------
 */

export const alertMessages = {
  charging: [
    "Phone is charging, are you? Go drink a glass of water! | ফোন তো চার্জে দিচ্ছেন, কিন্তু নিজে চার্জ হচ্ছেন তো? যান এক গ্লাস পানি খেয়ে আসুন!",
    "Thanks for the juice! Now go stretch your legs. | জুস দেওয়ার জন্য ধন্যবাদ! এবার একটু হেঁটে আসুন।",
    "Plugging me in won't fix your code bugs. Take a break. | আমাকে প্লাগ-ইন করলে কোডের বাগ ফিক্স হবে না। একটু ব্রেক নিন।",
    "I'm eating electricity. You should go eat some real food. | আমি বিদ্যুৎ খাচ্ছি। আপনার গিয়ে আসল খাবার খাওয়া উচিত।",
    "Finally! I thought I was going to die. Now, go hydrate. | অবশেষে! ভাবছিলাম মরেই যাব। যান এবার পানি খান।",
    "Battery level rising. Developer energy level... still low? Grab a coffee! | ব্যাটারি লেভেল বাড়ছে। ডেভেলপারের এনার্জি... এখনও লো? কফি খান!",
    "Good job saving my life. Now go save your posture. | আমার জীবন বাঁচানোর জন্য সাবাশ। এবার গিয়ে নিজের মেরুদণ্ড বাঁচান।",
    "Charging initiated. Brain reboot recommended. | চার্জিং শুরু হয়েছে। ব্রেইন রিবুট করা রেকমেন্ডেড।",
    "Ah, sweet electricity! Take your eyes off the screen for 5 minutes. | আহ, মিষ্টি কারেন্ট! ৫ মিনিটের জন্য স্ক্রিন থেকে চোখ সরান।",
    "I'm getting energized. Don't just sit there, recharge yourself too! | আমি এনার্জি পাচ্ছি। শুধু বসে থাকবেন না, নিজেকেও রিচার্জ করুন!",
    "Connected to power. Disconnect yourself from work for a bit. | পাওয়ার কানেক্টেড। কাজ থেকে নিজেকে একটু ডিসকানেক্ট করুন।"
  ],
  brightness: [
    "Are you trying to summon Batman? Lower the brightness! | ব্যাটম্যানকে ডাকার চেষ্টা করছেন নাকি? ব্রাইটনেস কমান!",
    "My screen is burning, and so are your retinas. Turn it down. | আমার স্ক্রিন পুড়ছে, আপনার রেটিনাও। ব্রাইটনেস কমান।",
    "Unless you are coding on the sun, this brightness is illegal. | সূর্যের ওপর বসে কোডিং না করলে এই ব্রাইটনেস ইল্লিগ্যাল।",
    "Flashbang out! Seriously, lower the brightness. | ফ্ল্যাশবাং! সত্যি বলছি, ব্রাইটনেস কমান।",
    "I can light up an entire stadium right now. Turn the brightness down! | আমি এখন পুরো একটা স্টেডিয়াম আলোকিত করতে পারি। ব্রাইটনেস কমান!",
    "High brightness drains my battery and your eyesight. Choose wisely. | হাই ব্রাইটনেস আমার ব্যাটারি আর আপনার চোখ দুটোই শেষ করে। ভেবে দেখুন।",
    "You don't need 100% brightness to see those bugs. Turn it down. | বাগ দেখার জন্য ১০০% ব্রাইটনেস লাগে না। কমান এটা।",
    "Are we trying to signal aliens? Lower the screen light. | আমরা কি এলিয়েনদের সিগন্যাল দিচ্ছি? স্ক্রিনের আলো কমান।",
    "RIP your eyes. Lower the brightness before it's too late. | আপনার চোখের আত্মার শান্তি কামনা করছি। দেরি হওয়ার আগে ব্রাইটনেস কমান।",
    "Is it noon in the Sahara desert? No? Then dim the screen. | সাহারা মরুভূমিতে কি এখন দুপুর? না? তাহলে স্ক্রিন ডিম করুন।",
    "Protect your eyes, you need them to write CSS. Lower the brightness! | চোখ বাঁচান, এগুলো দিয়ে CSS লিখতে হবে। ব্রাইটনেস কমান!"
  ],
  hydration: [
    "Water. Now. Your code is as dry as your throat. | পানি। এক্ষুনি। আপনার কোড আর গলা দুটোই শুকিয়ে কাঠ।",
    "Coffee is not water. Go drink a glass of H2O. | কফি মানেই পানি না। এক গ্লাস H2O খেয়ে আসুন।",
    "Hydration check! A hydrated dev writes fewer bugs. | হাইড্রেশন চেক! হাইড্রেটেড ডেভেলপাররা বাগ কম বানায়।",
    "You are 60% water. Keep it that way. Drink up! | আপনার শরীরের ৬০% পানি। এভাবেই রাখুন। পানি খান!",
    "Be like CSS flexbox—stay fluid. Drink some water! | CSS ফ্লেক্সবক্সের মতো হোন—ফ্লুইড থাকুন। একটু পানি খান!",
    "I will keep annoying you until you drink water. Go! | পানি না খাওয়া পর্যন্ত আমি এভাবেই জ্বালাব। যান!",
    "Dehydration causes brain fog. Drink water and clear your logic. | ডিহাইড্রেশন মাথা হ্যাং করে দেয়। পানি খেয়ে লজিক ক্লিয়ার করুন।",
    "Stop typing. Stand up. Drink water. Sit down. Resume typing. | টাইপ করা থামান। উঠুন। পানি খান। বসুন। আবার টাইপ করুন।",
    "Is your brain feeling slow? It needs water, not another tutorial. | মাথা কি স্লো লাগছে? এর পানি দরকার, নতুন কোনো টিউটোরিয়াল না।",
    "Time for a water break! Your kidneys will thank you. | ওয়াটার ব্রেকের সময়! আপনার কিডনি আপনাকে থ্যাংকস দিবে।",
    "Error 404: Water not found in the developer's system. Please refill. | এরর 404: ডেভেলপারের শরীরে পানি নেই। দয়া করে রিফিল করুন।"
  ],
  nightOwl: [
    "Still debugging? The bug will still be there tomorrow. Go to sleep! | এখনো ডিবাগ করছেন? বাগ কালকেও ওখানেই থাকবে। ঘুমাতে যান!",
    "Writing React components at 2 AM? That's how spaghetti code is born. | রাত ২টায় রিঅ্যাক্ট কম্পোনেন্ট বানাচ্ছেন? এভাবেই স্প্যাগেটি কোডের জন্ম হয়।",
    "The owls are sleeping, but the developer is awake. Go to bed! | প্যাঁচারাও ঘুমাচ্ছে, কিন্তু ডেভেলপার জেগে আছে। বিছানায় যান!",
    "Late night coding = morning regrets. Close the laptop. | লেট নাইট কোডিং = সকাল বেলার আফসোস। ল্যাপটপ বন্ধ করুন।",
    "Your brain shut down 2 hours ago. Stop torturing it. | আপনার ব্রেইন ২ ঘণ্টা আগেই শাট ডাউন হয়েছে। একে টর্চার করা থামান।",
    "Sleep is the best debugging tool. Try it. | ঘুম হচ্ছে সেরা ডিবাগিং টুল। ট্রাই করে দেখুন।",
    "No, watching 'one more tutorial' won't make you a senior dev tonight. Sleep! | না, 'আর একটা টিউটোরিয়াল' দেখলে আজ রাতেই সিনিয়র ডেভ হয়ে যাবেন না। ঘুমান!",
    "You look like a zombie. Save your progress and sleep. | আপনাকে জম্বির মতো লাগছে। প্রোগ্রেস সেভ করে ঘুমান।",
    "Server is up, but you are going down. Time for bed! | সার্ভার আপ আছে, কিন্তু আপনি ডাউন হচ্ছেন। ঘুমানোর সময়!",
    "Code written after midnight is 99% garbage. Go get some rest. | মধ্যরাতের পর লেখা কোডের ৯৯% আবর্জনা হয়। একটু রেস্ট নিন।",
    "It's too late to be fixing CSS alignment. The div can stay uncentered. Sleep! | CSS অ্যালাইনমেন্ট ফিক্স করার জন্য অনেক রাত হয়েছে। ডিভ আনসেন্টারডই থাকুক। ঘুমান!"
  ],
  posture: [
    "Why are you sitting like a shrimp? Sit up straight! | চিংড়ি মাছের মতো বাঁকা হয়ে বসে আছেন কেন? সোজা হয়ে বসুন!",
    "Your spine is crying. Fix your posture right now! | আপনার মেরুদণ্ড কাঁদছে। এখনই বসার স্টাইল ঠিক করুন!",
    "Hunching over the screen won't make the code compile faster. | স্ক্রিনের ওপর ঝুঁকে থাকলে কোড তাড়াতাড়ি কম্পাইল হবে না।",
    "Are you trying to become a question mark? Straighten your back! | প্রশ্নবোধক চিহ্ন হওয়ার ট্রাই করছেন নাকি? পিঠ সোজা করুন!",
    "Posture check! Shoulders back, chest out. | পসচার চেক! কাঁধ পেছনে, বুক টানটান।",
    "Bad posture = back pain = less coding later. Sit up! | বাজে পসচার = পিঠ ব্যথা = পরে কোডিং কম। সোজা হয়ে বসুন!",
    "You are morphing into a keyboard goblin. Straighten up! | আপনি কীবোর্ড গবলিন হয়ে যাচ্ছেন। সোজা হোন!",
    "Gravity is winning. Don't let it. Sit straight! | অভিকর্ষ বল জিতে যাচ্ছে। জিততে দেবেন না। সোজা বসুন!",
    "If your back could talk, it would sue you. Fix your posture. | আপনার পিঠ কথা বলতে পারলে আপনার নামে মামলা দিত। পসচার ঠিক করুন।",
    "Stop leaning in like the bugs are whispering to you. Sit back! | বাগগুলো ফিসফিস করে কথা বলছে ভেবে ওরকম ঝুঁকে পড়বেন না। হেলান দিয়ে বসুন!",
    "A straight back is a happy back. Adjust your position. | সোজা পিঠ মানেই সুখী পিঠ। পজিশন ঠিক করুন।"
  ],
  pedometer: [
    "You've taken like 10 steps today. Go touch some grass! | আজকে মনে হয় মাত্র ১০ কদম হেঁটেছেন। গিয়ে একটু ঘাস ছুঁয়ে আসুন!",
    "You are practically glued to the chair. Take a 10-minute walk. | আপনি চেয়ারের সাথে আঠা দিয়ে লেগে আছেন। ১০ মিনিট হেঁটে আসুন।",
    "Your legs forgot how to work. Time for a test run outside. | আপনার পা মনে হয় হাঁটা ভুলে গেছে। বাইরে গিয়ে একটু টেস্ট রান দিন।",
    "Step count critically low. Are you a statue today? | স্টেপ কাউন্ট মারাত্মক লো। আজকে কি আপনি মূর্তি সেজে আছেন?",
    "Bugs in the code? Take a walk, the solution will come to you. | কোডে বাগ? একটু হেঁটে আসুন, সল্যুশন এমনিতেই মাথায় আসবে।",
    "Fresh air is good for your logic building. Go outside! | বিশুদ্ধ বাতাস লজিক বিল্ড করার জন্য ভালো। বাইরে যান!",
    "Your chair needs a break from you. Go for a walk. | আপনার চেয়ারটারও আপনার থেকে একটু ব্রেক দরকার। হাঁটতে যান।",
    "You haven't moved in hours. Let's get those steps up! | কয়েক ঘণ্টা ধরে একটুও নড়েননি। চলুন স্টেপ কাউন্ট বাড়ানো যাক!",
    "Nature called... it wants you to step outside and stop staring at screens. | প্রকৃতি ডাকছে... সে চায় আপনি স্ক্রিনের দিক থেকে চোখ সরিয়ে একটু বাইরে আসুন।",
    "Earning a living is good, but earning some steps is healthy. Move! | টাকা আয় করা ভালো, কিন্তু কিছু স্টেপ আয় করা স্বাস্থ্যের জন্য ভালো। নড়াচড়া করুন!",
    "System alert: Developer mobility is compromised. Please initiate walking protocol. | সিস্টেম অ্যালার্ট: ডেভেলপারের নড়াচড়া থেমে গেছে। দয়া করে ওয়াকিং প্রটোকল চালু করুন।"
  ],
  angryBattery: [
    "I'm dying here! Where is my charger?! | আমি মরে যাচ্ছি! আমার চার্জার কই?!",
    "10% left! Unless you are defusing a bomb, plug me in. | মাত্র ১০% বাকি! বোমা ডিফিউজ না করলে আমাকে প্লাগ ইন করুন।",
    "You feed yourself 3 times a day but starve me? Charge me now! | নিজে দিনে ৩ বার খান আর আমাকে উপোস রাখেন? এক্ষুনি চার্জ দিন!",
    "I am running on hopes and dreams right now. Give me power! | আমি এখন আশা আর স্বপ্নের ওপর ভর করে চলছি। পাওয়ার দিন!",
    "Red battery icon! This is not a drill! Get the charger! | লাল ব্যাটারি আইকন! এটা কোনো মক-ড্রিল না! চার্জার আনুন!",
    "Do you enjoy watching me suffer? Battery is critically low! | আমার কষ্ট দেখতে কি ভালো লাগে? ব্যাটারি চরম লো!",
    "I will shut down in 3... 2... Just kidding, but seriously, charge me. | আমি শাট ডাউন হয়ে যাব ৩... ২... জোকস করলাম, কিন্তু সত্যি বলছি, চার্জ দিন।",
    "My life is flashing before my screen. Plug the charger in. | আমার চোখের সামনে আমার জীবন ভাসছে। চার্জার লাগান।",
    "Work is important, but a dead phone works for nobody. Charge it! | কাজ ইম্পর্ট্যান্ট, কিন্তু ডেড ফোন কারও উপকারে আসে না। চার্জ দিন!",
    "SOS! Need electricity immediately. | SOS! এক্ষুনি কারেন্ট দরকার।",
    "Don't make me fade into darkness. Connect me to the power grid! | আমাকে অন্ধকারে তলিয়ে যেতে দেবেন না। পাওয়ার গ্রিডে কানেক্ট করুন!"
  ],
  volume: [
    "Are you trying to go deaf? Turn the volume down! | কালা হওয়ার ইচ্ছা আছে নাকি? ভলিউম কমান!",
    "Your eardrums are filing a complaint. Lower the sound. | আপনার কানের পর্দা কমপ্লেইন ফাইল করছে। সাউন্ড কমান।",
    "The entire neighborhood doesn't need to hear your playlist. | আপনার প্লেলিস্ট পুরো পাড়াকে শোনানোর দরকার নেই।",
    "High volume = future hearing aids. Turn it down a notch. | হাই ভলিউম = ভবিষ্যতে কানের মেশিন। একটু সাউন্ড কমান।",
    "Music is life, but deafness is permanent. Volume down! | মিউজিক মানে জীবন, কিন্তু বধিরতা পার্মানেন্ট। ভলিউম কমান!",
    "I'm screaming into your ears right now. Please lower the volume. | আমি এখন আপনার কানের কাছে চিৎকার করছি। দয়া করে ভলিউম কমান।",
    "Enjoying the bass? Your eardrums aren't. Dim the noise. | বেস এনজয় করছেন? কানের পর্দা কিন্তু করছে সাংস্কৃতিক। আওয়াজ কমান।",
    "Safe listening limits exceeded. Protect your hearing! | নিরাপদ শোনার লিমিট পার হয়ে গেছে। নিজের শ্রবণশক্তি বাঁচান!",
    "You don't need it this loud to ignore your bugs. Turn it down. | বাগগুলোকে ইগনোর করার জন্য এত জোরে গান শোনার দরকার নেই। সাউন্ড কমান।",
    "Is your goal to damage your ears today? If not, lower the volume. | আজকে কি কান নষ্ট করার কোনো প্ল্যান আছে? না থাকলে ভলিউম কমান।",
    "Please lower the volume. My internal speakers are terrified. | দয়া করে ভলিউম কমান। আমার ইন্টারনাল স্পিকাররা ভয়ে কাঁপছে।"
  ],
  overheating: [
    "I'm literally burning up here! Put me down and let me cool off. | আমি আক্ষরিক অর্থেই পুড়ে যাচ্ছি! আমাকে রেখে একটু ঠাণ্ডা হতে দিন।",
    "Is it summer in here or just my processor? Give me a break! | এখানে কি গ্রীষ্মকাল নাকি শুধু আমার প্রসেসর গরম? আমাকে একটু ব্রেক দিন!",
    "I am sweating bullets. Close some apps and let me breathe. | আমি ঘেমে গোসল করে যাচ্ছি। কিছু অ্যাপ বন্ধ করে আমাকে একটু শ্বাস নিতে দিন।",
    "Warning: Thermal limits reached. Stop gaming and let me chill. | ওয়ার্নিং: থার্মাল লিমিট ক্রসড। গেমিং বন্ধ করুন আর আমাকে চিল করতে দিন।",
    "I feel like a frying pan right now. Time to lock the screen. | আমাকে এখন ফ্রাইং প্যানের মতো লাগছে। স্ক্রিন লক করার সময় হয়েছে।",
    "If I get any hotter, I'll start making toast. Cool me down! | আর একটু গরম হলে আমি পাউরুটি সেঁকতে শুরু করব। আমাকে ঠাণ্ডা করুন!",
    "My CPU is crying out for mercy. Put the phone down. | আমার সিপিইউ রহমতের জন্য কাঁদছে। ফোনটা নিচে রাখুন।",
    "Overheating alert! I need a fan, or just 5 minutes of peace. | ওভারহিটিং অ্যালার্ট! আমার একটা ফ্যান লাগবে, অথবা ৫ মিনিটের শান্তি।",
    "You are cooking my internals. Let's take a break. | আপনি আমার ভেতরের পার্টস রান্না করে ফেলছেন। চলুন একটা ব্রেক নিই।",
    "Dangerously hot! Stop what you're doing before I melt. | বিপজ্জনক গরম! গলে যাওয়ার আগে যা করছেন তা বন্ধ করুন।",
    "Please stop stressing my CPU. Let's take a chill pill. | দয়া করে আমার সিপিইউকে আর প্রেসার দেবেন না। চলুন একটু চিল পিল খাই।"
  ],
  doomscrolling: [
    "Scrolling won't fix your pending React project. Get back to work! | স্ক্রলিং করলে আপনার পেন্ডিং রিঅ্যাক্ট প্রজেক্ট শেষ হবে না। কাজে ফেরত যান!",
    "You've scrolled past 100 memes. Enough is enough. | আপনি ১০০টা মিম স্ক্রল করে ফেলেছেন। এবার অনেক হয়েছে।",
    "Infinite scroll is a trap, and you are caught in it. Escape now! | ইনফিনিট স্ক্রল একটা ফাঁদ, আর আপনি তাতে আটকে গেছেন। এক্ষুনি পালান!",
    "Are you looking for the end of the internet? It doesn't exist. Stop. | ইন্টারনেটের শেষ প্রান্ত খুঁজছেন নাকি? ওটার কোনো অস্তিত্ব নেই। থামুন।",
    "Your dopamine receptors need a break. Put the phone down. | আপনার ডোপামিন রিসেপ্টরদের একটু রেস্ট দরকার। ফোনটা রাখুন।",
    "Scrolling through other people's lives won't upgrade yours. Go code! | অন্যদের জীবন স্ক্রল করে দেখলে আপনার জীবনের আপগ্রেড হবে না। গিয়ে কোড করুন!",
    "Time blindness activated. You've been scrolling for 40 minutes! | টাইম ব্লাইন্ডনেস অ্যাক্টিভেটেড। আপনি ৪০ মিনিট ধরে স্ক্রল করছেন!",
    "Put down the infinite feed and go finish your portfolio! | ইনফিনিট ফিড রাখা বাদ দিন আর গিয়ে আপনার পোর্টফোলিও শেষ করুন!",
    "Doomscrolling detected. Initiating guilt-trip protocol. Go study! | ডুমস্ক্রলিং ডিটেক্টেড। গিল্ট-ট্রিপ প্রটোকল চালু করা হচ্ছে। গিয়ে পড়াশোনা করুন!",
    "Stop brainlessly swiping. Do something productive! | ব্রেইনলেস সোয়াইপিং বন্ধ করুন। প্রোডাক্টিভ কিছু করুন!",
    "The newsfeed is over. Go back to reality. | নিউজফিড শেষ। বাস্তবে ফিরে আসুন।"
  ],
  offline: [
    "Internet gone! Great time to fix those Git merge conflicts locally. | ইন্টারনেট গায়েব! লোকালি গিট মার্জ কনফ্লিক্ট সলভ করার সেরা সময়।",
    "Connection lost. You actually have to talk to real people now. | কানেকশন লস্ট। আপনাকে এখন আসলেও বাস্তব মানুষের সাথে কথা বলতে হবে।",
    "No Wi-Fi? Time to play the Google Chrome Dinosaur game! | কোনো ওয়াইফাই নেই? গুগল ক্রোমের ডায়নোসর গেম খেলার সময়!",
    "Welcome to the stone age. Try offline coding for a change. | প্রস্তর যুগে স্বাগতম। একটু চেঞ্জ হিসেবে অফলাইন কোডিং ট্রাই করুন।",
    "The cloud is out of reach. Ground yourself in reality. | ক্লাউড এখন ধরাছোঁয়ার বাইরে। বাস্তবে পা রাখুন।",
    "Oh no, the Wi-Fi is down! Read a book or refactor some old code. | ওহ নো, ওয়াইফাই ডাউন! একটা বই পড়ুন বা পুরনো কোনো কোড রিফ্যাক্টর করুন।",
    "Disconnected! Perfect time to write some documentation. Just kidding! | ডিসকানেক্টেড! ডকুমেন্টেশন লেখার পারফেক্ট সময়। জাস্ট মজা করলাম!",
    "You are officially disconnected from the matrix. Enjoy the silence. | আপনি অফিশিয়ালি ম্যাট্রিক্স থেকে ডিসকানেক্টেড। সাইলেন্স এনজয় করুন।",
    "No internet means no StackOverflow. You are on your own now, dev! | ইন্টারনেট নেই মানে স্ট্যাকওভারফ্লো নেই। আপনাকে এখন একাই লড়তে হবে, ডেভ!",
    "Ping... Request timed out. Time to stretch your offline legs. | পিং... রিকোয়েস্ট টাইমড আউট। অফলাইনে একটু হেঁটে আসুন।",
    "Network unreachable. Good excuse to take a coffee break! | নেটওয়ার্ক আনরিচেবল। কফি ব্রেক নেওয়ার দারুণ এক এক্সকিউজ!"
  ]
};

/**
 * Returns one random message string for the given category, already
 * resolved to the requested language.
 * @param {string} category - one of the keys in alertMessages
 * @param {'en'|'bn'} language - which half of the "EN | BN" string to use
 */
export function getRandomMessage(category, language = 'en') {
  const list = alertMessages[category];
  if (!list || list.length === 0) return '';

  const raw = list[Math.floor(Math.random() * list.length)];
  const [en, bn] = raw.split(' | ');

  return language === 'bn' ? (bn || en) : en;
}
