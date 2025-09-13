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
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { DollarSign, Target, TrendingUp, Users, Clock, Award, CheckCircle, FileText, Zap } from "lucide-react"

// Mock data for closer page
const salesFunnelData = [
  { stage: "Leads Recebidos", count: 387, conversion: 100, color: "hsl(var(--chart-1))" },
  { stage: "Orçamentos Enviados", count: 156, conversion: 40.3, color: "hsl(var(--chart-2))" },
  { stage: "Vendas Fechadas", count: 34, conversion: 8.8, color: "hsl(var(--chart-3))" },
]

const conversionTrendData = [
  { month: "Jul", leads: 320, orcamentos: 128, vendas: 25 },
  { month: "Ago", leads: 356, orcamentos: 142, vendas: 28 },
  { month: "Set", leads: 298, orcamentos: 119, vendas: 22 },
  { month: "Out", leads: 387, orcamentos: 156, vendas: 34 },
  { month: "Nov", leads: 412, orcamentos: 165, vendas: 38 },
  { month: "Dez", leads: 445, orcamentos: 178, vendas: 42 },
]

const closerPerformanceData = [
  { closer: "João Silva", leads: 45, orcamentos: 18, vendas: 8, conversao: 17.8, receita: 47800 },
  { closer: "Maria Santos", leads: 38, orcamentos: 15, vendas: 6, conversao: 15.8, receita: 34200 },
  { closer: "Pedro Costa", leads: 42, orcamentos: 16, vendas: 7, conversao: 16.7, receita: 38900 },
  { closer: "Ana Oliveira", leads: 35, orcamentos: 14, vendas: 5, conversao: 14.3, receita: 28500 },
  { closer: "Carlos Lima", leads: 40, orcamentos: 17, vendas: 6, conversao: 15.0, receita: 32100 },
]

const conversionRateData = [
  { stage: "Lead → Orçamento", rate: 40.3, color: "hsl(var(--chart-1))" },
  { stage: "Orçamento → Venda", rate: 21.8, color: "hsl(var(--chart-2))" },
  { stage: "Lead → Venda", rate: 8.8, color: "hsl(var(--chart-3))" },
]

const revenueByMonthData = [
  { month: "Jul", receita: 125000, meta: 150000, orcamentos: 128 },
  { month: "Ago", receita: 142000, meta: 150000, orcamentos: 142 },
  { month: "Set", receita: 118000, meta: 150000, orcamentos: 119 },
  { month: "Out", receita: 167000, meta: 150000, orcamentos: 156 },
  { month: "Nov", receita: 189000, meta: 150000, orcamentos: 165 },
  { month: "Dez", receita: 203000, meta: 150000, orcamentos: 178 },
]

const averageTicketData = [
  { month: "Jul", ticket: 5000 },
  { month: "Ago", ticket: 5071 },
  { month: "Set", ticket: 5364 },
  { month: "Out", ticket: 4912 },
  { month: "Nov", ticket: 4974 },
  { month: "Dez", ticket: 4833 },
]

const lossReasonsData = [
  { reason: "Preço muito alto", count: 28, percentage: 23.0 },
  { reason: "Concorrente escolhido", count: 22, percentage: 18.0 },
  { reason: "Budget insuficiente", count: 18, percentage: 14.8 },
  { reason: "Timing inadequado", count: 15, percentage: 12.3 },
  { reason: "Não aprovado internamente", count: 12, percentage: 9.8 },
  { reason: "Falta de urgência", count: 10, percentage: 8.2 },
  { reason: "Outros", count: 17, percentage: 13.9 },
]

export function CloserPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Análise de Vendas (Closer)</h1>
        <p className="text-muted-foreground mt-2">
          Foque na conversão, faturamento e eficiência do processo de fechamento
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leads Recebidos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">387</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 15%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orçamentos Enviados</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">156</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 12%</span> vs. mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas Fechadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">34</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 6</span> vs. mês anterior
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
      </div>

      {/* Funil de Vendas Completo */}
      <Card>
        <CardHeader>
          <CardTitle>Funil de Vendas Completo</CardTitle>
          <CardDescription>
            Visualização completa do funil com quantidade e taxa de conversão entre as etapas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Funil Visual */}
            <div className="flex flex-col items-center space-y-4">
              {salesFunnelData.map((stage, index) => (
                <div key={stage.stage} className="w-full max-w-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: stage.color }}
                      />
                      <span className="font-medium text-sm">{stage.stage}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold" style={{ color: stage.color }}>
                        {stage.count}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stage.conversion}% conversão
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${stage.conversion}%`, 
                        backgroundColor: stage.color 
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-muted-foreground">
                      {stage.count} leads
                    </div>
                  </div>
                  {index < salesFunnelData.length - 1 && (
                    <div className="flex justify-center mt-2">
                      <div className="w-0.5 h-6 bg-muted" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Taxas de Conversão */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {conversionRateData.map((item) => (
                <Card key={item.stage} className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold mb-2" style={{ color: item.color }}>
                      {item.rate}%
                    </div>
                    <div className="text-sm text-muted-foreground">{item.stage}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Evolução das Conversões */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução das Conversões</CardTitle>
            <CardDescription>Acompanhamento mensal de leads, orçamentos e vendas</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                leads: {
                  label: "Leads Recebidos",
                  color: "hsl(var(--chart-1))",
                },
                orcamentos: {
                  label: "Orçamentos Enviados",
                  color: "hsl(var(--chart-2))",
                },
                vendas: {
                  label: "Vendas Fechadas",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="leads" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                  <Line type="monotone" dataKey="orcamentos" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                  <Line type="monotone" dataKey="vendas" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Performance por Closer */}
        <Card>
          <CardHeader>
            <CardTitle>Performance por Closer</CardTitle>
            <CardDescription>Comparação de conversão e receita por vendedor</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                conversao: {
                  label: "Taxa de Conversão (%)",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={closerPerformanceData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="closer" type="category" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="conversao" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Receita vs Meta */}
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
                orcamentos: {
                  label: "Orçamentos",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={revenueByMonthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar yAxisId="left" dataKey="receita" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="left" type="monotone" dataKey="meta" stroke="hsl(var(--chart-2))" strokeWidth={3} strokeDasharray="5 5" />
                  <Bar yAxisId="right" dataKey="orcamentos" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Ticket Médio */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução do Ticket Médio</CardTitle>
            <CardDescription>Acompanhamento do valor médio por venda ao longo do tempo</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                ticket: {
                  label: "Ticket Médio (R$)",
                  color: "hsl(var(--chart-4))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={averageTicketData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="ticket" stroke="hsl(var(--chart-4))" strokeWidth={3} dot={{ fill: "hsl(var(--chart-4))", strokeWidth: 2, r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Motivos de Perda */}
      <Card>
        <CardHeader>
          <CardTitle>Principais Motivos de Perda</CardTitle>
          <CardDescription>Análise detalhada dos motivos de perda de negócios na etapa de fechamento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {lossReasonsData.map((item, index) => (
              <div key={item.reason} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <span className="font-medium">{item.reason}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="font-bold">{item.count} casos</div>
                    <div className="text-sm text-muted-foreground">{item.percentage}%</div>
                  </div>
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

