import { PASSWORD_MAX_LENGTH } from '~/constants/common/auth'

const UTF8_ENCODER = new TextEncoder()

export function fitsPasswordBytes(value: string): boolean {
  return UTF8_ENCODER.encode(value).length <= PASSWORD_MAX_LENGTH
}
