/* Coop's Maths Lab — Reading section: comprehension passages, book quiz packs and the reading learner model.
   Passages are original texts written for this app. Question types follow how NAPLAN reading is built:
   find (literal), infer, word (vocabulary in context), purpose (author's purpose / main idea), structure (order and organisation).
   Every wrong option is a deliberate "trap" with an explanation of why it tempts and why it's wrong.
   ev = the sentence(s) that prove the answer, as [paragraph, sentence] (0-based). elim = "cross out two" question. */
(function (root) {
  "use strict";
  const TYPES = {
    find: { name: "Finding facts", tip: "The answer is written in the text. Find the exact sentence." },
    infer: { name: "Reading between the lines", tip: "The answer isn't written word for word. Use clues in the text." },
    word: { name: "Word meaning", tip: "Read the whole sentence around the word. What would make sense there?" },
    purpose: { name: "Author's purpose and main idea", tip: "Think about the WHOLE text, not just one part. Why was it written?" },
    structure: { name: "How the text is organised", tip: "Look at the order of events or what each paragraph does." },
    order: { name: "Order of events", tip: "Think back: what happened first, next, last?" },
    analyse: { name: "Thinking deeper", tip: "Compare, judge and explain. Use what you know from the whole book, not just one part." },
  };
  const LEVEL_OF = { find: "Literal", order: "Literal", infer: "Inferential", word: "Inferential", purpose: "Analytical", structure: "Analytical", analyse: "Analytical" };
  const YEAR = { 1: "Year 4", 2: "Year 5", 3: "Year 6+" };

  const PASSAGES = [
    { id: "kite", title: "The Lost Kite", kind: "Story", level: 1, paras: [
      ["Mia's red kite had a long blue tail that danced in the wind.", "Every Saturday she flew it at the park near the beach with her grandad."],
      ["One windy morning, a strong gust tore the string from her hand.", "The kite shot up over the fig trees and disappeared behind the surf club."],
      ["Mia's eyes stung, but she did not cry.", "\"Come on,\" said Grandad, pulling on his hat. \"Kites can't hide forever.\""],
      ["They searched the car park, the playground and the beach.", "At last, Mia spotted a flash of blue tangled in a lifeguard's flagpole."],
      ["The lifeguard climbed up and untangled it.", "\"Your kite wanted to be a lifeguard too,\" he laughed, handing it back."]],
      qs: [
        { q: "Where did the kite end up?", type: "find", o: ["Behind the surf club", "In the fig trees", "Tangled in a lifeguard's flagpole", "In the car park"], a: 2, ev: [[3, 1]], why: "Mia spotted the blue tail tangled in a lifeguard's flagpole.", trap: { 0: "That's where it went OUT OF SIGHT, not where it ended up.", 1: "It flew OVER the fig trees, not into them.", 3: "They searched the car park but didn't find it there." } },
        { q: "How did Mia feel when the kite blew away?", type: "infer", o: ["Excited", "Upset, but trying to be brave", "Angry at Grandad", "Bored"], a: 1, ev: [[2, 0]], why: "Her eyes stung (upset) but she did not cry (being brave).", trap: { 0: "Nothing shows excitement: her eyes stung.", 2: "Grandad didn't lose the kite. A gust of wind did.", 3: "Stinging eyes show strong feelings, not boredom." } },
        { q: "\"A strong gust tore the string from her hand.\" A gust is…", type: "word", o: ["a sudden rush of wind", "a type of bird", "a loud noise", "heavy rain"], a: 0, ev: [[1, 0]], why: "It was windy and the gust pulled the string away, so it's a sudden rush of wind.", trap: { 1: "No bird took the string.", 2: "A gust isn't about sound.", 3: "Rain isn't mentioned." } },
        { q: "Why did Grandad say \"Kites can't hide forever\"?", type: "infer", o: ["He thought the kite was playing hide and seek", "To encourage Mia to keep looking", "Because he wanted to go home", "To tell Mia off for losing it"], a: 1, ev: [[2, 1]], elim: true, why: "He put on his hat and said \"Come on\". He was cheering Mia up so they'd go searching.", trap: { 0: "That's the silly, word-for-word meaning. Kites can't really play.", 2: "\"Come on\" starts the search. He's not leaving.", 3: "Grandad is being kind, not cross." } },
        { q: "What happens FIRST in the story?", type: "structure", o: ["The lifeguard climbs the flagpole", "Mia and Grandad search the beach", "A gust pulls the string from Mia's hand", "Mia spots the blue tail"], a: 2, ev: null, why: "The gust comes first. Then the search, then Mia spots it, then the lifeguard climbs up.", trap: { 0: "This happens near the END.", 1: "They only search AFTER the kite is lost.", 3: "Mia spots it after they search." } },
      ] },

    { id: "wombat", title: "Wombats", kind: "Information", level: 1, paras: [
      ["Wombats are Australian marsupials with short legs and strong claws.", "They spend most of the day asleep in underground burrows."],
      ["A wombat's pouch faces backwards, towards its back legs.", "This means dirt does not get into the pouch when the mother digs."],
      ["Wombats come out at night to eat grasses, roots and bark.", "Their teeth never stop growing, so chewing tough plants stops them from getting too long."],
      ["Strangely, wombats produce cube-shaped poo!", "They leave these little cubes on rocks and logs to mark their territory."]],
      qs: [
        { q: "When do wombats usually eat?", type: "find", o: ["In the morning", "At night", "All day long", "Only in winter"], a: 1, ev: [[2, 0]], why: "\"Wombats come out at night to eat.\"", trap: { 0: "Morning isn't mentioned.", 2: "They SLEEP most of the day.", 3: "No season is mentioned." } },
        { q: "Why is a backwards pouch useful?", type: "infer", o: ["It helps the mother run faster", "It keeps dirt out when she digs", "It lets the baby see behind", "It keeps the baby warm"], a: 1, ev: [[1, 1]], why: "The text says dirt doesn't get into the pouch when the mother digs.", trap: { 0: "Running isn't mentioned.", 2: "Sounds possible, but the text gives a different reason.", 3: "Warmth might be true, but it's not the reason the text gives." } },
        { q: "\"To mark their territory.\" Territory most likely means…", type: "word", o: ["a type of rock", "the area an animal claims as its own", "a hole in the ground", "food that wombats eat"], a: 1, ev: [[3, 1]], why: "Animals mark an area to show it's theirs. That area is their territory.", trap: { 0: "Rocks are WHERE they leave the cubes, not what territory means.", 2: "That's a burrow.", 3: "You don't mark your food with poo!" } },
        { q: "What stops a wombat's teeth from growing too long?", type: "find", o: ["Sleeping in burrows", "Digging with its claws", "Chewing tough plants", "Drinking water"], a: 2, ev: [[2, 1]], why: "\"Chewing tough plants stops them from getting too long.\"", trap: { 0: "Sleeping doesn't wear teeth down.", 1: "Claws are for digging, not teeth.", 3: "Water isn't mentioned." } },
        { q: "The main purpose of this text is to…", type: "purpose", o: ["tell a funny story about a wombat", "give facts about wombats", "persuade people to keep wombats as pets", "explain how to build a burrow"], a: 1, ev: null, elim: true, why: "Every paragraph gives facts about how wombats live.", trap: { 0: "The cube poo IS funny, but it's a fact, not a story.", 2: "It never says to keep one as a pet.", 3: "Burrows are mentioned, but there are no instructions." } },
      ] },

    { id: "storm", title: "The Storm", kind: "Poem", level: 1, paras: [
      ["The sky turned grey like an old tin can,", "the gum trees bowed and the gutters ran,", "the thunder grumbled, deep and slow,", "like a giant snoring down below."],
      ["Then CRACK! The lightning split the night,", "and Dad's old torch was our only light.", "We counted seconds, one, two, three…", "the storm was moving out to sea."]],
      qs: [
        { q: "\"The thunder grumbled… like a giant snoring.\" This tells us the thunder was…", type: "word", o: ["quiet and gentle", "low and rumbling", "high and squeaky", "made by a real giant"], a: 1, ev: [[0, 2], [0, 3]], why: "Deep, slow grumbling, like a giant snoring, is a low rumble.", trap: { 0: "A snoring giant isn't quiet!", 2: "Giants snore LOW, not squeaky.", 3: "It's a comparison (a simile). There's no real giant." } },
        { q: "Why was Dad's torch their only light?", type: "infer", o: ["They were camping", "The power had probably gone out", "Dad liked torches", "It was daytime"], a: 1, ev: [[1, 1]], elim: true, why: "In a big storm at night, the power often goes out. That's why they needed a torch.", trap: { 0: "Nothing says camping. There are gutters, like a house.", 2: "That doesn't explain why it was the ONLY light.", 3: "The poem says \"the night\"." } },
        { q: "Counting the seconds after the lightning showed them that…", type: "infer", o: ["it was bedtime", "the storm was moving away", "a tree had fallen", "the torch was broken"], a: 1, ev: [[1, 2], [1, 3]], why: "Right after counting, the poem says \"the storm was moving out to sea\".", trap: { 0: "Bedtime isn't mentioned.", 2: "No tree falls in the poem.", 3: "The torch was working: it was their light." } },
        { q: "What colour did the sky turn?", type: "find", o: ["Black", "Grey", "Silver", "Blue"], a: 1, ev: [[0, 0]], why: "\"The sky turned grey.\"", trap: { 0: "It was night later, but the poem says grey.", 2: "A tin can might be silver, but the poem says GREY.", 3: "Blue isn't mentioned." } },
        { q: "How does the feeling change by the last line?", type: "structure", o: ["From calm to scary", "From scary to calmer, as the storm leaves", "From happy to sad", "It stays exactly the same"], a: 1, ev: [[1, 3]], why: "The storm is loud and scary, then it moves out to sea, so things calm down.", trap: { 0: "It starts stormy, not calm.", 2: "Nothing shows happy turning to sad.", 3: "The storm leaves at the end, so it changes." } },
      ] },

    { id: "pancake", title: "Pancake Disaster", kind: "Story", level: 1, paras: [
      ["On Sunday morning, Jack decided to surprise Mum with pancakes.", "He mixed flour, milk and two eggs in a big bowl."],
      ["When the pan was hot, he poured in the batter and waited.", "Then he tried to flip the pancake like the chefs on TV."],
      ["The pancake flew up, did a somersault and landed on top of the fridge.", "Jack's dog, Max, stared up at it and licked his lips."],
      ["Mum walked into the kitchen, saw the mess and burst out laughing.", "\"Maybe we'll try the next one together,\" she said."]],
      qs: [
        { q: "Why was Jack making pancakes?", type: "find", o: ["He was hungry", "To surprise Mum", "To feed Max", "For a cooking contest"], a: 1, ev: [[0, 0]], why: "\"Jack decided to surprise Mum with pancakes.\"", trap: { 0: "He might have been, but the text gives a different reason.", 2: "Max WANTED the pancake, but it wasn't made for him.", 3: "No contest is mentioned." } },
        { q: "Where did the pancake land?", type: "find", o: ["On the floor", "Back in the pan", "On top of the fridge", "On Max"], a: 2, ev: [[2, 0]], why: "\"…landed on top of the fridge.\"", trap: { 0: "Max was on the floor hoping, but it landed on the fridge.", 1: "That's what Jack WANTED to happen.", 3: "Max only stared at it." } },
        { q: "Why did Max lick his lips?", type: "infer", o: ["He was thirsty", "He wanted to eat the pancake", "He was cleaning his face", "He was scared"], a: 1, ev: [[2, 1]], why: "Dogs lick their lips when they want food, and he was staring at the pancake.", trap: { 0: "Nothing about water.", 2: "He was staring at the pancake, a clue that it's about food.", 3: "Scared dogs don't usually lick their lips at food." } },
        { q: "How did Mum react to the mess?", type: "infer", o: ["She was angry", "She thought it was funny", "She cried", "She didn't notice"], a: 1, ev: [[3, 0]], why: "She \"burst out laughing\".", trap: { 0: "Mess often makes parents cross, but she LAUGHED.", 2: "No crying.", 3: "She saw the mess." } },
        { q: "\"The pancake did a somersault.\" This means it…", type: "word", o: ["flipped over in the air", "broke in half", "burned", "stuck to the pan"], a: 0, ev: [[2, 0]], why: "It flew up and turned over in the air, like a somersault.", trap: { 1: "Nothing says it broke.", 2: "Burning isn't mentioned.", 3: "It flew UP, so it didn't stick." } },
      ] },

    { id: "tryout", title: "The Tryout", kind: "Story", level: 2, paras: [
      ["Leo had practised his layups every afternoon for three weeks.", "Still, when he walked into the stadium for the rep tryouts, his hands felt like they belonged to someone else."],
      ["The coach blew her whistle and called the first drill.", "Leo's first pass sailed over Ethan's head and bounced into the stands.", "A few kids laughed."],
      ["Leo stared at the floor.", "Then he remembered what his mum always said: \"One mistake is just one play.\"", "He took a deep breath and jogged back into line."],
      ["On the next drill he called for the ball, drove hard to the hoop and laid it in off the backboard.", "The coach wrote something on her clipboard."],
      ["When the list was posted a week later, Leo read it three times before he let himself smile."]],
      qs: [
        { q: "\"His hands felt like they belonged to someone else.\" This shows Leo was…", type: "infer", o: ["injured", "nervous", "cold", "bored"], a: 1, ev: [[0, 1]], why: "At an important tryout, hands that don't feel like your own means nerves.", trap: { 0: "Nothing says he was hurt.", 2: "Temperature isn't mentioned.", 3: "He'd practised for three weeks, so he cared a lot." } },
        { q: "What had Leo practised every afternoon?", type: "find", o: ["Passing", "Free throws", "Layups", "Dribbling"], a: 2, ev: [[0, 0]], why: "\"Leo had practised his layups every afternoon.\"", trap: { 0: "He made a bad PASS at tryouts, but he PRACTISED layups.", 1: "Free throws aren't mentioned.", 3: "Not mentioned." } },
        { q: "Why did Leo stare at the floor?", type: "infer", o: ["He dropped something", "He was embarrassed after his bad pass", "He was tying his shoes", "The coach told him to"], a: 1, ev: [[1, 2], [2, 0]], why: "Kids laughed at his pass, then he stared at the floor: he was embarrassed.", trap: { 0: "Nothing was dropped.", 2: "Shoes aren't mentioned.", 3: "The coach didn't say that." } },
        { q: "What did the list most likely say?", type: "infer", o: ["Leo didn't make the team", "Leo made the team", "The tryouts were cancelled", "Ethan was the captain"], a: 1, ev: [[4, 0]], elim: true, why: "He read it three times, then smiled. That means good news.", trap: { 0: "He smiled after reading it, so it was good news.", 2: "The tryouts had already happened.", 3: "Ethan isn't mentioned in the list." } },
        { q: "What is the main message of the story?", type: "purpose", o: ["Basketball is hard", "Don't let one mistake stop you", "Always pass to Ethan", "Coaches don't like laughing"], a: 1, ev: [[2, 1]], elim: true, why: "Leo bounces back after a mistake and does well. \"One mistake is just one play.\"", trap: { 0: "It was hard for Leo, but the story is about bouncing back.", 2: "That's a small detail, not the message.", 3: "Not mentioned." } },
        { q: "\"Leo read it three times before he let himself smile.\" This suggests Leo…", type: "infer", o: ["couldn't read well", "wanted to be sure it was true", "didn't like the list", "was waiting for his friends"], a: 1, ev: [[4, 0]], why: "Reading it again and again before smiling means he wanted to be sure before celebrating.", trap: { 0: "That's the easy answer, but nothing says he can't read.", 2: "He smiled, so he liked it.", 3: "Friends aren't mentioned." } },
      ] },

    { id: "reef", title: "The Great Barrier Reef", kind: "Information", level: 2, paras: [
      ["The Great Barrier Reef stretches for more than 2300 kilometres along the coast of Queensland.", "It is so large that astronauts can see it from space."],
      ["Although it looks like rock, a reef is built by billions of tiny animals called coral polyps.", "Each polyp builds a hard skeleton around itself, and over thousands of years these skeletons pile up into reefs."],
      ["Coral gets its bright colours from tiny algae that live inside it.", "The algae make food for the coral using sunlight."],
      ["When the ocean becomes too warm, the coral pushes the algae out.", "Without the algae, the coral turns white.", "This is called coral bleaching.", "If the water cools quickly, the coral can recover, but if it stays hot for too long, the coral may die."]],
      qs: [
        { q: "What builds a coral reef?", type: "find", o: ["Rocks pushed up from the sea floor", "Tiny animals called coral polyps", "Algae using sunlight", "Waves and sand"], a: 1, ev: [[1, 0]], why: "\"A reef is built by billions of tiny animals called coral polyps.\"", trap: { 0: "It LOOKS like rock, but it isn't.", 2: "Algae give colour and food. They don't build the reef.", 3: "Not mentioned." } },
        { q: "Why does bleached coral turn white?", type: "infer", o: ["The sun burns it", "It has lost the algae that give it colour", "It gets covered in sand", "It is very old"], a: 1, ev: [[3, 1]], elim: true, why: "Coral gets its colour from algae. Without the algae, it turns white.", trap: { 0: "Warm water causes it, but the sun doesn't burn it white.", 2: "Sand isn't mentioned.", 3: "Age isn't the reason given." } },
        { q: "\"The coral can recover.\" Recover most likely means…", type: "word", o: ["get better", "turn white", "move away", "grow bigger"], a: 0, ev: [[3, 3]], why: "It's the opposite of dying in the same sentence, so it means get better.", trap: { 1: "Turning white is the problem, not the recovery.", 2: "Coral can't move.", 3: "Growing isn't the point of the sentence." } },
        { q: "What makes coral push out the algae?", type: "find", o: ["Water that is too cold", "Water that is too warm", "Not enough sunlight", "Big storms"], a: 1, ev: [[3, 0]], why: "\"When the ocean becomes too warm, the coral pushes the algae out.\"", trap: { 0: "Cooling water helps it RECOVER.", 2: "The algae need sunlight, but that's not what causes it.", 3: "Storms aren't mentioned." } },
        { q: "The last paragraph mainly explains…", type: "structure", o: ["how big the reef is", "what coral bleaching is and why it happens", "what coral polyps eat", "where to visit the reef"], a: 1, ev: null, elim: true, why: "Every sentence in that paragraph is about bleaching: the cause, what it looks like, and what happens next.", trap: { 0: "That's the FIRST paragraph.", 2: "Food is in paragraph 3.", 3: "Visiting isn't mentioned at all." } },
        { q: "Which statement would the writer MOST agree with?", type: "infer", o: ["The reef can never be harmed", "Oceans getting warmer are a danger to the reef", "Algae are bad for coral", "Coral is a type of rock"], a: 1, ev: [[3, 3]], elim: true, why: "The writer explains that if water stays hot too long, coral may die.", trap: { 0: "The text explains how coral can die.", 2: "Algae HELP coral by making food.", 3: "It only LOOKS like rock." } },
      ] },

    { id: "garden", title: "Every School Needs a Vegie Garden", kind: "Persuasive", level: 2, paras: [
      ["Every primary school in Australia should have its own vegetable garden."],
      ["Firstly, gardens get students outside and moving.", "Instead of sitting at desks all day, kids can dig, plant and water, which is good exercise."],
      ["Secondly, a garden is a classroom without walls.", "Students can measure plant growth in maths, write about it in English and learn about life cycles in science."],
      ["Some people argue that gardens cost too much.", "However, seeds are cheap, and many local hardware stores donate tools and soil to schools."],
      ["Finally, children who grow their own vegetables are more likely to eat them.", "It is time for every school to dig in!"]],
      qs: [
        { q: "The writer's main purpose is to…", type: "purpose", o: ["explain how to plant seeds", "convince schools to have vegetable gardens", "tell a story about a school", "describe different vegetables"], a: 1, ev: [[0, 0]], why: "The first sentence says what the writer wants, and the rest gives reasons.", trap: { 0: "Planting is mentioned, but there are no steps.", 2: "There are no characters or story.", 3: "No vegetables are described." } },
        { q: "What problem do some people have with gardens?", type: "find", o: ["They are messy", "They cost too much", "Kids don't like them", "They need too much water"], a: 1, ev: [[3, 0]], why: "\"Some people argue that gardens cost too much.\"", trap: { 0: "Digging might be messy, but the text says cost.", 2: "Not mentioned.", 3: "Watering is mentioned, but not as a problem." } },
        { q: "How does the writer answer the cost problem?", type: "infer", o: ["By agreeing gardens are too expensive", "By saying seeds are cheap and stores donate tools", "By saying parents should pay", "By ignoring it"], a: 1, ev: [[3, 1]], why: "\"However, seeds are cheap, and many local hardware stores donate tools and soil.\"", trap: { 0: "\"However\" shows the writer DISAGREES.", 2: "Parents paying isn't mentioned.", 3: "The writer answers it straight away." } },
        { q: "\"A garden is a classroom without walls\" means…", type: "word", o: ["a classroom that was knocked down", "a place outside where you can still learn", "a garden with no fence", "a room with no doors"], a: 1, ev: [[2, 0], [2, 1]], elim: true, why: "The next sentence lists the subjects you can learn in the garden, so it's an outdoor place to learn.", trap: { 0: "That's the word-for-word meaning. It's a comparison.", 2: "Fences aren't the point.", 3: "It isn't a real room." } },
        { q: "Why does the writer use \"Firstly\", \"Secondly\" and \"Finally\"?", type: "structure", o: ["To show the order things happened in", "To organise the reasons clearly", "To make the text longer", "To count the vegetables"], a: 1, ev: null, elim: true, why: "Each word starts a new reason, so the argument is easy to follow.", trap: { 0: "This isn't a story. These words introduce REASONS, not events.", 2: "Not their purpose.", 3: "No vegetables are counted." } },
        { q: "Which reason is about kids' HEALTH?", type: "infer", o: ["A garden is a classroom without walls", "Seeds are cheap", "Gardening is exercise and kids eat more vegetables", "Hardware stores donate tools"], a: 2, ev: [[1, 1], [4, 0]], why: "Exercise and eating vegetables are both about health.", trap: { 0: "That's about learning.", 1: "That's about cost.", 3: "That's about cost." } },
      ] },

    { id: "plane", title: "A Paper Plane That Flies Far", kind: "Instructions", level: 2, paras: [
      ["You will need one sheet of A4 paper."],
      ["1. Fold the paper in half lengthways, crease it, then open it out again.", "2. Fold the top two corners in so they meet at the centre line.", "3. Fold the new slanted edges in to the centre line again, making a sharper point.", "4. Fold the plane in half along the centre crease.", "5. Fold each side down to make the wings, lining the edge up with the bottom of the plane."],
      ["Tip: Throw gently and slightly upwards.", "Throwing too hard makes the plane dive straight into the ground."]],
      qs: [
        { q: "What do you do straight AFTER folding the top corners to the centre?", type: "structure", o: ["Fold the paper in half lengthways", "Fold the slanted edges to the centre again", "Fold the wings down", "Throw the plane"], a: 1, ev: [[1, 2]], why: "Corners are step 2. Step 3 is folding the slanted edges in again.", trap: { 0: "That's step 1, BEFORE the corners.", 2: "Wings are the last step.", 3: "Throwing comes after all the folding." } },
        { q: "How many sheets of paper do you need?", type: "find", o: ["Two", "One", "Three", "It doesn't say"], a: 1, ev: [[0, 0]], why: "\"You will need one sheet of A4 paper.\"", trap: { 0: "The plane has two wings, but you need one sheet.", 2: "Not mentioned.", 3: "It does say, in the first line." } },
        { q: "Why do you open the paper out again in step 1?", type: "infer", o: ["So the crease line can guide your next folds", "Because you made a mistake", "To start a new plane", "To check for writing"], a: 0, ev: [[1, 1]], elim: true, why: "Step 2 says to fold the corners to the centre line, which is the crease from step 1.", trap: { 1: "It's part of the instructions, not a mistake.", 2: "It's the same plane.", 3: "Nothing about writing." } },
        { q: "What happens if you throw the plane too hard?", type: "find", o: ["It flies further", "It does a loop", "It dives into the ground", "It rips"], a: 2, ev: [[2, 1]], why: "\"Throwing too hard makes the plane dive straight into the ground.\"", trap: { 0: "That sounds logical, but the tip says the OPPOSITE.", 1: "Not mentioned.", 3: "Not mentioned." } },
        { q: "This text is mainly written to…", type: "purpose", o: ["entertain with a story", "tell you how to make something", "persuade you to buy paper", "describe the history of planes"], a: 1, ev: null, why: "It has a list of what you need and numbered steps, so it's instructions.", trap: { 0: "There are no characters or events.", 2: "Nobody is selling anything.", 3: "No history is given." } },
      ] },

    { id: "note", title: "The Note on the Fridge", kind: "Story", level: 2, paras: [
      ["When Zara got home from school, the house was quiet.", "Mum's car wasn't in the driveway, and Biscuit didn't bark at the door."],
      ["On the fridge was a yellow sticky note: \"Taken Biscuit to the vet. Back by 5. Snacks in the green tin. Don't eat the cake!\""],
      ["Zara looked at the clock.", "It was 3:45.", "She opened the green tin, found two muesli bars, and ate one slowly while she did her homework."],
      ["At 5:10 the front door opened.", "Biscuit trotted in wearing a large plastic cone around his neck and looked very sorry for himself."],
      ["\"He'll be fine,\" said Mum, putting her keys down. \"Now, who's ready for some birthday cake?\""]],
      qs: [
        { q: "Why didn't Biscuit bark when Zara got home?", type: "infer", o: ["He was asleep", "He was at the vet with Mum", "He was angry with Zara", "He was in the backyard"], a: 1, ev: [[1, 0]], why: "The note says Mum took Biscuit to the vet.", trap: { 0: "Could be possible, but the note tells us where he REALLY was.", 2: "Nothing shows that.", 3: "Could be possible, but the note explains it." } },
        { q: "Where were the snacks?", type: "find", o: ["In the fridge", "In the green tin", "On the bench", "In Zara's bag"], a: 1, ev: [[1, 0]], why: "\"Snacks in the green tin.\"", trap: { 0: "The NOTE was on the fridge. The snacks were in the tin.", 2: "Not mentioned.", 3: "Not mentioned." } },
        { q: "How long was it from when Zara looked at the clock until Mum came home?", type: "infer", o: ["About 15 minutes", "1 hour 25 minutes", "5 hours", "10 minutes"], a: 1, ev: [[2, 1], [3, 0]], elim: true, why: "From 3:45 to 5:10 is 1 hour 25 minutes.", trap: { 0: "Check again: 3:45 to 5:10.", 2: "5 is a time on the clock, not a number of hours.", 3: "That's just the 10 from 5:10." } },
        { q: "Why do you think Mum wrote \"Don't eat the cake!\"?", type: "infer", o: ["The cake had gone bad", "The cake was for a birthday celebration", "Zara doesn't like cake", "The cake was for the vet"], a: 1, ev: [[4, 0]], why: "At the end Mum asks who's ready for BIRTHDAY cake, so it was saved for a birthday.", trap: { 0: "They eat it later, so it was fine.", 2: "Then Mum wouldn't need to warn her.", 3: "The vet isn't getting cake!" } },
        { q: "Biscuit \"looked very sorry for himself.\" This means he…", type: "word", o: ["was saying sorry", "looked unhappy and uncomfortable", "had done something wrong", "was hungry"], a: 1, ev: [[3, 1]], why: "With a cone around his neck after the vet, he looked miserable.", trap: { 0: "\"Sorry for himself\" isn't apologising to someone.", 2: "He didn't do anything wrong. He went to the vet.", 3: "Food isn't mentioned." } },
        { q: "How many muesli bars did Zara eat?", type: "find", o: ["Two", "One", "None", "Three"], a: 1, ev: [[2, 2]], why: "She FOUND two but ATE one.", trap: { 0: "Read carefully: she FOUND two, but how many did she EAT?", 2: "She ate one.", 3: "Not mentioned." } },
      ] },

    { id: "moon", title: "Why the Moon Changes Shape", kind: "Explanation", level: 3, paras: [
      ["The Moon does not make its own light.", "Instead, it reflects light from the Sun, a bit like a mirror."],
      ["As the Moon travels around Earth, which takes about 29.5 days, we see different amounts of its sunlit side.", "These different shapes are called phases."],
      ["At a new moon, the sunlit side faces away from us, so the Moon is almost invisible.", "Over the next two weeks, more of the lit side comes into view until we see a full moon.", "Then the lit part we can see shrinks again."],
      ["People once believed the Moon actually changed its size and shape.", "Today we know the Moon is always a ball; only our view of its lit half changes."]],
      qs: [
        { q: "How long does the Moon take to travel around Earth?", type: "find", o: ["About 24 hours", "About 7 days", "About 29.5 days", "About 365 days"], a: 2, ev: [[1, 0]], why: "\"…which takes about 29.5 days.\"", trap: { 0: "That's one day on Earth.", 1: "A week isn't mentioned.", 3: "That's how long Earth takes to go around the Sun." } },
        { q: "\"It reflects light from the Sun.\" Reflects means…", type: "word", o: ["makes its own light", "bounces light back", "blocks light", "soaks up heat"], a: 1, ev: [[0, 1]], why: "\"A bit like a mirror\": mirrors bounce light back.", trap: { 0: "The sentence before says it does NOT make its own light.", 2: "Blocking is the opposite.", 3: "Heat isn't mentioned." } },
        { q: "Why can't we see a new moon?", type: "infer", o: ["It has moved behind the Sun", "Its sunlit side faces away from Earth", "It has stopped reflecting light", "Clouds cover it"], a: 1, ev: [[2, 0]], elim: true, why: "\"The sunlit side faces away from us.\"", trap: { 0: "Not what the text says.", 2: "It still reflects light, just not towards us.", 3: "Clouds aren't mentioned." } },
        { q: "What does the last paragraph do?", type: "structure", o: ["Explains how to see a full moon", "Compares an old belief with what we know today", "Describes the Sun", "Gives instructions for drawing the phases"], a: 1, ev: [[3, 0], [3, 1]], elim: true, why: "\"People once believed…\" then \"Today we know…\": it compares old and new ideas.", trap: { 0: "The full moon is in paragraph 3.", 2: "The Sun isn't described.", 3: "No instructions are given." } },
        { q: "About how long after a new moon is a full moon?", type: "find", o: ["Two days", "About two weeks", "About two months", "One year"], a: 1, ev: [[2, 1]], why: "\"Over the next two weeks… until we see a full moon.\"", trap: { 0: "Look for the exact amount of time.", 2: "The whole cycle is only about 29.5 days.", 3: "Far too long." } },
        { q: "Which would be the best title for paragraph 3?", type: "purpose", o: ["The Moon's light", "From new moon to full moon", "What people once believed", "How far away is the Moon?"], a: 1, ev: null, elim: true, why: "Paragraph 3 goes from new moon, to full moon, and back.", trap: { 0: "That's paragraph 1.", 2: "That's paragraph 4.", 3: "Distance isn't mentioned." } },
      ] },

    { id: "bridge", title: "The Bridge", kind: "Story", level: 3, paras: [
      ["Grandpa Tom hadn't spoken to his brother Frank for twenty years.", "Nobody in the family remembered exactly why, only that it had something to do with a fence and a boundary line."],
      ["One autumn, a carpenter knocked on Tom's door looking for work.", "\"Build me a fence,\" Tom said, pointing at the creek between his farm and Frank's. \"Tall enough that I never have to look at that house again.\""],
      ["Tom drove into town for the day.", "When he returned at sunset, his mouth fell open."],
      ["There was no fence.", "Instead, a wooden bridge arched across the creek, its handrails smooth and freshly oiled."],
      ["On the other side stood Frank, holding his hat in both hands.", "\"After everything I said,\" Frank called, his voice wobbling, \"you built a bridge?\""],
      ["Tom looked at the carpenter, then at his brother.", "Slowly, he stepped onto the first plank."]],
      qs: [
        { q: "Why did Tom want a tall fence?", type: "infer", o: ["To keep his cows in", "So he wouldn't have to see his brother's house", "Because the old fence fell down", "To stop the creek flooding"], a: 1, ev: [[1, 1]], why: "\"Tall enough that I never have to look at that house again.\" That's Frank's house.", trap: { 0: "Cows aren't mentioned.", 2: "Not mentioned.", 3: "Flooding isn't mentioned." } },
        { q: "\"His mouth fell open.\" This shows Tom was…", type: "infer", o: ["hungry", "shocked", "yawning", "angry with the carpenter"], a: 1, ev: [[2, 1]], elim: true, why: "Your mouth falls open when you're very surprised.", trap: { 0: "Dinner isn't the point.", 2: "It's sunset, but this shows surprise, not tiredness.", 3: "He might feel that later, but this phrase shows SURPRISE." } },
        { q: "Why did Frank's voice wobble?", type: "infer", o: ["He was cold", "He was emotional and touched by the bridge", "He was scared of the creek", "He had a sore throat"], a: 1, ev: [[4, 1]], why: "\"After everything I said… you built a bridge?\" He's moved, almost crying.", trap: { 0: "It's autumn, but that isn't why.", 2: "He's standing on the other side, not in danger.", 3: "No sign of illness." } },
        { q: "Who most likely decided to build a bridge instead of a fence?", type: "infer", o: ["Tom", "Frank", "The carpenter", "Nobody knows"], a: 2, ev: [[5, 0]], elim: true, why: "Tom asked for a fence and was shocked. Frank was surprised too. Tom looks at the carpenter, who is the one who built it.", trap: { 0: "Tom asked for a FENCE.", 1: "Frank was just as surprised.", 3: "The clues point to one person." } },
        { q: "What is the main message of the story?", type: "purpose", o: ["Fences are better than bridges", "It's never too late to fix a relationship", "Carpenters don't follow instructions", "Farms need creeks"], a: 1, ev: [[5, 1]], elim: true, why: "After 20 years apart, Tom steps onto the bridge towards his brother.", trap: { 0: "The story shows the opposite.", 2: "True here, but it's a detail, not the message.", 3: "Not the point." } },
        { q: "Why might the writer have chosen a BRIDGE, and not something else?", type: "purpose", o: ["Bridges are cheaper", "A bridge joins two sides, like the brothers coming back together", "Gates are hard to build", "The creek was too wide for anything else"], a: 1, ev: null, elim: true, why: "A fence keeps people apart; a bridge brings them together. That's what happens to the brothers.", trap: { 0: "Cost isn't mentioned.", 2: "Not mentioned.", 3: "This misses the deeper meaning." } },
      ] },

    { id: "homework", title: "Give Kids Their Afternoons Back", kind: "Persuasive", level: 3, paras: [
      ["Imagine finishing school at 3 pm and having the whole afternoon free to play sport, read for fun or help cook dinner.", "That is why I believe homework should be scrapped in primary schools."],
      ["Many researchers say homework in primary school does little to improve results.", "Children learn best through play, rest and time with family."],
      ["Homework can also cause stress at home.", "Parents who work late end up arguing with tired children over worksheets at 8 o'clock at night."],
      ["Some teachers say homework teaches responsibility.", "But children can learn responsibility by feeding a pet, packing their own bag or training for a team."],
      ["Let's give kids their afternoons back."]],
      qs: [
        { q: "Why does the writer start with \"Imagine…\"?", type: "purpose", o: ["To describe a real day", "To get the reader to picture the benefits", "To tell us what time school finishes", "To give instructions"], a: 1, ev: [[0, 0]], elim: true, why: "\"Imagine\" makes you picture a free afternoon, so you want it too.", trap: { 0: "It's imagined, not a real day.", 2: "The time is mentioned, but that's not WHY the writer starts this way.", 3: "No instructions." } },
        { q: "What do some teachers say homework teaches?", type: "find", o: ["Maths", "Responsibility", "Reading for fun", "Cooking"], a: 1, ev: [[3, 0]], why: "\"Some teachers say homework teaches responsibility.\"", trap: { 0: "Not mentioned.", 2: "That's something kids could do in their free time.", 3: "Also a free-time activity." } },
        { q: "How does the writer respond to the teachers?", type: "infer", o: ["Agrees completely", "Says responsibility can be learned in other ways", "Says teachers are always wrong", "Doesn't respond"], a: 1, ev: [[3, 1]], why: "\"But children can learn responsibility by feeding a pet…\"", trap: { 0: "\"But\" shows disagreement.", 2: "Too strong. The writer only disagrees on this point.", 3: "The writer responds straight away." } },
        { q: "Which word shows the writer is giving an OPINION?", type: "word", o: ["researchers", "believe", "school", "worksheets"], a: 1, ev: [[0, 1]], elim: true, why: "\"I believe\" tells you it's the writer's opinion.", trap: { 0: "Researchers sounds like facts, not the writer's opinion.", 2: "Just a noun.", 3: "Just a noun." } },
        { q: "According to the writer, how do children learn best?", type: "find", o: ["Through worksheets", "Through play, rest and family time", "Through tests", "Only at school"], a: 1, ev: [[1, 1]], why: "\"Children learn best through play, rest and time with family.\"", trap: { 0: "The writer is AGAINST worksheets.", 2: "Not mentioned.", 3: "Not what the writer says." } },
        { q: "What is the purpose of the last line?", type: "structure", o: ["To add a new reason", "To finish with a call to action", "To tell a story", "To ask a question"], a: 1, ev: null, elim: true, why: "\"Let's give kids their afternoons back\" tells the reader to act. It's a call to action.", trap: { 0: "No new reason is given.", 2: "No story.", 3: "It's not a question." } },
      ] },
  ];

  /* ---------- book packs ----------
     Built-in packs go in BOOKS. Extra packs can be imported from Grown-ups as a pack code.
     pack = { id, title, author, color, sections: [{ label: "Chapters 1–3", upTo: "chapter 3", qs: [...], predict?: { q, o: [...] } }], final: [...] }
     question = { q, type: find|infer|word|order|purpose, o: [4 options], a, why, trap? }  or for order: { q, type: "order", items: [events in the correct order], why } */
  const BOOKS = [];

  /* ---------- Cooper's library (from the bookshelf photos) ----------
     The app makes its own simple cover tile for each book. A cover photo uploaded to the GitHub books/ folder
     (named <id>.jpg) replaces the tile. reading:true = has a bookmark in it. */
  const B = (id, title, author, series, color, extra) => Object.assign({ id, title, author, series, color }, extra || {});
  const WK = [[1, "Diary of a Wimpy Kid", "#b3262e"], [2, "Rodrick Rules", "#2a5ea8"], [3, "The Last Straw", "#3d8c40"], [4, "Dog Days", "#e0a21b"], [5, "The Ugly Truth", "#6a3d9a"], [6, "Cabin Fever", "#2d7fc1"], [7, "The Third Wheel", "#7a2d2d"], [8, "Hard Luck", "#5f9e3f"], [9, "The Long Haul", "#f07a1f"], [10, "Old School", "#2b2b2b"], [11, "Double Down", "#e0601c"], [12, "The Getaway", "#23998a"], [13, "The Meltdown", "#3b3fbf"], [14, "Wrecking Ball", "#e88a1a"], [15, "The Deep End", "#3b8fd6"], [16, "Big Shot", "#1f3f8f"], [18, "No Brainer", "#20a898"], [19, "Hot Mess", "#c8102e"], [20, "Partypooper", "#d9346a"], [21, "Fight or Flight", "#8a4b1d"]];
  const slug = s => String(s).toLowerCase().replace(/&/g, "and").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const LIBRARY = [
    ...WK.map(([n, t, c]) => B(n === 1 ? "wimpy-kid-1" : "wimpy-kid-" + n, n === 1 ? "Diary of a Wimpy Kid" : t, "Jeff Kinney", "Diary of a Wimpy Kid", c, { num: n, icon: "📓", reading: n === 15 || n === 21 || undefined })),
    B("james-and-the-giant-peach", "James and the Giant Peach", "Roald Dahl", "Roald Dahl", "#e8722c", { icon: "🍑", reading: true }),
    B("the-bfg", "The BFG", "Roald Dahl", "Roald Dahl", "#2a8fb5", { icon: "👂" }),
    B("fantastic-mr-fox", "Fantastic Mr Fox", "Roald Dahl", "Roald Dahl", "#4a9e3f", { icon: "🦊" }),
    B("the-magic-finger", "The Magic Finger", "Roald Dahl", "Roald Dahl", "#f08a24", { icon: "☝️" }),
    B("charlie-and-the-chocolate-factory", "Charlie and the Chocolate Factory", "Roald Dahl", "Roald Dahl", "#9c1f6b", { icon: "🍫", reading: true }),
    B("charlie-and-the-great-glass-elevator", "Charlie and the Great Glass Elevator", "Roald Dahl", "Roald Dahl", "#1f8a8a", { icon: "🛗" }),
    B("matilda", "Matilda", "Roald Dahl", "Roald Dahl", "#e0336f", { icon: "📚" }),
    B("the-witches", "The Witches", "Roald Dahl", "Roald Dahl", "#5b2a86", { icon: "🧙" }),
    B("the-twits", "The Twits", "Roald Dahl", "Roald Dahl", "#7cb342", { icon: "🧔" }),
    B("georges-marvellous-medicine", "George's Marvellous Medicine", "Roald Dahl", "Roald Dahl", "#1f9d8f", { icon: "🧪" }),
    B("danny-the-champion-of-the-world", "Danny the Champion of the World", "Roald Dahl", "Roald Dahl", "#e5b318", { icon: "🐦" }),
    B("the-giraffe-and-the-pelly-and-me", "The Giraffe and the Pelly and Me", "Roald Dahl", "Roald Dahl", "#3d5aa8", { icon: "🦒" }),
    B("esio-trot", "Esio Trot", "Roald Dahl", "Roald Dahl", "#2a8fa8", { icon: "🐢" }),
    B("boy-tales-of-childhood", "Boy: Tales of Childhood", "Roald Dahl", "Roald Dahl", "#5aa6d6", { icon: "🧒", nonfiction: true }),
    B("going-solo", "Going Solo", "Roald Dahl", "Roald Dahl", "#d9b23a", { icon: "✈️", nonfiction: true }),
    B("the-midnight-gang", "The Midnight Gang", "David Walliams", "David Walliams", "#1d2a6b", { icon: "🌙" }),
    B("robodog", "Robodog", "David Walliams", "David Walliams", "#f07a1f", { icon: "🤖" }),
    B("grandpas-great-escape", "Grandpa's Great Escape", "David Walliams", "David Walliams", "#4fb3d9", { icon: "🛩️" }),
    B("bad-dad", "Bad Dad", "David Walliams", "David Walliams", "#5cb82e", { icon: "🚗" }),
    B("demon-dentist", "Demon Dentist", "David Walliams", "David Walliams", "#1f5fbf", { icon: "🦷" }),
    B("marvel-mcu-timeline", "The Marvel Cinematic Universe: An Official Timeline", "DK", "Marvel", "#2a1a12", { icon: "🦸", nonfiction: true }),
    B("spider-man-homecoming", "Spider-Man: Homecoming", "Movie novel", "Marvel", "#e0942a", { icon: "🕷️", reading: true }),
    B("ant-man", "Ant-Man", "Movie novel", "Marvel", "#c9b58a", { icon: "🐜", reading: true }),
    B("captain-america-the-winter-soldier", "Captain America: The Winter Soldier", "Movie novel", "Marvel", "#5d6670", { icon: "🛡️" }),
    B("doctor-strange", "Doctor Strange", "Movie novel", "Marvel", "#c7b98f", { icon: "🌀" }),
    B("captain-america-civil-war", "Captain America: Civil War", "Movie novel", "Marvel", "#b8322a", { icon: "🛡️" }),
    B("the-incredible-hulk", "The Incredible Hulk", "Movie novel", "Marvel", "#4f8a3a", { icon: "💚" }),
    B("iron-man", "Iron Man", "Movie novel", "Marvel", "#c8501e", { icon: "🔴" }),
    B("captain-america-the-first-avenger", "Captain America: The First Avenger", "Movie novel", "Marvel", "#3aa6b9", { icon: "⭐" }),
    B("thor", "Thor", "Movie novel", "Marvel", "#2f2f35", { icon: "🔨" }),
    B("the-avengers", "The Avengers", "Movie novel", "Marvel", "#9cc7d6", { icon: "🅰️" }),
    B("guardians-of-the-galaxy", "Guardians of the Galaxy", "Movie novel", "Marvel", "#4b2c86", { icon: "🌌" }),
    B("avengers-age-of-ultron", "Avengers: Age of Ultron", "Movie novel", "Marvel", "#6b1d2c", { icon: "🤖" }),
    B("guardians-of-the-galaxy-vol-2", "Guardians of the Galaxy Vol. 2", "Movie novel", "Marvel", "#e8701f", { icon: "🌱" }),
    B("avengers-infinity-war", "Avengers: Infinity War", "Movie novel", "Marvel", "#1d2448", { icon: "💎" }),
    B("avengers-endgame", "Avengers: Endgame", "Movie novel", "Marvel", "#1a1a1a", { icon: "⏳" }),
    B("lionel-messi", "Lionel Messi", "E. L. Norry", "Sport", "#d6332b", { icon: "⚽", reading: true, nonfiction: true }),
    B("cristiano-ronaldo", "Cristiano Ronaldo", "George Maudsley", "Sport", "#e5b318", { icon: "⚽", nonfiction: true }),
    B("lebron-james", "LeBron James", "Hannah Dolan", "Sport", "#e5b318", { icon: "🏀", nonfiction: true }),
    B("the-totally-awesome-world-of-steph-curry", "The Totally Awesome World of Steph Curry", "Neal E. Fischer", "Sport", "#e5b318", { icon: "🏀", nonfiction: true }),
    B("stephen-curry-my-sporting-hero", "Stephen Curry", "My Sporting Hero", "Sport", "#1d428a", { icon: "🏀", nonfiction: true }),
    B("team-tryouts", "Team Tryouts!", "Matthew Dellavedova", "Sport", "#2e9e4f", { icon: "🏀" }),
    B("the-117-storey-treehouse", "The 117-Storey Treehouse", "Andy Griffiths", "Andy Griffiths", "#f2a51f", { icon: "🌳", num: 9 }),
    B("400-minutes-of-danger", "400 Minutes of Danger", "Jack Heath", "Adventure", "#555b61", { icon: "⏱️" }),
    B("frightful-first-world-war", "Frightful First World War", "Terry Deary", "Horrible Histories", "#2e7d32", { icon: "🪖", nonfiction: true }),
    B("woeful-second-world-war", "Woeful Second World War", "Terry Deary", "Horrible Histories", "#e0601c", { icon: "✈️", nonfiction: true }),
  ];
  LIBRARY.forEach(b => { if (!b.id) b.id = slug(b.title); });

  /* ---------- Marvel Mega Quiz: MCU fun facts (the films, as told in the MCU timeline) ---------- */
  const MARVEL = [
    { q: "Which film started the Marvel Cinematic Universe in 2008?", o: ["Iron Man", "Thor", "The Incredible Hulk", "Captain America: The First Avenger"], a: 0, why: "Iron Man came out in 2008 and kicked off the whole MCU." },
    { q: "What is Captain America's shield made of?", o: ["Vibranium", "Adamantium", "Steel", "Uru"], a: 0, why: "Cap's shield is vibranium, the super-strong metal that comes from Wakanda." },
    { q: "What is the name of Thor's hammer?", o: ["Stormbreaker", "Mjolnir", "Gungnir", "Thunderstrike"], a: 1, why: "Mjolnir is Thor's hammer. Stormbreaker is the axe he gets later, in Infinity War." },
    { q: "Where did Thor get his axe Stormbreaker made?", o: ["Asgard", "Wakanda", "Nidavellir", "Sakaar"], a: 2, why: "Eitri forged Stormbreaker on Nidavellir, the dwarves' forge around a dying star." },
    { q: "How many Infinity Stones are there?", o: ["Four", "Five", "Six", "Seven"], a: 2, why: "Six: Space, Mind, Reality, Power, Time and Soul." },
    { q: "Which Infinity Stone was hidden inside the Tesseract?", o: ["Mind Stone", "Space Stone", "Power Stone", "Soul Stone"], a: 1, why: "The blue Tesseract held the Space Stone." },
    { q: "Which Infinity Stone sat in Vision's forehead?", o: ["Mind Stone", "Time Stone", "Reality Stone", "Space Stone"], a: 0, why: "The yellow Mind Stone, which first appeared in Loki's sceptre, gave Vision life." },
    { q: "Which Infinity Stone did Doctor Strange keep in the Eye of Agamotto?", o: ["Soul Stone", "Power Stone", "Time Stone", "Mind Stone"], a: 2, why: "The green Time Stone was inside the Eye of Agamotto." },
    { q: "Which Infinity Stone was hidden inside the Orb in Guardians of the Galaxy?", o: ["Power Stone", "Reality Stone", "Space Stone", "Soul Stone"], a: 0, why: "The purple Power Stone was inside the Orb that Star-Lord found." },
    { q: "Where was the Soul Stone hidden?", o: ["Titan", "Vormir", "Xandar", "Knowhere"], a: 1, why: "The Soul Stone was on the planet Vormir." },
    { q: "What is the name of Thanos's home planet?", o: ["Titan", "Vormir", "Sakaar", "Ego"], a: 0, why: "Thanos came from Titan. The battle in Infinity War with Doctor Strange and Iron Man happened there." },
    { q: "What are the only words Groot usually says?", o: ["We are Groot", "I am Groot", "Groot rules", "Hello Groot"], a: 1, why: "Groot only says \"I am Groot\", but Rocket can understand what he means!" },
    { q: "What kind of animal does Rocket look like?", o: ["A fox", "A raccoon", "A cat", "A badger"], a: 1, why: "Rocket looks like a raccoon. He was changed by experiments, so he can talk and build gadgets." },
    { q: "What country is Black Panther the king of?", o: ["Sokovia", "Wakanda", "Latveria", "Genosha"], a: 1, why: "T'Challa is king of Wakanda, a hidden country full of vibranium." },
    { q: "Who is T'Challa's brilliant younger sister who designs his suits?", o: ["Okoye", "Nakia", "Shuri", "Ramonda"], a: 2, why: "Shuri runs Wakanda's tech lab and designs the Black Panther suits." },
    { q: "Who becomes the Hulk when he gets angry?", o: ["Bruce Banner", "Tony Stark", "Steve Rogers", "Scott Lang"], a: 0, why: "Bruce Banner turns into the Hulk." },
    { q: "What was Doctor Strange's job before he learned magic?", o: ["Teacher", "Pilot", "Surgeon", "Scientist"], a: 2, why: "Stephen Strange was a brilliant brain surgeon before a car crash hurt his hands." },
    { q: "What makes Ant-Man able to shrink?", o: ["Gamma rays", "Pym Particles", "A magic ring", "Vibranium"], a: 1, why: "Hank Pym invented Pym Particles, which let the suit shrink and grow." },
    { q: "What is Ant-Man's real name?", o: ["Hank Pym", "Scott Lang", "Peter Quill", "Sam Wilson"], a: 1, why: "Scott Lang is Ant-Man in the films. Hank Pym made the suit." },
    { q: "What is Captain Marvel's real name?", o: ["Carol Danvers", "Wanda Maximoff", "Natasha Romanoff", "Hope van Dyne"], a: 0, why: "Captain Marvel is Carol Danvers." },
    { q: "In Captain Marvel, the cat Goose turns out to be what?", o: ["A robot", "A Flerken", "A Skrull", "A lion"], a: 1, why: "Goose is a Flerken, an alien that just LOOKS like a cat. It scratched Nick Fury's eye!" },
    { q: "Who is Thor's adopted brother?", o: ["Loki", "Odin", "Heimdall", "Hela"], a: 0, why: "Loki was adopted by Odin. He's actually a Frost Giant." },
    { q: "Who is Thor's older sister, the Goddess of Death?", o: ["Sif", "Hela", "Valkyrie", "Frigga"], a: 1, why: "Hela appears in Thor: Ragnarok. She destroys Mjolnir!" },
    { q: "In Thor: Ragnarok, where does Thor have to fight as a gladiator?", o: ["Sakaar", "Asgard", "Titan", "Earth"], a: 0, why: "On Sakaar, Thor fights the Grandmaster's champion. It turns out to be the Hulk!" },
    { q: "What weapon does Hawkeye use?", o: ["A shield", "A bow and arrows", "A hammer", "Swords"], a: 1, why: "Clint Barton is an amazing archer." },
    { q: "What is Black Widow's real name?", o: ["Natasha Romanoff", "Wanda Maximoff", "Carol Danvers", "Maria Hill"], a: 0, why: "Natasha Romanoff is Black Widow." },
    { q: "Who created Ultron?", o: ["Thanos", "Tony Stark and Bruce Banner", "Hydra", "Hank Pym"], a: 1, why: "Tony Stark and Bruce Banner built Ultron to protect the world, but it went wrong." },
    { q: "Who is the Winter Soldier?", o: ["Sam Wilson", "Bucky Barnes", "Clint Barton", "Nick Fury"], a: 1, why: "Bucky Barnes, Steve Rogers's best friend, was turned into the Winter Soldier by Hydra." },
    { q: "Why did Captain America wake up in the modern day?", o: ["He time-travelled", "He was frozen in ice for about 70 years", "He was asleep in a cave", "He was in space"], a: 1, why: "Cap crashed a plane into the Arctic in the 1940s and was frozen until he was found." },
    { q: "Which villain does Captain America fight in The First Avenger?", o: ["Red Skull", "Ultron", "Loki", "Thanos"], a: 0, why: "Red Skull, the leader of Hydra." },
    { q: "What is Star-Lord's real name?", o: ["Peter Parker", "Peter Quill", "Steve Rogers", "Scott Lang"], a: 1, why: "Peter Quill calls himself Star-Lord." },
    { q: "What does Star-Lord treasure from his mum?", o: ["A necklace", "A Walkman and mixtape", "A photo", "A blanket"], a: 1, why: "His Walkman and \"Awesome Mix\" tape from his mum." },
    { q: "In Guardians of the Galaxy Vol. 2, Star-Lord's dad Ego is actually what?", o: ["A robot", "A living planet", "A Kree soldier", "A dragon"], a: 1, why: "Ego is a living planet!" },
    { q: "Whose adopted daughter is Gamora?", o: ["Thanos", "Odin", "Yondu", "Ronan"], a: 0, why: "Thanos adopted Gamora and Nebula." },
    { q: "What are Tony Stark's two AI helpers called?", o: ["JARVIS and FRIDAY", "KAREN and EDITH", "ULTRON and VISION", "HAL and MAX"], a: 0, why: "JARVIS first, then FRIDAY after JARVIS becomes part of Vision." },
    { q: "What powers Iron Man's suit and keeps Tony alive in the first film?", o: ["The Tesseract", "An arc reactor", "Pym Particles", "Vibranium"], a: 1, why: "The glowing arc reactor in his chest." },
    { q: "In The Avengers (2012), which city do the heroes defend from an alien army?", o: ["London", "New York", "Sydney", "Washington"], a: 1, why: "The Battle of New York, against Loki and the Chitauri." },
    { q: "In Infinity War, what does Thanos do with all six Infinity Stones?", o: ["Destroys them", "Snaps and wipes out half of all life", "Gives them to Loki", "Hides them on Titan"], a: 1, why: "The Snap (sometimes called the Blip) wiped out half of all living things." },
    { q: "How many years later does Avengers: Endgame jump after the Snap?", o: ["1 year", "2 years", "5 years", "10 years"], a: 2, why: "Endgame jumps forward five years." },
    { q: "Through which realm do the Avengers time-travel in Endgame?", o: ["The Dark Dimension", "The Quantum Realm", "The Mirror Dimension", "Asgard"], a: 1, why: "They use the Quantum Realm for the Time Heist." },
    { q: "In Endgame, who surprises everyone by lifting Mjolnir?", o: ["Captain America", "Hulk", "Black Panther", "Spider-Man"], a: 0, why: "Captain America is worthy!" },
    { q: "Who says \"Avengers… assemble!\" in Endgame?", o: ["Iron Man", "Thor", "Captain America", "Nick Fury"], a: 2, why: "Captain America, just before the final battle." },
    { q: "What does Tony Stark tell his daughter Morgan he loves her?", o: ["To the moon and back", "3000", "Infinity", "A million"], a: 1, why: "\"I love you 3000.\"" },
    { q: "Who is Peter Parker's best friend in Spider-Man: Homecoming?", o: ["Ned", "Flash", "Harry", "Miles"], a: 0, why: "Ned discovers Peter is Spider-Man and becomes his \"guy in the chair\"." },
    { q: "Which villain does Spider-Man fight in Homecoming?", o: ["Green Goblin", "Vulture", "Mysterio", "Doctor Octopus"], a: 1, why: "Adrian Toomes, the Vulture, with his wing suit." },
    { q: "Who does Peter Parker live with?", o: ["Uncle Ben", "Aunt May", "Tony Stark", "His parents"], a: 1, why: "Peter lives with Aunt May in Queens." },
    { q: "Who becomes the new Captain America after Steve Rogers retires?", o: ["Bucky Barnes", "Sam Wilson", "Clint Barton", "James Rhodes"], a: 1, why: "Sam Wilson, the Falcon, takes up the shield." },
    { q: "What does the TVA stand for in Loki?", o: ["Time Variance Authority", "Total Vibranium Army", "The Vision Agency", "Time Village Asgard"], a: 0, why: "The TVA guards the \"Sacred Timeline\"." },
    { q: "What powerful weapons does Shang-Chi's father use?", o: ["The Ten Rings", "The Infinity Stones", "Mjolnir", "The Darkhold"], a: 0, why: "Shang-Chi and the Legend of the Ten Rings." },
    { q: "Which story happens FIRST in the MCU timeline?", o: ["Captain America: The First Avenger", "Captain Marvel", "Iron Man", "The Avengers"], a: 0, why: "The First Avenger is set in the 1940s, during World War II." },
    { q: "Captain Marvel's story is set in which decade?", o: ["1940s", "1970s", "1990s", "2010s"], a: 2, why: "Captain Marvel is set in the 1990s, before most other MCU films." },
    { q: "What gives Black Panther his powers?", o: ["The heart-shaped herb", "A radioactive spider", "Gamma rays", "The Tesseract"], a: 0, why: "The heart-shaped herb, which grows because of vibranium." },
    { q: "Who leads the Dora Milaje, Wakanda's warriors?", o: ["Shuri", "Okoye", "Nakia", "M'Baku"], a: 1, why: "General Okoye." },
    { q: "In Doctor Strange, who does Strange trap in a time loop?", o: ["Thanos", "Dormammu", "Loki", "Kaecilius"], a: 1, why: "\"Dormammu, I've come to bargain!\" He repeats it until Dormammu gives up." },
    { q: "In Ant-Man and the Wasp, who is the Wasp?", o: ["Hope van Dyne", "Cassie Lang", "Janet van Dyne", "Ava Starr"], a: 0, why: "Hope van Dyne, Hank Pym's daughter." },
    { q: "Which hero is from Brooklyn, New York?", o: ["Captain America", "Thor", "Black Panther", "Star-Lord"], a: 0, why: "Steve Rogers grew up in Brooklyn." },
    { q: "What colour is the Reality Stone?", o: ["Blue", "Red", "Green", "Yellow"], a: 1, why: "The Reality Stone is red. It was first seen as the Aether in Thor: The Dark World." },
    { q: "What colour is the Soul Stone?", o: ["Orange", "Purple", "Blue", "Green"], a: 0, why: "The Soul Stone is orange." },
  ];
  const STONES = [["Space", "#2f6bff"], ["Mind", "#ffc93c"], ["Reality", "#ff3b3b"], ["Power", "#8b5cf6"], ["Time", "#1fc46b"], ["Soul", "#ff8a3d"]];

  /* ---------- learner model ---------- */
  function newReadState() {
    return { level: 2, y5: 1, done: {}, recent: [], types: {}, ev: { tries: 0, ok: 0 }, tooFast: 0, books: {}, packs: [], predictions: {}, history: [], reading: {}, remote: null, stones: 0, marvelSeen: {}, marvelRounds: 0 };
  }
  function nextPassage(R) {
    const pool = PASSAGES.filter(p => p.level === R.level);
    const unseen = pool.filter(p => !R.done[p.id]);
    if (unseen.length) return unseen[0];
    // all done at this level: repeat the one done longest ago / lowest score
    return pool.slice().sort((a, b) => (R.done[a.id].pct - R.done[b.id].pct) || (R.done[a.id].date < R.done[b.id].date ? -1 : 1))[0];
  }
  function recordQuestion(R, type, ok, evOk) {
    const t = R.types[type] || (R.types[type] = { n: 0, ok: 0 });
    t.n++; if (ok) t.ok++;
    if (evOk != null) { R.ev.tries++; if (evOk) R.ev.ok++; }
  }
  function finishPassage(R, pid, pct, date) {
    R.done[pid] = { pct, date };
    R.recent.push(pct); if (R.recent.length > 4) R.recent.shift();
    R.history.push({ d: date, p: pid, pct });
    const last2 = R.recent.slice(-2);
    let event = null;
    if (last2.length === 2 && last2.every(x => x >= 80) && R.level < 3) { R.level++; R.recent = []; event = { type: "levelup", level: R.level }; }
    else if (last2.length === 2 && last2.every(x => x < 40) && R.level > 1) { R.level--; R.recent = []; event = { type: "leveldown", level: R.level }; }
    return event;
  }
  function allBooks(R) { return BOOKS.concat(R.packs || []); }
  function validatePack(p) {
    const errs = [];
    if (!p || typeof p !== "object") return ["Not a book pack."];
    if (!p.id || !p.title) errs.push("Missing id or title.");
    if (!Array.isArray(p.sections) || !p.sections.length) errs.push("No sections.");
    (p.sections || []).concat(p.final ? [{ label: "Final", qs: p.final }] : []).forEach((s, i) => {
      if (!s.label || !Array.isArray(s.qs) || !s.qs.length) errs.push(`Section ${i + 1} needs a label and questions.`);
      (s.qs || []).forEach((q, j) => {
        if (q.type === "order") { if (!Array.isArray(q.items) || q.items.length < 3) errs.push(`${s.label} Q${j + 1}: order question needs 3+ items.`); }
        else if (!Array.isArray(q.o) || q.o.length < 2 || typeof q.a !== "number" || q.a < 0 || q.a >= q.o.length) errs.push(`${s.label} Q${j + 1}: needs options and a valid answer.`);
      });
    });
    return errs;
  }
  const READ_BADGES = [
    { id: "r_first", name: "Page Turner", desc: "Finish your first reading passage" },
    { id: "r_detective", name: "Text Detective", desc: "Prove 10 answers with the right sentence" },
    { id: "r_sherlock", name: "Sherlock", desc: "Prove 50 answers with the right sentence" },
    { id: "r_perfect", name: "Eagle Eye", desc: "Get every question right in a passage" },
    { id: "r_steady", name: "Slow and Steady", desc: "Finish a passage with no rushed answers" },
    { id: "r_level", name: "Reading Level Up", desc: "Move up a reading level" },
    { id: "r_book", name: "Bookworm", desc: "Finish all the quizzes for a book" },
    { id: "r_chapter", name: "Chapter Champ", desc: "Pass 5 book chapter quizzes" },
    { id: "r_marvel", name: "Marvel Rookie", desc: "Finish your first Marvel Mega Quiz" },
    { id: "r_stone", name: "Stone Collector", desc: "Win your first Infinity Stone" },
    { id: "r_gauntlet", name: "All Six Stones", desc: "Collect all six Infinity Stones" },
  ];
  const API = { TYPES, YEAR, PASSAGES, BOOKS, LIBRARY, MARVEL, STONES, slug, LEVEL_OF, READ_BADGES, newReadState, nextPassage, recordQuestion, finishPassage, allBooks, validatePack };
  if (typeof module !== "undefined") module.exports = API; else root.ReadingLab = API;
})(this);
