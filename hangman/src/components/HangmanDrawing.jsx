import "./HangmanDrawing.css";
import { useEffect, useState } from "react";
import stage0 from "../assets/hangman/stage0.png";
import stage1 from "../assets/hangman/stage1.png";
import stage2 from "../assets/hangman/stage2.png";
import stage3 from "../assets/hangman/stage3.png";
import stage4 from "../assets/hangman/stage4.png";
import stage5 from "../assets/hangman/stage5.png";
import stage6 from "../assets/hangman/stage6.png";
import stage7 from "../assets/hangman/stage7.png";
import stage8 from "../assets/hangman/stage8.png";

const stages = [
    stage0,
    stage1,
    stage2,
    stage3,
    stage4,
    stage5,
    stage6,
    stage7,
    stage8
];


function HangmanDrawing({ mistakes }) {

    const [animate, setAnimate] = useState(false);

useEffect(() => {

    setAnimate(true);

    const timer = setTimeout(() => {

        setAnimate(false);

    },250);

    return ()=>clearTimeout(timer);

},[mistakes]);
    return (

        <div className="hangman-container">

            <img
                src={stages[mistakes]}
                alt="Hangman"
                    className={`hangman-image ${animate ? "appear" : ""}`}

            />

        </div>

    );

}

export default HangmanDrawing;