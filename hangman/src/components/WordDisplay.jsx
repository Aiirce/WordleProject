import "./WordDisplay.css";

function WordDisplay({ word, guessedLetters, isLoser, shake, lastGuess }) {

    return (

        <div className={`word ${shake ? "shake" : ""}`}>

            {word.split("").map((letter,index)=>{

                const revealed =
                    guessedLetters.includes(letter) || isLoser;

                return(

<span key={index} className="letter">
    {(guessedLetters.includes(letter) || isLoser) && (
        <span className="revealed-letter">
            {letter}
        </span>
    )}
</span>

                );

            })}

        </div>

    );

}

export default WordDisplay;