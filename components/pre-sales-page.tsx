"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Clock, Users, CheckCircle } from "lucide-react"

// Mock data
const leadsReceivedData = [
  { day: "01/12", quentes: 45, mornos: 32 },
  { day: "02/12", quentes: 52, mornos: 28 },
  { day: "03/12", quentes: 38, mornos: 41 },
  { day: "04/12", quentes: 61, mornos: 35 },
  { day: "05/12", quentes: 49, mornos: 38 },
  { day: "06/12", quentes: 55, mornos: 42 },
  { day: "07/12", quentes: 43, mornos: 29 },
]

const temperatureData = [
  { name: "Quentes", value: 65, color: "hsl(var(--chart-1))" },
  { name: "Mornos", value: 35, color: "hsl(var(--chart-2))" },
]

const classificationData = [
  { name: "Bacon", value: 145 },
  { name: "Brinde", value: 89 },
  { name: "Premium", value: 67 },
  { name: "Standard", value: 54 },
  { name: "Básico", value: 32 },
]

const lossReasonsData = [
  { reason: "Não tem interesse", count: 45 },
  { reason: "Preço muito alto", count: 32 },
  { reason: "Não é decisor", count: 28 },
  { reason: "Timing inadequado", count: 21 },
  { reason: "Concorrente escolhido", count: 18 },
]

export function PreSalesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Análise de Pré-vendas (SDR)</h1>
        <p className="text-muted-foreground mt-2">
          Acompanhe o volume, qualidade e eficiência da primeira etapa do funil de vendas
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Médio 1ª Resposta</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">2.4h</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↓ 12%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Médio Passagem</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">1.8 dias</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↓ 8%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa Qualificação Correta</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">87.3%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 5%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">387</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 15%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads Received Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Visão Geral dos Leads Recebidos</CardTitle>
            <CardDescription>Quantidade de leads recebidos por dia, separados por temperatura</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                quentes: {
                  label: "Leads Quentes",
                  color: "hsl(var(--chart-1))",
                },
                mornos: {
                  label: "Leads Mornos",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={leadsReceivedData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="quentes"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--chart-1))" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="mornos"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--chart-2))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Temperature Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Temperatura</CardTitle>
            <CardDescription>Divisão percentual entre leads quentes e mornos</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                quentes: {
                  label: "Quentes",
                  color: "hsl(var(--chart-1))",
                },
                mornos: {
                  label: "Mornos",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={temperatureData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {temperatureData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Classification Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Leads por Classificação</CardTitle>
            <CardDescription>Quantidade total de leads por tipo de classificação</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Quantidade",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classificationData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={80} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Loss Reasons Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Principais Motivos de Perda</CardTitle>
            <CardDescription>Motivos mais frequentes de perda de leads nesta etapa</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Quantidade",
                  color: "hsl(var(--chart-4))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={lossReasonsData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="reason" type="category" width={120} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="hsl(var(--chart-4))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
