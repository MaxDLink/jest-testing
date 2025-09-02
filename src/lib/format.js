export const currency = (n) => new Intl.NumberFormat(undefined,{style:'currency',currency:'USD'}).format(n)
export const pct = (n) => `${(n*100).toFixed(1)}%`

