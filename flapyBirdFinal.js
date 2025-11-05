const cvs=document.getElementById("zone_de_dessin");
cvs.width=300;
cvs.height=400;

const ctx=cvs.getContext("2d");
const arrierePlan=new Image();
arrierePlan.src="arrierePlan.png";
const avantPlan= new Image();
avantPlan.src="avantPlan.png";
const oiseau1=new Image();
oiseau1.src="oiseau1.png";
const oiseau2=new Image();
oiseau2.src="oiseau2.png";
const tuyauBas=new Image();
tuyauBas.src="tuyauBas.png";
const tuyauHaut=new Image();
tuyauHaut.src="tuyauHaut.png";
const sonVole=new Audio();
sonVole.src="sonVole.mp3"
const sonEchec=new Audio();
sonEchec.src="sonChoc.mp3"
const sonScore=new Audio();
sonScore.src="sonScore.mp3";
const sonPlay=new Audio();
sonPlay.src="Les_Meilleurs_Morceaux_de_Piano_Classique___Chopin,_Beethoven,_Debussy...(128k).mp3";

let largeurTuyau=40;
let ecartTuyau=150;
let tabTuyau=[];
tabTuyau[0] = {
    x: cvs.width,
    y: cvs.height - 150
}

let xoiseau=100;
let yoiseau=150;
const gravite=1.5;
let oiseauMonte=0;
const largeuroiseau = 32;
const hauteuroiseau = 24;
let finDuJeu =false;
let score=0;


document.addEventListener("click", monte);
function monte(){
    if(finDuJeu===false){
    oiseauMonte=10;
    yoiseau= yoiseau - 25;
    // sonVole.play();
    sonVole.volume=0.5;
    }else{
        setTimeout(rechargejeu,500);
    }
    
}
function rechargejeu(){
    if(finDuJeu=false);
    
    location.reload();
}
function jeuSuivant(){
    score=2;
    location.reload();
}

function dessine(){
    
    ctx.drawImage(arrierePlan, 0, 0);
while(score<2){ 
    for(let i=0; i<tabTuyau.length; i++){
        tabTuyau[i].x--;
        
        ctx.drawImage(tuyauBas, tabTuyau[i].x, tabTuyau[i].y);
        ctx.drawImage(tuyauHaut, tabTuyau[i].x, tabTuyau[i].y - ecartTuyau-tuyauHaut.height);
            if(tabTuyau[i].x === 100){
                tabTuyau.push({
                x: cvs.width,
                y: Math.floor( 100 + Math.random() *180),
            })}
            else if (tabTuyau[i].x +largeurTuyau <0){
                tabTuyau.splice(i, 1)
            }
            if(yoiseau<0 || yoiseau+hauteuroiseau>=295 ||(xoiseau+largeuroiseau>=tabTuyau[i].x && xoiseau<=tabTuyau[i].x +largeurTuyau&&
                (yoiseau+largeuroiseau>=tabTuyau[i].y || yoiseau+ecartTuyau<=tabTuyau[i].y))){
                sonPlay.pause();
                // sonEchec.play();
                sonEchec.volume=0.5; 
                finDuJeu =true;
            }
             
            if(xoiseau === tabTuyau[i].x + largeurTuyau + 5){
                score++;
                sonScore.play();
                sonScore.volume=0.5
                console.log(score)
            }
    
    ctx.drawImage(avantPlan, 0, cvs.height-avantPlan.height);
    yoiseau=yoiseau+gravite;
    if(oiseauMonte>0){
        oiseauMonte--;
        ctx.drawImage(oiseau2, xoiseau, yoiseau)
    }
    else{
        ctx.drawImage(oiseau1, xoiseau, yoiseau);
    }
    ctx.lineWidth=3;
    ctx.strokeRect(0, 0, cvs.width, cvs.height);
    ctx.fillStyle="black";
    ctx.font="20px times new roman";
    ctx.fillText("Score: "+score, 10, cvs.height-20);
    
    if(finDuJeu===false){
        sonPlay.play();
        sonPlay.volume=0.02;
        requestAnimationFrame(dessine);}
     else{
        ctx.fillStyle="black";
        ctx.font="30px verdana";
        ctx.fillText("Fin de partie:  ", 50, 200);
        ctx.font="20px verdana";
        ctx.fillText("cliquer pour recommencer", 15, 230);
    }
    }
        finDuJeu=true;
            ctx.fillStyle="black";
            ctx.font="30px verdana";
            ctx.fillText("Feliciation vous avez gagnez le jeu ", 0, 50);
            ctx.font="20px verdana";
            ctx.fillText("cliquer pour passer au niveau supérieur", 0, 400 );
            setTimeout(rechargejeu, 5000);
    
    }
    }
dessine();