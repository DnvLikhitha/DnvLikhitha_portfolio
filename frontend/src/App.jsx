import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { About, Experience, Skills, Education, Achievements, Contact } from './components/Sections'

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="skip">Skip to content</a>
        <Navigation />
        <main id="main">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Education />
          <Achievements />
        </main>
        <Contact />
      </MotionConfig>
    </LazyMotion>
  )
}
