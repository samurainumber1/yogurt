"use strict";

let editableGameNames = {};
const games = [
    { title: "Space Waves", path: "games/ALEX MODS - Space Waves.html", icon: "👾", category: "Arcade", art: "space", description: "Guide a triangle through a neon course. Release to dive down; hold to climb up." },
    { title: "Encrypted YouTube", path: "games/ALEX MODS - Encrypted YouTube.html", icon: "📺", category: "Arcade", art: "video", description: "Search and watch YouTube videos in the Alex Mods video stash." },
    { title: "Drift Hunters", path: "games/⭐ALEX MODS - Drift Hunters.html", icon: "🏎️", category: "Racing", art: "racing", description: "Tune your ride and master the art of the drift." },
    { title: "Drift Simulator", path: "games/⭐ALEX MODS - Drift Hunters [2].html", icon: "🏁", category: "Racing", art: "racing-alt", description: "Slide through the corners and chase a cleaner line." },
    { title: "Slow Roads", path: "games/ALEX MODS - Slowroads.io.html", icon: "🛣️", category: "Racing", art: "racing", description: "Take a quiet drive through an endless open road." },
    { title: "Among Us", path: "games/ALEX MODS - Among us.html", icon: "🚀", category: "Arcade", art: "sci-fi", description: "Find the impostor before the crew runs out of time." },
    { title: "Cookie Clicker", path: "games/reviewed/cookieclicker.html", icon: "🍪", category: "Arcade", art: "idle", description: "Start with a cookie. See how far your bakery can grow." },
    { title: "Crossy Road", path: "games/ALEX MODS - Crossy Road.html", icon: "🐔", category: "Arcade", art: "road", description: "Hop across busy roads, rivers and railway tracks." },
    { title: "Five Nights at Freddy's 2", path: "games/ALEX MODS - Fight nights at Freddies [2].html", icon: "🐻", category: "Adventure", art: "horror", description: "Keep watch through another night at the pizzeria." },
    { title: "Fireboy & Watergirl", path: "games/ALEX MODS - Fire Boy and Water Girl.html", icon: "🔥", category: "Puzzle", art: "fire", description: "Work together to solve the temple's clever challenges." },
    { title: "Five Nights at Freddy's", path: "games/ALEX MODS - Five Nights at Freddies [1].html", icon: "🌙", category: "Adventure", art: "night", description: "Make it through the night shift and stay alert." },
    { title: "Fortzone", path: "games/ALEX MODS - Fortzone.html", icon: "⚡", category: "Adventure", art: "action", description: "Drop in, gear up and get ready for battle." },
    { title: "Fruit Ninja", path: "games/ALEX MODS - Fruit Ninja.html", icon: "🍉", category: "Arcade", art: "fruit", description: "Slice fruit, dodge the bombs and chase a new high score." },
    { title: "Geometry Dash", path: "games/ALEX MODS - Geometry Dash.html", icon: "🔺", category: "Arcade", art: "rhythm", description: "Jump to the beat and make it through the course." },
    { title: "Granny", path: "games/ALEX MODS - Granny [1].html", icon: "🏚️", category: "Adventure", art: "escape", description: "Find a way out quietly before time runs out." },
    { title: "Minecraft 1.12", path: "games/ALEX MODS - Minecraft 1.12.html", icon: "⛏️", category: "Adventure", art: "blocks", description: "Build, explore and survive in the classic block world." },
    { title: "Minecraft Motorcycle", path: "games/ALEX MODS - Minecraft Motorcycle.html", icon: "🏍️", category: "Racing", art: "moto", description: "Take a blocky bike for a ride through the course." },
    { title: "Plague Inc.", path: "games/ALEX MODS - Plague Inc.html", icon: "🧬", category: "Strategy", art: "bio", description: "Evolve a strategy and see how it changes the world." },
    { title: "Plants vs. Zombies", path: "games/ALEX MODS - Plants vs Zombies.html", icon: "🌻", category: "Strategy", art: "garden", description: "Build your garden defenses and stop the zombie invasion." },
    { title: "Slither.io", path: "games/ALEX MODS - Slither.io.html", icon: "🐍", category: "Arcade", art: "snake", description: "Grow your snake and outmaneuver the arena." },
    { title: "Drive Mad", path: "games/ALEX MODS - Drive Mad.html", icon: "🛻", category: "Racing", art: "crash", description: "Balance your vehicle across a wild obstacle course." },
    { title: "Basketball Stars", path: "games/ALEX MODS - Basketball Stars.html", icon: "🏀", category: "Sports", art: "court", description: "Take it to the court and shoot for the win." },
    { title: "GTA III", path: "games/ALEX MODS - GTA 3.html", icon: "🚕", category: "Adventure", art: "city", description: "Explore the city and take on an open-world adventure." },
    { title: "Slope", path: "games/ALEX MODS - Slope.html", icon: "🟩", category: "Arcade", art: "neon", description: "Race a ball down a neon track without falling off." },
    { title: "Subway Surfers", maps: true, icon: "🚇", category: "Arcade", art: "subway", description: "Choose from eight cities and dash through the streets." },
    { title: "2048", path: "games/2048/index.html", icon: "🔢", category: "Puzzle", art: "tiles", description: "Join matching tiles and work your way up to 2048." },

    { title: "1v1.LOL", path: "games/reviewed/1v1.lol.html", icon: "\u{1F3AF}", category: "Arcade", art: "action", description: "Build, aim and outplay your opponent in a quick one-on-one battle." },
    { title: "3D Flight Simulator", path: "games/reviewed/3Dflightsimulator.html", icon: "\u2708\uFE0F", category: "Adventure", art: "sci-fi", description: "Take the controls and fly through an open 3D world." },
    { title: "Agar.io Lite", path: "games/reviewed/agariolite.html", icon: "\u{1F7E2}", category: "Arcade", art: "snake", description: "Grow your cell by collecting dots and outmaneuvering rivals." },
    { title: "Angry Birds", path: "games/reviewed/angrybirds.html", icon: "\u{1F426}", category: "Puzzle", art: "action", description: "Launch the birds and topple the pigs' wobbly fortresses." },
    { title: "Awesome Tanks", path: "games/reviewed/awesometanks.html", icon: "\u{1F4A5}", category: "Arcade", art: "action", description: "Blast through enemy tanks, collect upgrades and clear each arena." },
    { title: "Awesome Tanks 2", path: "games/reviewed/awesometanks2.html", icon: "\u{1F4A3}", category: "Arcade", art: "action", description: "Roll into tougher arenas with more weapons and bigger battles." },
    { title: "Bad Piggies", path: "games/reviewed/badpiggies.html", icon: "\u{1F437}", category: "Puzzle", art: "blocks", description: "Build a contraption from spare parts and get the pig to the goal." },
    { title: "Baldi's Basics", path: "games/reviewed/baldisbasics.html", icon: "\u{1F4DA}", category: "Adventure", art: "horror", description: "Explore the school, solve its problems and find a way out." },
    { title: "Baseball Bros", path: "games/reviewed/baseballbros.html", icon: "\u26BE", category: "Sports", art: "court", description: "Step up to the plate for fast, arcade-style baseball." },
    { title: "Bloxorz", path: "games/reviewed/bloxorz.html", icon: "\u{1F9CA}", category: "Puzzle", art: "tiles", description: "Carefully roll the block across each platform and into the hole." },
    { title: "Blumgi Racers", path: "games/reviewed/blumgiracers.html", icon: "\u{1F3C1}", category: "Racing", art: "racing-alt", description: "Race through colorful tracks packed with jumps and tricky turns." },
    { title: "Bubble Shooter", path: "games/reviewed/bubbleshooter.html", icon: "\u{1FAE7}", category: "Puzzle", art: "tiles", description: "Match bubbles by color and clear the board with careful shots." },
    { title: "Candy Crush", path: "games/reviewed/candycrush.html", icon: "\u{1F36C}", category: "Puzzle", art: "fruit", description: "Match sweets, make combos and work through the candy board." },
    { title: "Capybara Clicker", path: "games/reviewed/capybaraclicker.html", icon: "\u{1F9AB}", category: "Arcade", art: "idle", description: "Click to grow your capybara collection and unlock upgrades." },
    { title: "Car Drawing", path: "games/reviewed/cardrawing.html", icon: "\u{1F699}", category: "Puzzle", art: "racing", description: "Draw a set of wheels and see if your car can make the finish." },
    { title: "Car King Arena", path: "games/reviewed/carkingarena.html", icon: "\u{1F3CE}\uFE0F", category: "Racing", art: "racing", description: "Take your car into the arena and race for the lead." },
    { title: "Chess", path: "games/reviewed/chess.html", icon: "\u265F\uFE0F", category: "Strategy", art: "tiles", description: "Plan your moves, protect your king and take the win." },
    { title: "Cell Machine: Myst", path: "games/reviewed/clcellmachinemyst.html", icon: "\u{1F537}", category: "Puzzle", art: "bio", description: "Solve compact logic puzzles by arranging the cells just right." },
    { title: "Cleanup.io", path: "games/reviewed/cleanupio.html", icon: "\u{1F9F9}", category: "Arcade", art: "snake", description: "Sweep up objects, grow bigger and clear the arena." },
    { title: "Crazy Crash Landing", path: "games/reviewed/crazycrashlanding.html", icon: "\u{1F6EC}", category: "Racing", art: "crash", description: "Steer your landing through hazards and try to touch down in one piece." },
    { title: "Demolition Derby Crash Racing", path: "games/reviewed/demolitionderbycrashracing.html", icon: "\u{1F697}", category: "Racing", art: "crash", description: "Race hard, smash rivals and stay moving in the derby arena." },
    { title: "Eagle Ride", path: "games/reviewed/eagleride.html", icon: "\u{1F985}", category: "Arcade", art: "sci-fi", description: "Guide an eagle through a fast-moving course and dodge obstacles." },
    { title: "Eggy Car", path: "games/reviewed/eggycar.html", icon: "\u{1F95A}", category: "Racing", art: "racing-alt", description: "Balance a wobbly egg across hills without dropping it." },
    { title: "Elastic Face", path: "games/reviewed/elasticface.html", icon: "\u{1F635}", category: "Arcade", art: "sci-fi", description: "Stretch, pull and play with a face made of rubber." },
    { title: "Escaping the Prison", path: "games/reviewed/escapingtheprison.html", icon: "\u{1F513}", category: "Adventure", art: "escape", description: "Choose your escape plan and see where each decision leads." },
    { title: "Evil Glitch", path: "games/reviewed/evilglitch.html", icon: "\u{1F47E}", category: "Arcade", art: "neon", description: "Dodge the glitches and survive a sharp, fast arcade challenge." },
    { title: "Flappy Bird", path: "games/reviewed/flappybird.html", icon: "\u{1F424}", category: "Arcade", art: "road", description: "Tap to flap through the gaps and keep your run alive." },
    { title: "FNAE", path: "games/reviewed/FNAE.html", icon: "\u{1F319}", category: "Adventure", art: "horror", description: "Keep watch, manage your resources and make it through the night." },
    { title: "Google Dino", path: "games/reviewed/googledino.html", icon: "\u{1F996}", category: "Arcade", art: "road", description: "Jump over cacti and keep the little dinosaur running." },
    { title: "Helix Jump", path: "games/reviewed/helixjump.html", icon: "\u{1F300}", category: "Arcade", art: "neon", description: "Drop the ball through the tower while avoiding the colored platforms." },
    { title: "Highway Traffic", path: "games/reviewed/highwaytraffic.html", icon: "\u{1F697}", category: "Racing", art: "racing", description: "Thread through traffic, keep your speed up and avoid a collision." },
    { title: "Hover Racer Drive", path: "games/reviewed/hoverracerdrive.html", icon: "\u{1F6F8}", category: "Racing", art: "neon", description: "Pilot a hover car through a neon track at full speed." },
    { title: "Jetpack Joyride", path: "games/reviewed/jetpackjoyride.html", icon: "\u{1F680}", category: "Arcade", art: "action", description: "Fly through the lab, grab coins and dodge every obstacle." },
    { title: "Madalin Stunt Cars 2", path: "games/reviewed/madalinstuntcars2.html", icon: "\u{1F3CE}\uFE0F", category: "Racing", art: "racing-alt", description: "Take a supercar into a stunt arena and explore the open course." },
    { title: "Minesweeper", path: "games/reviewed/minesweeper.html", icon: "\u{1F4A3}", category: "Puzzle", art: "tiles", description: "Use the clues to find every mine without setting one off." },
    { title: "Mini Metro", path: "games/reviewed/mini_metro.html", icon: "\u{1F687}", category: "Strategy", art: "subway", description: "Design a subway map and keep the growing city moving." },
    { title: "Monster Tracks", path: "games/reviewed/monstertracks.html", icon: "\u{1F3C1}", category: "Racing", art: "crash", description: "Drive a monster truck across rough tracks and big jumps." },
    { title: "Moto X3M 2", path: "games/reviewed/motox3m2.html", icon: "\u{1F3CD}\uFE0F", category: "Racing", art: "racing", description: "Race a dirt bike through flips, traps and obstacle courses." },
    { title: "OvO", path: "games/reviewed/ovo.html", icon: "\u{1F3C3}", category: "Arcade", art: "rhythm", description: "Run, slide and leap through a precision platforming course." },
    { title: "OvO 3 Dimensions", path: "games/reviewed/ovo3dimensions.html", icon: "\u{1F3C3}", category: "Arcade", art: "neon", description: "Leap through a three-dimensional obstacle course." },
    { title: "Pac-Man", path: "games/reviewed/pacman.html", icon: "\u{1F7E1}", category: "Arcade", art: "neon", description: "Clear the maze, collect the dots and stay ahead of the ghosts." },
    { title: "Papa's Bakeria", path: "games/reviewed/papasbakeria.html", icon: "\u{1F967}", category: "Arcade", art: "fruit", description: "Take orders, bake pies and serve customers in the shop." },
    { title: "Paper.io 2", path: "games/reviewed/paperio2.html", icon: "\u{1F4DD}", category: "Arcade", art: "tiles", description: "Claim territory, expand your trail and protect your line." },
    { title: "Paper Minecraft 1.15.1", path: "games/reviewed/PaperMinecraft1.15.1.html", icon: "\u{1F9F1}", category: "Adventure", art: "blocks", description: "Explore, gather resources and build in a blocky open world." },
    { title: "Parking Fury", path: "games/reviewed/parkingfury.html", icon: "\u{1F697}", category: "Racing", art: "racing", description: "Thread through tight spaces and park without scraping the car." },
    { title: "Parking Fury 2", path: "games/reviewed/parkingfury2.html", icon: "\u{1F698}", category: "Racing", art: "racing-alt", description: "Take on trickier parking spots and carefully line up each turn." },
    { title: "Parking Fury 3", path: "games/reviewed/parkingfury3.html", icon: "\u{1F699}", category: "Racing", art: "crash", description: "Navigate busy lots and park each car without a bump." },
    { title: "Pico's School", path: "games/reviewed/picosschool.html", icon: "\u{1F3AE}", category: "Adventure", art: "action", description: "Explore the school and make your way through a story-driven adventure." },
    { title: "Poor Bunny", path: "games/reviewed/poorbunny.html", icon: "\u{1F430}", category: "Arcade", art: "road", description: "Hop around the arena, collect carrots and dodge the traps." },
    { title: "Slope 3", path: "games/reviewed/slope3.html", icon: "\u{1F7E2}", category: "Arcade", art: "neon", description: "Race a ball down a glowing track and stay clear of the gaps." },
    { title: "Slow Roads", path: "games/reviewed/slowroads.html", icon: "\u{1F6E3}", category: "Racing", art: "racing", description: "Take a relaxed drive through open roads and changing scenery." },
    { title: "Snowball.io", path: "games/reviewed/snowballio.html", icon: "\u{2744}\u{FE0F}", category: "Arcade", art: "action", description: "Roll snowballs, knock rivals away and stay on the icy arena." },
    { title: "Stick Merge", path: "games/reviewed/stickmerge.html", icon: "\u{1F3AF}", category: "Arcade", art: "action", description: "Merge weapons and take aim at stick figure targets." },
    { title: "SUPERHOT", path: "games/reviewed/superhot.html", icon: "\u{1F525}", category: "Adventure", art: "neon", description: "Move carefully through a stylish shooter where time follows your actions." },
    { title: "Table Tennis World Tour", path: "games/reviewed/tabletennisworldtour.html", icon: "\u{1F3D3}", category: "Sports", art: "court", description: "Serve, rally and compete in a fast table tennis tournament." },
    { title: "Temple Run 2", path: "games/reviewed/templerun2.html", icon: "\u{1F3C3}", category: "Arcade", art: "escape", description: "Sprint through the temple, dodge hazards and collect treasure." },
    { title: "Territorial.io", path: "games/reviewed/territorialio.html", icon: "\u{1F5FA}\u{FE0F}", category: "Strategy", art: "city", description: "Expand your territory and outmaneuver rival nations." },
    { title: "The Impossible Quiz", path: "games/reviewed/theimpossiblequiz.html", icon: "\u{2753}", category: "Puzzle", art: "tiles", description: "Answer a series of strange questions with unexpected solutions." },
    { title: "The Impossible Quiz 2", path: "games/reviewed/theimpossiblequiz2.html", icon: "\u{2753}", category: "Puzzle", art: "tiles", description: "Take on another round of tricky questions and absurd surprises." },
    { title: "There Is No Game", path: "games/reviewed/thereisnog.html", icon: "\u{1F3AD}", category: "Puzzle", art: "neon", description: "Explore a playful puzzle adventure that insists there is no game." },
    { title: "They Are Coming", path: "games/reviewed/theyarecoming.html", icon: "\u{1F9DF}", category: "Action", art: "horror", description: "Hold your ground against waves of approaching enemies." },
    { title: "Tomb of the Mask", path: "games/reviewed/tombofthemask.html", icon: "\u{1F3FA}", category: "Arcade", art: "neon", description: "Dash through maze-like tombs, grab coins and avoid deadly traps." },
    { title: "Trap the Cat", path: "games/reviewed/trapthecat.html", icon: "\u{1F431}", category: "Puzzle", art: "tiles", description: "Place barriers strategically to keep the clever cat from escaping." },
    { title: "Tunnel Rush", path: "games/reviewed/tunnelrush.html", icon: "\u{1F300}", category: "Arcade", art: "neon", description: "Dodge obstacles as you speed through a shifting neon tunnel." },
    { title: "UNDERTALE", path: "games/reviewed/UNDERTALE.html", icon: "\u{1F47E}", category: "Adventure", art: "sci-fi", description: "Explore an underground world and choose how you face its monsters." },
    { title: "Unicycle Hero", path: "games/reviewed/unicyclehero.html", icon: "\u{1F6B4}", category: "Sports", art: "court", description: "Balance your unicycle through a series of unusual sports challenges." },
    { title: "Vex 3", path: "games/reviewed/vexx3m.html", icon: "\u{1F3C3}", category: "Arcade", art: "action", description: "Run, jump and slide through a platform course full of hazards." },
    { title: "We Become What We Behold", path: "games/reviewed/webecomewhatwebehold.html", icon: "\u{1F4F8}", category: "Adventure", art: "sci-fi", description: "Capture moments in a short game about media and society." },
    { title: "Wordle Unlimited", path: "games/reviewed/wordleunlimited.html", icon: "\u{1F524}", category: "Puzzle", art: "tiles", description: "Guess the hidden word using color clues and as many rounds as you like." },
    { title: "World's Hardest Game", path: "games/reviewed/worldshardestgame.html", icon: "\u{1F3AF}", category: "Puzzle", art: "tiles", description: "Guide your square through tight hazards with precise timing." },
    { title: "World's Hardest Game 2", path: "games/reviewed/worldshardestgame2.html", icon: "\u{1F3AF}", category: "Puzzle", art: "tiles", description: "Take on a tougher set of precision challenges and moving hazards." },
    { title: "World's Hardest Game 3", path: "games/reviewed/worldshardestgame3.html", icon: "\u{1F3AF}", category: "Puzzle", art: "tiles", description: "Test your timing through another demanding obstacle course." },
    { title: "Zombie Rush", path: "games/reviewed/zombierush.html", icon: "\u{1F9DF}", category: "Action", art: "horror", description: "Survive the rush and keep moving through waves of zombies." },
    { title: "8 Ball Classic", path: "games/reviewed/8-ball-classic.html", icon: "\u{1F3B1}", category: "Sports", art: "court", description: "Line up your shots and sink the eight ball in a classic pool match." },
    { title: "Ages of Conflict", path: "games/reviewed/ages-of-conflict.html", icon: "\u{1F5FA}\uFE0F", category: "Strategy", art: "city", description: "Shape rival nations and watch their history unfold on the map." },
    { title: "BitLife", path: "games/reviewed/bitlife.html", icon: "\u{1F9EC}", category: "Adventure", art: "bio", description: "Make life choices and see where your story takes you." },
    { title: "Crazy Cars", path: "games/reviewed/crazy-cars.html", icon: "\u{1F697}", category: "Racing", art: "crash", description: "Race through wild tracks and keep your car under control." },
    { title: "Death Chase", path: "games/reviewed/death-chase.html", icon: "\u{1F3CE}\uFE0F", category: "Racing", art: "racing", description: "Race across rough tracks, launch off ramps and avoid the hazards." },
    { title: "Death Run 3D", path: "games/reviewed/death-run-3D.html", icon: "\u{1F3C3}", category: "Arcade", art: "neon", description: "Dodge obstacles in a fast-paced run through a 3D tunnel." },
    { title: "Drift Boss", path: "games/reviewed/drift-boss.htm", icon: "\u{1F3CE}\uFE0F", category: "Racing", art: "racing-alt", description: "Time each turn to drift across a narrow, winding track." },
    { title: "Drift Hunters Pro", path: "games/reviewed/drift-hunters-pro.html", icon: "\u{1F3CE}\uFE0F", category: "Racing", art: "racing", description: "Tune a car and practice your drifts on open tracks." },
    { title: "State.io", path: "games/reviewed/state-io.html", icon: "\u{1F3F0}", category: "Strategy", art: "city", description: "Send units across the map and capture every state." },
    { title: "Yohoho.io", path: "games/reviewed/yohoho-io.html", icon: "\u{1F3F4}\u200D\u2620\uFE0F", category: "Arcade", art: "action", description: "Collect treasure and outmaneuver rivals in a pirate arena." }
];

function getFeaturedGame(title) {
    const game = games.find(candidate => candidate.title === title);
    if (!game) throw new Error(`Featured game "${title}" is missing from the catalog.`);
    return game;
}

const featuredPicks = [
    { game: getFeaturedGame("Space Waves") },
    { game: getFeaturedGame("3D Flight Simulator") },
    { game: getFeaturedGame("Slope") },
    { game: getFeaturedGame("Paper.io 2") }
];

const subwayMaps = [
    ["Barcelona", "ALEXMODS - Subway Surfers - Barcelona.html"],
    ["Beijing", "ALEXMODS - Subway Surfers - Beijing.html"],
    ["Berlin", "ALEXMODS - Subway Surfers - Berlin.html"],
    ["Buenos Aires", "ALEXMODS - Subway Surfers - Buenos Aires.html"],
    ["Havana", "ALEXMODS - Subway Surfers - Havana.html"],
    ["Houston", "ALEXMODS - Subway Surfers - Houston.html"],
    ["Iceland", "ALEXMODS - Subway Surfers - Iceland.html"],
    ["London", "ALEXMODS - Subway Surfers - London.html"]
];

const gameGrid = document.querySelector("#gameGrid");
const gameSearch = document.querySelector("#gameSearch");
const searchSuggestions = document.querySelector("#searchSuggestions");
const emptyState = document.querySelector("#emptyState");
const categoryList = document.querySelector("#categoryList");
const gameViewer = document.querySelector("#gameViewer");
const gameFrame = document.querySelector("#gameFrame");
const playerStage = document.querySelector("#playerStage");
const mapDialog = document.querySelector("#mapDialog");
const feedbackDialog = document.querySelector("#feedbackDialog");
const gameDetailsDialog = document.querySelector("#gameDetailsDialog");
const inspectorCover = document.querySelector("#inspectorCover");
const inspectorCategory = document.querySelector("#inspectorCategory");
const inspectorTitle = document.querySelector("#inspectorTitle");
const inspectorDescription = document.querySelector("#inspectorDescription");
const inspectorNote = document.querySelector("#inspectorNote");
const inspectorPlay = document.querySelector("#inspectorPlay");
const inspectorPlayLabel = document.querySelector("#inspectorPlayLabel");
const resultsCount = document.querySelector("#resultsCount");
const viewSwitcher = document.querySelector("#viewSwitcher");
const recentGrid = document.querySelector("#recentGrid");
const recentSection = document.querySelector("#recentSection");
const trendingGrid = document.querySelector("#trendingGrid");
const trendingEmpty = document.querySelector("#trendingEmpty");
const RECENTS_KEY = "alexmods-game-recents";
const themePicker = document.querySelector("#themePalette");
const themeTrigger = document.querySelector("#themeTrigger");
const heroFeature = document.querySelector(".hero-feature");
const randomGameButton = document.querySelector("#randomGame");
const featuredArtwork = document.querySelector("#featuredArtwork");
const featuredIcon = document.querySelector("#featuredIcon");
const featuredArtIndex = document.querySelector("#featuredArtIndex");
const featuredKicker = document.querySelector("#featuredKicker");
const featuredTitle = document.querySelector("#featuredTitle");
const featuredDescription = document.querySelector("#featuredDescription");
const featuredNextTitle = document.querySelector("#featuredNextTitle");
const featuredPlay = document.querySelector("#featuredPlay");
const featuredCountdown = document.querySelector("#featuredCountdown");
const featuredProgress = document.querySelector("#featuredProgress");
const featuredProgressFill = featuredProgress.querySelector("span");
const playerNote = document.querySelector("#playerNote");
const FEATURED_ROTATION_MS = 10000;
const FEATURED_FLIP_MS = 900;
let activeCategory = "All";
let lastFocusedElement = null;
let detailGame = null;
let detailReturnFocus = null;
let lastRandomGame = null;
let featuredIndex = 0;
let featuredRemainingMs = FEATURED_ROTATION_MS;
let featuredLastTick = performance.now();
let featuredTransitioning = false;
let activeSuggestionIndex = -1;
let gameNotes = {};
let gameNotesRequest = null;
let openGameData = null;
const DEFAULT_PLAYER_NOTE = "Some games may take a little while to load. Your progress is saved by the game when supported.";

function updateFeaturedPick(index) {
    const pick = featuredPicks[index];
    featuredArtwork.className = `feature-art archive-feature-art art-${pick.game.art || "sci-fi"}`;
    featuredIcon.textContent = pick.game.icon || "🎮";
    featuredArtIndex.textContent = `ENTRY ${String(index + 1).padStart(2, "0")}`;
    featuredKicker.textContent = `${pick.game.category || "GAME"} · FEATURED ENTRY`;
    featuredTitle.textContent = pick.game.title;
    featuredDescription.textContent = pick.game.description || "A featured game from the collection.";
    featuredPlay.setAttribute("aria-label", `Play ${pick.game.title}`);
    featuredIndex = index;
    const nextIndex = (index + 1) % featuredPicks.length;
    featuredNextTitle.textContent = featuredPicks[nextIndex].game.title;
}

updateFeaturedPick(featuredIndex);

function updateFeaturedCountdown() {
    const elapsed = 1 - featuredRemainingMs / FEATURED_ROTATION_MS;
    featuredProgressFill.style.transform = `scaleX(${Math.max(0, Math.min(1, elapsed))})`;
    const seconds = Math.ceil(featuredRemainingMs / 1000);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const label = featuredTransitioning ? "FLIPPING" : reducedMotion ? "PAUSED" : `${seconds}s`;
    const value = featuredTransitioning ? "0" : String(seconds);
    const valueText = featuredTransitioning
        ? "Changing featured game"
        : reducedMotion
            ? "Automatic rotation paused because reduced motion is enabled"
            : `Next pick in ${seconds} seconds`;
    if (featuredCountdown.textContent !== label) featuredCountdown.textContent = label;
    if (featuredProgress.getAttribute("aria-valuenow") !== value) {
        featuredProgress.setAttribute("aria-valuenow", value);
    }
    if (featuredProgress.getAttribute("aria-valuetext") !== valueText) {
        featuredProgress.setAttribute("aria-valuetext", valueText);
    }
}

function isFeaturedPaused() {
    return document.visibilityState !== "visible"
        || !gameViewer.hidden
        || heroFeature.matches(":hover")
        || heroFeature.contains(document.activeElement)
        || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function flipFeaturedPick() {
    if (featuredTransitioning) return;
    featuredTransitioning = true;
    featuredRemainingMs = 0;
    updateFeaturedCountdown();
    heroFeature.classList.add("is-flipping");
    window.setTimeout(() => {
        updateFeaturedPick((featuredIndex + 1) % featuredPicks.length);
    }, FEATURED_FLIP_MS / 2);
    window.setTimeout(() => {
        heroFeature.classList.remove("is-flipping");
        featuredTransitioning = false;
        featuredRemainingMs = FEATURED_ROTATION_MS;
        featuredLastTick = performance.now();
        updateFeaturedCountdown();
    }, FEATURED_FLIP_MS);
}

function updateFeaturedClock() {
    const now = performance.now();
    if (!isFeaturedPaused() && !featuredTransitioning) {
        featuredRemainingMs = Math.max(0, featuredRemainingMs - (now - featuredLastTick));
    }
    featuredLastTick = now;
    updateFeaturedCountdown();
    if (featuredRemainingMs === 0 && !featuredTransitioning) flipFeaturedPick();
}

function applyCatalogTheme(themeId) {
    if (!window.setSiteTheme(themeId)) return;
    themePicker.querySelectorAll(".theme-swatch").forEach(swatch => {
        swatch.setAttribute("aria-pressed", String(swatch.dataset.theme === themeId));
    });
}

if (themePicker && themeTrigger && window.themePresets) {
    Object.entries(window.themePresets).forEach(([themeId, preset]) => {
        const label = themeId[0].toUpperCase() + themeId.slice(1);
        const swatch = document.createElement("button");
        swatch.type = "button";
        swatch.className = "theme-swatch";
        swatch.dataset.theme = themeId;
        swatch.dataset.tooltip = label;
        swatch.setAttribute("aria-label", `${label} gradient theme`);
        swatch.setAttribute("aria-pressed", "false");
        swatch.style.setProperty("--swatch", preset.gradient);
        swatch.style.setProperty("--swatch-rgb", preset.rgb);
        const check = document.createElement("span");
        check.className = "theme-check";
        check.setAttribute("aria-hidden", "true");
        check.textContent = "✓";
        swatch.append(check);
        themePicker.append(swatch);
    });

    const savedTheme = localStorage.getItem("calculatorTheme");
    const activeTheme = window.themePresets[savedTheme] ? savedTheme : "christmas";
    themePicker.querySelector(`[data-theme="${activeTheme}"]`)?.setAttribute("aria-pressed", "true");

    function toggleThemePicker(open) {
        const shouldOpen = open ?? themePicker.hidden;
        themePicker.hidden = !shouldOpen;
        themeTrigger.setAttribute("aria-expanded", String(shouldOpen));
        if (shouldOpen) themePicker.querySelector('[aria-pressed="true"]')?.focus();
    }

    themeTrigger.addEventListener("click", () => toggleThemePicker());
    themePicker.addEventListener("click", event => {
        const swatch = event.target.closest(".theme-swatch");
        if (!swatch) return;
        applyCatalogTheme(swatch.dataset.theme);
        toggleThemePicker(false);
        themeTrigger.focus();
    });
    document.addEventListener("click", event => {
        if (!event.target.closest(".theme-picker")) toggleThemePicker(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !themePicker.hidden) {
            toggleThemePicker(false);
            themeTrigger.focus();
        }
    });
}

function createGameCard(game, index, isRecent = false, isTrending = false) {
    const card = document.createElement("article");
    card.className = "archive-card";
    if (isTrending) card.classList.add("is-trending");
    if (isRecent) card.classList.add("is-recent");
    card.dataset.category = game.category;

    const art = document.createElement("div");
    art.className = `game-art archive-cover art-${game.art}`;
    art.setAttribute("aria-hidden", "true");

    const artIndex = document.createElement("span");
    artIndex.className = "art-index";
    artIndex.textContent = isRecent
        ? "RECENTLY PLAYED"
        : isTrending
            ? `TRENDING #${index + 1}`
            : `PICK ${String(index + 1).padStart(2, "0")}`;

    const icon = document.createElement("span");
    icon.className = "art-icon";
    icon.textContent = game.icon;

    const artCategory = document.createElement("span");
    artCategory.className = "art-category";
    artCategory.textContent = game.category;
    art.append(artIndex, icon, artCategory);

    const coverButton = document.createElement("button");
    coverButton.className = "archive-cover-button";
    coverButton.type = "button";
    coverButton.setAttribute("aria-label", `View details for ${game.title}`);
    coverButton.append(art);
    coverButton.addEventListener("click", () => openGameDetails(game, coverButton));

    const body = document.createElement("div");
    body.className = "archive-card-copy";

    const meta = document.createElement("div");
    meta.className = "archive-card-meta";
    const metaType = document.createElement("span");
    metaType.textContent = game.weeklyPlays
        ? `${game.weeklyPlays} PLAYS THIS WEEK`
        : isRecent ? "RECENTLY PLAYED"
            : game.maps ? "CITY COLLECTION" : "CATALOG ENTRY";
    meta.append(metaType);

    const title = document.createElement("h3");
    const titleButton = document.createElement("button");
    titleButton.className = "archive-title-button";
    titleButton.type = "button";
    titleButton.textContent = game.title;
    titleButton.addEventListener("click", () => openGameDetails(game, titleButton));
    title.append(titleButton);

    const playButton = document.createElement("button");
    playButton.className = "play-button";
    playButton.type = "button";
    playButton.setAttribute("aria-label", `${game.maps ? "Choose a map for" : "Play"} ${game.title}`);
    const playLabel = document.createElement("span");
    playLabel.textContent = game.maps ? "CHOOSE CITY" : "PLAY GAME";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    playButton.append(playLabel, arrow);
    playButton.addEventListener("click", () => game.maps ? openMapPicker(playButton) : openGame(game));

    body.append(meta, title, playButton);
    card.append(coverButton, body);
    return card;
}

function renderCategoryFilters() {
    const preferredOrder = ["Arcade", "Racing", "Adventure", "Strategy", "Puzzle", "Sports", "Action"];
    const categories = [...new Set(games.map(game => game.category))]
        .sort((left, right) => {
            const leftIndex = preferredOrder.indexOf(left);
            const rightIndex = preferredOrder.indexOf(right);
            if (leftIndex === -1 && rightIndex === -1) return left.localeCompare(right);
            if (leftIndex === -1) return 1;
            if (rightIndex === -1) return -1;
            return leftIndex - rightIndex;
        });
    const filters = ["All", ...categories].map(category => {
        const button = document.createElement("button");
        button.className = "category-button";
        button.type = "button";
        button.dataset.category = category;
        button.setAttribute("aria-pressed", String(category === activeCategory));
        if (category === activeCategory) button.classList.add("active");
        button.textContent = category === "All" ? "All games" : category;
        return button;
    });
    categoryList.replaceChildren(...filters);
}

function renderGames() {
    const query = gameSearch.value.trim().toLocaleLowerCase();
    const filtered = games.filter(game => {
        const categoryMatches = activeCategory === "All" || game.category === activeCategory;
        const searchMatches = `${game.title} ${game.description} ${game.category}`.toLocaleLowerCase().includes(query);
        return categoryMatches && searchMatches;
    });

    gameGrid.replaceChildren(...filtered.map((game, index) => createGameCard(game, index)));
    emptyState.hidden = filtered.length !== 0;
    resultsCount.textContent = String(filtered.length);
}

function getCatalogView() {
    try {
        return localStorage.getItem("catalogView") === "index" ? "index" : "covers";
    } catch {
        return "covers";
    }
}

function applyCatalogView(view, persist = false) {
    const isIndex = view === "index";
    gameGrid.classList.toggle("archive-index-view", isIndex);
    viewSwitcher.querySelectorAll("[data-view]").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.view === (isIndex ? "index" : "covers")));
    });
    if (persist) {
        try {
            localStorage.setItem("catalogView", isIndex ? "index" : "covers");
        } catch {
            // The selected view remains active for this page when storage is unavailable.
        }
    }
}

function renderGameDetails(game) {
    inspectorCover.className = `archive-inspector-cover game-art art-${game.art || "sci-fi"}`;
    inspectorCover.replaceChildren();
    const icon = document.createElement("span");
    icon.className = "art-icon";
    icon.textContent = game.icon || "🎮";
    inspectorCover.append(icon);
    inspectorTitle.textContent = game.title;
    inspectorDescription.textContent = game.description || "No description is available for this game.";
    inspectorCategory.textContent = `${game.category || "GAME"}${game.weeklyPlays ? ` / ${game.weeklyPlays} PLAYS THIS WEEK` : game.maps ? " / CITY COLLECTION" : " / CATALOG ENTRY"}`.toUpperCase();
    const note = gameNotes[playerNotePath(game)];
    inspectorNote.hidden = !note;
    inspectorNote.textContent = note ? `Admins added note: ${note}` : "";
    inspectorPlayLabel.textContent = game.maps ? "Choose a city" : "Play game";
    inspectorPlay.setAttribute("aria-label", `${game.maps ? "Choose a city for" : "Play"} ${game.title}`);
}

function openGameDetails(game, trigger) {
    detailGame = game;
    detailReturnFocus = trigger;
    renderGameDetails(game);
    gameDetailsDialog.showModal();
    loadGameNotes().then(() => {
        if (detailGame === game) renderGameDetails(game);
    });
}

function hideSearchSuggestions() {
    searchSuggestions.hidden = true;
    gameSearch.setAttribute("aria-expanded", "false");
    gameSearch.removeAttribute("aria-activedescendant");
    activeSuggestionIndex = -1;
}

function renderSearchSuggestions() {
    const query = gameSearch.value.trim().toLocaleLowerCase();
    activeSuggestionIndex = -1;
    searchSuggestions.replaceChildren();
    if (!query) {
        hideSearchSuggestions();
        return;
    }

    const matchingGames = games.filter(game => {
        const categoryMatches = activeCategory === "All" || game.category === activeCategory;
        return categoryMatches && game.title.toLocaleLowerCase().includes(query);
    });
    const seenTitles = new Set();
    const matches = matchingGames.filter(game => {
        const title = game.title.toLocaleLowerCase();
        if (seenTitles.has(title)) return false;
        seenTitles.add(title);
        return true;
    });
    const startsWith = matches.filter(game => game.title.toLocaleLowerCase().startsWith(query));
    const contains = matches.filter(game => !game.title.toLocaleLowerCase().startsWith(query));
    const groups = [
        { label: `Starts with “${gameSearch.value.trim()}”`, games: startsWith },
        { label: `Also contains “${gameSearch.value.trim()}”`, games: contains },
    ];
    let optionIndex = 0;
    groups.forEach(group => {
        if (!group.games.length || optionIndex >= 10) return;
        const section = document.createElement("div");
        section.className = "search-suggestion-group";
        section.setAttribute("role", "group");
        section.setAttribute("aria-label", group.label);
        const heading = document.createElement("span");
        heading.className = "search-suggestion-heading";
        heading.textContent = group.label;
        section.append(heading);
        group.games.slice(0, 10 - optionIndex).forEach(game => {
            const option = document.createElement("button");
            option.className = "search-suggestion";
            option.type = "button";
            option.id = `searchSuggestion${optionIndex}`;
            option.dataset.title = game.title;
            option.setAttribute("role", "option");
            option.setAttribute("aria-selected", "false");
            option.tabIndex = -1;
            option.textContent = game.title;
            section.append(option);
            optionIndex += 1;
        });
        searchSuggestions.append(section);
    });
    searchSuggestions.hidden = optionIndex === 0;
    gameSearch.setAttribute("aria-expanded", String(optionIndex > 0));
    gameSearch.removeAttribute("aria-activedescendant");
}

function selectSearchSuggestion(title) {
    gameSearch.value = title;
    hideSearchSuggestions();
    renderGames();
    gameSearch.focus();
}

function updateActiveSearchSuggestion(direction) {
    const options = [...searchSuggestions.querySelectorAll('[role="option"]')];
    if (!options.length) return;
    activeSuggestionIndex = (activeSuggestionIndex + direction + options.length) % options.length;
    options.forEach((option, index) => {
        const selected = index === activeSuggestionIndex;
        option.setAttribute("aria-selected", String(selected));
        if (selected) {
            gameSearch.setAttribute("aria-activedescendant", option.id);
            option.scrollIntoView({ block: "nearest" });
        }
    });
}

function playerNotePath(game) {
    if (game.notePath) return game.notePath;
    if (game.maps || game.path?.startsWith("games/Subway Surfers/")) return "games/Subway Surfers";
    return game.path || "";
}

function renderPlayerNote(game) {
    const note = gameNotes[playerNotePath(game)];
    playerNote.textContent = note ? `Admins added note: ${note}` : DEFAULT_PLAYER_NOTE;
}

function loadGameNotes() {
    if (!gameNotesRequest) {
        gameNotesRequest = fetch("/api/game-notes", { cache: "no-store" })
            .then(response => {
                if (!response.ok) throw new Error(`Game notes request failed (${response.status}).`);
                return response.json();
            })
            .then(data => {
                gameNotes = data.notes && typeof data.notes === "object" ? data.notes : {};
                return gameNotes;
            })
            .catch(error => {
                gameNotesRequest = null;
                console.warn("Could not load game notes:", error);
                return gameNotes;
            });
    }
    return gameNotesRequest;
}

async function applyCatalogOrder() {
    try {
        const response = await fetch("/api/catalog-order", { cache: "no-store" });
        if (!response.ok) throw new Error(`Catalog order request failed (${response.status}).`);
        const data = await response.json();
        if (!Array.isArray(data.order) || !data.order.length) return;
        const positions = new Map(data.order.map((path, index) => [path, index]));
        games.sort((left, right) => {
            const leftPath = left.path || (left.maps ? "games/Subway Surfers" : "");
            const rightPath = right.path || (right.maps ? "games/Subway Surfers" : "");
            const leftPosition = positions.has(leftPath) ? positions.get(leftPath) : Number.MAX_SAFE_INTEGER;
            const rightPosition = positions.has(rightPath) ? positions.get(rightPath) : Number.MAX_SAFE_INTEGER;
            return leftPosition - rightPosition;
        });
        renderGames();
    } catch (error) {
        console.warn("Could not load custom catalog order:", error);
    }
}

function renderTrendingGames(trending) {
    const trendingGames = trending.map(item => {
        const game = games.find(candidate => candidate.path === item.path)
            || (item.path === "games/Subway Surfers" ? games.find(candidate => candidate.maps) : null);
        return game ? { ...game, weeklyPlays: item.plays } : null;
    }).filter(Boolean).slice(0, 5);
    trendingGrid.replaceChildren(
        ...trendingGames.map((game, index) => createGameCard(game, index, false, true))
    );
    if (!trendingGames.length) {
        trendingEmpty.textContent = "Trending games will appear here as people play from the catalog.";
    }
    trendingEmpty.hidden = trendingGames.length > 0;
}

async function loadTrendingGames() {
    try {
        const response = await fetch("/api/trending-games", { cache: "no-store" });
        if (!response.ok) throw new Error(`Trending games request failed (${response.status}).`);
        const data = await response.json();
        renderTrendingGames(Array.isArray(data.games) ? data.games : []);
    } catch (error) {
        trendingEmpty.textContent = "Trending games could not be loaded right now.";
        console.warn("Could not load trending games:", error);
    }
}

function trackGameLaunch(game) {
    const clientId = window.sitePresenceClientId;
    if (!clientId || !game.path) return;
    const gamePath = game.path.startsWith("games/Subway Surfers/")
        ? "games/Subway Surfers"
        : game.path;
    fetch("/api/game-view", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId, gamePath }),
    }).catch(error => console.warn("Could not record game play:", error));
}

function loadRecents() {
    try {
        const stored = JSON.parse(localStorage.getItem(RECENTS_KEY) || "[]");
        if (!Array.isArray(stored)) return [];
        return stored.filter(item => item && typeof item.path === "string" && typeof item.title === "string").slice(0, 8);
    } catch {
        return [];
    }
}

function saveRecent(game) {
    if (!game.path) return;
    const recent = {
        title: game.title,
        path: game.path,
        icon: game.icon || "🎮",
        category: game.category || "Arcade",
        art: game.art || "sci-fi",
        description: game.description || "Jump back into this game."
    };
    const updated = [recent, ...loadRecents().filter(item => item.path !== game.path)].slice(0, 8);
    try {
        localStorage.setItem(RECENTS_KEY, JSON.stringify(updated));
    } catch {
        // The game still opens when browser storage is unavailable.
    }
    renderRecents();
}

function renderRecents() {
    const mapFiles = new Set(subwayMaps.map(([, file]) => `games/Subway Surfers/${file}`));
    const recentGames = loadRecents().map(recent => {
        const catalogGame = games.find(game => game.path === recent.path);
        if (catalogGame) return catalogGame;
        if (mapFiles.has(recent.path)) {
            return { ...recent, category: "Arcade", art: "subway", icon: "🚇" };
        }
        return null;
    }).filter(Boolean);
    recentGrid.replaceChildren(...recentGames.map((game, index) => createGameCard(game, index, true)));
    recentSection.hidden = recentGames.length === 0;
}

function openMapPicker(trigger) {
    lastFocusedElement = trigger;
    const mapGrid = document.querySelector("#mapGrid");
    mapGrid.replaceChildren(...subwayMaps.map(([city, file], index) => {
        const button = document.createElement("button");
        button.className = "map-button";
        button.type = "button";
        button.innerHTML = `<span><strong>${city}</strong><small>MAP ${String(index + 1).padStart(2, "0")}</small></span><span aria-hidden="true">↗</span>`;
        button.addEventListener("click", () => {
            closeMapPicker();
            openGame({ title: editableGameNames[file] || `Subway Surfers: ${city}`, path: `games/Subway Surfers/${file}` });
        });
        return button;
    }));
    mapDialog.hidden = false;
    document.body.classList.add("is-playing");
    mapGrid.querySelector("button")?.focus();
}

function closeMapPicker() {
    mapDialog.hidden = true;
    if (!gameViewer.hidden) return;
    document.body.classList.remove("is-playing");
    lastFocusedElement?.focus();
}

function openGame(game, focusTarget = document.activeElement) {
    if (game.externalUrl) {
        window.location.assign(game.externalUrl);
        return;
    }

    openGameData = game;
    renderPlayerNote(game);
    loadGameNotes().then(() => {
        if (openGameData === game) renderPlayerNote(game);
    });
    trackGameLaunch(game);
    saveRecent(game);
    lastFocusedElement = focusTarget;
    document.querySelector("#playerTitle").textContent = game.title;
    gameFrame.title = `${game.title} game`;
    gameFrame.src = new URL(game.path, document.baseURI).href;
    gameViewer.hidden = false;
    document.body.classList.add("is-playing");
    document.querySelector("#closeGame").focus();
}

function playRandomGame() {
    const candidates = games.filter(game => game !== lastRandomGame);
    const selectedGame = candidates[Math.floor(Math.random() * candidates.length)];
    lastRandomGame = selectedGame;
    if (!selectedGame.maps) {
        openGame(selectedGame);
        return;
    }

    const [city, file] = subwayMaps[Math.floor(Math.random() * subwayMaps.length)];
    openGame({
        title: editableGameNames[file] || `Subway Surfers: ${city}`,
        path: `games/Subway Surfers/${file}`,
        icon: "🚇",
        category: "Arcade",
        art: "subway",
        description: "Jump back into this game."
    });
}

function closeGame() {
    gameFrame.src = "about:blank";
    gameViewer.hidden = true;
    openGameData = null;
    document.body.classList.remove("is-playing");
    if (document.fullscreenElement) document.exitFullscreen();
    lastFocusedElement?.focus();
}

document.querySelector("#categoryList").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    categoryList.querySelectorAll("[data-category]").forEach(categoryButton => {
        const selected = categoryButton === button;
        categoryButton.classList.toggle("active", selected);
        categoryButton.setAttribute("aria-pressed", String(selected));
    });
    renderGames();
    renderSearchSuggestions();
});

renderCategoryFilters();
applyCatalogView(getCatalogView());
viewSwitcher.addEventListener("click", event => {
    const button = event.target.closest("[data-view]");
    if (button) applyCatalogView(button.dataset.view, true);
});

document.querySelector("#closeGameDetails").addEventListener("click", () => gameDetailsDialog.close());
gameDetailsDialog.addEventListener("click", event => {
    if (event.target === gameDetailsDialog) gameDetailsDialog.close();
});
inspectorPlay.addEventListener("click", () => {
    if (!detailGame) return;
    const game = detailGame;
    const returnFocus = detailReturnFocus;
    gameDetailsDialog.close();
    if (game.maps) openMapPicker(returnFocus);
    else openGame(game, returnFocus);
});

featuredPlay.addEventListener("click", () => openGame(featuredPicks[featuredIndex].game));
randomGameButton.addEventListener("click", playRandomGame);
window.setInterval(updateFeaturedClock, 1000);
document.querySelector("#openFeedback").addEventListener("click", () => feedbackDialog.showModal());
document.querySelector("#closeFeedback").addEventListener("click", () => feedbackDialog.close());
feedbackDialog.addEventListener("click", event => {
    if (event.target === feedbackDialog) feedbackDialog.close();
});
gameSearch.addEventListener("input", () => {
    renderGames();
    renderSearchSuggestions();
});
searchSuggestions.addEventListener("click", event => {
    const option = event.target.closest('[role="option"]');
    if (option) selectSearchSuggestion(option.dataset.title);
});
gameSearch.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" && !searchSuggestions.hidden) {
        event.preventDefault();
        updateActiveSearchSuggestion(1);
    } else if (event.key === "ArrowUp" && !searchSuggestions.hidden) {
        event.preventDefault();
        updateActiveSearchSuggestion(-1);
    } else if (event.key === "Enter" && activeSuggestionIndex >= 0) {
        const option = searchSuggestions.querySelectorAll('[role="option"]')[activeSuggestionIndex];
        if (option) {
            event.preventDefault();
            selectSearchSuggestion(option.dataset.title);
        }
    } else if (event.key === "Escape") {
        hideSearchSuggestions();
    }
});
document.addEventListener("click", event => {
    if (!event.target.closest(".search-control")) hideSearchSuggestions();
});
document.querySelector("#backToLibrary").addEventListener("click", closeGame);
document.querySelector("#closeGame").addEventListener("click", closeGame);
document.querySelectorAll("[data-close-maps]").forEach(button => button.addEventListener("click", closeMapPicker));
document.querySelector("#fullscreenButton").addEventListener("click", async event => {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else {
            await playerStage.requestFullscreen();
        }
        event.currentTarget.setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen");
    } catch (error) {
        console.error("Could not change fullscreen mode:", error);
    }
});

document.addEventListener("fullscreenchange", () => {
    const button = document.querySelector("#fullscreenButton");
    const isFullscreen = document.fullscreenElement === playerStage;
    button.setAttribute("aria-label", isFullscreen ? "Exit fullscreen" : "Enter fullscreen");
    button.querySelector("span").textContent = isFullscreen ? "Exit fullscreen" : "Fullscreen";
});

document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k"
        && gameViewer.hidden && mapDialog.hidden && !gameDetailsDialog.open) {
        event.preventDefault();
        gameSearch.focus();
        gameSearch.select();
    }
    if (event.key === "/" && gameViewer.hidden && mapDialog.hidden && !gameDetailsDialog.open && document.activeElement !== gameSearch) {
        event.preventDefault();
        gameSearch.focus();
    }
    if (event.key === "Escape" && !mapDialog.hidden) closeMapPicker();
    else if (event.key === "Escape" && !gameViewer.hidden && !document.fullscreenElement) closeGame();
});

document.querySelector("#gameCount").textContent = String(games.length);
document.querySelector("#resultsCount").textContent = String(games.length);
renderGames();
renderRecents();
loadGameNotes();
loadTrendingGames();
applyCatalogOrder();
if (document.documentElement.classList.contains("catalog-intro")) {
    window.setTimeout(() => document.documentElement.classList.remove("catalog-intro"), 3300);
}

async function applyEditableGameNames() {
    try {
        const response = await fetch("/assets/game-names.json", { cache: "no-cache" });
        if (!response.ok) return;
        editableGameNames = await response.json();
        games.forEach(game => {
            if (!game.path) return;
            const filename = game.path.slice(game.path.lastIndexOf("/") + 1);
            if (typeof editableGameNames[filename] === "string" && editableGameNames[filename].trim()) {
                game.title = editableGameNames[filename].trim();
            }
        });
        renderGames();
        renderSearchSuggestions();
        renderRecents();
        loadTrendingGames();
    } catch (error) {
        console.warn("Could not load editable game display names:", error);
    }
}

applyEditableGameNames();
