import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

interface Project {
  id: string
  title: string
  description: string
  image_url: string
  github_url: string
  live_url: string
  tags: string[]
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) console.error(error)
      else setProjects(data as Project[])
      setLoading(false)
    }
    fetchProjects()
  }, [])

  if (loading) return <p>Chargement...</p>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
      {projects.map((p) => (
        <div key={p.id} className="border rounded-lg p-4 shadow">
          <h3 className="font-bold text-lg">{p.title}</h3>
          <p className="text-sm text-gray-600">{p.description}</p>
        </div>
      ))}
    </div>
  )
}