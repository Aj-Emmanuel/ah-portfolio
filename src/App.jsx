import ChartBackground from './components/ChartBackground'
import Nav        from './components/Nav'
import Hero       from './components/Hero'
import Work       from './components/Work'
import About      from './components/About'
import Experience from './components/Experience'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <>
      <ChartBackground />
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
