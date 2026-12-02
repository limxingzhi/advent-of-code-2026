
// https://adventofcode.com/2026/day/2

// PART 2: calculate occurance, and then figure out which nodes are furthest apart

// // get the first row of the file input
let program: Array<string> = (await Bun.file('./02/02.input.txt').text().then(input => input.trim())).split('')

// it always starts at R
program.unshift('r')

// counts the occurance of each waypoint in the program
const table = new Map<string, number>()
while (program.length > 0) {
  const current = program[0]
  table.set(current, (table.get(current) ?? 0) + 1)
  // remove the last item
  program.shift()
}

let distance = 0
const uniqueWaypoints = new Set<string>()

// calculate the distance between same waypoints
Array.from(table).map(([waypoint, occurance]) => {
  distance += (occurance - 1) * 6
  uniqueWaypoints.add(waypoint)
})

// inversing the order, its twice cos im lazy to loop
let PATH = `vbgyorvbgyor`.split('')
// we know it will always have 'r' since it starts there
uniqueWaypoints.delete('r')
let currentWaypoint = 'r'

while (uniqueWaypoints.size > 0) {
  // console.log(PATH)
  let distanceFromCurrent = 0

  while (!uniqueWaypoints.has(PATH[distanceFromCurrent])) {
    distanceFromCurrent += 1
    if (distanceFromCurrent >= 6) throw 'shouldnt happen, out of bound'
  }

  // set the next waypoint
  currentWaypoint = PATH[distanceFromCurrent]
  uniqueWaypoints.delete(currentWaypoint)

  if (currentWaypoint == 'r') throw "can't possible be r"

  // add distance into total
  distance += (5 - distanceFromCurrent)

  // move the PATH forward
  PATH.splice(0, distanceFromCurrent + 1)
  PATH.push(...'vbgyor'.split(''))
}

console.log(distance)






