// =========================
// SCROLL TO TOPICS
// =========================

function scrollToTopics() {
    document
    .getElementById("topics")
    .scrollIntoView({
        behavior: "smooth"
    });
}

// =========================
// TOPIC LESSONS
// =========================

const lessons = {

newton: {
title: "Newton's Laws of Motion",
text: `
1st Law (Inertia):
Koi object rest me hai to rest me rahega aur motion me hai to motion me rahega jab tak external force apply na ho.

2nd Law:
Force = Mass × Acceleration

3rd Law:
Har action ka equal aur opposite reaction hota hai.

Examples:
• Football kick
• Rocket launch
• Car braking
`
},

velocity: {
title: "Velocity",
text: `
Velocity = Speed + Direction

Formula:
Velocity = Distance / Time

SI Unit:
m/s

Example:
Agar car 100 meter 10 seconds me cover kare:

Velocity = 100 ÷ 10
Velocity = 10 m/s
`
},

gravity: {
title: "Gravity",
text: `
Gravity ek attractive force hai.

Earth par:
g = 9.8 m/s²

Isi wajah se:
• Objects niche girte hain
• Hum Earth par tik paate hain
• Planets orbit me rehte hain
`
},

friction: {
title: "Friction",
text: `
Friction motion ko oppose karta hai.

Examples:
• Bike brake
• Walking
• Tyre grip

Friction na ho to chalna mushkil ho jayega.
`
},

projectile: {
title: "Projectile Motion",
text: `
Jab koi object angle par throw kiya jata hai.

Examples:
• Cricket ball
• Football shot
• Cannon ball

Path ko trajectory kehte hain.
`
},

force: {
title: "Force",
text: `
Force = Push or Pull

SI Unit:
Newton (N)

Formula:
F = m × a

Examples:
• Door push karna
• Ball kick karna
• Cart pull karna
`
}

};

function openLesson(topic){

document.getElementById(
"lessonTitle"
).innerText =
lessons[topic].title;

document.getElementById(
"lessonText"
).innerText =
lessons[topic].text;

document
.getElementById("lessonSection")
.scrollIntoView({
behavior:"smooth"
});

}

// =========================
// MOTION SIMULATOR
// =========================

const slider =
document.getElementById(
"speedSlider"
);

const speedValue =
document.getElementById(
"speedValue"
);

if(slider){

slider.oninput = ()=>{

speedValue.innerText =
slider.value;

};

}

function startMotion(){

const car =
document.getElementById(
"car"
);

let speed =
Number(slider.value);

let position = 10;

car.style.left = "10px";

let move =
setInterval(()=>{

position += speed;

car.style.left =
position + "px";

if(position >= 850){

clearInterval(move);

}

},20);

}

// =========================
// GRAVITY SIMULATOR
// =========================

function dropBall(){

const ball =
document.getElementById(
"ball"
);

let position = 0;

ball.style.top = "0px";

let gravity =
setInterval(()=>{

position += 5;

ball.style.top =
position + "px";

if(position >= 290){

clearInterval(gravity);

}

},15);

}

// =========================
// QUIZ QUESTIONS
// =========================

const quiz = [
{q:"What is the SI unit of Force?",a:["Newton","Joule","Watt","Pascal"],correct:0},
{q:"Who formulated the laws of motion?",a:["Einstein","Newton","Tesla","Faraday"],correct:1},
{q:"Acceleration due to gravity on Earth is?",a:["9.8 m/s²","5 m/s²","15 m/s²","20 m/s²"],correct:0},
{q:"Speed with direction is called?",a:["Mass","Velocity","Distance","Energy"],correct:1},
{q:"Which force opposes motion?",a:["Gravity","Magnetic","Friction","Nuclear"],correct:2},

{q:"Formula of Force is?",a:["F=m+a","F=m×a","F=m/a","F=a/m"],correct:1},
{q:"SI unit of velocity?",a:["m/s","kg","N","J"],correct:0},
{q:"Which law states F = ma?",a:["First Law","Second Law","Third Law","Gravity Law"],correct:1},
{q:"An object at rest remains at rest due to?",a:["Inertia","Power","Pressure","Energy"],correct:0},
{q:"What pulls objects toward Earth?",a:["Friction","Magnetism","Gravity","Heat"],correct:2},

{q:"Unit of mass?",a:["Newton","Kilogram","Joule","Meter"],correct:1},
{q:"What is momentum?",a:["m/v","m×v","v/m","m+a"],correct:1},
{q:"SI unit of energy?",a:["Newton","Joule","Watt","Pascal"],correct:1},
{q:"Energy of motion is called?",a:["Potential","Thermal","Kinetic","Nuclear"],correct:2},
{q:"Unit of power?",a:["Joule","Newton","Watt","Volt"],correct:2},

{q:"Rate of doing work?",a:["Power","Force","Mass","Velocity"],correct:0},
{q:"Work formula?",a:["F×d","m×a","v×t","m×g"],correct:0},
{q:"Unit of work?",a:["Newton","Joule","Pascal","Ampere"],correct:1},
{q:"Which quantity is scalar?",a:["Velocity","Force","Acceleration","Mass"],correct:3},
{q:"Which quantity is vector?",a:["Mass","Temperature","Force","Time"],correct:2},

{q:"First law is also called?",a:["Law of Gravity","Law of Inertia","Law of Energy","Law of Power"],correct:1},
{q:"Third law states?",a:["F=ma","Energy conserved","Action-Reaction","Gravity"],correct:2},
{q:"Weight formula?",a:["m/g","m×g","g/m","m+a"],correct:1},
{q:"Weight is measured in?",a:["Kg","Newton","Joule","Meter"],correct:1},
{q:"Mass is measured in?",a:["Kg","N","J","W"],correct:0},

{q:"Unit of acceleration?",a:["m/s","m/s²","kg","N"],correct:1},
{q:"Velocity = ?",a:["Distance × Time","Distance / Time","Mass × Time","Force / Time"],correct:1},
{q:"Distance is a?",a:["Vector","Scalar","Force","Acceleration"],correct:1},
{q:"Displacement is a?",a:["Scalar","Vector","Mass","Energy"],correct:1},
{q:"SI unit of displacement?",a:["Meter","Newton","Joule","Watt"],correct:0},

{q:"What is inertia related to?",a:["Mass","Velocity","Time","Power"],correct:0},
{q:"More mass means?",a:["Less inertia","More inertia","No inertia","Zero inertia"],correct:1},
{q:"Force can change?",a:["Shape","Motion","Direction","All of these"],correct:3},
{q:"Free fall occurs due to?",a:["Friction","Gravity","Magnetism","Pressure"],correct:1},
{q:"Moon has gravity?",a:["No","Yes","Only at night","Sometimes"],correct:1},

{q:"What is kinetic energy formula?",a:["½mv²","mgh","Fd","ma"],correct:0},
{q:"Potential energy formula?",a:["Fd","mgh","mv","ma"],correct:1},
{q:"SI unit of momentum?",a:["kg·m/s","J","N","W"],correct:0},
{q:"Which force keeps planets in orbit?",a:["Friction","Gravity","Magnetism","Electric"],correct:1},
{q:"What is the value of g approximately?",a:["9.8","98","0.98","980"],correct:0},

{q:"Which scientist discovered gravity?",a:["Tesla","Newton","Faraday","Bohr"],correct:1},
{q:"Energy cannot be?",a:["Created or destroyed","Measured","Transferred","Stored"],correct:0},
{q:"SI unit of pressure?",a:["Pascal","Joule","Newton","Watt"],correct:0},
{q:"Pressure = ?",a:["Force/Area","Area/Force","Mass×Area","Weight×Area"],correct:0},
{q:"A stationary object has kinetic energy?",a:["Yes","No","Always","Sometimes"],correct:1},

{q:"What is friction useful for?",a:["Walking","Braking","Grip","All of these"],correct:3},
{q:"Which force acts downward on objects?",a:["Normal","Tension","Gravity","Friction"],correct:2},
{q:"If net force is zero, object moves with?",a:["Constant velocity","Infinite speed","Acceleration","No mass"],correct:0},
{q:"Momentum depends on?",a:["Mass only","Velocity only","Mass and Velocity","Time"],correct:2},
{q:"Which law explains rocket launch?",a:["First Law","Second Law","Third Law","Gravity Law"],correct:2}
];

// =========================
// QUIZ SYSTEM
// =========================

let current = 0;
let score = 0;

const question =
document.getElementById(
"question"
);

const answers =
document.getElementById(
"answers"
);

const nextBtn =
document.getElementById(
"nextBtn"
);

const progressBar =
document.getElementById(
"progressBar"
);

const progressText =
document.getElementById(
"progressText"
);

function loadQuestion(){

if(!question) return;

const q = quiz[current];

question.innerText =
`${current + 1}. ${q.q}`;

answers.innerHTML = "";

q.a.forEach((option,index)=>{

const btn =
document.createElement(
"button"
);

btn.innerText =
option;

btn.onclick = ()=>{

if(index === q.correct){

score++;

btn.style.background =
"green";

}
else{

btn.style.background =
"crimson";

}

document
.querySelectorAll(
"#answers button"
)
.forEach(b=>{

b.disabled = true;

});

};

answers.appendChild(btn);

});

updateProgress();

}

if(nextBtn){

nextBtn.onclick = ()=>{

current++;

if(current < quiz.length){

loadQuestion();

}
else{

showResult();

}

};

}

// =========================
// PROGRESS
// =========================

function updateProgress(){

let percent =
((current + 1)
/ quiz.length)
* 100;

progressBar.style.width =
percent + "%";

progressText.innerText =
`Question ${current+1} / ${quiz.length}`;

}

// =========================
// RESULT
// =========================

function showResult(){

document
.getElementById("quiz")
.style.display =
"none";

document
.getElementById(
"resultSection"
)
.classList.remove(
"hidden"
);

document
.getElementById(
"finalScore"
)
.innerText =
`Score: ${score}/${quiz.length}`;

let percent =
(score / quiz.length)
* 100;

let rank = "";

if(percent >= 90){

rank =
"🏆 Physics Master";

}
else if(percent >= 75){

rank =
"🧠 Physics Genius";

}
else if(percent >= 50){

rank =
"📚 Intermediate";

}
else{

rank =
"🌱 Beginner";

}

document
.getElementById(
"rankTitle"
)
.innerText =
rank;

localStorage.setItem(
"physicsScore",
score
);

localStorage.setItem(
"physicsRank",
rank
);

}

// =========================
// CERTIFICATE
// =========================

function downloadCertificate(){

const scoreSaved =
localStorage.getItem(
"physicsScore"
) || "0";

const rankSaved =
localStorage.getItem(
"physicsRank"
) || "Beginner";

const content = `
================================

PHYSICSVERSE CERTIFICATE

================================

Congratulations!

Score : ${scoreSaved}/50

Rank : ${rankSaved}

You completed
Physics IQ Challenge

================================
`;

const blob =
new Blob(
[content],
{type:"text/plain"}
);

const link =
document.createElement(
"a"
);

link.href =
URL.createObjectURL(
blob
);

link.download =
"Physics_Certificate.txt";

link.click();

}

// =========================
// START
// =========================

loadQuestion();