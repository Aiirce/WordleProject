function Tile({ letter, color, cols }) {

    const size = cols > 8 ? 45 : 60;

    return (
        <div
            className="tile"
            style={{
                backgroundColor: color,
                width: size,
                height: size,
                borderRadius:"12px"
            }}
        >
            {letter}
        </div>
    );
}
export default Tile;