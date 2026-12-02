<script setup lang="ts">
import type { LocationQueryValue } from 'vue-router'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import { FAKE_DISCOUNT_ROLES } from '~/constants/common/auth'
import {
  FAKE_DISCOUNT_LOAD_ERROR_KEYS,
  FAKE_DISCOUNT_STATUS_OPTIONS,
  FAKE_DISCOUNT_TYPE_OPTIONS,
  FAKE_DISCOUNTS_ALL_SITES,
  FAKE_DISCOUNTS_CASE_QUERY,
  FAKE_DISCOUNTS_DEFAULT_STATUS,
  FAKE_DISCOUNTS_DEFAULT_TYPE,
  FAKE_DISCOUNTS_PAGE_SIZE,
} from '~/constants/fake-discounts'
import FakeDiscountDetails from '~/features/fake-discounts/FakeDiscountDetails.vue'
import FakeDiscountReviewForm from '~/features/fake-discounts/FakeDiscountReviewForm.vue'
import FakeDiscountsTable from '~/features/fake-discounts/FakeDiscountsTable.vue'
import FakeDiscountsToolbar from '~/features/fake-discounts/FakeDiscountsToolbar.vue'
import { useFakeDiscountQuery } from '~/rest/query/fake-discount/fake-discount.query'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { BaseSelectItem } from '~/types/base'
import type { FakeDiscountListParams, FakeDiscountWarningResponse } from '~/types/fake-discount'
import type { FakeDiscountStatusFilter, FakeDiscountTypeFilter } from '~/types/fake-discounts'

definePageMeta({ roles: FAKE_DISCOUNT_ROLES })

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const notify = useNotify()
const { apiErrorMessageByStatus } = useApiError()
const { formatInteger } = useNumberFormat()
const { formatDateTime } = useDate()
const { useSiteListQuery } = useSiteQuery()
const { useFakeDiscountPageQuery, useFakeDiscountDetailQuery } = useFakeDiscountQuery()
const sites = useSiteListQuery()

function queryText(value: LocationQueryValue | LocationQueryValue[] | undefined): string {
  const first = Array.isArray(value) ? value[0] : value
  return typeof first === 'string' ? first : ''
}

function updateQuery(changes: Record<string, string | undefined>, resetPage = true) {
  router.replace({ query: { ...route.query, ...changes, ...(resetPage ? { page: undefined } : {}) } })
}

const status = computed<FakeDiscountStatusFilter>({
  get: () => FAKE_DISCOUNT_STATUS_OPTIONS.find(option => option.value === queryText(route.query.status))?.value ?? FAKE_DISCOUNTS_DEFAULT_STATUS,
  set: value => updateQuery({ status: value === FAKE_DISCOUNTS_DEFAULT_STATUS ? undefined : value }),
})

const siteId = computed({
  get: () => queryText(route.query.site) || FAKE_DISCOUNTS_ALL_SITES,
  set: value => updateQuery({ site: value === FAKE_DISCOUNTS_ALL_SITES ? undefined : value }),
})

const type = computed<FakeDiscountTypeFilter>({
  get: () => FAKE_DISCOUNT_TYPE_OPTIONS.find(option => option.value === queryText(route.query.type))?.value ?? FAKE_DISCOUNTS_DEFAULT_TYPE,
  set: value => updateQuery({ type: value === FAKE_DISCOUNTS_DEFAULT_TYPE ? undefined : value }),
})

const page = computed<number>({
  get: () => Math.max(1, Number.parseInt(queryText(route.query.page), 10) || 1),
  set: value => updateQuery({ page: value > 1 ? String(value) : undefined }, false),
})

const openCaseId = computed(() => queryText(route.query[FAKE_DISCOUNTS_CASE_QUERY]) || null)

const detailOpen = computed({
  get: () => Boolean(openCaseId.value),
  set: (value) => {
    if (!value) {
      updateQuery({ [FAKE_DISCOUNTS_CASE_QUERY]: undefined }, false)
    }
  },
})

function openCase(id: string) {
  updateQuery({ [FAKE_DISCOUNTS_CASE_QUERY]: id }, false)
}

const params = computed<FakeDiscountListParams>(() => ({
  status: status.value === 'all' ? undefined : status.value,
  siteId: siteId.value === FAKE_DISCOUNTS_ALL_SITES ? undefined : siteId.value,
  type: type.value === 'all' ? undefined : type.value,
  page: page.value - 1,
  size: FAKE_DISCOUNTS_PAGE_SIZE,
}))

const cases = useFakeDiscountPageQuery(params)
const detail = useFakeDiscountDetailQuery(openCaseId)

const siteOptions = computed<BaseSelectItem<string>[]>(() => [
  { value: FAKE_DISCOUNTS_ALL_SITES, label: t('fakeDiscounts.filters.allSites') },
  ...[...(sites.data.value ?? [])]
    .sort((left, right) => left.id.localeCompare(right.id))
    .map(site => ({ value: site.id, label: site.name ?? t('marketplaces.unnamed') })),
])

const items = computed(() => cases.data.value?.items ?? [])
const total = computed(() => cases.data.value?.totalElements ?? 0)
const filtered = computed(() => Boolean(params.value.siteId || params.value.type || params.value.page > 0))
const errorMessage = computed(() => (cases.isError.value && !cases.data.value
  ? apiErrorMessageByStatus(cases.error.value, FAKE_DISCOUNT_LOAD_ERROR_KEYS)
  : null))
const detailError = computed(() => (detail.isError.value && !detail.data.value
  ? apiErrorMessageByStatus(detail.error.value, FAKE_DISCOUNT_LOAD_ERROR_KEYS)
  : null))
const countLabel = computed(() => t('fakeDiscounts.count', { count: formatInteger(total.value) ?? '0' }))
const rangeLabel = computed(() => {
  const first = (page.value - 1) * FAKE_DISCOUNTS_PAGE_SIZE + 1
  const last = Math.min(page.value * FAKE_DISCOUNTS_PAGE_SIZE, total.value)
  return t('fakeDiscounts.range', { first: formatInteger(first) ?? '', last: formatInteger(last) ?? '', total: formatInteger(total.value) ?? '' })
})

const reviewPending = ref(false)
const reviewDirty = ref(false)

function onWarned(response: FakeDiscountWarningResponse) {
  notify.success(t('fakeDiscounts.warning.success'), t('fakeDiscounts.warning.successHint', { time: formatDateTime(response.sentAt) ?? '' }))
}

function onReviewed(done: () => void) {
  notify.success(t('fakeDiscounts.review.success'))
  done()
}

useHead({ title: () => t('fakeDiscounts.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('fakeDiscounts.title')" :description="t('fakeDiscounts.description')">
      <template #actions>
        <BaseBadge v-if="cases.data.value" :label="countLabel" color="neutral" size="lg" />
      </template>
    </BasePageTitle>

    <BasePanel>
      <div class="space-y-4">
        <FakeDiscountsToolbar
          v-model:status="status"
          v-model:site-id="siteId"
          v-model:type="type"
          :site-options="siteOptions"
        />

        <FakeDiscountsTable
          :items="items"
          :loading="cases.isPending.value"
          :dimmed="cases.isPlaceholderData.value"
          :filtered="filtered"
          :error-message="errorMessage"
          @open="openCase"
        />

        <div v-if="total > FAKE_DISCOUNTS_PAGE_SIZE" class="flex flex-col items-center justify-between gap-3 border-t border-default pt-4 sm:flex-row">
          <p class="text-caption text-muted tabular-nums">
            {{ rangeLabel }}
          </p>
          <BasePagination v-model:page="page" :total="total" :page-size="FAKE_DISCOUNTS_PAGE_SIZE" />
        </div>
      </div>
    </BasePanel>

    <BaseModalSide
      v-model:open="detailOpen"
      :title="t('fakeDiscounts.detailTitle')"
      :description="t('fakeDiscounts.detailDescription')"
      size="lg"
      :dismissible="!reviewPending"
      :dirty="reviewDirty"
    >
      <template #default="{ close, done }">
        <div v-if="detail.data.value" class="space-y-6">
          <FakeDiscountDetails :item="detail.data.value" />
          <FakeDiscountReviewForm
            v-if="detail.data.value.status === 'NEW'"
            :id="detail.data.value.id"
            v-model:pending="reviewPending"
            v-model:dirty="reviewDirty"
            class="border-t border-default pt-6"
            @success="onReviewed(done)"
            @warned="onWarned"
            @cancel="close"
          />
        </div>

        <BaseEmptyState
          v-else-if="detailError"
          plain
          :icon="IconCircleX"
          :title="t('fakeDiscounts.detailLoadError')"
          :description="detailError"
        />

        <div v-else class="space-y-6" aria-hidden="true">
          <div class="flex items-start gap-3">
            <BaseSkeleton class="size-16 shrink-0" />
            <div class="flex-1 space-y-2">
              <BaseSkeleton class="h-4 w-3/4" />
              <BaseSkeleton class="h-3 w-1/2" />
              <BaseSkeleton class="h-5 w-40" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <BaseSkeleton v-for="index in 4" :key="index" class="h-20" />
          </div>
          <BaseSkeleton class="h-24" />
          <BaseSkeleton class="h-48" />
        </div>
      </template>
    </BaseModalSide>
  </div>
</template>
