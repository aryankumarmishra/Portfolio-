'use client'

export function Filters({ items, selected, onSelect, label }: { items: string[]; selected: string; onSelect: (value: string) => void; label: string }) {
  return <div className="filters" role="group" aria-label={label}>{items.map(item => <button key={item} type="button" aria-pressed={selected === item} onClick={() => onSelect(item)}>{item}</button>)}</div>
}
