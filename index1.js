let userscore=0;
let compscore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const user_score=document.querySelector("#user-score");
const comp_score=document.querySelector("#comp-score");

const genCompchoice=()=>{
     //rock,paper,scissors
     const options=["Rock", "Paper","Scissors"];
    const randIdx= Math.floor(Math.random()*3);
    return options[ randIdx];

};
const Drawgame=()=>{
    console.log("game was draw.");
    msg.innerText="Game was draw.";
    msg.style.backgroundColor="#081b31";
}
const Showwinner=(userwin,userchoice,compChoice)=>{
   if(userwin){
    userscore++;
    user_score.innerText=userscore;
    msg.innerText=`You win ! Your ${userchoice} beats ${compChoice}`;
    console.log("You win !.");
    msg.style.backgroundColor="green";
   }
   else{
    compscore++;
    comp_score.innerText=compscore;
    console.log("You lose !.");
    msg.innerText=`You lose !  ${compChoice} beats Your ${userchoice}`;
    msg.style.backgroundColor="red";
   }
}

const playgame=(userchoice)=>{
    console.log("Userchoice = ",userchoice);
    //Generate computer choice
    const compChoice=genCompchoice();
    console.log("Compchoice = ",compChoice);
     
    if(userchoice===compChoice){
       //draw game
       Drawgame();
    }
    else{
       let userwin=true;
       if(userchoice==="Rock"){
             //paper,scissors
          userwin= compChoice==="Paper"?false:true;
         
       }
       else if(userchoice==="Paper"){
        //rock,scissors
            userwin=compChoice==="Scissors"?false:true;
       }
       else{
        //rock,paper
        userwin=compChoice==="Rock"?false:true;
       }
       Showwinner(userwin,userchoice,compChoice);
      
    }
  
};
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
       const userchoice=choice.getAttribute("id");
       playgame(userchoice);
    });
});