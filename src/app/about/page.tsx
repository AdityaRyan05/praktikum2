import Navbar from '../components/Navbar'
import Card from './components/Card'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="p-8">
        <h1 className="text-2xl font-bold mb-4">About</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card title="Card 1" description="Deskripsi singkat untuk card 1." />
          <Card title="Card 2" description="Deskripsi singkat untuk card 2." />
          <Card title="Card 3" description="Deskripsi singkat untuk card 3." />
        </div>
      </main>
    </>
  )
}
