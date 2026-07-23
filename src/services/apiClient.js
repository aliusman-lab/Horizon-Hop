import axios from 'axios'

/** Shared axios instance with a sane timeout so a slow/dead API can't hang the UI forever. */
export const apiClient = axios.create({
  timeout: 10000,
})
