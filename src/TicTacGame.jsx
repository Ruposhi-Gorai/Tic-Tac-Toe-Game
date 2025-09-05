import React, { useState } from "react";

export default function TicTacGame() {
  const [box, setBox] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const handleClick = (index) => {
    if (box[index] || winner) return;
    const newBox = [...box];
    newBox[index] = isXNext ? "X" : "O";
    setBox(newBox);
    setIsXNext(!isXNext);
    if (checkWinner(newBox)) return;

    //  setBox(box[index] = isXNext ? 'X': 'O')
    //  setIsXNext(!isXNext);
  };

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of lines) {
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = checkWinner(box);
  let status;
  if (winner) {
    status = `Winner: ${winner} 🎉 `;
  } else {
    status = `Next player: ${isXNext ? "X" : "O"}`;
  }

  return (
    <>
      {/* <h2 className="text-center text-5xl mt-5">Choose to start:</h2>
      <div className="flex justify-center mt-10  gap-10">
        <div className="flex flex-col items-center ">
          <h3>Player 1</h3>
          <button
            onClick={() => xTrue("X")}
            className="text-3xl font-semibold px-3 py-2 rounded-2xl bg-amber-400 m-2 cursor-pointer"
          >
            X
          </button>
        </div>
        <div className="flex flex-col items-center">
          <h3>Player 2</h3>
          <button className="text-3xl font-semibold px-3 py-2 rounded-2xl bg-amber-400 m-2 cursor-pointer">
            O
          </button>
        </div>
      </div> */}
      <h2 className='text-center text-2xl font-bold mt-5 '>{status}</h2>
      <div className="flex w-[250px] flex-wrap mx-auto mt-10 gap-1">
        {box.map((val, index) => {
          return (
            <div
              key={index}
              onClick={() => handleClick(index)}
              className="w-[80px] h-[80px] bg-purple-400 rounded-2xl flex justify-center items-center text-white text-4xl font-semibold"
            >
              {val}
            </div>
          );
        })}
      </div>
      <button
        onClick={() => {
          setBox(Array(9).fill(null));
          setIsXNext(true);
        }}
        className="block mx-auto mt-5 px-4 py-2 bg-green-500 text-white rounded-xl font-semibold"
      >
        Restart
      </button>
    </>
  );
}
