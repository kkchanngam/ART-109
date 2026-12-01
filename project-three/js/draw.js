
let musicnote = [];
let colors = []
let bg = document.querySelector('body'); 

async function setup() {
    musicnote[0] = await loadSound('/sound/freesound_community-do-80236.mp3');
    musicnote[1] = await loadSound('/sound/freesound_community-re-78500.mp3');
    musicnote[2] = await loadSound('/sound/freesound_community-mi-80239.mp3');
    musicnote[3] = await loadSound('/sound/freesound_community-fa-78409.mp3');
    musicnote[4] = await loadSound('/sound/freesound_community-sol-101774.mp3');
    musicnote[5] = await loadSound('/sound/freesound_community-la-80237.mp3');
    musicnote[6] = await loadSound('/sound/freesound_community-si-80238.mp3');
}

function mousePressed() {
  const random = Math.floor(Math.random() * musicnote.length);
  musicnote[random].play();
  
}


bg.addEventListener('click', () => {

    document.getElementById("ki").style.color = color(random(200,255), random(180, 220), random(50, 200));
    document.getElementById("mi").style.color = color(random(200,255), random(180, 220), random(50, 200));    
    document.getElementById("si").style.color = color(random(200,255), random(180, 220), random(50, 200)); 
    document.getElementById("yi").style.color = color(random(200,255), random(180, 220), random(50, 200));
    document.getElementById("ri").style.color = color(random(200,255), random(180, 220), random(50, 200));    
    document.getElementById("ai").style.color = color(random(200,255), random(180, 220), random(50, 200));  
    document.getElementById("wi").style.color = color(random(200,255), random(180, 220), random(50, 200));
    document.getElementById("bi").style.color = color(random(200,255), random(180, 220), random(50, 200));    
    document.getElementById("gi").style.color = color(random(200,255), random(180, 220), random(50, 200)); 
    document.getElementById("ti").style.color = color(random(200,255), random(180, 220), random(50, 200));
    document.getElementById("left-top").style.color = color(random(200,255), random(180, 220), random(50, 200));    
    document.getElementById("mid-top").style.color = color(random(200,255), random(180, 220), random(50, 200)); 
    document.getElementById("right-top").style.color = color(random(200,255), random(180, 220), random(50, 200));    
    document.getElementById("left-bom").style.color = color(random(200,255), random(180, 220), random(50, 200));           
    document.getElementById("mid-bom").style.color = color(random(200,255), random(180, 220), random(50, 200));    
    document.getElementById("right-bom").style.color = color(random(200,255), random(180, 220), random(50, 200));

})

