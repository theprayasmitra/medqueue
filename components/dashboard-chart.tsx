"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

const data = [
  { name: "Mon", patients: 186 },
  { name: "Tue", patients: 205 },
  { name: "Wed", patients: 237 },
  { name: "Thu", patients: 173 },
  { name: "Fri", patients: 209 },
  { name: "Sat", patients: 214 },
  { name: "Sun", patients: 247 },
]

export function DashboardChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="patients" fill="#2563eb" />
      </BarChart>
    </ResponsiveContainer>
  )
}
