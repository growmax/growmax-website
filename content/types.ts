export type Story = {
  path: string
  label: string
  title: string
  description: string
  kicker: string
  headline: string
  accent: string
  lead: string
  art: 'goods' | 'lift' | 'van' | 'doc' | 'phone' | 'shop' | 'factory'
  example: string
  steps: [string, string][]
  faqs: [string, string][]
  related: string[]
}
