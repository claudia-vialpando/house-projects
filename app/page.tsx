'use client'
import { useState } from 'react'

type Project = {
  id: number
  title: string
  description: string
  status: 'planned' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  budget?: string
  room?: string
}

const projects: Project[] = [
  { id: 1, title: "Barn Heater Upgrade", description: "Replace old heater with smart thermostat integration for morning workouts", status: "in-progress", priority: "high", budget: "$800", room: "Barn" },
  { id: 2, title: "Front Door Smart Lock", description: "Battery replacement + potential upgrade to WiFi lock", status: "planned", priority: "high", budget: "$200", room: "Entry" },
  { id: 3, title: "Backyard Landscaping", description: "Native plants, xeriscaping for low water usage", status: "planned", priority: "medium", budget: "$2,500", room: "Outdoor" },
  { id: 4, title: "Garage Organization", description: "Wall-mounted tool storage, bike hooks, workbench", status: "planned", priority: "low", budget: "$600", room: "Garage" },
  { id: 5, title: "Kitchen Backsplash", description: "Modern tile backsplash behind stove and counter", status: "planned", priority: "medium", budget: "$1,200", room: "Kitchen" },
  { id: 6, title: "Z-Wave Shade Install", description: "Motorized shades for master bedroom and office", status: "planned", priority: "low", budget: "$1,800", room: "Bedroom" },
]

const statusColors = {
  'planned': 'bg-zinc-700/50 text-zinc-300',
  'in-progress': 'bg-amber-500/20 text-amber-400',
  'completed': 'bg-emerald-500/20 text-emerald-400'
}

const priorityColors = {
  'low': 'border-zinc-600',
  'medium': 'border-blue-500/50',
  'high': 'border-rose-500/50'
}

export default function Home() {
  const [filter, setFilter] = useState<string>('all')
  
  const filtered = filter === 'all' ? projects : projects.filter(p => p.status === filter)
  
  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                House Projects
              </h1>
              <p className="text-xs text-zinc-500">410 N 15th St</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
              🏠
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          {['all', 'planned', 'in-progress', 'completed'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                filter === s 
                  ? 'bg-white text-black' 
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10'
              }`}
            >
              {s === 'all' ? 'All' : s.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-2xl mx-auto px-4 pb-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-white">{projects.length}</div>
            <div className="text-xs text-zinc-500">Total</div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-amber-400">{projects.filter(p => p.status === 'in-progress').length}</div>
            <div className="text-xs text-zinc-500">Active</div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-emerald-400">{projects.filter(p => p.status === 'completed').length}</div>
            <div className="text-xs text-zinc-500">Done</div>
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="max-w-2xl mx-auto px-4 space-y-3">
        {filtered.map(project => (
          <div 
            key={project.id}
            className={`glass rounded-2xl p-4 border-l-4 ${priorityColors[project.priority]} card-glow transition-all duration-300`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white truncate">{project.title}</h3>
                <p className="text-sm text-zinc-400 mt-1 line-clamp-2">{project.description}</p>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[project.status]}`}>
                    {project.status.replace('-', ' ')}
                  </span>
                  {project.room && (
                    <span className="px-2.5 py-1 rounded-full text-xs bg-blue-500/10 text-blue-400">
                      {project.room}
                    </span>
                  )}
                </div>
              </div>
              {project.budget && (
                <div className="text-right shrink-0">
                  <div className="text-lg font-bold text-white">{project.budget}</div>
                  <div className="text-xs text-zinc-500">budget</div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="max-w-2xl mx-auto px-4 pt-8 text-center">
        <p className="text-xs text-zinc-600">Built with 🐙 by Claudia</p>
      </div>
    </main>
  )
}
