import { createContext } from 'react'

/** Path of the page being built, without a trailing slash, like links in the menus: `/pib/about` */
export const PathnameContext = createContext('/')
