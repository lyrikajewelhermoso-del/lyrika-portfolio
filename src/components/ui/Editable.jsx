import { isPlaceholder } from '../../utils/placeholder'

/**
 * Renders text normally, or as a muted "to be added" placeholder when the
 * value is empty or starts with "[Add".
 */
export default function Editable({ value, as: Tag = 'span', className = '' }) {
  if (isPlaceholder(value)) {
    return (
      <Tag
        className={`rounded bg-peri-50 px-1.5 py-0.5 text-sm italic text-body/70 ring-1 ring-dashed ring-peri-200 ${className}`}
        title="Placeholder: edit this in the src/data folder"
      >
        {value && String(value).trim() ? value : '[Add content]'}
      </Tag>
    )
  }
  return <Tag className={className}>{value}</Tag>
}
