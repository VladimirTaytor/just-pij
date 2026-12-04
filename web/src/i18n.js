import { IntlMessageFormat } from 'intl-messageformat'
import { derived, writable } from 'svelte/store'
import en from '../messages/en.json'
import uk from '../messages/uk.json'

const messages = { en, uk }

export const locale = writable('en')

export const format = derived(locale, (language) => {
  return (key, { values } = {}) => {
    const fields = key.split('.')
    const lookup = (dictionary) => fields.reduce((entry, field) => entry?.[field], dictionary)
    const message = lookup(messages[language]) ?? lookup(en) ?? key
    return new IntlMessageFormat(message, language, undefined, {
      ignoreTag: true,
    }).format(values)
  }
})

export function startClient() {
  const savedLocale = document.cookie.match(/(?:^|;\s*)locale=([^;]+)/)?.[1]
  const preference = savedLocale || navigator.language
  locale.set(/^uk(?:[-_]|$)/i.test(preference) ? 'uk' : 'en')

  return locale.subscribe((language) => {
    document.documentElement.lang = language
    const secure = location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `locale=${language}; Path=/; SameSite=Lax${secure}`
  })
}
