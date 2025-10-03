type Props = {
  params: { id: string }
}

export default function BlogIdPage({ params }: Props) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Blog ID: {params.id}</h1>
      <p className="mt-2">
        Ini adalah halaman dinamis berdasarkan <code>id</code>.
      </p>
    </div>
  )
}
