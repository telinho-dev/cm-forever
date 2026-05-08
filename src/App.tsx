import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [squarePosition, setSquarePosition] = useState({ top: '175px', left: '275px' });
  const [direction, setDirection] = useState({ x: 1, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const { top, left } = squarePosition;
      const newTop = parseInt(top, 10) + direction.y * 5;
      const newLeft = parseInt(left, 10) + direction.x * 5;

      if (newTop >= 450 || newTop <= 0) {
        setDirection({ ...direction, y: -direction.y });
      }
      if (newLeft >= 550 || newLeft <= 0) {
        setDirection({ ...direction, x: -direction.x });
      }

      setSquarePosition({ top: `${newTop}px`, left: `${newLeft}px` });
    }, 20);

    return () => clearInterval(interval);
  }, [squarePosition, direction]);

  return (
    <div id="game-container">
      <div
        style={{
          width: '50px',
          height: '50px',
          backgroundColor: 'red',
          position: 'absolute',
          top: squarePosition.top,
          left: squarePosition.left,
        }}
      />
    </div>
  );
};

export default App;
