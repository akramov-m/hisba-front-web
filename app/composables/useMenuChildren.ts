import type { MenuDynamicChildren, MenuDynamicKey } from '~/types/common'

export function useMenuChildren() {
  const children = useState<Partial<Record<MenuDynamicKey, MenuDynamicChildren>>>('menu-dynamic-children', () => ({}))

  function setMenuChildren(key: MenuDynamicKey, value: MenuDynamicChildren) {
    children.value = { ...children.value, [key]: value }
  }

  return { children: readonly(children), setMenuChildren }
}
