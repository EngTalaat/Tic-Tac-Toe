"use client";
import React, { useEffect, useState } from "react";
import Cell from "./Cell";

const winning=[
 [0,1,2],
 [3,4,5],
 [6,7,8],
 [0,3,6],
 [1,4,7],
 [2,5,8],
 [0,4,8],
 [2,4,6],
 [8,4,0],

]

const Page = () => {
  const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
  const [go, setGo] = useState("circle");
  const [winningMesssage,setWinningMessage]=useState("");
useEffect(() => {
  let winner = "";

  winning.forEach((combo) => {
    const circleWin = combo.every((i) => cells[i] === "circle");
    const crossWin = combo.every((i) => cells[i] === "cross");
    if (circleWin) winner = "circle win!";
    else if (crossWin) winner = "cross win!";
  });

  if (winner) {
    setWinningMessage(winner);
  } else if (cells.every((cell) => cell !== "")) {
    setWinningMessage("Draw!");
  }
}, [cells]);  
  return (
    <div className="flex justify-center items-center h-screen flex-col gap-4  ">
      <div className="w-76 h-76 border-2 border-solid border-black flex flex-wrap">
        {cells.map((cell, index) => (
          <Cell
            key={index}
            id={index}
            go={go}
            setGo={setGo}
            cells={cells}
            setCells={setCells}
            cell={cell}
            winningMesssage={winningMesssage}
          />
        ))}
      </div>
      <div>{winningMesssage}</div>
      {!winningMesssage && <div>{`it now ${go} turn!`}</div>}
    </div>
  );
};

export default Page;