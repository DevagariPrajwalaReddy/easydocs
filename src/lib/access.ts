export function canAccess(ownerId: string, sharedWith: string[], userId: string) {
  return ownerId === userId || sharedWith.includes(userId);
}