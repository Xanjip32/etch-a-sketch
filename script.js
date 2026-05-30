function createGrid(size) {
  const container = document.getElementById('container');
  container.innerHTML = ''; // clear old grid
  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    container.appendChild(square);
  }
}

createGrid(16); // default grid


document.addEventListener('mouseover', function(e) {
  if (e.target.classList.contains('square')) {
    const randomColor = `rgb(${Math.floor(Math.random()*256)}, 
                         ${Math.floor(Math.random()*256)}, 
                         ${Math.floor(Math.random()*256)})`;
              e.target.style.backgroundColor = randomColor;

  }
});

document.getElementById('reset').addEventListener('click', () => {
  let size = prompt("Enter grid size (max 100):");
  if (size > 100) size = 100;
  createGrid(size);
});

