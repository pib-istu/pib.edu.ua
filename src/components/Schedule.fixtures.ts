/** MooTools replaces it with its own class when legacy scripts load */
const NativeRequest = Request

export const SCHEDULE_URL = 'https://pib.edu.ua/api/schedule-files/'

export const SCHEDULE_FILES = [
  {
    name: 'Розклад занять 1 курс',
    ext: 'xlsx',
    url: '/media/schedule/1.xlsx',
  },
  {
    name: 'Розклад занять 2 курс',
    ext: 'pdf',
    url: '/media/schedule/2.pdf',
  },
  {
    name: 'Розклад заліково-екзаменаційної сесії для студентів заочної форми навчання',
    ext: 'doc',
    url: '/media/schedule/3.doc',
  },
]

/** Answers only the request that the server supports */
export const createScheduleServer =
  (createResponse: () => Response): typeof fetch =>
  (input, init) =>
    // Errors thrown here become rejections, as in the real `fetch`
    new Promise((resolve) => {
      const { method, url } = new NativeRequest(input, init)

      if (method !== 'GET' || url !== SCHEDULE_URL)
        throw new TypeError(`Unexpected request: ${method} ${url}`)

      resolve(createResponse())
    })
