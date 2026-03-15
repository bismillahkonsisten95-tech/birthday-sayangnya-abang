let pages=document.querySelectorAll(".page")
let current=0

const login=document.getElementById("login")
const candle=document.getElementById("candle")
const gift=document.getElementById("gift")
const main=document.getElementById("main")

const day=document.getElementById("day")
const month=document.getElementById("month")
const year=document.getElementById("year")

const flame=document.getElementById("flame")
const typing=document.getElementById("typing")
const mainVideo=document.getElementById("mainVideo")

const musicCandle=document.getElementById("musicCandle")
const musicGift=document.getElementById("musicGift")
const musicBirthday=document.getElementById("musicBirthday")
const musicMemories=document.getElementById("musicMemories")
const musicMessage=document.getElementById("musicMessage")

function stopAllMusic(){

musicCandle.pause()
musicGift.pause()
musicBirthday.pause()
musicMemories.pause()
musicMessage.pause()

}

/* LOGIN */

function checkDate(){

if(day.value==17 && month.value==3 && year.value==2005){

login.style.display="none"
candle.style.display="flex"

stopAllMusic()
musicCandle.play()

startMic()

}else{

alert("Tanggal salah")

}

}

/* MIC */

function startMic(){

navigator.mediaDevices.getUserMedia({audio:true})

.then(stream=>{

const audioContext=new AudioContext()

const mic=audioContext.createMediaStreamSource(stream)

const analyser=audioContext.createAnalyser()

mic.connect(analyser)

const data=new Uint8Array(analyser.frequencyBinCount)

function detect(){

analyser.getByteFrequencyData(data)

let volume=data.reduce((a,b)=>a+b)/data.length

if(volume>60){

blow()

}

requestAnimationFrame(detect)

}

detect()

})

}

/* BLOW */

function blow(){

flame.style.display="none"

setTimeout(()=>{

candle.style.display="none"
gift.style.display="flex"

stopAllMusic()
musicGift.play()

},1500)

}

/* GIFT */

function openGift(){

document.querySelector(".gift").classList.add("open")

setTimeout(()=>{

gift.style.display="none"
main.style.display="block"

stopAllMusic()
musicBirthday.play()

startTyping()

},2000)

}

/* PAGE */

function nextPage(){

pages[current].classList.remove("active")

current++

pages[current].classList.add("active")

if(current==1){

stopAllMusic()
musicMemories.play()

startMemories()

}

if(current==2){

stopAllMusic()
musicMessage.play()

}

}

/* MEMORIES */

let memoryImages=[
"images/foto1.jpg",
"images/foto2.jpg",
"images/foto3.jpg"
]

let memoryIndex=0

function startMemories(){

setInterval(()=>{

memoryIndex++

if(memoryIndex>=memoryImages.length){

memoryIndex=0

}

document.getElementById("memoryPhoto").src=memoryImages[memoryIndex]

},500)

}

/* VIDEO */

function showVideo(){

stopAllMusic()

pages[current].classList.remove("active")

current++

pages[current].classList.add("active")

mainVideo.src="video/surprise.mp4"
mainVideo.play()

}

/* RANDOM VIDEO */

const randomVideos=[
"video/random.mp4"
]

mainVideo.addEventListener("ended",function(){

let random=randomVideos[Math.floor(Math.random()*randomVideos.length)]

mainVideo.src=random

mainVideo.play()

})

/* TYPING */

let text="Semoga hari ini menjadi hari yang sangat spesial untukmu."

let i=0

function startTyping(){

function type(){

if(i<text.length){

typing.innerHTML+=text.charAt(i)

i++

setTimeout(type,40)

}

}

type()

}