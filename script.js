const firebaseConfig={apiKey:"YOUR_API_KEY",authDomain:"YOUR_PROJECT.firebaseapp.com",
databaseURL:"YOUR_DATABASE_URL",projectId:"YOUR_PROJECT_ID"};firebase.initializeApp(firebaseConfig);
const db=firebase.database();let playerName="",clickCount=0;const totalClicks=88;let startTime;
const stages=["images/seed.png","images/sprout.png","images/rose.png"];
document.getElementById("startBtn").addEventListener("click",()=>{playerName=document.getElementById("playerName").value.trim();
if(!playerName)return alert("Please enter your name");document.getElementById("input-section").classList.add("hidden");
document.getElementById("game-section").classList.remove("hidden");clickCount=0;startTime=Date.now();updateFlower();
document.getElementById("clickDisplay").textContent=`${clickCount} / ${totalClicks} taps`;});
document.getElementById("waterBtn").addEventListener("click",()=>{clickCount++;createWaterDrop();updateFlower();
document.getElementById("clickDisplay").textContent=`${clickCount} / ${totalClicks} taps`;if(clickCount>=totalClicks)endGame();});
function updateFlower(){const p=clickCount/totalClicks;const f=document.getElementById("flower");
if(p<.33)f.src=stages[0];else if(p<.66)f.src=stages[1];else f.src=stages[2];f.style.transform=`scale(${0.7+p})`;}
function createWaterDrop(){const d=document.createElement("div");d.classList.add("water-drop");
document.getElementById("flowerContainer").appendChild(d);setTimeout(()=>d.remove(),800);}
function endGame(){document.getElementById("game-section").classList.add("hidden");
document.getElementById("result-section").classList.remove("hidden");
const t=(Date.now()-startTime)/1000;db.ref("players/"+playerName).set(t);loadLeaderboard();}
function loadLeaderboard(){db.ref("players").orderByValue().limitToFirst(5).on("value",s=>{
const list=document.getElementById("leaderboard");list.innerHTML="";s.forEach(i=>{
const li=document.createElement("li");li.textContent=`${i.key} - ${i.val().toFixed(2)}s`;list.appendChild(li);});});}