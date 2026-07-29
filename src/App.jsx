import { Route, Routes } from 'react-router-dom'
import { Layout, Page } from './site'
import LoreEntry from './pages/LoreEntry'

const modules = import.meta.glob('./pages/*.jsx', { eager: true })
const pages = Object.entries(modules).map(([file, module]) => ({
  name: file.split('/').pop().replace('.jsx', ''),
  Component: module.default,
}))
const EventPage = pages.find(({ name }) => name === 'Event').Component
const UpcomingEventsPage = pages.find(({ name }) => name === 'UpcomingEvents').Component

function routeName(name) {
  if (name === 'Home') return '/'
  if (name === 'UpcomingEvents') return '/upcoming-events'
  if (name === 'EventTypes') return '/eventypes'
  if (name === 'Lore') return '/loremenu'
  return `/${name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`
}

function App() {
  return <Layout><Routes><Route path="/events/:slug" element={<EventPage />} /><Route path="/lore/:slug" element={<LoreEntry />} />{pages.filter(({ name }) => name !== 'Event' && name !== 'UpcomingEvents' && name !== 'LoreEntry').map(({ name, Component }) => <Route key={name} path={routeName(name)} element={<Component />} />)}<Route path="/events" element={<UpcomingEventsPage />} /><Route path="*" element={<Page title="Page not found" />} /></Routes></Layout>
}

export default App
