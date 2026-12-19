// The same loader runs on www and /docs. No tag or measurement request before permission.
;(() => {
  'use strict'
  const host = 'https://www.growmax.io'
  const local = location.hostname === '127.0.0.1' || location.hostname === 'localhost'
  if ((!local && location.origin !== host) || window.growmaxInsightsLoaded || window.top !== window) return
  window.growmaxInsightsLoaded = true
  const portal = 'https://signup.growmaxai.com/'
  const stream = 'G-6BRERV4M0J'
  const settings = 'growmax.analytics.1'
  const visit = 'growmax.visit.1'
  const day = 86400000
  const signal = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'
  const read = () => {
    try { return JSON.parse(localStorage.getItem(settings)) || {} } catch { return {} }
  }
  const store = (value) => {
    try { localStorage.setItem(settings, JSON.stringify(value)) } catch { /* Use the current page only. */ }
  }
  const permitted = choice => choice.allowed === true && choice.expires > Date.now() && !!choice.receipt && !signal()
  let choice = read()
  let entry, client, session, ticket, ticketPage, current, refresh, panel
  const optedIn = () => window.growmaxAnalyticsAllowed === true && permitted(choice)
  const path = () => {
    const p = location.pathname
    if (p === '/docs' || p.startsWith('/docs/')) return p.endsWith('/') ? p : p + '/'
    return p.length > 1 ? p.replace(/\/$/, '') : p
  }
  const label = p => p.length <= 100 ? p : p.slice(0,48) + '...' + p.slice(-49)
  const planName = slug => slug[0].toUpperCase() + slug.slice(1)
  function send(body) {
    return fetch(portal + 'api/measurement', {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
      redirect: 'error', keepalive: body.action === 'forget',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(body)
    })
  }
  function gtag() { (window.dataLayer ||= []).push(arguments) }
  function consent(enabled) {
    window.growmaxAnalyticsAllowed = enabled
    window.dispatchEvent(new CustomEvent('growmax:consent'))
  }
  function revoke(old) {
    clearTimeout(refresh)
    ticket = client = session = entry = undefined
    const reload = window.growmaxAnalyticsAllowed
    window['ga-disable-' + stream] = true
    consent(false)
    try {
      sessionStorage.removeItem(visit)
      for (const pair of document.cookie.split(';')) {
        const key = pair.trim().split('=')[0]
        if (!/^_ga(?:_\w+)?$/.test(key)) continue
        for (const suffix of ['', '; Domain=.growmax.io', '; Domain=www.growmax.io'])
          document.cookie = key + '=; Max-Age=0; Path=/; SameSite=Lax' + suffix
      }
    } catch { /* Cookie storage can be disabled. */ }
    if (old.receipt) send({ action: 'forget', receipt: old.receipt }).catch(() => {})
    if (reload) location.reload()
  }
  function rememberVisit() {
    let previous
    try { previous = JSON.parse(sessionStorage.getItem(visit)) } catch {}
    entry = previous?.seen > Date.now() - 30 * 60000 && typeof previous.page === 'string' ? previous.page : current
    try { sessionStorage.setItem(visit, JSON.stringify({page:entry, seen:Date.now()})) } catch {}
  }
  async function prepare() {
    if (!optedIn() || !client) return
    const page = current, receipt = choice.receipt
    try {
      const response = await send({ action:'issue', consent:true, client, session, entry, page, receipt })
      if (response.status !== 200) return
      const result = await response.json()
      if (page !== current || !optedIn() || receipt !== choice.receipt || !/^[-_a-zA-Z0-9]{50,1700}$/.test(result.ticket)) return
      ticket = result.ticket
      ticketPage = page
      clearTimeout(refresh)
      refresh = setTimeout(() => { if (!document.hidden) identify() }, 30*60000)
    } catch { /* Signup always works with its original, undecorated link. */ }
  }
  function identify() {
    if (!optedIn()) return
    gtag('get', stream, 'client_id', id => {
      if (!optedIn() || !/^\d{1,15}\.\d{9,11}$/.test(id)) return
      client = id
      gtag('get', stream, 'session_id', value => { session = Number(value) || undefined; prepare() })
    })
  }
  function changed() {
    if (!optedIn() || current === path()) return
    current = path()
    ticket = undefined
    rememberVisit()
    gtag('set', {page_location:host + current})
    identify()
  }
  function start() {
    if (window.growmaxAnalyticsAllowed || !permitted(choice)) return
    window['ga-disable-' + stream] = false
    current = path()
    rememberVisit()
    // The old GTM container also has non-analytics tags. Load only this Google measurement stream.
    gtag('consent', 'default', { analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied' })
    gtag('js', new Date())
    let referrer = ''
    try { referrer = new URL(document.referrer).origin + '/' } catch {}
    gtag('config', stream, { page_location: host + current, page_referrer:referrer,
      allow_google_signals:false, allow_ad_personalization_signals:false, cookie_expires:90*86400 })
    const script = document.createElement('script')
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + stream
    script.async = true
    script.referrerPolicy = 'no-referrer'
    document.head.append(script)
    consent(true)
    identify()
    for (const method of ['pushState','replaceState']) {
      const original = history[method]
      history[method] = function () {
        const result = original.apply(this, arguments)
        changed()
        return result
      }
    }
    window.addEventListener('popstate', changed)
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !permitted(choice)) revoke(choice)
      else if (!document.hidden) identify()
    })
  }
  function choose(allowed) {
    panel?.remove()
    if (allowed && optedIn()) return
    const old = choice
    choice = {allowed, expires: Date.now()+180*day}
    if (allowed) choice.receipt = crypto.randomUUID()
    store(choice)
    if (allowed) start()
    else revoke(old)
  }
  function preferences(manual) {
    panel?.remove()
    panel = document.createElement('div')
    const root = panel.attachShadow({mode:'open'})
    root.innerHTML = '<style>' +
      ':host{all:initial;position:fixed;z-index:2147483600;inset:auto auto max(16px,env(safe-area-inset-bottom)) 16px;width:min(382px,calc(100vw - 32px));color-scheme:light}' +
      'section{background:#fff;color:#17181b;border:1px solid #dcdde1;border-radius:17px;padding:18px;box-shadow:0 6px 36px #1628401c;font:14px/1.45 Geist,system-ui,sans-serif;max-height:60vh;overflow:auto}' +
      'h2{font-size:16px;letter-spacing:-.4px;margin:0;display:flex;gap:8px;align-items:center}h2::before{content:"";height:9px;width:9px;border-radius:50%;background:#ff3029}' +
      'p{margin:6px 0 14px;color:#555965}a{color:inherit;text-underline-offset:2px}.actions{display:flex;gap:10px}' +
      'button{background:#f6f7f9;color:#17181b;font:inherit;font-weight:550;flex:1;border:1px solid #dcdde1;border-radius:9px;min-height:41px;cursor:pointer}button:hover{background:#eaecf0}button:focus-visible,a:focus-visible{outline:2px solid #1747c8;outline-offset:1px}' +
      '@media(max-width:480px){section{padding:14px;font-size:13px}p{margin:4px 0 10px}}</style>' +
      '<section role="region" aria-label="Analytics preferences"><h2>Help improve Growmax</h2>' +
      '<p>' + (signal() ? 'Your browser asks us to keep analytics off. We respect that choice.' :
        (optedIn() ? 'Analytics is on. ' : '') +
        'May we use Google Analytics and Vercel to measure performance and see which pages lead to signups and first payments?') +
      ' <a href="/privacy#analytics">Privacy details</a></p><div class="actions">' +
      (signal() ? '<button id="close">Close</button>' :
        '<button id="no">' + (optedIn()?'Turn off':'Decline') + '</button><button id="yes">' + (optedIn()?'Keep on':'Allow analytics') + '</button>') +
      '</div></section>'
    root.querySelector('#no')?.addEventListener('click', () => choose(false))
    root.querySelector('#yes')?.addEventListener('click', () => choose(true))
    root.querySelector('#close')?.addEventListener('click', () => panel.remove())
    root.addEventListener('keydown', e => { if(e.key==='Escape') panel.remove() })
    document.body.append(panel)
    if (manual) root.querySelector('button')?.focus()
  }
  function place(link) {
    if (current.startsWith('/docs/')) return link.closest('footer') ? 'docs_footer' : link.closest('nav,.navbar') ? 'docs_header' : 'docs_content'
    return link.dataset.signup || (link.closest('footer') ? 'footer' : link.closest('.prose') ? 'article_text' : 'other')
  }
  function clicked(event) {
    if (event.defaultPrevented || !(event.target instanceof Element)) return
    if (event.target.closest('[data-analytics-preferences]')) {
      event.preventDefault()
      preferences(true)
      return
    }
    if (!optedIn() || event.altKey || event.button > 1) return
    const link = event.target.closest('a')
    if (!link || link.origin + link.pathname !== portal || !/^(?:\?plan=(?:solo|commerce|growth|scale))?$/.test(link.search) || link.hash) return
    changed()
    const plan = new URL(link.href).searchParams.get('plan') || 'default'
    const placement = place(link)
    const page_type = current==='/'?'home':current.startsWith('/blog/')?'article':current.startsWith('/docs/')?'docs':
      current.startsWith('/comparisons/')?'comparison':current==='/pricing'?'pricing':'page'
    const data = {page_type,placement,plan}
    gtag('event','signup_click',{...data,send_to:stream,entry_page:label(entry),signup_page:label(current),
      signup_placement:placement,growmax_plan:planName(plan),page_location:host+current})
    window.dispatchEvent(new CustomEvent('growmax:signup-click',{detail:data}))
    // Leave the DOM href clean for link telemetry, crawlers and copied links.
    if (!ticket || ticketPage !== current) return
    const target = new URL(link.href)
    target.hash = new URLSearchParams({gm:ticket,via:placement}).toString()
    event.preventDefault()
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button===1 || link.target==='_blank')
      window.open(target.href,'_blank','noopener')
    else location.assign(target.href)
  }
  function docsPreferences() {
      const footer = document.querySelector('footer .container') || document.querySelector('footer')
      if (footer && !footer.querySelector('[data-analytics-preferences]')) {
        const link = document.createElement('a')
        link.href = '/privacy#analytics'
        link.dataset.analyticsPreferences = ''
        link.textContent = 'Analytics preferences'
        link.style.cssText = 'display:block;text-align:center;color:inherit;text-decoration:underline;margin-top:10px'
        footer.append(link)
      }
  }
  function ready() {
    if (path().startsWith('/docs/')) {
      // Documentation re-renders its footer on hydration and client-side transitions.
      const mount = () => {
        docsPreferences()
        new MutationObserver(docsPreferences).observe(document.body,{childList:true,subtree:true})
      }
      if (document.readyState === 'complete') mount()
      else window.addEventListener('load', mount, {once:true})
    }
    if (signal() && choice.allowed) choose(false)
    else if (permitted(choice)) start()
    else if (!signal() && !(choice.expires > Date.now())) preferences(false)
  }
  document.addEventListener('click', clicked)
  document.addEventListener('auxclick', clicked)
  window.addEventListener('storage', e => {
    if (e.key !== settings && e.key !== null) return
    const old = choice
    choice = read()
    panel?.remove()
    if (permitted(choice)) start()
    else if (old.allowed) revoke(old)
  })
  window.addEventListener('pageshow', e => {
    if (e.persisted && choice.allowed && !permitted(read())) revoke(choice)
  })
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',ready,{once:true})
  else ready()
})()
