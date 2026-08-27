import './App.css'
import { useHealth } from './features/health/useHealth'

function App() {
  const { data, error, loading } = useHealth()
  const apiIsReady = !loading && !error && data?.health.status === 'ok'

  return (
    <main>
      <header className="masthead">
        <span className="mark">B/01</span>
        <span>full-stack field notes</span>
        <span className={`status ${apiIsReady ? '' : 'status-muted'}`}>
          <i /> {loading ? 'checking api' : error ? 'api unavailable' : 'system ready'}
        </span>
      </header>
      <section className="intro">
        <p className="kicker">A considered starting point</p>
        <h1>Build the blog<br /><em>you actually want to read.</em></h1>
        <p className="lede">A fast, typed foundation for publishing ideas, building an audience, and keeping the codebase calm as it grows.</p>
      </section>
      <section className="architecture" aria-label="Project architecture">
        <div className="section-label"><span>01</span><span>the stack</span></div>
        <div className="stack-grid">
          <article><span className="number">01</span><h2>React + Vite</h2><p>Quick feedback, route-level code splitting, and a frontend that stays focused on the reading experience.</p><b>apps/web</b></article>
          <article><span className="number">02</span><h2>GraphQL Yoga</h2><p>A small, standards-first API with one typed contract for posts, authors, tags, and future clients.</p><b>apps/api</b></article>
          <article><span className="number">03</span><h2>PostgreSQL + Drizzle</h2><p>Reliable relational data with migrations you can read, review, and run confidently in every environment.</p><b>packages/db</b></article>
          <article><span className="number">04</span><h2>Shared contracts</h2><p>GraphQL documents and generated types live once, so the web app and API evolve together.</p><b>packages/graphql</b></article>
        </div>
      </section>
      <section className="api-status" aria-live="polite">
        <div className="section-label"><span>02</span><span>live connection</span></div>
        {loading && <p>Connecting to the GraphQL API...</p>}
        {error && <p>Could not reach the GraphQL API. Start it with <code>npm run dev:api</code>.</p>}
        {data && <p>Connected to <strong>{data.health.service}</strong> at {new Date(data.health.timestamp).toLocaleTimeString()}.</p>}
      </section>
      <footer><span>typescript everywhere</span><span>ship small / learn fast</span><span>2026</span></footer>
    </main>
  )
}

export default App
