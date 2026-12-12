import { HttpClient, TimeCampAPI, TimeCampAPIError, parseTimeCampRateLimit } from '../src'

const globalFetch = jest.fn()
global.fetch = globalFetch

const createResponse = (data: unknown, status: number, headers: Record<string, string> = {}) => new Response(
  JSON.stringify(data),
  { status, headers: { 'Content-Type': 'application/json', ...headers } },
)

describe('HttpClient fetch option', () => {
  beforeEach(() => {
    globalFetch.mockReset()
  })

  it('sends every request through the fetch from the config', async () => {
    const configFetch = jest.fn().mockResolvedValue(createResponse({ user_id: '1' }, 200))
    const api = new TimeCampAPI('test-key', { fetch: configFetch })

    await api.user.get()

    expect(configFetch).toHaveBeenCalledWith(
      expect.stringContaining('/me'),
      expect.objectContaining({ method: 'GET' }),
    )
    expect(globalFetch).not.toHaveBeenCalled()
  })

  it('uses the global fetch of the moment of the request when no fetch is given', async () => {
    const client = new HttpClient('test-key')
    const laterFetch = jest.fn().mockResolvedValue(createResponse({ ok: true }, 200))
    global.fetch = laterFetch

    await client.get('me')

    expect(laterFetch).toHaveBeenCalledTimes(1)
    global.fetch = globalFetch
  })
})

describe('TimeCamp rate limit', () => {
  it('adds the rate limit headers to the error of a rejected request', async () => {
    const configFetch = jest.fn().mockResolvedValue(createResponse(
      { Status: { message: 'You have reached your API call limit ' }, Code: 429 },
      429,
      {
        'X-RateLimit-Remaining-Hour': '0',
        'X-RateLimit-Limit-Hour': '360',
        'X-RateLimit-Remaining-Minute': '59',
        'X-RateLimit-Limit-Minute': '60',
      },
    ))
    const client = new HttpClient('test-key', { fetch: configFetch })

    const error = await client.get('entries').catch((caughtError: unknown) => caughtError)

    expect(error).toBeInstanceOf(TimeCampAPIError)
    expect((error as TimeCampAPIError).status).toBe(429)
    expect((error as TimeCampAPIError).rateLimit).toEqual({
      remainingHour: 0,
      limitHour: 360,
      remainingMinute: 59,
      limitMinute: 60,
    })
  })

  it('leaves the rate limit out of an error without rate limit headers', async () => {
    const configFetch = jest.fn().mockResolvedValue({ ok: false, status: 500, json: () => Promise.resolve(null) })
    const client = new HttpClient('test-key', { fetch: configFetch })

    const error = await client.get('entries').catch((caughtError: unknown) => caughtError)

    expect((error as TimeCampAPIError).status).toBe(500)
    expect((error as TimeCampAPIError).rateLimit).toBeUndefined()
  })

  it('reads only the headers that are present and are whole numbers', () => {
    const headers = new Headers({
      'x-ratelimit-remaining-hour': '12',
      'X-RateLimit-Limit-Hour': 'unlimited',
      'X-RateLimit-Limit-Minute': '-1',
    })

    expect(parseTimeCampRateLimit(headers)).toEqual({ remainingHour: 12 })
    expect(parseTimeCampRateLimit(new Headers())).toBeUndefined()
    expect(parseTimeCampRateLimit(undefined)).toBeUndefined()
  })
})
