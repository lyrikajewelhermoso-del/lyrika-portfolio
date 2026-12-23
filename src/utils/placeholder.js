/** A value is a placeholder if it is empty or starts with "[Add". */
export const isPlaceholder = (value) =>
  value === undefined || value === null || String(value).trim() === '' || String(value).trim().startsWith('[Add')
