import "./Popup.css";
function Popup({isWinner, isLoser, word, playAgain,definition}){
    if(!isWinner && !isLoser){
        return null;
    }
return(
    <div className="popup-overlay">
    <div className="popup">
<h2 style={{ color: 'blue' }}> {isWinner?"Bien hecho ganaste!" : "Fin del juego!"} </h2>
<p>La palabra era: </p>
<h3>{word}</h3>
<h4>Definición</h4>
<p>{definition}</p>
<button onClick={playAgain}> Play Again </button>
    </div>
</div>
);
}

export default Popup;