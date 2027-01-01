/** Lowercase, and "Thösam" becomes "thosam". */
export const simplify = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Address of a section or project on the homepage. */
export const anchor = (text: string) => simplify(text).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Address of an expandable row. EPFL is there twice, so the subtitle counts too, without its "42 courses". */
export const rowAnchor = (title: string, subtitle: string) => anchor(`${title} ${subtitle.split(' · ')[0]}`)
