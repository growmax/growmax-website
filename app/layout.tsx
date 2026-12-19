import { preview } from '@/lib/site/preview'
import { Signup } from '@/components/site/Signup'
import SignupEvents from '@/components/site/SignupEvents'
import type { Metadata } from 'next'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Nav from '@/components/site/Nav'
import { JsonLd, organization, identity } from '@/lib/site/seo'
import { BASE_URL } from '@/lib/seo/indexableRoutes'
import { ArrowUp } from 'lucide-react'
import './globals.css'
import './site.css'
import './proof.css'
import './market.css'
import './walkthrough.css'
import './sun.css'
import './signup.css'
export const metadata: Metadata = { metadataBase: new URL(BASE_URL), icons: { icon: '/favicon.png' } }
import { workflow, showWorkspace } from '@/lib/site/workflow'
const groups = [
  [
    'Platform',
    ['Growmax overview', '/revenue-platform'],
    ['All features', '/features'],
    ['B2B ecommerce', '/b2b-ecommerce'],
    ['Rep app', '/sales-rep-app'],
    ['Customer app', '/customer-app'],
    ['Dealer portal', '/dealer-portal-software'],
    ['Orders', '/order-management'],
    ['Inventory', '/inventory-management'],
    ['Purchasing', '/purchase-order-management'],
    ['Quotations', '/quote-management'],
    ['Collections', '/invoicing-and-collections'],
  ],
  [
    'Minori AI',
    ['Meet Minori', '/minori-ai'],
    ['Enquiry to quote', '/ai-quoting'],
    ['Sales', '/ai-teammates/sales'],
    ['Marketing', '/ai-teammates/marketing'],
    ['Operations', '/ai-teammates/operations'],
    ['Agents', '/minori-ai/commerce-agents'],
    ['Connect your AI', '/minori-ai/connect'],
  ],
  [
    'Explore',
    ['Pricing', '/pricing'],
    ['Industries', '/industries'],
    ['For distributors', '/b2b-ecommerce-for-distributors'],
    ['For manufacturers', '/b2b-ecommerce-for-manufacturers'],
    ['SAP integration', '/sap-integration'],
    ['Partner commerce', '/revenue-platform/partner-commerce'],
    ['Order booking', '/sales-order-booking-app'],
    ['Spare parts', '/solutions/spare-parts-ecommerce'],
    ['Compare platforms', '/revenue-platform/compare'],
    ['Growmax and AI chats', '/compare/ai-assistants'],
    [showWorkspace ? 'Live workspace' : 'See Growmax', workflow('overview')],
  ],
  [
    'Resources',
    ['Articles', '/blog'],
    ['Customer stories', '/customers'],
    ['Documentation', '/docs/'],
    ['Developers', '/docs/developers/'],
    ['About us', '/company/about'],
    ['Write for us', '/write-for-us'],
    ['Talk to our team', '/demo'],
  ],
] as const
export default function Layout({ children }: { children: React.ReactNode }) {
  const analytics = process.env.NODE_ENV === 'production' && !preview
  return (
    <html lang="en">
      <head>
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <link rel="preload" href="/always/geist.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="/always/instrument.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        {analytics && (
          <>
            <Script
              id="gtm"
              strategy="lazyOnload"
            >{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-WGDCWGV');`}</Script>
            <noscript>
              <iframe hidden src="https://www.googletagmanager.com/ns.html?id=GTM-WGDCWGV" />
            </noscript>
            <Analytics />
            <SignupEvents />
            <SpeedInsights />
          </>
        )}
        <JsonLd
          items={[
            organization,
            {
              '@type': 'WebSite',
              '@id': BASE_URL + '/#website',
              name: 'Growmax',
              url: BASE_URL + '/',
              publisher: identity,
            },
          ]}
        />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <footer className="shell bottom">
          <div className="footmap">
            <div>
              <a href="/" className="brand">
                <img src="/logo-color.png" width="450" height="96" alt="Growmax" />
              </a>
              <p>AI sales and commerce for distributors and manufacturers.</p>
              <Signup place="footer" label="Create a workspace" className="footer-signup" />
            </div>
            {groups.map(([group, ...links]) => (
              <div key={group}>
                <b>{group}</b>
                {links.map(([title, url]) => (
                  <a key={url} href={url}>
                    {title}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="copyright">
            <span>© {new Date().getFullYear()} Growmax</span>
            <a href="/privacy">Privacy</a>
            <a href="/terms-of-service">Terms</a>
            <a href="/feed.xml">RSS</a>
            <a href="#top">
              Back to top <ArrowUp />
            </a>
          </div>
        </footer>
      </body>
    </html>
  )
}
