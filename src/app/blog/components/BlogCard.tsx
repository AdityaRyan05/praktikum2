'use client'

type Props = { id: string; title: string }

export default function BlogCard({ id, title }: Props) {
  return (
    <div className="max-w-md p-4 border rounded shadow hover:shadow-lg transition">
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-gray-600">ID: {id}</p>
      <p className="mt-2">Ringkasan singkat artikel {title}.</p>
    </div>
  )
}
