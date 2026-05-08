import './index.html';
import './styles.css';

document.addEventListener('DOMContentLoaded', () => {
    const gameContainer = document.getElementById('game-container');

    // Initialize game elements and logic here

    // Example: Create a simple square
    const square = document.createElement('div');
    square.style.width = '50px';
    square.style.height = '50px';
    square.style.backgroundColor = 'red';
    square.style.position = 'absolute';
    square.style.top = '175px'; // Center vertically
    square.style.left = '275px'; // Center horizontally

    gameContainer.appendChild(square);

    // Example: Move the square left and right
    let direction = 1;
    function moveSquare() {
        const currentLeft = parseInt(square.style.left, 10);
        if (currentLeft + direction * 5 >= 550 || currentLeft + direction * 5 <= 0) {
            direction *= -1;
        }
        square.style.left = `${currentLeft + direction * 5}px`;
    }

    setInterval(moveSquare, 20);
});
