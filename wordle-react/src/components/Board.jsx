import Tile from "./Tile";

function getColors(word, answer) {
const colors = Array(answer.length).fill("#121213");
const remaining = answer.split("");

  // first pass: greens
  for (let i = 0; i < answer.length; i++) {
    if (word[i] === answer[i]) {
      colors[i] = "#8ba76b";
      remaining[i] = null;
    }
  }

  // second pass: yellows + grays
for (let i = 0; i < answer.length; i++){
    if (colors[i] === "#8ba76b") continue;

    const index = remaining.indexOf(word[i]);

    if (index !== -1) {
      colors[i] = "#ffc247";
      remaining[index] = null;
    } else {
      colors[i] = "gray";
    }
  }

  return colors;
}

function Board({ guesses, answer, cols }) {
  return (
    <div className="board">
      {Array.from({ length: 6 }).map((_, row) => {
        const word = guesses[row] || "";
        const colors = getColors(word, answer);

        return (
          <div className="row" key={row}>
            {Array.from({ length: cols }).map((_, col) => {
              const letter = word[col] || "";
              const color = colors[col];

              return (
                <Tile
                  key={col}
                  letter={letter}
                  color={letter ? color : "#e4e4e5"}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default Board;