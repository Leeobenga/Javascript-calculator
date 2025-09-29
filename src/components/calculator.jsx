import { useState } from "react";

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

const Calculator = () => {
const [calculation, setCalculation] = useState(0);

const handleClickBtn = (e) => {
    const value = e.target.value;
    setCalculation(prevValue => prevValue + value);
};

const handleClickAc = () => {
    setCalculation(0);
};

const handleCalculation = () => {
    const regex = /(?<firstNum>\d+(\.\d+)?)(?<sign>[\+,\-,\/,\*])(?<lastNum>\d+(\.\d+)?)/;
    const match = calculation.match(regex);
    const firstNum = parseInt(match.groups.firstNum);
    console.log(firstNum);
    const lastNum = parseInt(match.groups.lastNum);
    console.log(lastNum);
    const sign = match.groups.sign;
    console.log(sign);
    let answer;
    
     if (match.length) {
        if (sign == "+") {
            answer = add(firstNum, lastNum);
        }
        else if (sign === "-") {
            answer = subtract(firstNum, lastNum);
        }
        else if (sign === "*") {
            answer = multiply(firstNum, lastNum);
        }
        else if (sign === "/") {
            answer = divide(firstNum, lastNum);
        }
     }    
    console.log(answer)
    setCalculation(answer);
    
};


    return (
        <div className="container">
      <div className="input-container">
        <div className="input">{calculation}</div>
      </div>
      <div className="buttons-section">
        <button 
        className="btn"
        onClick={handleClickAc}
        >
            AC
        </button>
        <button
        className="btn sign" 
        value="/" 
        onClick={handleClickBtn}
        >
            /
        </button>
        <button 
        className="btn sign" 
        value="*" 
        onClick={handleClickBtn}
        >
            X
        </button>
        <button 
        className="btn num" 
        value="7" 
        onClick={handleClickBtn}
        >
            7
        </button>
        <button 
        className="btn num" 
        value="8" 
        onClick={handleClickBtn}
        >
            8
        </button>
        <button 
        className="btn num" 
        value="9" 
        onClick={handleClickBtn}
        >
            9
        </button>
        <button 
        className="btn sign"
         value="-" 
         onClick={handleClickBtn}
         >
            -
        </button>
        <button 
        className="btn num" 
        value="4" 
        onClick={handleClickBtn}
        >
            4
        </button>
        <button         
        className="btn num" 
        value="5" 
        onClick={handleClickBtn}
        >
            5
        </button>
        <button 
        className="btn num" 
        value="6" 
        onClick={handleClickBtn}
        >
            6
        </button>
        <button 
        className="btn sign" 
        value="+" 
        onClick={handleClickBtn}
        >
            +
        </button>
        <button 
        className="btn num" 
        value="1"
         onClick={handleClickBtn}
         >
            1
        </button>
        <button 
        className="btn num"
         value="2" 
         onClick={handleClickBtn}
         >
            2
        </button>
        <button 
        className="btn num" 
        value="3" 
        onClick={handleClickBtn}
        >
            3
        </button>  
        <button 
        className="btn"
        onClick={handleCalculation}
        >
            =
        </button>      
        <button 
        className="btn num" 
        value="0" 
        onClick={handleClickBtn}>
            0
        </button>
        <button 
        className="btn num" 
        value="." 
        onClick={handleClickBtn}
        >
            .
        </button>
        
      </div>
    </div>
    )
}

export default Calculator;