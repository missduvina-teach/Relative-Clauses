const clausesDb = {
    people: [
        {sent: "The teacher ____ lives in Madrid is very nice.", ans: "who", icon: "👩‍🏫"},
        {sent: "The man ____ sold me the car is a genius.", ans: "who", icon: "👨‍💼"},
        {sent: "I know a girl ____ speaks five languages.", ans: "who", icon: "👩‍💻"},
        {sent: "The students ____ study hard pass the exam.", ans: "who", icon: "📚"},
        {sent: "The doctor ____ treated me was very kind.", ans: "who", icon: "🩺"},
        {sent: "An architect is someone ____ designs buildings.", ans: "who", icon: "🏛️"},
        {sent: "The woman ____ won the lottery is happy.", ans: "who", icon: "💰"},
        {sent: "The boy ____ broke the window ran away.", ans: "who", icon: "🏃‍♂️"},
        {sent: "People ____ exercise daily feel better.", ans: "who", icon: "💪"},
        {sent: "The scientist ____ discovered the cure is famous.", ans: "who", icon: "🔬"},
        {sent: "The chef ____ cooked this meal is a professional.", ans: "who", icon: "👨‍🍳"},
        {sent: "The nurse ____ helped my grandma was very patient.", ans: "who", icon: "🏥"},
        {sent: "I have a friend ____ plays the guitar in a band.", ans: "who", icon: "🎸"},
        {sent: "The actor ____ starred in that movie is very tall.", ans: "who", icon: "🎬"},
        {sent: "A lawyer is a person ____ gives legal advice.", ans: "who", icon: "⚖️"},
        {sent: "The passengers ____ missed the flight were angry.", ans: "who", icon: "✈️"},
        {sent: "The programmer ____ created this game is smart.", ans: "who", icon: "💻"}
    ],
    things: [
        {sent: "The book ____ I am reading is fascinating.", ans: "which", icon: "📖"},
        {sent: "The car ____ is parked outside is mine.", ans: "which", icon: "🚗"},
        {sent: "I bought a laptop ____ is very fast.", ans: "which", icon: "💻"},
        {sent: "The movie ____ we watched was boring.", ans: "that", icon: "🎥"},
        {sent: "This is the cake ____ I made for you.", ans: "that", icon: "🎂"},
        {sent: "The phone ____ I want is too expensive.", ans: "that", icon: "📱"},
        {sent: "The shoes ____ you bought are beautiful.", icon: "👠", ans: "which"},
        {sent: "The keys ____ were on the table are gone.", icon: "🔑", ans: "which"},
        {sent: "I found a wallet ____ was empty.", icon: "👛", ans: "that"},
        {sent: "The bus ____ goes to the center is late.", icon: "🚌", ans: "which"},
        {sent: "This is the ring ____ he gave to her.", icon: "💍", ans: "that"},
        {sent: "The table ____ we bought is made of wood.", icon: "🪑", ans: "which"},
        {sent: "I like the music ____ you are playing.", icon: "🎵", ans: "that"},
        {sent: "The dog ____ lives next door barks a lot.", icon: "🐕", ans: "which"},
        {sent: "The letter ____ arrived today is for you.", icon: "✉️", ans: "that"},
        {sent: "The plane ____ leaves at 6 is already here.", icon: "🛫", ans: "which"},
        {sent: "The coffee ____ I am drinking is very hot.", icon: "☕", ans: "that"}
    ],
    places: [
        {sent: "The city ____ I live is very beautiful.", ans: "where", icon: "🏙️"},
        {sent: "That's the restaurant ____ we had dinner.", ans: "where", icon: "🍴"},
        {sent: "This is the school ____ I studied.", ans: "where", icon: "🏫"},
        {sent: "The park ____ we play football is huge.", ans: "where", icon: "🌳"},
        {sent: "I visited the house ____ my mom was born.", ans: "where", icon: "🏠"},
        {sent: "The museum ____ we went is near here.", ans: "where", icon: "🖼️"},
        {sent: "This is the office ____ I work.", ans: "where", icon: "🏢"},
        {sent: "The shop ____ I bought this is closed.", ans: "where", icon: "🛍️"},
        {sent: "Japan is the country ____ sushi comes from.", ans: "where", icon: "🍣"},
        {sent: "The gym ____ I train is very modern.", ans: "where", icon: "🏋️‍♀️"},
        {sent: "The library ____ I study is very quiet.", ans: "where", icon: "📚"},
        {sent: "This is the hospital ____ I was born.", ans: "where", icon: "🏥"},
        {sent: "The street ____ they live is very noisy.", ans: "where", icon: "🛣️"},
        {sent: "The stadium ____ the match is held is full.", ans: "where", icon: "🏟️"},
        {sent: "The hotel ____ we stayed was very cheap.", ans: "where", icon: "🏨"},
        {sent: "The pharmacy ____ I buy my medicine is open.", ans: "where", icon: "💊"}
    ]
};

let pool = [];
let current = {};

const el = {
    area: document.getElementById('game-area'),
    ans: document.getElementById('iAns'),
    icon: document.getElementById('visual-icon'),
    sent: document.getElementById('sentence-box'),
    rem: document.getElementById('rem'),
    msg: document.getElementById('msg')
};

function startGame(lvl, btn) {
    el.area.classList.remove('hidden');
    document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    pool = [...clausesDb[lvl]].sort(() => Math.random() - 0.5);
    loadNext();
}

function loadNext() {
    if (pool.length === 0) {
        el.area.innerHTML = `<h2>MASTER! 🏆</h2><button class="main-btn" onclick="location.reload()">TRY ANOTHER TOPIC</button>`;
        return;
    }
    current = pool[0];
    el.icon.innerText = current.icon;
    el.sent.innerText = current.sent;
    el.rem.innerText = pool.length;
    el.msg.innerText = "";
    el.ans.value = ""; el.ans.className = ""; el.ans.focus();
}

function check() {
    const userVal = el.ans.value.trim().toLowerCase();
    const correctVal = current.ans.toLowerCase();
    const isThingOk = (current.ans === "which" || current.ans === "that") && (userVal === "which" || userVal === "that");

    if (userVal === correctVal || isThingOk) {
        el.msg.innerText = "Correct! ✨"; el.msg.style.color = "#00b894";
        el.ans.className = "ok";
        pool.shift(); setTimeout(loadNext, 1000);
    } else {
        el.msg.innerText = "Incorrect, try again!"; el.msg.style.color = "#d63031";
        el.ans.className = "ko";
    }
}

window.addEventListener('keypress', (e) => { 
    if (e.key === 'Enter' && !el.area.classList.contains('hidden')) check(); 
});