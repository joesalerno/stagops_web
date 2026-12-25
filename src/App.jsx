import { Route, Routes } from 'react-router-dom'
import { Layout, Page } from './site'
import LoreEntry from './pages/LoreEntry'
import MediaEvent from './pages/MediaEvent'
import Antlers from './pages/Antlers'
import EventTypeArchive from './pages/EventTypeArchive'

const modules = import.meta.glob('./pages/*.jsx', { eager: true })
const pages = Object.entries(modules).map(([file, module]) => ({
  name: file.split('/').pop().replace('.jsx', ''),
  Component: module.default,
}))
const HomePage = pages.find(({ name }) => name === 'Home').Component
const EventPage = pages.find(({ name }) => name === 'Event').Component
const UpcomingEventsPage = pages.find(({ name }) => name === 'UpcomingEvents').Component
const excludedPages = new Set(['Event', 'UpcomingEvents', 'LoreEntry', 'MediaEvent', 'Antlers', 'EventTypeArchive'])

function routeName(name) {
  if (name === 'Home') return '/'
  if (name === 'UpcomingEvents') return '/upcoming-events'
  if (name === 'EventTypes') return '/eventypes'
  if (name === 'Lore') return '/loremenu'
  return `/${name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`
}

function App() {
  return <Layout><Routes><Route path="/home" element={<HomePage />} /><Route path="/events/:slug" element={<EventPage />} /><Route path="/eventypes/:slug" element={<EventTypeArchive />} /><Route path="/lore/:slug" element={<LoreEntry />} /><Route path="/antlers" element={<Antlers />} /><Route path="/antlers/gallery" element={<LoreEntry />} /><Route path="/media/:slug" element={<MediaEvent />} />{pages.filter(({ name }) => !excludedPages.has(name)).map(({ name, Component }) => <Route key={name} path={routeName(name)} element={<Component />} />)}<Route path="/upcoming-events" element={<UpcomingEventsPage />} /><Route path="/events" element={<UpcomingEventsPage />} /><Route path="/:loreSlug" element={<LoreEntry />} /><Route path="*" element={<Page title="Page not found" />} /></Routes></Layout>
}

export default App
