
// https://adventofcode.com/2026/day/3

// PART 1 : count how many squares are in the map

const BLANK = '.'
const TREE = '#'

let grid: Array<Array<string>> = (await Bun.file('./03/03.input.txt').text().then(text => text.split('\n')).then(input => input.map(line => line.trim().split(''))))
grid.pop() // remove extra last row

// the idea is to go to each row, look for trees in that row and check if they are squares
// we only need to check right and bottom, because the same trees on the current's left and top are already checked

// checks if there are trees `distance` to its right, bottom and bottom-right
function isSquare(x: number, y: number, distance: number): boolean {
  return (grid[x][y] === TREE) &&
    (grid[x][y + distance] === TREE) &&
    (grid[x + distance][y] === TREE) &&
    (grid[x + distance][y + distance] === TREE)
}

let totalSquares = 0;

// iterate each row
for (let x = 0; x < grid.length; x++) {

  // look for the trees in each row and check if they are in a square
  totalSquares += grid[x].reduce((count, _, y) => {
    // figure out how far the square can go
    const boundary = Math.min(grid[x].length - y, grid[x].length - x )

    // run through each quare to the right
    for (let i = 1; i < boundary; i++) {
      // check for every square for a tree
      if (isSquare(x, y, i)) {
        // console.log(x,y,i)
        count += 1;
      }
    }
    return count;
  }, 0)
}

console.log(totalSquares)


