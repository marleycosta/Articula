export type PhonemeId =
  | 'P'
  | 'B'
  | 'T'
  | 'D'
  | 'K'
  | 'G'
  | 'F'
  | 'V'
  | 'S'
  | 'Z'
  | 'SH'
  | 'ZH'
  | 'M'
  | 'N'
  | 'NH'
  | 'L'
  | 'LH'
  | 'R'
  | 'RR'

export type Phoneme = {
  id: PhonemeId
  ipa: string
  group: string
}

export const PHONEMES: Phoneme[] = [
  { id: 'P', ipa: 'P', group: 'Oclusivas' },
  { id: 'B', ipa: 'B', group: 'Oclusivas' },
  { id: 'T', ipa: 'T', group: 'Oclusivas' },
  { id: 'D', ipa: 'D', group: 'Oclusivas' },
  { id: 'K', ipa: 'K', group: 'Oclusivas' },
  { id: 'G', ipa: 'G', group: 'Oclusivas' },
  { id: 'F', ipa: 'F', group: 'Fricativas' },
  { id: 'V', ipa: 'V', group: 'Fricativas' },
  { id: 'S', ipa: 'S', group: 'Fricativas' },
  { id: 'Z', ipa: 'Z', group: 'Fricativas' },
  { id: 'SH', ipa: 'ʃ', group: 'Fricativas' },
  { id: 'ZH', ipa: 'ʒ', group: 'Fricativas' },
  { id: 'M', ipa: 'M', group: 'Nasais' },
  { id: 'N', ipa: 'N', group: 'Nasais' },
  { id: 'NH', ipa: 'ɲ', group: 'Nasais' },
  { id: 'L', ipa: 'L', group: 'Laterais' },
  { id: 'LH', ipa: 'ʎ', group: 'Laterais' },
  { id: 'R', ipa: 'ɾ', group: 'Róticos' },
  { id: 'RR', ipa: 'ʁ', group: 'Róticos' },
]

export const PHONEME_GROUPS = [
  'Oclusivas',
  'Fricativas',
  'Nasais',
  'Laterais',
  'Róticos',
] as const

export function formatPhoneme(id: PhonemeId): string {
  const item = PHONEMES.find((phoneme) => phoneme.id === id)
  return item ? `/${item.ipa}/` : `/${id}/`
}

export function formatPhonemeList(ids: PhonemeId[]): string {
  return ids.map(formatPhoneme).join(', ')
}
