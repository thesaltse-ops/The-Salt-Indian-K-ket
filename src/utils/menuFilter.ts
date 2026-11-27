import {
  LUNCH_DAYS,
  MENU_CATEGORIES,
  type DietaryTag,
  type LunchDayMenu,
  type MenuCategory,
  type MenuItem,
  type MenuSubGroup,
} from '../data/menuData';

export type FilterMode = 'alla' | 'vegetarisk' | 'mild' | 'stark';

export interface FilteredGroupResult {
  categoryId: string;
  categoryLabel: string;
  group: MenuSubGroup;
}

const TAG_LABELS: Record<DietaryTag, string> = {
  vegetarisk: 'Vegetarisk',
  vegansk: 'Vegansk',
  mild: 'Mild',
  mellan: 'Mellan',
  stark: 'Stark',
  'mycket-stark': 'Mycket stark',
  alkoholfri: 'Alkoholfri',
};

export function formatDietaryTags(tags?: DietaryTag[]): string {
  if (!tags || tags.length === 0) return '';
  return tags.map((tag) => TAG_LABELS[tag]).join(' · ');
}

export function matchesFilterMode(item: MenuItem, mode: FilterMode): boolean {
  if (mode === 'alla') return true;
  const tags = item.tags ?? [];
  if (mode === 'vegetarisk') {
    return tags.includes('vegetarisk') || tags.includes('vegansk');
  }
  if (mode === 'mild') {
    return tags.includes('mild');
  }
  if (mode === 'stark') {
    return tags.includes('stark') || tags.includes('mycket-stark');
  }
  return true;
}

export function matchesSearchQuery(item: MenuItem, groupTitle: string, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return (
    item.name.toLowerCase().includes(normalized) ||
    (item.description?.toLowerCase().includes(normalized) ?? false) ||
    groupTitle.toLowerCase().includes(normalized) ||
    item.price.toLowerCase().includes(normalized)
  );
}

export function filterMenuCategories(
  categories: MenuCategory[],
  activeCategoryId: string,
  searchQuery: string,
  filterMode: FilterMode,
): MenuCategory[] {
  const hasQuery = searchQuery.trim().length > 0;
  const targetCategories = hasQuery
    ? categories
    : categories.filter((category) => category.id === activeCategoryId);

  return targetCategories
    .map((category) => {
      const filteredGroups = category.groups
        .map((group) => ({
          ...group,
          items: group.items.filter(
            (item) =>
              matchesFilterMode(item, filterMode) &&
              matchesSearchQuery(item, group.title, searchQuery),
          ),
        }))
        .filter((group) => group.items.length > 0);

      return {
        ...category,
        groups: filteredGroups,
      };
    })
    .filter((category) => category.groups.length > 0);
}

export function countMenuItems(categories: MenuCategory[]): number {
  return categories.reduce(
    (sum, category) =>
      sum + category.groups.reduce((gSum, group) => gSum + group.items.length, 0),
    0,
  );
}

export function getLunchMenuByDay(dayId: LunchDayMenu['id']): LunchDayMenu {
  return LUNCH_DAYS.find((d) => d.id === dayId) ?? LUNCH_DAYS[0];
}

export function getDefaultWeekdayId(date: Date = new Date()): LunchDayMenu['id'] {
  const day = date.getDay(); // 0=Sun, 1=Mon ... 5=Fri, 6=Sat
  switch (day) {
    case 1:
      return 'mandag';
    case 2:
      return 'tisdag';
    case 3:
      return 'onsdag';
    case 4:
      return 'torsdag';
    case 5:
      return 'fredag';
    default:
      return 'mandag';
  }
}

export { MENU_CATEGORIES, LUNCH_DAYS };
