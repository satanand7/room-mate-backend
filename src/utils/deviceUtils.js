export function compareDeviceInfo(current, stored) {
  if (!current || !stored) return false;

  return (
    current.userAgent === stored.userAgent &&
    current.browser === stored.browser &&
    current.os === stored.os &&
    current.device === stored.device
    // Skip IP comparison for flexibility
  );
}