<script setup lang="ts">
import IconRotateCcw from '~/components/icons/IconRotateCcw.vue'
import IconSendHorizontal from '~/components/icons/IconSendHorizontal.vue'
import IconSparkles from '~/components/icons/IconSparkles.vue'
import IconTag from '~/components/icons/IconTag.vue'
import IconX from '~/components/icons/IconX.vue'
import { AI_CHAT_STICK_TO_BOTTOM_PX, AI_CHAT_SUGGESTIONS, AI_QUESTION_MAX_LENGTH } from '~/constants/common/ai-chat'
import { BRAND_ICON } from '~/constants/common/brand'
import { PROMOTIONS_PATH } from '~/constants/common/menu'
import type { AiChatPanelEmits, AiChatPanelProps } from '~/types/ai-chat'

const props = defineProps<AiChatPanelProps>()
const emit = defineEmits<AiChatPanelEmits>()

const { t } = useI18n()
const { formatMoney, formatPercent } = useNumberFormat()

const draft = ref('')
const scroller = ref<HTMLElement | null>(null)
const content = ref<HTMLElement | null>(null)
const stickToBottom = ref(true)
let contentObserver: ResizeObserver | null = null

const canAsk = computed(() => Boolean(props.promotion) && !props.busy)
const hasUserMessage = computed(() => props.messages.some(message => message.role === 'user'))
const showSuggestions = computed(() => canAsk.value && !hasUserMessage.value && props.messages.length > 0)

const promotionPrice = computed(() => {
  const promotion = props.promotion
  return promotion ? formatMoney(promotion.amount, promotion.currency) : null
})
const promotionDiscount = computed(() => {
  const value = props.promotion?.discountPercent
  return value === null || value === undefined ? null : `−${formatPercent(value)}`
})

const placeholder = computed(() => (props.promotion ? t('aiChat.placeholder') : t('aiChat.placeholderNoPromotion')))

function send(question: string) {
  const text = question.trim().slice(0, AI_QUESTION_MAX_LENGTH)
  if (!text || !canAsk.value) {
    return
  }
  emit('send', text)
  draft.value = ''
}

function scrollToEnd() {
  nextTick(() => {
    stickToBottom.value = true
    scroller.value?.scrollTo({ top: scroller.value.scrollHeight })
  })
}

function onScroll() {
  const element = scroller.value
  if (element) {
    stickToBottom.value = element.scrollHeight - element.scrollTop - element.clientHeight < AI_CHAT_STICK_TO_BOTTOM_PX
  }
}

watch(() => props.messages.map(message => `${message.id}:${message.status}`).join(), scrollToEnd)

onMounted(() => {
  scrollToEnd()
  contentObserver = new ResizeObserver(() => {
    if (stickToBottom.value) {
      scroller.value?.scrollTo({ top: scroller.value.scrollHeight })
    }
  })
  if (content.value) {
    contentObserver.observe(content.value)
  }
})

onBeforeUnmount(() => contentObserver?.disconnect())
</script>

<template>
  <section class="panel-surface flex h-full flex-col overflow-hidden rounded-2xl" :aria-label="t('aiChat.title')">
    <header class="flex h-14 shrink-0 items-center gap-3 border-b border-default px-3 sm:px-4">
      <span class="size-8 shrink-0 overflow-hidden rounded-[9px] ring-1 ring-default">
        <img :src="BRAND_ICON" alt="" class="size-full object-cover">
      </span>
      <div class="min-w-0 flex-1">
        <p class="flex items-center gap-1.5 text-h3 text-highlighted">
          {{ t('aiChat.title') }}
          <IconSparkles class="size-3.5 text-primary" />
        </p>
        <p class="truncate text-caption text-muted">
          {{ t('aiChat.subtitle') }}
        </p>
      </div>
      <BaseTooltip :text="t('aiChat.reset')">
        <BaseButton
          :icon="IconRotateCcw"
          :aria-label="t('aiChat.reset')"
          color="neutral"
          variant="ghost"
          square
          class="size-10 justify-center"
          :disabled="!messages.length || busy"
          @click="emit('reset')"
        />
      </BaseTooltip>
      <BaseButton
        :icon="IconX"
        :aria-label="t('aiChat.close')"
        color="neutral"
        variant="ghost"
        square
        class="size-10 justify-center"
        @click="emit('close')"
      />
    </header>

    <div v-if="promotion" class="flex shrink-0 items-center gap-3 border-b border-default bg-elevated/40 px-3 py-2.5 sm:px-4">
      <BaseAvatar :src="promotion.imageUrl" :alt="promotion.name" size="lg" square />
      <div class="min-w-0 flex-1">
        <p class="truncate text-body font-medium text-highlighted" :title="promotion.name">
          {{ promotion.name }}
        </p>
        <p class="flex min-w-0 items-center gap-1.5 text-caption text-muted tabular-nums">
          <span v-if="promotion.siteName" class="truncate">{{ promotion.siteName }}</span>
          <span v-if="promotion.siteName && promotionPrice" aria-hidden="true">·</span>
          <span v-if="promotionPrice" class="shrink-0 font-medium text-highlighted">{{ promotionPrice }}</span>
        </p>
      </div>
      <BaseBadge v-if="promotionDiscount" :label="promotionDiscount" color="success" size="sm" class="shrink-0" />
    </div>

    <div ref="scroller" class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4" aria-live="polite" @scroll.passive="onScroll">
      <div ref="content" class="space-y-4">
        <div v-if="!promotion" class="flex items-start gap-2.5">
          <span class="size-7 shrink-0 overflow-hidden rounded-lg ring-1 ring-default">
            <img :src="BRAND_ICON" alt="" class="size-full object-cover">
          </span>
          <div class="min-w-0 max-w-[85%] space-y-3 rounded-2xl rounded-tl-md bg-elevated px-3.5 py-2.5 ring-1 ring-default">
            <p class="text-body font-medium text-highlighted">
              {{ t('aiChat.welcomeTitle') }}
            </p>
            <p class="text-body leading-relaxed text-toned">
              {{ t('aiChat.welcomeText') }}
            </p>
            <BaseButton :icon="IconTag" :label="t('aiChat.openPromotions')" :to="PROMOTIONS_PATH" variant="soft" size="sm" @click="emit('close')" />
          </div>
        </div>

        <CommonAiChatMessage v-for="message in messages" :key="message.id" :message="message" @retry="emit('retry', $event)" />
      </div>
    </div>

    <div v-if="showSuggestions" class="flex shrink-0 gap-2 overflow-x-auto px-3 pb-2 sm:px-4">
      <BaseButton
        v-for="suggestion in AI_CHAT_SUGGESTIONS"
        :key="suggestion.labelKey"
        :label="t(suggestion.labelKey)"
        color="neutral"
        variant="outline"
        size="sm"
        class="shrink-0 rounded-full"
        @click="send(t(suggestion.labelKey))"
      />
    </div>

    <form class="flex shrink-0 items-end gap-2 border-t border-default p-3" @submit.prevent="send(draft)">
      <BaseInput
        v-model="draft"
        autocomplete="off"
        :placeholder="placeholder"
        :disabled="!promotion"
        class="min-w-0 flex-1"
      />
      <BaseButton
        type="submit"
        :icon="IconSendHorizontal"
        :aria-label="t('aiChat.send')"
        square
        size="lg"
        class="size-10 shrink-0 justify-center"
        :disabled="!canAsk || !draft.trim()"
      />
    </form>
  </section>
</template>
