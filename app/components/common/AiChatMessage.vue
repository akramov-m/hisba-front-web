<script setup lang="ts">
import IconRotateCcw from '~/components/icons/IconRotateCcw.vue'
import { AI_CHAT_VERDICT_STYLES } from '~/constants/common/ai-chat'
import { BRAND_ICON } from '~/constants/common/brand'
import type { AiChatMessageEmits, AiChatMessageProps } from '~/types/ai-chat'

const props = defineProps<AiChatMessageProps>()
const emit = defineEmits<AiChatMessageEmits>()

const { t } = useI18n()
const { markTyped } = useAiChat()

const showRules = computed(() => props.message.source === 'ai')
const { paragraphs, rules, length: detailsLength } = useAiChatDetailsText(() => props.message.details, showRules)

const isAnswer = computed(() => props.message.role === 'assistant' && props.message.status === 'done')
const totalLength = computed(() => (isAnswer.value ? detailsLength.value + props.message.text.length : 0))
const { shown, typing } = useTypewriter(
  totalLength,
  () => isAnswer.value && !props.message.typed,
  () => markTyped(props.message.id),
)

const answerShown = computed(() => Math.max(0, shown.value - detailsLength.value))
const visibleAnswer = computed(() => props.message.text.slice(0, answerShown.value))
const conclusionStarted = computed(() => answerShown.value > 0)
const answerTyping = computed(() => typing.value && conclusionStarted.value)

const verdictColor = computed(() => (props.message.verdict ? AI_CHAT_VERDICT_STYLES[props.message.verdict]?.color ?? 'neutral' : 'neutral'))
</script>

<template>
  <div v-if="message.role === 'user'" class="flex justify-end">
    <p class="max-w-[85%] rounded-2xl rounded-br-md bg-primary/10 px-3.5 py-2.5 text-body break-words whitespace-pre-line text-highlighted ring-1 ring-primary/15">
      {{ message.text }}
    </p>
  </div>

  <div v-else class="flex items-start gap-2.5">
    <span class="size-7 shrink-0 overflow-hidden rounded-lg ring-1 ring-default">
      <img :src="BRAND_ICON" alt="" class="size-full object-cover">
    </span>

    <div
      class="min-w-0 rounded-2xl rounded-tl-md bg-elevated px-3.5 py-2.5 ring-1 ring-default"
      :class="message.details ? 'flex-1' : 'max-w-[85%]'"
      :aria-busy="typing"
    >
      <div v-if="message.status === 'pending'" class="flex h-5 items-center gap-1" :aria-label="t('aiChat.thinking')" role="status">
        <span class="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.3s]" />
        <span class="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.15s]" />
        <span class="size-1.5 animate-bounce rounded-full bg-muted" />
      </div>

      <div v-else-if="message.status === 'error'" class="space-y-2">
        <p class="text-body text-error">
          {{ message.text }}
        </p>
        <BaseButton
          :icon="IconRotateCcw"
          :label="t('aiChat.retry')"
          color="neutral"
          variant="outline"
          size="sm"
          @click="emit('retry', message.id)"
        />
      </div>

      <div v-else class="space-y-4">
        <CommonAiChatDetails
          v-if="message.details"
          :paragraphs="paragraphs"
          :rules="rules"
          :budget="shown"
          :typing="typing && !conclusionStarted"
        />
        <section v-if="conclusionStarted" class="space-y-2" :class="message.details && 'border-t border-default pt-4'">
          <h3 v-if="message.details" class="text-overline text-muted uppercase">
            {{ t('aiChat.details.conclusionTitle') }}
          </h3>
          <BaseBadge v-if="message.title" :label="message.title" :color="verdictColor" size="sm" />
          <p class="text-body leading-relaxed break-words whitespace-pre-line text-toned">
            {{ visibleAnswer }}<span v-if="answerTyping" class="typing-caret" aria-hidden="true" />
          </p>
          <p v-if="message.source === 'template' && !typing" class="text-caption text-dimmed">
            {{ t('aiChat.templateAnswer') }}
          </p>
        </section>
      </div>
    </div>
  </div>
</template>
