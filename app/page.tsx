import Header from '../components/Header'
import Hero from '../components/Hero'

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold">More sections coming</h2>
        <p className="mt-4 text-gray-600">I'll implement the remaining sections from the Figma file next (features, cards, footer, etc.).</p>
      </section>
    </>
  )
}
