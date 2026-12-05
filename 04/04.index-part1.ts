
// https://adventofcode.com/2026/day/4

// PART 1

const BLUR = '?'

let grid: Array<string> = await Bun.file('./04/04.input.txt').text().then(text => text.split('\n'))
grid.pop()


// we dont care about rotation here, the upstream will just pump in a bunch of rotated ones
function validatePattern(instruction: string, barcode: string): boolean {
  if (instruction.length > barcode.length) {
    throw `instruction.length ${instruction.length} is longer than barcode.length ${barcode.length}`
  }

  const barcodeArr = barcode.split('')
  const instructionArr = instruction.split('')

  let count = 0;
  while (barcodeArr.length > 0) {
    const char = barcodeArr.shift()

    if (instructionArr[count % instructionArr.length] === undefined) throw `instruction out of bound, shouldn't happen. instruction: ${instruction}, barcode: ${barcodeArr.join('')}`

    if (char !== BLUR && char !== instructionArr[count % instructionArr.length]) return false

    count += 1
  }

  // console.log(instruction, barcode)

  return true
}

// // tests for validatePattern function
// console.log('should all be true')
// console.log(validatePattern('a', '?'))
// console.log(validatePattern('a', '???'))
// console.log(validatePattern('a', 'a?'))
// console.log(validatePattern('a', '?a'))
// console.log(validatePattern('a', '?a?'))
// console.log(validatePattern('a', '?a?'))
// console.log(validatePattern('ab', 'ab'))
// console.log(validatePattern('ab', 'aba'))
// console.log(validatePattern('ab', 'abab'))
// console.log(validatePattern('ab', 'ababa'))
// console.log('should all be false')
// console.log(validatePattern('ab', 'ba'))
// console.log(validatePattern('ab', 'bab'))
// console.log(validatePattern('ab', 'baba'))
// console.log(validatePattern('ab', 'babab'))

// ok, lets be so for real right now, the AI wrote this function
function generateCandidates(set: Set<string>, length: number): Array<string> {
  const chars = Array.from(set).sort()

  if (chars.length > length) throw `size of set ${chars.join('')} is larger than given length ${length}`

  if (length === 0) return ['']

  if (chars.length === length) {
    const permutations: Array<string> = []
    const build = (prefix: string, remaining: Array<string>) => {
      if (remaining.length === 0) {
        permutations.push(prefix)
        return
      }
      for (let i = 0; i < remaining.length; i++) {
        build(prefix + remaining[i], remaining.filter((_, index) => index !== i))
      }
    }
    build('', chars)
    return permutations
  }

  const candidates = new Set<string>()
  for (const shorter of generateCandidates(set, length - 1)) {
    for (const char of chars) {
      for (let i = 0; i <= shorter.length; i++) {
        candidates.add(shorter.slice(0, i) + char + shorter.slice(i))
      }
    }
  }
  return Array.from(candidates)
}

// // tests for generate candidates
// const ab = new Set(['a', 'b'])
// console.log('ab length 2, expect ab,ba:', generateCandidates(ab, 2).join(','))
// console.log('ab length 3, expect aab,aba,bab,abb,baa,bba:', generateCandidates(ab, 3).join(','))
// console.log('ab length 4, expect 14:', generateCandidates(ab, 4).length)
// console.log('ab length 5, expect 30:', generateCandidates(ab, 5).length)
// console.log('ab length 6, expect 62:', generateCandidates(ab, 6).length)
// console.log('ab length 4 unique, expect 14:', new Set(generateCandidates(ab, 4)).size)
// console.log('ab length 4 all contain a and b, expect true:', generateCandidates(ab, 4).every(candidate => candidate.includes('a') && candidate.includes('b')))
// console.log('ab length 4 all drop to a length 3 candidate, expect true:', generateCandidates(ab, 4).every(candidate => Array.from(candidate).some((_, index) => generateCandidates(ab, 3).includes(candidate.slice(0, index) + candidate.slice(index + 1)))))
// console.log('ab length 5 deterministic, expect true:', generateCandidates(ab, 5).join(',') === generateCandidates(ab, 5).join(','))
// console.log('ab length 1 throws, expect throws:', (() => { try { generateCandidates(ab, 1); return 'no throw' } catch (error) { return error } })())


// yea... I am gotta brute force this lol
const ans = grid.reduce((sum, row, index) => {
  const set = new Set<string>(row.split(''))
  set.delete(BLUR)

  // print at regular intervals
  if (index % 50 === 0) console.log(index, row)
  // console.log(index, row)

  // all questionamrks
  if (set.size === 0) return sum + 1

  let size = set.size
  while (size <= row.length) {
    const candidates = generateCandidates(set, size)

    // iterate through candidates until we find one thats the correct fit, then increment the count and move on
    while (candidates.length > 0) {
      const current = candidates.pop() as string
      if (validatePattern(current, row)) return sum + current.length
    }
    size += 1
  }

  throw `invalid condition, no valid pattern exist`
}, 0)

console.log(ans)
