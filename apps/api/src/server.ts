import { createServer } from 'node:http'
import { createYoga, createSchema } from 'graphql-yoga'

const typeDefs = /* GraphQL */ `
  type Query {
    health: Health!
  }

  type Health {
    status: String!
    service: String!
    timestamp: String!
  }
`

const resolvers = {
  Query: {
    health: () => ({
      status: 'ok',
      service: 'blog-api',
      timestamp: new Date().toISOString(),
    }),
  },
}

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: '/graphql',
})

const port = Number(process.env.PORT ?? 4000)

createServer(yoga).listen(port, () => {
  console.log(`GraphQL API running at http://localhost:${port}/graphql`)
})
