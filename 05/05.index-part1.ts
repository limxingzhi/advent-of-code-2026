// https://adventofcode.com/2026/day/4

// PART 1: I am going to treat this as a graph BFS tranversal question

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

for (let i = 0; i < 3; i++) {
  const possibleValuesThisRound = new Set<number>()

  // iterate through possible values
  Array.from(possibleValues).map((current) => {

    // iterate through buttons
    buttons.map(({ transform }) => possibleValuesThisRound.add(transform(current)))
    // console.log(...[...possibleValuesThisRound])
  })

  // possibleValues.clear()
  Array.from(possibleValuesThisRound).map(val => possibleValues.add(val))

}

// console.log(possibleValues.size)

console.log(Array.from(possibleValues).reduce((cum, now) => cum + now))

