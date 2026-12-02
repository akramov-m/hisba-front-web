<script setup lang="ts" generic="T extends string | number">
import { LIQUID_DURATION_MS, TABS_LIQUID_INDICATOR } from '~/constants/common/motion'
import type { BaseTabsProps } from '~/types/base'

const props = withDefaults(defineProps<BaseTabsProps<T>>(), {
  variant: 'pill',
})

const model = defineModel<T>({ required: true })

const stretching = ref(false)
let stretchTimer: ReturnType<typeof setTimeout> | undefined

watch(model, async () => {
  clearTimeout(stretchTimer)
  stretching.value = false
  await nextTick()
  stretching.value = true
  stretchTimer = setTimeout(() => {
    stretching.value = false
  }, LIQUID_DURATION_MS)
})

onBeforeUnmount(() => clearTimeout(stretchTimer))

const tabItems = computed(() => props.items.map(item => ({ label: item.label, value: String(item.value) })))

const selected = computed({
  get: () => String(model.value),
  set: (value: string | number) => {
    const match = props.items.find(item => String(item.value) === String(value))
    if (match) {
      model.value = match.value
    }
  },
})

const ui = computed(() => {
  const indicator = [TABS_LIQUID_INDICATOR[props.variant], stretching.value && 'liquid-stretch'].filter(Boolean).join(' ')
  if (props.variant === 'link') {
    return {
      root: 'min-w-0 items-stretch',
      list: 'overflow-x-auto border-b border-default',
      trigger: 'min-h-10 shrink-0 px-3 text-body data-[state=active]:text-highlighted',
      indicator,
    }
  }
  return {
    root: 'w-fit max-w-full items-start',
    list: 'w-fit rounded-xl bg-elevated p-1 ring-1 ring-default',
    trigger: 'min-h-8 grow-0 rounded-lg px-3.5 text-body tabular-nums data-[state=active]:text-highlighted',
    indicator,
  }
})
</script>

<template>
  <UTabs
    v-model="selected"
    :items="tabItems"
    :variant="variant"
    :content="false"
    color="neutral"
    size="sm"
    :aria-label="label"
    :ui="ui"
  />
</template>
