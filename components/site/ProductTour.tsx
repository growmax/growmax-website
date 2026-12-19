'use client'

import { Signup } from './Signup'
import { useEffect, useState } from 'react'
import { ArrowRight, FileText, LayoutGrid, ShoppingBag } from 'lucide-react'

// These are recordings of the fictional Northline workspace. Never load the
// local application, its cookies or a private session on a public origin.
const views = [
  [
    'quote',
    'Draft quote',
    'quotes',
    FileText,
    'Ridgeline’s draft quote with four cable reels, sixteen breakers and twelve junction boxes.',
  ],
  [
    'overview',
    'Overview',
    'overview',
    LayoutGrid,
    'Growmax dashboard with revenue, open orders and quotes needing attention.',
  ],
  ['order', 'Orders', 'orders', ShoppingBag, 'A separate confirmed sales order for Ridgeline in Growmax.'],
] as const
export function ProductTour() {
  const [active, select] = useState(0)
  useEffect(() => {
    function sync() {
      const target = views.findIndex(([id]) => location.hash === '#product-' + id)
      if (target !== -1) select(target)
    }
    sync()
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])
  const [, , image, , alt] = views[active]
  return (
    <section className="shell tour" aria-label="Growmax product tour">
      {views.map(([name]) => (
        <span className="tour-origin" id={'product-' + name} key={name} />
      ))}
      <div className="tour-bar">
        <span>Inside Growmax</span>
        <nav aria-label="Product screens">
          {views.map(([name, label, , Icon], i) => (
            <a
              key={name}
              href={'#product-' + name}
              onClick={() => select(i)}
              aria-current={active === i ? 'page' : undefined}
            >
              <Icon />
              {label}
            </a>
          ))}
        </nav>
        <Signup place="tour" className="tour-signup" />
      </div>
      <picture>
        <source
          media="(max-width:600px)"
          srcSet={'/tour/' + image + '-mobile.webp'}
          width="415"
          height="636"
        />
        <img src={'/tour/' + image + '.webp'} alt={alt} width="1218" height="839" loading="lazy" />
      </picture>
      <div className="tour-caption">
        <span>Read-only tour · Sample data</span>
        <a href="#watch-enquiry">
          See how Minori prices the list <ArrowRight />
        </a>
      </div>
    </section>
  )
}
