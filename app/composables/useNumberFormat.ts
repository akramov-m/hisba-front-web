export function useNumberFormat() {
  const { locale } = useI18n()

  const integerFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }))
  const signedIntegerFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0, signDisplay: 'exceptZero' }))
  const percentFormat = computed(() => new Intl.NumberFormat(locale.value, { style: 'percent', maximumFractionDigits: 1 }))
  const signedDecimalFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1, signDisplay: 'exceptZero' }))

  function formatInteger(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : integerFormat.value.format(value)
  }

  function formatSignedInteger(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : signedIntegerFormat.value.format(value)
  }

  function formatPercent(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : percentFormat.value.format(value / 100)
  }

  function formatDiscount(value: number | null | undefined): string | null {
    if (value === null || value === undefined) {
      return null
    }
    const percent = formatPercent(Math.abs(value))
    return value > 0 ? `−${percent}` : value < 0 ? `+${percent}` : percent
  }

  function formatSignedDecimal(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : signedDecimalFormat.value.format(value)
  }

  function formatMoney(value: string | number | null | undefined, currency: string): string | null {
    if (value === null || value === undefined || value === '') {
      return null
    }
    const amount = typeof value === 'number' ? value : value as Intl.StringNumericLiteral
    try {
      return new Intl.NumberFormat(locale.value, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
    }
    catch {
      return integerFormat.value.format(amount)
    }
  }

  function formatDecimalPercent(value: string | null | undefined): string | null {
    return value === null || value === undefined || value === '' ? null : formatPercent(Number(value))
  }

  return {
    formatInteger,
    formatSignedInteger,
    formatPercent,
    formatDiscount,
    formatSignedDecimal,
    formatMoney,
    formatDecimalPercent,
  }
}
