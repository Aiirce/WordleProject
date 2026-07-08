import "./App.css";
import { useState, useEffect } from "react";
import HangmanDrawing from "./components/HangmanDrawing";
import WordDisplay from "./components/WordDisplay";
import Keyboard from "./components/Keyboard"
import Popup from "./components/Popup";


function App() {

    const [mistakes, setMistakes] = useState(0);
    const [guessedLetters, setGuessedLetters] = useState([]);
    const [game,setGame]=useState(null);
    const isWinner=game?.word&&game?.word
    .split("")
    .every(letter=>guessedLetters.includes(letter));
    const isLoser=mistakes>=8; 
    const [showHint,setShowHint]=useState(false);
    const [shake, setShake] = useState(false);
    const [lastGuess, setLastGuess] = useState("");
  async function getDailyGame(){
    const response = await fetch(
        "https://jmmwfwedpcmumnqztiiy.supabase.co/functions/v1/getDailyGame",
{
  method:"POST",
}
    );
    const data = await response.json();
    return data;
  }
   function handleGuess(letter) {
    if (isWinner || isLoser) return;
    // Already guessed?
    if (guessedLetters.includes(letter)) return;

    // Save the guess
    setGuessedLetters(prev => [...prev, letter]);
    setLastGuess(letter);
    // Wrong guess?
    if (!game||!game.word.includes(letter)) {
        setMistakes(prev => prev + 1);
        setShake(true);
        setTimeout(()=>{
          setShake(false);
        },400);
    }
      setLastGuess(letter);
      setGuessedLetters(prev => [...prev, letter]);
}
async function loadGame(reset=true){
  const gameData = await getDailyGame();
  setGame({
  word: gameData.termino.toUpperCase(),
  definition: gameData.definicion,
  hint:gameData.pista,
});
  if(reset){
    setMistakes(0);
    setGuessedLetters([]);
    setShowHint(false);
    setShake(false);
  }
}
useEffect(()=>{
  loadGame(false); //Don't reset state on the beginning.
}, []);
async function playAgain(){
  await loadGame(true);
}
//Keyboard
useEffect(()=> {
function handleKeyDown(event){
  const letter=event.key.toUpperCase();
  if(/^[A-Z]$/.test(letter)){
    handleGuess(letter);
  }
}
window.addEventListener("keydown", handleKeyDown);
return ()=>{
  window.removeEventListener("keydown", handleKeyDown);
};
},[guessedLetters, game?.word]);

if(!game){
  return(
    <div className="app">
      <h1>Loading...</h1>
    </div>
  );
}

//JSX APP Frontend.
    return (
        <div className="app">
         <h1 className="title">Hangman</h1>
         <h2 className="subtitle" >Adivina el reto epidemiológico de hoy!</h2>
      <div className="game">
            <HangmanDrawing mistakes={mistakes} />

            <WordDisplay
            word={game?.word}
            guessedLetters={guessedLetters}
            isLoser={isLoser}
            shake={shake}
            lastGuess={lastGuess}
        />
        </div>
  {showHint && (

  <div className="popup-overlay">
    <div className="popup">
<h2> Pista </h2>
<p>{game?.hint}</p>
<button onClick={()=>setShowHint(false)}> Cerrar </button>
    </div>
  </div>
  )}
  <button
  className="hint-button"
    disabled={!game?.hint}
    onClick={() => setShowHint(true)}
>
    Pista
</button>
        <Keyboard
    guessedLetters={guessedLetters}
    handleGuess={handleGuess}
    word={game?.word}
/>
<Popup
    definition={game?.definition}
    isWinner={isWinner}
    isLoser={isLoser}
    word={game?.word}
    playAgain={playAgain}
    />
        </div>
    );
  }

export default App;