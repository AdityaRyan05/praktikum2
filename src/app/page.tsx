import Navbar from './components/Navbar'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="p-8">
        <h1 className="text-3xl font-bold">Selamat datang di Praktikum 2</h1>
        <p className="mt-4">Navbar sudah tampil di halaman Home.</p>
      </main>
    </>
  )
}
