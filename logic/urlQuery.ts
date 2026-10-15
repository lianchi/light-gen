import type { Category } from './state'

export interface Tab {
  value: Category
  label: string
  [key: string]: any
}

export function useUrlQuery(tabs: Ref<Tab[]> | Tab[]) {
  const urlParams: any = useUrlSearchParams('history')
  const tabsRef = ref(tabs)

  function defaultTab(): Category {
    const c = urlParams.tab as Category | undefined
    if (c && tabsRef.value.some(u => u.value === c))
      return c

    const firstTab = tabsRef.value[0]?.value ?? 'text'
    urlParams.tab = firstTab
    return firstTab
  }

  const activeTab = ref<Category>(defaultTab())

  watch(activeTab, (v) => {
    urlParams.tab = v
  })

  return {
    activeTab,
  }
}
