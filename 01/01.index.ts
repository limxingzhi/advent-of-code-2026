
// https://adventofcode.com/2026/day/1

// part 1, get the top3 IDs and multiple them together

const ids: Array<number> = await Bun.file('./01/01.ids.txt').text().then( // parse input as text
  (list) => list
    .split('\n')
    .filter(item => item.length > 0) // get rid of blank values
    .map(item => parseInt(item, 10))
)

const table = new Map<number, number>();

// put everything into a hash table
ids.map(id => {
  // increment value in table
  table.set(id, (table.get(id) ?? 0) + 1)
})

// convert into array and then sort by count
const ans1 = Array.from(table).sort(([,countA],[,countB]) => countB - countA)
  .slice(0,3) // and then slice by 3
  .map(item => item[0]) // get the count
  .reduce((a,b) => a*b) // multiple them

console.log(`part 1 ans: ${ans1}`)


// part 2, get the bottom 3 IDs

// just change the slice to get last 3

const ans2 = Array.from(table).sort(([,countA],[,countB]) => countB - countA)
  .slice(-3) // get last 3
  .map(item => item[0])
  .reduce((a,b) => a*b)

console.log(`part 2 ans: ${ans2}`)
