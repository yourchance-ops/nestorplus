export function minIndex(arr: number[]): number | null {
  if (arr.length == 0) return null

  let min = Number.MAX_VALUE
  let minIndex = -1

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i]
    if (num === undefined) continue

    if (num < min) {
      min = num
      minIndex = i
    }
  }

  return minIndex
}

export function maxIndex(arr: number[]): number | null {
  if (arr.length == 0) return null

  let max = Number.NEGATIVE_INFINITY
  let maxIndex = -1

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i]
    if (num === undefined) continue

    if (num > max) {
      max = num
      maxIndex = i
    }
  }

  return maxIndex
}

export function shuffle<T>(array: T[], options?: { avoidOriginalOrder?: boolean }): T[] {
  let copy = shuffleOnce(array)

  // A random shuffle can return the original order, which would leave an activity
  // trivially pre-solved. Re-shuffle until the order actually changes; arrays of
  // repeated values can never differ, so give up after a bounded number of attempts.
  // Pass { avoidOriginalOrder: false } for a plain shuffle.
  if ((options?.avoidOriginalOrder ?? true) && array.length > 1) {
    for (let i = 0; i < 10 && copy.every((value, idx) => value === array[idx]); i++) {
      copy = shuffleOnce(array)
    }
  }

  return copy
}

function shuffleOnce<T>(array: T[]): T[] {
  const copy = [...array]

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = copy[i]!
    copy[i] = copy[j]!
    copy[j] = tmp
  }

  return copy
}
