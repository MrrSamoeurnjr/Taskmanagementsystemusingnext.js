"use client"

import type { Task } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"

interface TaskDistributionChartProps {
  tasks: Task[]
}

export function TaskDistributionChart({ tasks }: TaskDistributionChartProps) {
  const todoTasks = tasks.filter((task) => task.status === "todo").length
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length
  const completedTasks = tasks.filter((task) => task.status === "completed").length

  const chartData = [
    { name: "To Do", value: todoTasks, color: "hsl(var(--chart-1))" },
    { name: "In Progress", value: inProgressTasks, color: "hsl(var(--chart-2))" },
    { name: "Completed", value: completedTasks, color: "hsl(var(--chart-3))" },
  ].filter((item) => item.value > 0)

  const chartConfig = {
    todo: {
      label: "To Do",
      color: "hsl(var(--chart-1))",
    },
    inProgress: {
      label: "In Progress",
      color: "hsl(var(--chart-2))",
    },
    completed: {
      label: "Completed",
      color: "hsl(var(--chart-3))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Status Distribution</CardTitle>
        <CardDescription>Breakdown of tasks by current status</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="flex justify-center space-x-6 mt-4">
          {chartData.map((item) => (
            <div key={item.name} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm font-medium">{item.name}</span>
              <span className="text-sm text-muted-foreground">({item.value})</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
