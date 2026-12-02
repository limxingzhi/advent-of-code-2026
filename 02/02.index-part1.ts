
// https://adventofcode.com/2026/day/2

// PART 1: precalculate the mapping and then iterate through and compare against a hash table

const PATTERN = 'roygbv' as const

// // get the first row of the file input
let program: Array<string> = (await Bun.file('./02/02.input.txt').text().then(input => input.trim())).split('')

// it always starts at R
program.unshift('r')

// mapping that tells u how far apart the waypoints are
// key would be the two waypoints, value would be the distance
const mapping = new Map<string, number>();

// pre-calculate the mapping
PATTERN.split('').forEach((char, index) => {
  // im too lazy to make it loop, so i will just repeat it
  const PATH = `${PATTERN}${PATTERN}`

  for (let i = 1; i <= 6; i++) {
    mapping.set(`${char}${PATH.at(index + i)}`, i)
  }
})

let distance = 0
while (program.length > 1) {
  const key = `${program.at(0)}${program.at(1)}`

  // assert missing key, this means something is wrong with the precalculation
  if (!mapping.get(key)) throw 'invalid key'

  // console.log(key, map.get(key))
  // check the mapping and get the distance
  distance += mapping.get(key)

  // remove the last item
  program.shift()
}

console.log(distance)






