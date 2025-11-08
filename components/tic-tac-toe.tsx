"use client"

import { useState } from "react"

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  const handleClick = (index) => {
    if (board[index] || calculateWinner(board)) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? "X" : "O"
    setBoard(newBoard)
    setIsXNext(!isXNext)
  }

  const handleReset = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
  }

  const winner = calculateWinner(board)
  const isBoardFull = board.every((square) => square !== null)

  let status
  if (winner) {
    status = `Winner: ${winner}`
  } else if (isBoardFull) {
    status = "It's a Draw!"
  } else {
    status = `Current Player: ${isXNext ? "X" : "O"}`
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <h1 className="text-4xl font-bold text-foreground">Tic Tac Toe</h1>

      <div className="text-xl font-semibold text-foreground">{status}</div>

      <div className="grid grid-cols-3 gap-2 bg-primary rounded-lg p-2">
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className="w-24 h-24 bg-background text-foreground text-3xl font-bold rounded hover:bg-muted transition-colors"
          >
            {value}
          </button>
        ))}
      </div>

      <button
        onClick={handleReset}
        className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded hover:opacity-90 transition-opacity"
      >
        Reset Game
      </button>
    </div>
  )
}
