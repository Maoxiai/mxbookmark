import type { BookmarkTreeNode } from '@/types';

export interface BookmarkRoots {
  wrapperId: string;
  bookmarksBarId: string;
  otherBookmarksId?: string;
  mobileBookmarksId?: string;
  protectedIds: Set<string>;
}

const BOOKMARKS_BAR_NAMES = new Set([
  'bookmarks bar',
  'bookmarks toolbar',
  'favorites bar',
  'yer işaretleri çubuğu',
  '书签栏',
  '收藏夹栏',
]);

const OTHER_BOOKMARKS_NAMES = new Set([
  'other bookmarks',
  'other favorites',
  'diğer yer işaretleri',
  'diğer sık kullanılanlar',
  '其他书签',
  '其他收藏夹',
]);

const MOBILE_BOOKMARKS_NAMES = new Set([
  'mobile bookmarks',
  'mobile favorites',
  'mobil yer işaretleri',
  '移动设备书签',
  '移动端书签',
]);

function normalizeRootName(title?: string): string {
  return (title || '').trim().toLocaleLowerCase();
}

function pickRootFolder(
  children: BookmarkTreeNode[],
  names: Set<string>,
  legacyId: string,
  excluded: Set<string>
): BookmarkTreeNode | undefined {
  return (
    children.find(
      (node) =>
        !excluded.has(node.id) &&
        Boolean(normalizeRootName(node.title)) &&
        names.has(normalizeRootName(node.title))
    ) ??
    children.find((node) => !excluded.has(node.id) && node.id === legacyId) ??
    children.find((node) => !excluded.has(node.id))
  );
}

/**
 * Chrome normally exposes root folders as IDs 1/2/3, but account-synced profiles can use
 * different numeric IDs. Always resolve roots from the current bookmark tree before writing.
 */
export function resolveBookmarkRoots(tree: BookmarkTreeNode[]): BookmarkRoots {
  const wrapper = tree.find((node) => !node.parentId) ?? tree[0];
  const children = wrapper?.children ?? tree.filter((node) => node.parentId === wrapper?.id);
  const excluded = new Set<string>();

  const bookmarksBar = pickRootFolder(children, BOOKMARKS_BAR_NAMES, '1', excluded) ?? children[0];
  if (bookmarksBar) excluded.add(bookmarksBar.id);

  const otherBookmarks = pickRootFolder(children, OTHER_BOOKMARKS_NAMES, '2', excluded);
  if (otherBookmarks) excluded.add(otherBookmarks.id);

  const mobileBookmarks = pickRootFolder(children, MOBILE_BOOKMARKS_NAMES, '3', excluded);

  const protectedIds = new Set<string>();
  for (const id of [wrapper?.id, bookmarksBar?.id, otherBookmarks?.id, mobileBookmarks?.id]) {
    if (id) protectedIds.add(id);
  }

  return {
    wrapperId: wrapper?.id ?? '0',
    bookmarksBarId: bookmarksBar?.id ?? '1',
    otherBookmarksId: otherBookmarks?.id,
    mobileBookmarksId: mobileBookmarks?.id,
    protectedIds,
  };
}
