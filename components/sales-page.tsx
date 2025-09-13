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
  ComposedChart,
} from "recharts"
import { DollarSign, Target, TrendingUp, Users, Clock, Award } from "lucide-react"

// Mock data for sales page
const salesFunnelData = [
  { stage: "Leads Qualificados", count: 387, percentage: 100 },
  { stage: "Propostas Enviadas", count: 156, percentage: 40.3 },
  { stage: "Negociações", count: 89, percentage: 23.0 },
  { stage: "Fechamentos", count: 34, percentage: 8.8 },
]

const conversionData = [
  { month: "Jul", leads: 320, propostas: 128, fechamentos: 25 },
  { month: "Ago", leads: 356, propostas: 142, fechamentos: 28 },
  { month: "Set", leads: 298, propostas: 119, fechamentos: 22 },
  { month: "Out", leads: 387, propostas: 156, fechamentos: 34 },
  { month: "Nov", leads: 412, propostas: 165, fechamentos: 38 },
  { month: "Dez", leads: 445, propostas: 178, fechamentos: 42 },
]

const revenueData = [
  { month: "Jul", receita: 125000, meta: 150000 },
  { month: "Ago", receita: 142000, meta: 150000 },
  { month: "Set", receita: 118000, meta: 150000 },
  { month: "Out", receita: 167000, meta: 150000 },
  { month: "Nov", receita: 189000, meta: 150000 },
  { month: "Dez", receita: 203000, meta: 150000 },
]

const salesCycleData = [
  { seller: "João Silva", cycle: 28, deals: 12 },
  { seller: "Maria Santos", cycle: 35, deals: 8 },
  { seller: "Pedro Costa", cycle: 42, deals: 6 },
  { seller: "Ana Oliveira", cycle: 31, deals: 9 },
  { seller: "Carlos Lima", cycle: 38, deals: 7 },
]

const lossReasonsData = [
  { reason: "Preço muito alto", count: 28 },
  { reason: "Concorrente escolhido", count: 22 },
  { reason: "Budget insuficiente", count: 18 },
  { reason: "Timing inadequado", count: 15 },
  { reason: "Não aprovado internamente", count: 12 },
]

export function SalesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Análise de Vendas</h1>
        <p className="text-muted-foreground mt-2">Monitore o desempenho das vendas, conversões e receita gerada</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">R$ 203k</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 35%</span> vs. meta
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa Conversão</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">8.8%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 2.1%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">R$ 5.97k</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 8%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ciclo Médio</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">34.8 dias</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">↑ 3 dias</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Propostas Ativas</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">89</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 12</span> vs. semana anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fechamentos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">34</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 6</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Funnel */}
        <Card>
          <CardHeader>
            <CardTitle>Funil de Vendas</CardTitle>
            <CardDescription>Visualização do funil completo de vendas com taxas de conversão</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Quantidade",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesFunnelData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="stage" type="category" width={120} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Revenue vs Target */}
        <Card>
          <CardHeader>
            <CardTitle>Receita vs Meta</CardTitle>
            <CardDescription>Comparação entre receita realizada e meta mensal</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                receita: {
                  label: "Receita",
                  color: "hsl(var(--chart-1))",
                },
                meta: {
                  label: "Meta",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="receita" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Line
                    type="monotone"
                    dataKey="meta"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={3}
                    strokeDasharray="5 5"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Conversion Evolution */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução das Conversões</CardTitle>
            <CardDescription>Acompanhamento mensal de leads, propostas e fechamentos</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                leads: {
                  label: "Leads",
                  color: "hsl(var(--chart-3))",
                },
                propostas: {
                  label: "Propostas",
                  color: "hsl(var(--chart-4))",
                },
                fechamentos: {
                  label: "Fechamentos",
                  color: "hsl(var(--chart-5))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="leads" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                  <Line type="monotone" dataKey="propostas" stroke="hsl(var(--chart-4))" strokeWidth={2} />
                  <Line type="monotone" dataKey="fechamentos" stroke="hsl(var(--chart-5))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Sales Cycle by Seller */}
        <Card>
          <CardHeader>
            <CardTitle>Ciclo de Vendas por Vendedor</CardTitle>
            <CardDescription>Tempo médio de ciclo e número de negócios por vendedor</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                cycle: {
                  label: "Ciclo (dias)",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesCycleData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="seller" type="category" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="cycle" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Loss Reasons */}
      <Card>
        <CardHeader>
          <CardTitle>Principais Motivos de Perda</CardTitle>
          <CardDescription>Motivos mais frequentes de perda de negócios na etapa de vendas</CardDescription>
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
                <YAxis dataKey="reason" type="category" width={140} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="hsl(var(--chart-4))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
