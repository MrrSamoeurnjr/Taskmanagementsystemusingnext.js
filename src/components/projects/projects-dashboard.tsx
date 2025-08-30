"use client"

import { useState } from "react"
import type { Project, Task } from "@/lib/types"
import { mockProjects, mockTasks } from "@/lib/mock-data"
import { ProjectCard } from "./project-card"
import { ProjectDetail } from "./project-detail"
import { CreateProjectDialog } from "./create-project-dialog"
import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard"
import { useAuth } from "@/lib/auth-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Circle, BarChart3 } from "lucide-react"

export function ProjectsDashboard() {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const { user } = useAuth()

  const handleCreateProject = (projectData: { name: string; description: string; color: string }) => {
    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      name: projectData.name,
      description: projectData.description,
      color: projectData.color,
      createdAt: new Date(),
      updatedAt: new Date(),
      ownerId: user?.id || "1",
      taskCount: 0,
      completedTasks: 0,
    }

    setProjects((prev) => [newProject, ...prev])
  }

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
  }

  const handleUpdateProject = (projectId: string, updates: Partial<Project>) => {
    setProjects((prev) => prev.map((project) => (project.id === projectId ? { ...project, ...updates } : project)))

    // Update selected project if it's the one being updated
    if (selectedProject && selectedProject.id === projectId) {
      setSelectedProject((prev) => (prev ? { ...prev, ...updates } : null))
    }
  }

  if (selectedProject) {
    return (
      <ProjectDetail
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
        onUpdateProject={handleUpdateProject}
      />
    )
  }

  const activeProjects = projects.filter((p) => p.completedTasks < p.taskCount || p.taskCount === 0)
  const completedProjects = projects.filter((p) => p.completedTasks === p.taskCount && p.taskCount > 0)

  return (
    <Tabs defaultValue="projects" className="space-y-6">
      <TabsList>
        <TabsTrigger value="projects" className="flex items-center space-x-2">
          <Circle className="h-4 w-4" />
          <span>Projects</span>
        </TabsTrigger>
        <TabsTrigger value="analytics" className="flex items-center space-x-2">
          <BarChart3 className="h-4 w-4" />
          <span>Analytics</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="projects" className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h2>
            <p className="text-muted-foreground">Manage and track your project progress</p>
          </div>
          <CreateProjectDialog onCreateProject={handleCreateProject} />
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <Circle className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No projects yet</h3>
            <p className="text-muted-foreground mb-4">Get started by creating your first project</p>
            <CreateProjectDialog onCreateProject={handleCreateProject} />
          </div>
        ) : (
          <div className="space-y-8">
            {activeProjects.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  Active Projects ({activeProjects.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} onClick={() => handleProjectClick(project)} />
                  ))}
                </div>
              </div>
            )}

            {completedProjects.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  Completed Projects ({completedProjects.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {completedProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} onClick={() => handleProjectClick(project)} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </TabsContent>

      <TabsContent value="analytics">
        <AnalyticsDashboard projects={projects} tasks={tasks} />
      </TabsContent>
    </Tabs>
  )
}
