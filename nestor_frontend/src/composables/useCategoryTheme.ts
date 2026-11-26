import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getColor, getCategoryFromPath, NestorCategories } from '@/models/models'

/**
 * Shared category theming for activity components. Resolves the category slug
 * from the `categorySlugOverride` prop (or the current route path) and derives
 * the Tailwind color classes from it.
 *
 * @param categorySlugOverride Explicit category; falls back to the route path.
 * @param customColor Tailwind color name to use for the CUSTOM category.
 */
export function useCategoryTheme(
  categorySlugOverride?: NestorCategories | string,
  customColor?: string,
) {
  const route = useRoute()
  const categorySlug = categorySlugOverride || getCategoryFromPath(route.path)

  // Tailwind color name for the category; unknown slugs are used as-is
  const colorName = computed(() => {
    switch (categorySlug) {
      case NestorCategories.DIGITAL:
        return 'digital'
      case NestorCategories.FINANCE:
        return 'finance'
      case NestorCategories.HEALTH:
        return 'health'
      case NestorCategories.SOCIAL:
        return 'social'
      case NestorCategories.CUSTOM:
        return customColor ?? 'primary'
      default:
        return categorySlug as string
    }
  })

  const colorBorder = computed(() => getColor('border', '300', colorName.value))
  const colorText = computed(() => getColor('text', '700', colorName.value))
  const gradientClass = computed(
    () =>
      `bg-gradient-to-br from-${colorName.value}-100 via-${colorName.value}-50 to-${colorName.value}-100`,
  )

  return { categorySlug, colorName, colorBorder, colorText, gradientClass }
}
