import { useState } from 'react'
import { Input } from '@/components/ui/input'

/** Most suggestions rendered at once; the list scrolls past a few. */
const MAX_SUGGESTIONS = 50

/**
 * Free-text title with earlier titles as suggestions. A custom list instead of
 * a native <datalist>, which some mobile browsers draw with a transparent
 * background.
 */
export function TitleField({
  id,
  value,
  onChange,
  suggestions,
}: {
  id?: string
  value: string
  onChange: (title: string) => void
  /** Most relevant first. */
  suggestions: string[]
}) {
  const [open, setOpen] = useState(false)
  const query = value.trim().toLowerCase()
  const visible = suggestions
    .filter((s) => s.toLowerCase().includes(query) && s.toLowerCase() !== query)
    .slice(0, MAX_SUGGESTIONS)

  function pick(title: string) {
    onChange(title)
    setOpen(false)
  }

  return (
    <div className="relative">
      <Input
        id={id}
        autoComplete="off"
        role="combobox"
        aria-expanded={open && visible.length > 0}
        aria-controls={id && `${id}-list`}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
      />
      {open && visible.length > 0 && (
        <ul
          id={id && `${id}-list`}
          role="listbox"
          className="absolute inset-x-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10"
        >
          {visible.map((title) => (
            <li
              key={title}
              role="option"
              aria-selected={false}
              className="cursor-pointer truncate rounded-md px-2 py-2 hover:bg-accent hover:text-accent-foreground active:bg-accent"
              // Keep focus in the input so blur doesn't close the list before the pick lands.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(title)}
            >
              {title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
