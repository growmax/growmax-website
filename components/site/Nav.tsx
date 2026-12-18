'use client'
import { signupUrl } from '@/lib/site/signup'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, ArrowRight, X, Menu } from 'lucide-react'

import { workflow, showWorkspace } from '@/lib/site/workflow'
const menus = [
  {
    label: 'Platform',
    links: [
      ['Growmax overview', '/revenue-platform'],
      ['All features', '/features'],
      ['B2B ecommerce', '/b2b-ecommerce'],
      ['Sales rep app', '/sales-rep-app'],
      ['Customer app', '/customer-app'],
      ['Dealer portals', '/dealer-portal-software'],
      ['Inventory', '/inventory-management'],
      ['Quotations', '/quote-management'],
      ['Sales orders', '/order-management'],
      ['Purchase orders', '/purchase-order-management'],
      ['Invoicing & collections', '/invoicing-and-collections'],
      ['SAP integration', '/sap-integration'],
    ],
  },
  {
    label: 'Minori AI',
    links: [
      ['Meet Minori', '/minori-ai'],
      ['Enquiry to quote', '/ai-quoting'],
      ['AI quoting benchmark', '/ai-quoting/benchmark'],
      ['Sales teammate', '/ai-teammates/sales'],
      ['Marketing teammate', '/ai-teammates/marketing'],
      ['Operations teammate', '/ai-teammates/operations'],
      ['Scheduled agents', '/minori-ai/commerce-agents'],
      ['How approvals work', '/minori-ai/how-it-works'],
      ['Connect your AI', '/minori-ai/connect'],
    ],
  },
  {
    label: 'Industries',
    links: [
      ['All industries', '/industries'],
      ['For distributors', '/b2b-ecommerce-for-distributors'],
      ['For manufacturers', '/b2b-ecommerce-for-manufacturers'],
      ['Partner commerce', '/revenue-platform/partner-commerce'],
      ['Order booking app', '/sales-order-booking-app'],
      ['Spare parts', '/solutions/spare-parts-ecommerce'],
      ['Electrical supplies', '/industries/electrical-distributors'],
      ['Food & beverage', '/industries/food-beverage'],
      ['Industrial manufacturing', '/industries/industrial-manufacturing'],
      ['Plumbing & HVAC', '/industries/plumbing-hvac'],
    ],
  },
  {
    label: 'Resources',
    links: [
      ['Customer stories', '/customers'],
      ['Articles & guides', '/blog'],
      ['Compare platforms', '/revenue-platform/compare'],
      ['Product docs', '/docs/'],
      ['About Growmax', '/company/about'],
      ['Write for us', '/write-for-us'],
      [showWorkspace ? 'Try the workspace' : 'See Growmax', workflow('overview')],
    ],
  },
]
export default function Nav() {
  const [open, set] = useState(-1),
    [mobile, toggle] = useState(false)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const close = () => {
      toggle(false)
      set(-1)
    }
    const out = (e: Event) => {
      if (
        !ref.current?.contains(e.target as Node) ||
        (e.type === 'click' && (e.target as Element).closest('a'))
      )
        close()
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        ref.current?.querySelector<HTMLButtonElement>('button[aria-expanded=true]')?.focus()
        close()
      }
    }
    addEventListener('keydown', key)
    document.addEventListener('click', out)
    document.addEventListener('focusin', out)
    return () => {
      removeEventListener('keydown', key)
      document.removeEventListener('click', out)
      document.removeEventListener('focusin', out)
    }
  }, [])
  return (
    <header className="mast" ref={ref}>
      <div className="bar shell">
        <a href="/" className="brand" aria-label="Growmax home">
          <img src="/logo-color.png" width="450" height="96" alt="growmax" />
        </a>
        <nav className={mobile ? 'opened' : ''} aria-label="Main" id="nav">
          {menus.map((m, i) => (
            <div className="menu" key={m.label}>
              <button
                aria-expanded={open === i}
                aria-controls={'sub-' + i}
                onClick={() => set(open === i ? -1 : i)}
              >
                {m.label} <ChevronDown />
              </button>
              <div hidden={open !== i} className="dropdown" id={'sub-' + i}>
                {m.links.map(([name, link]) => (
                  <a href={link} key={link}>
                    {name}
                    <ArrowRight />
                  </a>
                ))}
              </div>
            </div>
          ))}
          <a href="/features">Features</a>
          <a href="/pricing">Pricing</a>
          <a className="mobile-book" href="/demo">
            Book a demo
          </a>
        </nav>
        <div className="actions">
          <a href="/demo">Book a demo</a>
          <a className="solid" href={signupUrl()}>
            Get started <ArrowUpRight />
          </a>
          <button
            id="hamburger"
            aria-label="Toggle menu"
            aria-controls="nav"
            aria-expanded={mobile}
            onClick={() => {
              toggle(!mobile)
              set(-1)
            }}
          >
            <Menu />
            <X />
          </button>
        </div>
      </div>
    </header>
  )
}
