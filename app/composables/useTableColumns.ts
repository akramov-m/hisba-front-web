import type { BaseTableColumn, BaseTableColumnDefinition } from '~/types/base'

export function useTableColumns(definitions: BaseTableColumnDefinition[]) {
  const { t } = useI18n()

  return computed<BaseTableColumn[]>(() => definitions.map(definition => ({
    key: definition.key,
    label: t(definition.labelKey),
    align: definition.align,
    class: definition.class,
    hideLabel: definition.hideLabel,
    visibleFrom: definition.visibleFrom,
  })))
}
