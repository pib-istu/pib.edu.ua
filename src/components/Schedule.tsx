import { Files } from './Files'

/** Renders an empty list: only the server knows the files, so `Schedule.client.ts` loads them in the browser */
export default () => <Files files={[]} data-schedule />
