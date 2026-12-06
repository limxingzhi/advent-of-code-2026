
// https://adventofcode.com/2026/day/6

// part 1, I'm guessing this is a graph searching question


type Light = [number, Array<number>]

const connections: Array<string> = await Bun.file('./06/06.input.txt').text().then( // parse input as text
  (list) => list
    .split('\n')
    .filter(item => item.length > 0) // get rid of blank values
)

const mapping = new Map<number, Array<number>>()

// corners only have two neighbours
const corners = new Map<number, Array<number>>()

connections.forEach((row, index) => {
  // e.g. `1531-593,1596`
  const [keyStr, neighboursStr] = row.split('-') as [string, string]
  const key = parseInt(keyStr, 10)
  const neighbours = neighboursStr.split(',').map(i => parseInt(i, 10))

  // console.log(key, neighbours)

  // build the mapping, assuming the edge is a bi-directional edge

  // reverse the mapping since its bi-directional
  const allCurrentMapping: Array<Light> = [[key, neighbours], ...neighbours.map(node => ([node, [key]] as Light))]

  allCurrentMapping.forEach(([currentKey, currentNeighbours]) => {
    // add exising mapping
    if (mapping.has(currentKey)) currentNeighbours.push(...mapping.get(currentKey) as Array<number>)
    mapping.set(currentKey, Array.from(new Set(currentNeighbours)))

    // adjust corner mapping
    if (corners.has(currentKey) && currentNeighbours.length !== 2) corners.delete(currentKey)
    if (currentNeighbours.length === 2 && !corners.has(currentKey)) corners.set(currentKey, currentNeighbours)
  })
})

// validate graph
if (corners.size !== 4) throw `there should be four corners, there are ${corners.size}`

// we will tranverse along the graph from one corner and find the other two corners along the side.
// (side of the graph have 3 neighbours)

// if we start BFS from the two corers, the first point they meet should be the center

/** figures out whether it had hit a corner, or there is a next neighbour
** @return {[isCorner: boolean, nextNeighbour: number]}
*/
function findNextSideNode(currentKey: number, previousKey: number): [boolean, number] {
  const neighbours = mapping.get(currentKey) as Array<number>
  const found = neighbours.filter(i => i !== previousKey).find(i => (mapping.get(i) as Array<number>).length <= 3)
  if (found === undefined) throw `nothing found`

  if ((mapping.get(found) as Array<number>).length === 3) return [false, found]
  if ((mapping.get(found) as Array<number>).length === 2) return [true, found]
  else throw `invalid number of sides for a side node, something is wrong`
}

const originalCorner = Array.from(corners)[0]

if (originalCorner[1].length !== 2) throw `not a corner`
let firstPreviousKey = originalCorner[0] // run along the side of the graph
let secondPreviousKey = originalCorner[0] // run along the side of the graph
let [firstKey, secondKey] = originalCorner[1] // run along the side of the graph
// let [firstMidKeyPrevious, secondMidKeyPrevious] = current[1] // for the middle point
// let [firstMidKey, secondMidKey] = current[1] // for the middle point
let firstEnded = false, secondEnded = false;

let counter1 = 0
let counter2 = 0

while (!firstEnded) {
  counter1 += 1
  //   if (counter1 % 2 === 0) {
  //     const [isCorner, tmp] = findNextSideNode(firstMidKey, firstMidKeyPrevious)
  //     if (isCorner) throw `middle is at corner, something is wrong`
  //     firstMidKeyPrevious = firstMidKey
  //     firstMidKey = tmp
  //   }

  const [isCorner, nextNode] = findNextSideNode(firstKey, firstPreviousKey)
  firstPreviousKey = firstKey
  firstKey = nextNode
  firstEnded = isCorner

  if (counter1 >= mapping.size) throw `out of bound`
}

while (!secondEnded) {
  counter2 += 1
  //   if (counter2 % 2 === 0) {
  //     const [isCorner, tmp] = findNextSideNode(secondMidKey, secondMidKeyPrevious)
  //     if (isCorner) throw `middle is at corner, something is wrong`
  //     secondMidKeyPrevious = secondMidKey
  //     secondMidKey = tmp
  //   }

  const [isCorner, nextNode] = findNextSideNode(secondKey, secondPreviousKey)
  secondPreviousKey = secondKey
  secondKey = nextNode
  secondEnded = isCorner

  if (counter2 >= mapping.size) throw `out of bound`
}

const otherCorner: Light = Array.from(corners).find(([i]) => i !== originalCorner[0] && i !== firstKey && i !== secondKey) as Light
if (!otherCorner) throw `no other corner found, something is wrong`

// now I will BFS until the three corners meet
// if we just use 2, it might form a line, we can try 3, if not try 4

const queue1: Array<Array<number>> = [originalCorner[1]]
const queue2: Array<Array<number>> = [otherCorner[1]]
const queue3: Array<Array<number>> = [mapping.get(firstKey) as Array<number>]

const visitedSet1 = new Set<number>()
const visitedSet2 = new Set<number>()
const visitedSet3 = new Set<number>()

visitedSet1.add(originalCorner[0])
visitedSet2.add(otherCorner[0])
visitedSet3.add(firstKey)

const boundary = Math.min(counter1, counter2) + 1;
// const boundary = mapping.size * 2
for (let i = 0; i < boundary; i++) {
  const currentEdge1 = queue1.shift() as Array<number>
  const currentEdge2 = queue2.shift() as Array<number>
  const currentEdge3 = queue3.shift() as Array<number>

  const intersection = (new Set(currentEdge1)).intersection(new Set(currentEdge2)).intersection(new Set(currentEdge3))

  if (intersection.size >= 1) {
    console.log(intersection)
    process.exit()
  }

  currentEdge1.forEach(i => visitedSet1.add(i))
  currentEdge2.forEach(i => visitedSet2.add(i))
  currentEdge3.forEach(i => visitedSet3.add(i))

  const neighbours1: Array<number> = Array.from(new Set(currentEdge1.map(i => mapping.get(i) as Array<number>).flat().filter(i => !visitedSet1.has(i))))
  const neighbours2: Array<number> = Array.from(new Set(currentEdge2.map(i => mapping.get(i) as Array<number>).flat().filter(i => !visitedSet2.has(i))))
  const neighbours3: Array<number> = Array.from(new Set(currentEdge3.map(i => mapping.get(i) as Array<number>).flat().filter(i => !visitedSet3.has(i))))

  if (!neighbours1 || !neighbours2 || !neighbours3) throw `${neighbours1}, ${neighbours2}, ${neighbours3}`

  queue1.push(neighbours1)
  queue2.push(neighbours2)
  queue3.push(neighbours3)

}

