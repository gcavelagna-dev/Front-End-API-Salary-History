import { Search } from 'lucide-react'

export function SearchInput({ value, onChange, placeholder = 'Search…', label = 'Search' }) {
  return (
    <div className="search">
      <Search size={16} aria-hidden="true" />
      <label className="sr-only" htmlFor="table-search">
        {label}
      </label>
      <input
        id="table-search"
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export function TableState({ icon: Icon, title, description, action }) {
  return (
    <div className="state" role="status">
      {Icon ? <Icon size={26} aria-hidden="true" /> : null}
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      {action}
    </div>
  )
}

export function SkeletonRows({ columns = 5, rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} aria-hidden="true">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <td key={colIndex}>
              <div className="skeleton" style={{ width: colIndex === 0 ? '70%' : '45%' }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}
