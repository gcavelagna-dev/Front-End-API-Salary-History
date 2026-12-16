const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'BRL',
})

export const formatCurrency = (value) => currency.format(Number(value) || 0)

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

export const formatRoleName = (role) => {
  if (!role) return '—'
  return role
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
