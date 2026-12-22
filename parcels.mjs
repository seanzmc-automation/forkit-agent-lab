export function boxesFor(items) {
  if (!Number.isSafeInteger(items) || items < 0) {
    throw new RangeError("Item count must be a nonnegative integer");
  }
  return Math.ceil(items / 6);
}
