let Cards = []
let  sum = 0
let hasBlackJack = false
let isAlive = false
let message=''
let messageEl = document.getElementById('message-el')
let sumEl =document.getElementById('sum-el')
let cardEl = document.getElementById('card-el')


function getRandomCard(){
  let Card = Math.floor(Math.random()*13)+1
if (Card === 1){
  return 11
}
 else if (Card > 10 ){
  return 10
 }
 else{
  return Card  

}}



function startGame(){
let firstCard = getRandomCard()
let secondCard = getRandomCard()
Cards = [firstCard,secondCard]

sum = firstCard + secondCard
isAlive = true
    renderGame()

}

function renderGame() { 
  sumEl.innerText = sum
   cardEl.textContent = "Cards: "
  for ( let i = 0; i < Cards.length ; i++){
  cardEl.innerText +=" "+Cards[i] 

  }


if ( sum < 21 ){
  message = "Do you want to draw a new card? 🙂"

}
else if(sum === 21){
  message ="Wohoo! You've got Blackjack! 🥳"
  hasBlackJack = true
}
else{
message = "You're out of the game! 😭" 
    isAlive = false

}
messageEl.innerText  = message
}

function newCard() {

if(isAlive === true &&   hasBlackJack === false  ){
 
  let Card = getRandomCard()
  sum += Card
  Cards.push(Card)
  renderGame()
}

  
} 


