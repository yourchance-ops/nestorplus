import { computed, ref } from 'vue'
import { shuffle } from '@/arrayUtil'

interface PlacementItem {
  id: number
  text: string
}

export function usePlacementSlots(
  values: string[],
  placeholderText: string,
  shuffleItems: boolean,
  onPlacement: (itemId: number, slotId: number, isCorrect: boolean) => void,
) {
  const placeholder = { id: 0, text: placeholderText }
  const items = values.map((text, index) => ({ id: index + 1, text }))
  const pool = ref<PlacementItem[]>([])
  const slots = ref<PlacementItem[][]>([])
  const results = computed(() =>
    slots.value.map(([item], index) =>
      item && item.id !== placeholder.id ? item.text === values[index] : null,
    ),
  )
  const isComplete = computed(
    () => results.value.length > 0 && results.value.every((result) => result === true),
  )

  function reset() {
    pool.value = shuffleItems ? shuffle(items) : [...items]
    slots.value = values.map(() => [placeholder])
  }

  function place(item: PlacementItem, slotIndex: number) {
    const displaced = slots.value[slotIndex]!.find(
      (candidate) => candidate.id !== item.id && candidate.id !== placeholder.id,
    )
    if (displaced) pool.value.push(displaced)
    slots.value[slotIndex] = [item]
    onPlacement(item.id, slotIndex + 1, item.text === values[slotIndex])
  }

  function placeFromPool(itemIndex: number, slotIndex: number) {
    const [item] = pool.value.splice(itemIndex, 1)
    if (item) place(item, slotIndex)
  }

  function clearSlot(slotIndex: number) {
    const [item] = slots.value[slotIndex]!
    if (item && item.id !== placeholder.id) pool.value.push(item)
    slots.value[slotIndex] = [placeholder]
  }

  function onSlotChange(
    event: { added?: { element: PlacementItem }; removed?: { element: PlacementItem } },
    slotIndex: number,
  ) {
    if (event.added) place(event.added.element, slotIndex)
    if (event.removed && slots.value[slotIndex]!.length === 0) {
      slots.value[slotIndex] = [placeholder]
    }
  }

  function canMove(event: { draggedContext: { element: PlacementItem } }) {
    return event.draggedContext.element.id !== placeholder.id
  }

  reset()

  return {
    placeholder,
    pool,
    slots,
    results,
    isComplete,
    reset,
    placeFromPool,
    clearSlot,
    onSlotChange,
    canMove,
  }
}
