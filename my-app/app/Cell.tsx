import React from 'react'

type CellProps = {
  id: number;
  go: string;
  setGo: React.Dispatch<React.SetStateAction<string>>;
  cells: string[];
  setCells: React.Dispatch<React.SetStateAction<string[]>>;
  cell: string;
  winningMesssage:string;
};

const Cell = ({ go, setGo, id, cells, setCells, cell ,winningMesssage}: CellProps) => {
  
  const handleCellChange = (cellToChange: string) => {
    let copyCells = [...cells];
    copyCells[id] = cellToChange;
    setCells(copyCells);
  };

  const handleClick = () => {
    if(winningMesssage){
         return;
    }
    const notToken = !cells[id];

    if (notToken) {
      if (go === "circle") {
        handleCellChange("circle");
        setGo("cross");
      } else if (go === "cross") {
        handleCellChange("cross");
        setGo("circle");
      }
    }
  };

  return (
    <div
      onClick={handleClick}
      className="w-25 h-25 border-2 border-solid border-black box-border flex justify-center items-center"
    >
      <div>
      
  {cell === "circle" && (
    <div className="text-[80px] font-bold text-blue-700">O</div>
  )}

  {cell === "cross" && (
    <div className="text-[80px] font-bold text-red-600">X</div>
  )}
      </div>
    </div>
  );
};

export default Cell;