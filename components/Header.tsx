export default function Header() {
  return (
    <header className="py-6 px-6 md:px-12 flex items-center justify-between border-b">
      <div className="text-xl font-bold">Legal Bridge</div>
      <nav className="space-x-6 hidden md:flex">
        <a href="#" className="text-gray-700 hover:text-gray-900">Product</a>
        <a href="#" className="text-gray-700 hover:text-gray-900">Pricing</a>
        <a href="#" className="text-gray-700 hover:text-gray-900">Contact</a>
      </nav>
      <div className="md:hidden">☰</div>
    </header>
  )
}
