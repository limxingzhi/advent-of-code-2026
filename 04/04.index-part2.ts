
// https://adventofcode.com/2026/day/4

// PART 2: instead of guessing strings via brute force, fit the barcode directly

const BLUR = '?'

const grid: Array<string> = await Bun.file('./04/04.input.txt').text().then(text => text.split('\n'))
grid.pop()


const giantBarcode = grid.join('').trim()

const set = new Set<string>(giantBarcode.split(''))
set.delete(BLUR)

// the pattern repeats, so slot (index % size) is pinned by every unblurred char at a matching index,
// and the first size with no contradiction is the answer. no searching, one pass per size.
// it also has to be a surjection: every symbol pins its own slot, so all of them show up in the pattern.
function fitPattern(barcode: string, size: number): string | undefined {
  const slots: Array<string | undefined> = new Array(size).fill(undefined)

  for (let index = 0; index < barcode.length; index++) {
    const char = barcode[index]
    if (char === BLUR) continue

    const slot = index % size
    if (slots[slot] === undefined) slots[slot] = char
    else if (slots[slot] !== char) return undefined
  }

  // slots nothing pinned are free, and any symbol keeps the pattern surjective
  const free = Array.from(set)[0] ?? BLUR
  return slots.map(slot => slot ?? free).join('')
}

let size = set.size
while (size <= giantBarcode.length) {
  const pattern = fitPattern(giantBarcode, size)
  if (pattern !== undefined) {
    console.log(pattern.length, pattern)
    process.exit()
  }
  size += 1
}

throw `invalid condition, no valid pattern exist`
