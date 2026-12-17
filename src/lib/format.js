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
