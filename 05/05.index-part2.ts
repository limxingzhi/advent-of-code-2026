// https://adventofcode.com/2026/day/4

// PART 2: I am going to treat this as a graph BFS tranversal question

// input [6] [bksp] [*8] [9] [1->9] [0->4] [/3] [*9] [oct]

enum OperationName {
  appendSix = "appendSix",
  backSpace = "backSpace",
  timeEight = "timeEight",
  appendNine = "appendNine",
  oneToNine = "oneToNine",
  zeroToFour = "zeroToFour",
  divideByThree = "divideByThree",
  timesNine = "timesNine",
  convertToBaseEight = "convertToBaseEight",
}

type Button = {
  name: OperationName,
  transform: (input: number) => number,
}

const buttons: Array<Button> = Object.keys(OperationName).map((operationName) => {
  switch (operationName) {
    case 'appendSix':
      return { name: OperationName.appendSix, transform: (val) => val * 10 + 6 } as Button
    case 'backSpace':
      return {
        name: OperationName.backSpace, transform: (val) => {
          const ans = parseInt(val.toString().slice(0, -1), 10)
          if (isNaN(ans)) return 0
          else return ans
        }
      } as Button
    case 'timeEight':
      return { name: OperationName.timeEight, transform: (val) => val * 8 } as Button
    case 'appendNine':
      return { name: OperationName.appendNine, transform: (val) => val * 10 + 9 } as Button
    case 'oneToNine':
      return { name: OperationName.oneToNine, transform: (val) => parseInt(val.toString().replaceAll('1', '9'), 10) } as Button
    case 'zeroToFour':
      return { name: OperationName.zeroToFour, transform: (val) => parseInt(val.toString().replaceAll('0', '4'), 10) } as Button
    case 'divideByThree':
      return { name: OperationName.divideByThree, transform: (val) => Math.floor(val / 3) } as Button
    case 'timesNine':
      return { name: OperationName.timesNine, transform: (val) => val * 9 } as Button
    case 'convertToBaseEight':
      return { name: OperationName.convertToBaseEight, transform: (val) => parseInt(val.toString(8), 10) } as Button
    default:
      throw `invalid operation`

  }
})


const possibleValues = new Set<number>([0])

let count = 0

while (true) {
  const possibleValuesThisRound = new Set<number>()

  // iterate through possible values
  Array.from(possibleValues).map((current) => {

    // iterate through buttons
    buttons.map(({ transform }) => {
      const val = transform(current);

      // only consider values that can fit into the screen
      // very important condition to prevent my computer from looping infinitely and crashing
      if (val < 10_000) possibleValuesThisRound.add(transform(current));
    })
  })

  const next = possibleValuesThisRound.difference(possibleValues)
  console.log('next size: ' + next.size)

  if (next.size === 0) {
    console.log(Array.from(possibleValues).reduce((cum, now) => cum + now))
    process.exit()
  }
  Array.from(next).map(val => possibleValues.add(val))

  if (possibleValues.size >= 10_000) throw `possible values size ${possibleValues.size} is more than 9999, something is wrong here`
}
