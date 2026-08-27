import { gql, useQuery } from '@apollo/client'
import { healthQuery, type Health } from '@blog/graphql'

type HealthQueryData = {
  health: Health
}

export function useHealth() {
  return useQuery<HealthQueryData>(gql(healthQuery))
}