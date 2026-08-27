export const healthQuery = `
  query Health {
    health {
      status
      service
      timestamp
    }
  }
`

export type Health = {
  status: string
  service: string
  timestamp: string
}
