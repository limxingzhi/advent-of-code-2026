// https://adventofcode.com/2026/day/3
// PART 2: Count how many squares are in the map, including rotated squares.

// the idea is to take in two squares, calculate the vector and rotate to find the other two positions

const BLANK = '.'
const TREE = '#'

let grid: Array<Array<string>> = await Bun.file('./03/03.input.txt').text().then(text => text.split('\n')).then(input => input.map(line => line.trim().split('')))

grid.pop() // remove extra last row

type Pos = [number, number]

function isTree([row, col]: Pos): boolean {
  return grid[row]?.[col] === TREE
}

// given two positions, check whether they form a square
function isSquare(first: Pos, second: Pos): boolean {
  // calculate the vector between the two positions
  const dx = second[0] - first[0]
  const dy = second[1] - first[1]

  // rotate the vector 90 degrees clockwise
  const third: Pos = [
    second[0] - dy,
    second[1] + dx
  ]

  const fourth: Pos = [
    first[0] - dy,
    first[1] + dx
  ]

  // check if all four corners are trees
  return isTree(first) && isTree(second) && isTree(third) && isTree(fourth)
}

const queue: Array<Pos> = []

// populate queue with tree positions
grid.forEach((row, x) => {
  row.forEach((cell, y) => {
    if (cell === TREE) {
      queue.push([x, y])
    }
  })
})

// count unique squares
const squares = new Set<string>()

for (let i = 0; i < queue.length; i++) {
  const first = queue[i]

  for (let j = 0; j < queue.length; j++) {
    if (i === j) continue

    const second = queue[j]

    if (isSquare(first, second)) {
      // Generate a unique key regardless of which corner we started from
      const dx = second[0] - first[0]
      const dy = second[1] - first[1]

      const third: Pos = [
        second[0] - dy,
        second[1] + dx
      ]

      const fourth: Pos = [
        first[0] - dy,
        first[1] + dx
      ]

      // generate a key for each unique square
      const key = [first, second, third, fourth].map(([x, y]) => `${x}:${y}`).sort().join('_')

      squares.add(key)
    }
  }
}

console.log(squares.size)




