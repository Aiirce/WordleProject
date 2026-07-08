import "./Keyboard.css"
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
function Keyboard({ guessedLetters, handleGuess, word}) {

    return (

        <div className="keyboard">

            {alphabet.map((letter) => (

                <button
                    key={letter}
                    onClick={() => handleGuess(letter)}
                    disabled={guessedLetters.includes(letter)}
                    className={
                            guessedLetters.includes(letter)
                            ?word.includes(letter)
                            ?"correct"
                            :"wrong"
                            :""
                    }
                >
                    {letter}
                </button>

            ))}

        </div>

    );

}

export default Keyboard;