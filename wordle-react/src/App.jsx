import "./App.css";
import Board from "./components/Board";
import { useState, useEffect } from "react";
//import { useState } from "react";
async function getDailyGame() {
  const response = await fetch(
    "https://jmmwfwedpcmumnqztiiy.supabase.co/functions/v1/getDailyGame",
    {
      method: "POST",
    }
  );

  const data = await response.json();
  
  return data;
}
function App() {
  const [guess, setGuess] = useState("");
  const [guesses, setGuesses] = useState([]);
  const [answer, setAnswer] = useState("");
  const [definicion, setDefinition] = useState("");
  const [pista, setHint] = useState("");
  const [won, setWon] = useState(false);  
  const[showHint, setShowHint]=useState(false);
  const[gameOver, setGameOver]=useState(false);
  const [popup, setPopup] = useState({
  show: false,
  title: "",
  message: ""
});
  //const rows = 6;
  const cols = answer.length;


  useEffect(()=>{
    async function loadGame(){
      const game=await getDailyGame();
      //console.log(game);
      setAnswer(game.termino);
      setDefinition(game.definicion);
      setHint(game.pista);
    }
    loadGame();
  },[]);
  function handleGuess() {

  if (won) return;

  if (guess.length !== cols) return;
    console.log("Guess: ",guess);
    const newGuesses = [...guesses, guess];
    setGuesses(newGuesses);
if (guess===answer){
  setWon(true);
  setPopup({
    show: true,
    title: "Felicidades",
    message: `Definición: ${definicion}`
  });
}
else if (newGuesses.length===6){
  setGameOver(true);
  setPopup({
  show: true,
  title: "Fin del juego!",
  message: `The word was ${answer}\n\n Definición: ${definicion}`
  })
}

  setGuess("");

}
  return (
    <div className="app">

      <h1 className="title">Wordle</h1>
      <h2 className="subtitle">Adivina el reto epidemiológico de hoy!</h2>
<Board
    guesses={guesses}
    answer={answer}
    cols={cols}
/>
    <div className="controls">
      <input
        type="text"
        maxLength={cols}
        value={guess}
        disabled={won || gameOver}
        onChange={(e) => setGuess(e.target.value.toUpperCase())}
        onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleGuess();
    }
  }}
      />
      <div className="game-buttons">
      <button
      onClick={handleGuess}
      disabled={won||gameOver}
      className="buttonVisual"

      >
        Enviar
      </button>
      <button onClick={()=>setPopup({
        show:true,
        title:"Pista",
        message: pista,
      })
    }
        className="buttonVisual"

    >
        Pista
      </button>
      </div>
     </div>

      {popup.show && (
        <div
        className="overlay"
        onClick={()=>
        setPopup({...popup, show:false})
        }
        >
        <div 
        className="popup"
        onClick={(e) => e.stopPropagation()}>
        <h2 style={{ color: 'blue' }}> 
          {popup.title} </h2> 
        <p style={{ whiteSpace: "pre-line" }}>
          {popup.message}</p>
        <button
        onClick={() =>
          setPopup({ ...popup, show: false })
        }
        className="buttonVisual"
      >
        Cerrar
      </button>
       </div>
    </div>
      )}
      </div>
  );
}


export default App;