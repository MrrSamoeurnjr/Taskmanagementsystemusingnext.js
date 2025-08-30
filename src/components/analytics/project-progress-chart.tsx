"use client"

import type { Project } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

interface ProjectProgressChartProps {
  projects: Project[]
}

export function ProjectProgressChart({ projects }: ProjectProgressChartProps) {
  const chartData = projects.map((project) => ({
    name: project.name.length > 15 ? project.name.substring(0, 15) + "..." : project.name,
    completed: project.completedTasks,
    total: project.taskCount,
    percentage: project.taskCount > 0 ? Math.round((project.completedTasks / project.taskCount) * 100) : 0,
  }))

  const chartConfig = {
    completed: {
      label: "Completed Tasks",
      color: "hsl(var(--chart-1))",
    },
    total: {
      label: "Total Tasks",
      color: "hsl(var(--chart-2))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Progress</CardTitle>
        <CardDescription>Task completion across all projects</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
              <YAxis tick={{ fontSize: 12 }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="completed" fill="var(--color-completed)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="total" fill="var(--color-total)" opacity={0.3} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
