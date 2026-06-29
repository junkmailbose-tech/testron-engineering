export type ContentBundle<T> = {
  en: T
  ar: T
}

export type Office = {
  city: string
  address: string
  phone?: string
  lat: number
  lng: number
  kind?: 'manufacturing' | 'regional'
}

export type SpecRow = {
  parameter: string
  specification: string
}

export type ContentSection = {
  label?: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  image?: string
  imageAlt?: string
}
