export default function Hero() {
  return (
    <section className="px-6 md:px-12 py-16 max-w-6xl mx-auto grid gap-8 md:grid-cols-2 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Legal help made simple</h1>
        <p className="mt-6 text-lg text-gray-600">A short description pulled from the Figma artboard. I will replace this with the exact copy and spacing after extracting from Figma.</p>
        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 rounded bg-primary text-white">Get started</button>
          <button className="px-6 py-3 rounded border">Learn more</button>
        </div>
      </div>
      <div className="order-first md:order-last">
        <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          Mockup / image
        </div>
      </div>
    </section>
  )
}
