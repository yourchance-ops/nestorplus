<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, DialogPanel, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faClose, faMagnifyingGlassPlus } from '@fortawesome/free-solid-svg-icons'
defineProps<{ src: string; alt?: string }>()
const open = ref(false)
</script>

<template>
  <lightbox class="flex h-full max-h-[50vh] mx-auto mt-2 overflow-hidden rounded-lg">
    <button
      type="button"
      class="max-h-[inherit] max-w-full m-auto rounded-3xl cursor-zoom-in relative group"
      @click="open = true"
    >
      <img
        class="block h-auto w-auto max-h-[inherit] max-w-full object-contain"
        :src="src"
        :alt="alt"
      />
      <span class="absolute bottom-0 right-0 w-full h-full flex items-end justify-end text-white">
        <span class="bg-black/20 backdrop-blur-sm rounded-full px-3 py-1 text-shadow"
          ><font-awesome-icon
            class="drop-shadow-md"
            :icon="faMagnifyingGlassPlus"
          ></font-awesome-icon>
          <span class="group-hover:hidden inline overflow-hidden"
            >&nbsp;Klikněte pro zvětšení</span
          ></span
        >
      </span>
    </button>
    <TransitionRoot as="template" :show="open">
      <Dialog class="relative z-10" @close="open = false">
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0"
          enter-to=""
          leave="ease-in duration-200"
          leave-from=""
          leave-to="opacity-0"
        >
          <div class="fixed inset-0 bg-gray-500/75 transition-opacity"></div>
        </TransitionChild>

        <div
          class="fixed inset-0 z-10 w-screen max-h-screen h-full max-w-full bg-primary-900/70 backdrop-blur-sm"
        >
          <div
            class="relative flex items-end justify-center text-center h-full sm:items-center cursor-zoom-out sm:p-8"
          >
            <button @click="open = false" class="absolute top-4 right-4 p-4 group">
              <font-awesome-icon
                :icon="faClose"
                size="2xl"
                class="text-white/50 group-hover:text-white/80"
              ></font-awesome-icon>
            </button>
            <TransitionChild
              as="template"
              enter="ease-out duration-300"
              enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enter-to=" translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leave-from=" translate-y-0 sm:scale-100"
              leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <DialogPanel class="flex w-full h-full transform pointer-events-none transition-all">
                <img
                  class="max-w-full max-h-full h-auto w-auto m-auto object-contain"
                  :src="src"
                  :alt="alt"
                />
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>
  </lightbox>
</template>

<style scoped></style>
