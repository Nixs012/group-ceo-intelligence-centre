/** @jest-environment node */

import { NextRequest } from 'next/server'
import { middleware } from './middleware'

describe('authenticated route middleware', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('redirects requests without a session cookie to sign-in', async () => {
    const response = await middleware(new NextRequest('http://localhost:3000/company-portfolio'))

    expect(response.headers.get('location')).toContain('/login?returnTo=%2Fcompany-portfolio')
  })

  it('allows only sessions accepted by the API', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue(new Response(null, { status: 200 }))
    const request = new NextRequest('http://localhost:3000/company-portfolio', {
      headers: { cookie: 'gcic_session=valid-token' },
    })

    const response = await middleware(request)

    expect(response.status).toBe(200)
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/auth/me'),
      expect.objectContaining({
        headers: { cookie: 'gcic_session=valid-token' },
        cache: 'no-store',
      }),
    )
  })

  it('redirects expired or revoked sessions and clears their cookie', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue(new Response(null, { status: 401 }))
    const request = new NextRequest('http://localhost:3000/company-portfolio', {
      headers: { cookie: 'gcic_session=expired-token' },
    })

    const response = await middleware(request)

    expect(response.headers.get('location')).toContain('/login')
    expect(response.headers.get('set-cookie')).toContain('gcic_session=')
  })

  it('fails closed when the authentication API is unavailable', async () => {
    jest.spyOn(global, 'fetch').mockRejectedValue(new Error('API unavailable'))
    const request = new NextRequest('http://localhost:3000/company-portfolio', {
      headers: { cookie: 'gcic_session=unknown-token' },
    })

    const response = await middleware(request)

    expect(response.headers.get('location')).toContain('/login')
  })
})
