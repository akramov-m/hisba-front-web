const glass = 'bg-default/80 ring-default backdrop-blur-xl backdrop-saturate-150'
const dimmedBackdrop = 'bg-elevated/40 backdrop-blur-sm'

export default defineAppConfig({
  ui: {
    colors: {
      primary: 'hisba',
      neutral: 'zinc',
    },
    popover: { slots: { content: `${glass} rounded-lg` } },
    dropdownMenu: { slots: { content: `${glass} rounded-lg` } },
    select: { slots: { content: `${glass} rounded-lg` } },
    selectMenu: { slots: { content: `${glass} rounded-lg` } },
    tooltip: { slots: { content: glass } },
    toast: { slots: { root: glass } },
    modal: { slots: { overlay: dimmedBackdrop } },
    slideover: { slots: { overlay: dimmedBackdrop } },
  },
})
