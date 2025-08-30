"use client"

import type { Task } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

interface ProductivityChartProps {
  tasks: Task[]
}

export function ProductivityChart({ tasks }: ProductivityChartProps) {
  // Generate productivity data for the last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    return date
  })

  const chartData = last7Days.map((date) => {
    const dayTasks = tasks.filter((task) => {
      const taskDate = new Date(task.updatedAt)
      return taskDate.toDateString() === date.toDateString() && task.status === "completed"
    })

    return {
      date: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
      completed: dayTasks.length,
      created: Math.floor(Math.random() * 5) + 1, // Mock data for created tasks
    }
  })

  const chartConfig = {
    completed: {
      label: "Completed Tasks",
      color: "hsl(var(--chart-1))",
    },
    created: {
      label: "Created Tasks",
      color: "hsl(var(--chart-2))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Productivity</CardTitle>
        <CardDescription>Task completion and creation over the last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="completed"
                stackId="1"
                stroke="var(--color-completed)"
                fill="var(--color-completed)"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="created"
                stackId="1"
                stroke="var(--color-created)"
                fill="var(--color-created)"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
