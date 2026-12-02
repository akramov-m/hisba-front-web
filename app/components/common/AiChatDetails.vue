<script setup lang="ts">
import type { AiChatDetailsProps } from '~/types/ai-chat'

const props = defineProps<AiChatDetailsProps>()

const { t } = useI18n()

function reveal(texts: string[], startAt: number) {
  let offset = startAt
  return texts.flatMap((text) => {
    const visible = Math.max(0, Math.min(text.length, props.budget - offset))
    offset += text.length
    return visible > 0 ? [{ text: text.slice(0, visible), done: visible === text.length }] : []
  })
}

const paragraphsLength = computed(() => props.paragraphs.reduce((sum, text) => sum + text.length, 0))

const visibleParagraphs = computed(() => reveal(props.paragraphs, 0))

const visibleRules = computed(() => {
  const shown = reveal(props.rules.map(rule => rule.message), paragraphsLength.value)
  return shown.map((item, index) => ({ ...props.rules[index]!, text: item.text, done: item.done }))
})

const caretInParagraphs = computed(() => props.typing && !visibleRules.value.length && visibleParagraphs.value.at(-1)?.done === false)
const caretInRules = computed(() => props.typing && visibleRules.value.at(-1)?.done === false)
</script>

<template>
  <div class="space-y-4">
    <section v-if="visibleParagraphs.length" class="space-y-2">
      <h3 class="text-overline text-muted uppercase">
        {{ t('aiChat.details.title') }}
      </h3>
      <p v-for="(line, index) in visibleParagraphs" :key="index" class="text-body leading-relaxed text-toned tabular-nums">
        {{ line.text }}<span v-if="caretInParagraphs && index === visibleParagraphs.length - 1" class="typing-caret" aria-hidden="true" />
      </p>
    </section>

    <section v-if="visibleRules.length" class="space-y-2">
      <h3 class="text-overline text-muted uppercase">
        {{ t('aiChat.details.rulesTitle') }}
      </h3>
      <ul class="space-y-2">
        <li v-for="rule in visibleRules" :key="rule.code" class="flex items-start gap-2">
          <component :is="rule.icon" class="mt-0.5 size-4 shrink-0" :class="rule.textClass" />
          <span class="text-body leading-relaxed text-toned tabular-nums">{{ rule.text }}<span v-if="caretInRules && rule.code === visibleRules.at(-1)?.code" class="typing-caret" aria-hidden="true" /></span>
        </li>
      </ul>
    </section>
  </div>
</template>
