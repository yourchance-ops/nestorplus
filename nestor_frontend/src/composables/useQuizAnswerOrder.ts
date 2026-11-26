import { shallowRef, unref, watch, type MaybeRef } from 'vue'
import { shuffle } from '@/arrayUtil'

export function useQuizAnswerOrder<T>(
  getAnswers: () => readonly T[],
  getShuffleAnswers: () => boolean,
  attemptId: MaybeRef<string>,
) {
  const displayedAnswers = shallowRef<{ answer: T; originalIndex: number }[]>([])

  watch(
    [
      () => getAnswers().map((answer, originalIndex) => ({ answer, originalIndex })),
      getShuffleAnswers,
      () => unref(attemptId),
    ],
    ([answers, shuffleAnswers]) => {
      displayedAnswers.value = shuffleAnswers
        ? shuffle(answers, { avoidOriginalOrder: false })
        : answers
    },
    { immediate: true },
  )

  return displayedAnswers
}
