import { AI_CHAT_STATE } from '~/constants/common/ai-chat'
import type { AiChatPromotion, AiChatRequest, AiChatState } from '~/types/ai-chat'
import type { PromotionExplanation } from '~/types/explanation'

export function useAiChat() {
  const state = useState<AiChatState>(AI_CHAT_STATE, () => ({
    open: false,
    promotion: null,
    messages: [],
    request: null,
    sequence: 0,
  }))

  const busy = computed(() => state.value.messages.some(message => message.status === 'pending'))

  function nextId(): string {
    state.value.sequence += 1
    return `message-${state.value.sequence}`
  }

  function requestAnswer(question?: string) {
    const promotion = state.value.promotion
    if (!promotion) {
      return
    }
    const messageId = nextId()
    state.value.messages.push({ id: messageId, role: 'assistant', text: '', status: 'pending', question })
    state.value.request = { messageId, promotionId: promotion.id, question }
  }

  function open() {
    state.value.open = true
  }

  function close() {
    state.value.open = false
  }

  function toggle() {
    state.value.open = !state.value.open
  }

  function askAboutPromotion(promotion: AiChatPromotion) {
    state.value.promotion = promotion
    state.value.messages = []
    state.value.open = true
    requestAnswer()
  }

  function ask(question: string) {
    const text = question.trim()
    if (!text || !state.value.promotion || busy.value) {
      return
    }
    state.value.messages.push({ id: nextId(), role: 'user', text, status: 'done' })
    requestAnswer(text)
  }

  function retry(messageId: string) {
    const message = state.value.messages.find(item => item.id === messageId)
    const promotion = state.value.promotion
    if (!message || !promotion || busy.value) {
      return
    }
    message.status = 'pending'
    message.text = ''
    state.value.request = { messageId, promotionId: promotion.id, question: message.question }
  }

  function takeRequest(): AiChatRequest | null {
    const request = state.value.request
    state.value.request = null
    return request
  }

  function resolve(messageId: string, explanation: PromotionExplanation) {
    const message = state.value.messages.find(item => item.id === messageId)
    if (message) {
      message.status = 'done'
      message.text = explanation.answer
      message.title = explanation.title
      message.verdict = explanation.verdict
      message.source = explanation.answerSource
      if (!message.question && explanation.promotion) {
        message.details = {
          promotion: explanation.promotion,
          analysis: explanation.check?.analysis ?? null,
          rules: explanation.check?.rules ?? [],
        }
      }
    }
  }

  function markTyped(messageId: string) {
    const message = state.value.messages.find(item => item.id === messageId)
    if (message) {
      message.typed = true
    }
  }

  function fail(messageId: string, text: string) {
    const message = state.value.messages.find(item => item.id === messageId)
    if (message) {
      message.status = 'error'
      message.text = text
    }
  }

  function reset() {
    state.value.promotion = null
    state.value.messages = []
    state.value.request = null
  }

  return {
    isOpen: computed(() => state.value.open),
    promotion: computed(() => state.value.promotion),
    messages: computed(() => state.value.messages),
    request: computed(() => state.value.request),
    busy,
    open,
    close,
    toggle,
    askAboutPromotion,
    ask,
    retry,
    takeRequest,
    resolve,
    markTyped,
    fail,
    reset,
  }
}
