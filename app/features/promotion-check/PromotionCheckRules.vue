<script setup lang="ts">
import { PROMOTION_CHECK_RULE_LABELS, PROMOTION_CHECK_RULE_STATUSES, PROMOTION_CHECK_TONE_TEXT } from '~/constants/promotion-check'
import type { PromotionCheckRulesProps } from '~/types/promotion-check'

const props = defineProps<PromotionCheckRulesProps>()

const { t } = useI18n()

const items = computed(() => props.rules.map((rule) => {
  const appearance = PROMOTION_CHECK_RULE_STATUSES[rule.status] ?? PROMOTION_CHECK_RULE_STATUSES.inconclusive
  const labelKey = PROMOTION_CHECK_RULE_LABELS[rule.code]?.labelKey
  return {
    ...rule,
    appearance,
    title: labelKey ? t(labelKey) : rule.code,
  }
}))
</script>

<template>
  <BasePanel :title="t('promotionCheck.rules.title')" :description="t('promotionCheck.rules.description')">
    <ul class="-my-3 divide-y divide-default">
      <li v-for="rule in items" :key="rule.code" class="flex items-start gap-3 py-3">
        <component :is="rule.appearance.icon" class="mt-0.5 size-5 shrink-0" :class="PROMOTION_CHECK_TONE_TEXT[rule.appearance.color]" />
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-body font-medium text-highlighted">{{ rule.title }}</span>
            <BaseBadge :label="t(rule.appearance.labelKey)" :color="rule.appearance.color" size="sm" />
            <BaseBadge v-if="rule.critical" :label="t('promotionCheck.rules.critical')" variant="outline" size="sm" />
          </div>
          <p class="text-body text-muted">
            {{ rule.message }}
          </p>
        </div>
      </li>
    </ul>
  </BasePanel>
</template>
