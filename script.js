

const canvas = document.getElementById("cnvs")
const ctx = canvas.getContext("2d")

const img = new Image()
img.src = "enemy.webp"

const weapon = new Image()
weapon.src = "tesy.webp"

const win = new Audio("shoot.mp3")
const win2 = new Audio("win.mp3")

var x = Math.floor(Math.random()*(0,20)*10)
var y = Math.floor(Math.random()*(0,20)*10)
var wx = 100
var score = 0
var ex = 5
var maxScore = 10

function draw(){
    ctx.clearRect(0,0,400,400)
    ctx.drawImage(img,1,1,300,300,x,y,150,150)
    
    document.getElementById("score").innerHTML = score
    
    window.onmousemove = function(e){
        wx = e.pageX - window.innerWidth/100*35 - 90
        
        if(wx <= 459 - window.innerWidth/100*35 - 90){
        wx = 0}
        else if(wx >= 859 - window.innerWidth/100*35 - 90){
        wx = 250}
    
    window.onclick = function(e){
        if(e.pageX > (window.innerWidth)/100*35 + x && e.pageX < (window.innerWidth)/100*35 + x + 150 && e.pageY > (window.innerHeight)/100*2 + y && e.pageY < (window.innerHeight)/100*2 + y + 150){
            ctx.clearRect(100 + ((window.innerWidth)/100)*35,100 + ((window.innerHeight)/100)*2,150,150)
            win.play()
            score += 1
            
            if(score == maxScore){
                alert("you win")
                win2.play()
                score = 0
                maxScore += 10
            }
            
            x = Math.floor(Math.random()*(0,20)*10)
            y = Math.floor(Math.random()*(0,20)*10)
            ctx.clearRect(0,0,400,400)
            draw()
    }}

}
    ctx.drawImage(weapon,ex,65,120,100,wx,320,160,100)

}
