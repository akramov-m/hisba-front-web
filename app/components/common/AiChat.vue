<script setup lang="ts">
import { BRAND_ICON } from '~/constants/common/brand'

const { t } = useI18n()
const { isOpen, promotion, messages, busy, open, close, ask, retry, reset } = useAiChat()

const launcher = ref<HTMLButtonElement | null>(null)

function closeChat() {
  close()
  nextTick(() => launcher.value?.focus())
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeChat()
  }
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-smooth motion-reduce:transition-none"
    enter-from-class="translate-y-3 scale-[0.98] opacity-0"
    leave-active-class="transition duration-150 ease-smooth motion-reduce:transition-none"
    leave-to-class="translate-y-3 scale-[0.98] opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-2 z-40 origin-bottom-right sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(42rem,calc(100dvh-3rem))] sm:w-[28rem]"
      @keydown="onKeydown"
    >
      <CommonAiChatPanel
        :messages="messages"
        :promotion="promotion"
        :busy="busy"
        @send="ask"
        @retry="retry"
        @reset="reset"
        @close="closeChat"
      />
    </div>
  </Transition>

  <Transition
    enter-active-class="transition duration-200 ease-smooth motion-reduce:transition-none"
    enter-from-class="scale-75 opacity-0"
    leave-active-class="transition duration-100 ease-smooth motion-reduce:transition-none"
    leave-to-class="scale-75 opacity-0"
  >
    <button
      v-if="!isOpen"
      ref="launcher"
      type="button"
      class="fixed right-4 bottom-4 z-40 size-14 overflow-hidden rounded-full shadow-lg ring-1 ring-default hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:right-6 sm:bottom-6"
      :aria-label="t('aiChat.open')"
      @click="open"
    >
      <img :src="BRAND_ICON" alt="" class="size-full object-cover">
    </button>
  </Transition>
</template>
