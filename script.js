
const Display = (function()
{
    const gameSquares = document.querySelectorAll(".square");
    const display = document.querySelector(".display");
    const playBtn = document.querySelector(".play-btn");

    function clearBoard()
    {
        gameSquares.forEach(square =>
        {
            square.textContent = "";
            square.removeAttribute("disabled");
        }
        )
    }

    function playGame()
    {
        clearBoard();
        Gameboard.clearBoard();
        playBtn.setAttribute("disabled", true);

    }

    function disableSquares()
    {
        gameSquares.forEach(square =>
        {
            square.setAttribute("disabled", true);
        }
        )
    }

    function displayWinner(winner)
    {
        if (winner === 0)
        {
            display.textContent = `It was a draw.`;
        }
        else
        {
            display.textContent = `Player ${winner} has won!`;
        }
    }

    function addInteractionToSquares()
    {
        gameSquares.forEach(square =>
        {
            // initially disabled on first load
            square.setAttribute('disabled', true)
            square.addEventListener("click", () =>
            {
                if (Gameboard.canInsert(+square.id))
                {
                    Gameboard.insertPiece(square.id, Gameboard.getCurrentPiece());
                    if (Gameboard.getCurrentPiece() === "X")
                    {
                        square.style.color = "blue";
                    }
                    else square.style.color = "red";
                    square.textContent = Gameboard.getCurrentPiece();
                    Gameboard.incrementTimesPlayed();
                    if (Gameboard.returnWinner() !== -1)
                    {
                        disableSquares();
                        displayWinner(Gameboard.returnWinner());
                        playBtn.removeAttribute("disabled");
                        
                    }
                }

            })
        }
        )
    }

    function addInteractionToPlayButton()
    {
        playBtn.addEventListener("click", () =>
        {
            playGame();
        })
    }

    return {addInteractionToSquares, addInteractionToPlayButton};

})();

const Gameboard = (function()
{
    let board = [undefined, undefined, undefined, undefined, undefined, undefined,undefined, undefined, undefined];
    let timesPlayed = 0;

    let playerOne = createPlayer("X");
    let playerTwo = createPlayer("O");
    
    function getBoard()
    {
        return board;
    }

    function canInsert(index)
    {
        if (board[index] === undefined) return true;
        else return false;

    }

    function insertPiece(index, piece)
    {
        if (canInsert(index))
        {
            board[index] = piece;
        }
    }

    function getCurrentPiece()
    {
        if (timesPlayed % 2 === 0) return playerOne.getPiece();
        else return playerTwo.getPiece();
    }

    function returnWinner()
    {
        // -1: no winner yet, 0: draw, 1: playerOne wins, 2: playerTwo wins,
        if (returnRowWinner() !== 0) return returnRowWinner();
        if (returnColumnWinner() !== 0) return returnColumnWinner();
        if (returnDiagonalWinner() !== 0) return returnDiagonalWinner();

        if (timesPlayed === 9)
        {
            return 0;
        }

        //no winner yet
        return -1;
    }

    function returnRowWinner()
    {
        //return 0 if no winner, 1 if playerOne wins, 2 if playerTwo wins
        for (let i = 0; i < 9; i+=3)
        {

            if (board[i] === board[i+1] && board[i+1] === board[i+2] && board[i] === board[i+2])
            {
                if (board[i] === playerOne.getPiece()) return 1;
                if (board[i] === playerTwo.getPiece()) return 2;
            }
        }

        return 0;
    }

    function returnColumnWinner()
    {
        //return 0 if no winner, 1 if playerOne wins, 2 if playerTwo wins
        for (let i = 0; i < 3; i++)
        {
            if (board[i] === board[i+3] && board[i+3] === board[i+6] && board[i+6] === board[i])
            {
                if (board[i] === playerOne.getPiece()) return 1;
                if (board[i] === playerTwo.getPiece()) return 2;
            }
        }

        return 0;
    }

    function returnDiagonalWinner()
    {
        //return 0 if no winner, 1 if playerOne wins, 2 if playerTwo wins
        if (board[0] === board[4] && board[4] === board[8] && board[8] === board[0])
        {
            if (board[0] === playerOne.getPiece()) return 1;
            if (board[0] === playerTwo.getPiece()) return 2;
        }

        if (board[2] === board[4] && board[4] === board[6] && board[6] === board[2])
        {
            if (board[2] === playerOne.getPiece()) return 1;
            if (board[2] === playerTwo.getPiece()) return 2;
        }

        return 0;
    }

    function incrementTimesPlayed()
    {
        timesPlayed++;
    }

    function getTimesPlayed()
    {
        return timesPlayed;
    }

    function clearBoard()
    {
        timesPlayed = 0;        

        for (let i = 0; i < board.length; i++)
        {
            board[i] = undefined;
        }

    }

    return {getBoard, insertPiece, incrementTimesPlayed, getCurrentPiece, canInsert, returnWinner, getTimesPlayed, clearBoard};
})();

function createPlayer(piece)
{
    let score = 0;
    
    function getPiece()
    {
        return piece;
    }

    function getScore()
    {
        return score;
    }

    function incrementScore()
    {
        score++;
    }

    return {getPiece, getScore, incrementScore};
}


function initialize()
{
    Display.addInteractionToSquares();
    Display.addInteractionToPlayButton();
}

initialize();
