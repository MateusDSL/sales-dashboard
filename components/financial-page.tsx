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
import { DollarSign, Target, TrendingUp, Users, Award, BarChart3, Percent, Calendar, CheckCircle } from "lucide-react"

// Mock data for financial page
const sellerRevenueData = [
  { seller: "João Silva", faturamento: 47800, leads: 45, vendas: 8, ticket: 5975, conversao: 17.8 },
  { seller: "Maria Santos", faturamento: 34200, leads: 38, vendas: 6, ticket: 5700, conversao: 15.8 },
  { seller: "Pedro Costa", faturamento: 38900, leads: 42, vendas: 7, ticket: 5557, conversao: 16.7 },
  { seller: "Ana Oliveira", faturamento: 28500, leads: 35, vendas: 5, ticket: 5700, conversao: 14.3 },
  { seller: "Carlos Lima", faturamento: 32100, leads: 40, vendas: 6, ticket: 5350, conversao: 15.0 },
  { seller: "Fernanda Rocha", faturamento: 21500, leads: 28, vendas: 4, ticket: 5375, conversao: 14.3 },
]

const monthlyRevenueData = [
  { month: "Jul", faturamento: 125000, meta: 150000, vendas: 25 },
  { month: "Ago", faturamento: 142000, meta: 150000, vendas: 28 },
  { month: "Set", faturamento: 118000, meta: 150000, vendas: 22 },
  { month: "Out", faturamento: 167000, meta: 150000, vendas: 34 },
  { month: "Nov", faturamento: 189000, meta: 150000, vendas: 38 },
  { month: "Dez", faturamento: 203000, meta: 150000, vendas: 42 },
]

const conversionTrendData = [
  { month: "Jul", leads: 320, vendas: 25, conversao: 7.8 },
  { month: "Ago", leads: 356, vendas: 28, conversao: 7.9 },
  { month: "Set", leads: 298, vendas: 22, conversao: 7.4 },
  { month: "Out", leads: 387, vendas: 34, conversao: 8.8 },
  { month: "Nov", leads: 412, vendas: 38, conversao: 9.2 },
  { month: "Dez", leads: 445, vendas: 42, conversao: 9.4 },
]

const ticketTrendData = [
  { month: "Jul", ticket: 5000 },
  { month: "Ago", ticket: 5071 },
  { month: "Set", ticket: 5364 },
  { month: "Out", ticket: 4912 },
  { month: "Nov", ticket: 4974 },
  { month: "Dez", ticket: 4833 },
]

const revenueByProductData = [
  { produto: "Produto A", faturamento: 85000, vendas: 15, ticket: 5667 },
  { produto: "Produto B", faturamento: 72000, vendas: 18, ticket: 4000 },
  { produto: "Produto C", faturamento: 46000, vendas: 9, ticket: 5111 },
]

const performanceMetrics = [
  { metric: "Faturamento Total", value: "R$ 203.000", change: "+35%", trend: "up" },
  { metric: "Ticket Médio", value: "R$ 4.833", change: "+8%", trend: "up" },
  { metric: "Taxa Conversão", value: "9.4%", change: "+2.1%", trend: "up" },
  { metric: "Vendas Totais", value: "42", change: "+6", trend: "up" },
]

export function FinancialPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Resultados Financeiros e Desempenho</h1>
        <p className="text-muted-foreground mt-2">
          Acompanhe o faturamento, ticket médio e performance financeira da equipe
        </p>
      </div>

      {/* Main KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faturamento Total</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">R$ 203.000</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 35%</span> vs. meta mensal
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Meta: R$ 150.000
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-2/20 bg-chart-2/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <Award className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-2">R$ 4.833</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 8%</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Por venda realizada
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-3/20 bg-chart-3/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conversão Geral</CardTitle>
            <Target className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-3">9.4%</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 2.1%</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Leads → Vendas
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-4/20 bg-chart-4/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas Realizadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4">42</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 6</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Total de fechamentos
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Faturamento por Vendedor */}
        <Card>
          <CardHeader>
            <CardTitle>Faturamento por Vendedor</CardTitle>
            <CardDescription>Comparação do faturamento individual de cada vendedor</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                faturamento: {
                  label: "Faturamento (R$)",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sellerRevenueData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="seller" type="category" width={100} />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    formatter={(value) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Faturamento']}
                  />
                  <Bar dataKey="faturamento" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Evolução do Faturamento */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução do Faturamento</CardTitle>
            <CardDescription>Acompanhamento mensal do faturamento vs meta</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                faturamento: {
                  label: "Faturamento",
                  color: "hsl(var(--chart-1))",
                },
                meta: {
                  label: "Meta",
                  color: "hsl(var(--chart-2))",
                },
                vendas: {
                  label: "Vendas",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={monthlyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    formatter={(value, name) => {
                      if (name === 'faturamento' || name === 'meta') {
                        return [`R$ ${Number(value).toLocaleString('pt-BR')}`, name === 'faturamento' ? 'Faturamento' : 'Meta']
                      }
                      return [value, 'Vendas']
                    }}
                  />
                  <Bar yAxisId="left" dataKey="faturamento" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="left" type="monotone" dataKey="meta" stroke="hsl(var(--chart-2))" strokeWidth={3} strokeDasharray="5 5" />
                  <Bar yAxisId="right" dataKey="vendas" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Taxa de Conversão por Mês */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução da Taxa de Conversão</CardTitle>
            <CardDescription>Acompanhamento mensal da conversão de leads em vendas</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                conversao: {
                  label: "Taxa de Conversão (%)",
                  color: "hsl(var(--chart-2))",
                },
                leads: {
                  label: "Leads",
                  color: "hsl(var(--chart-3))",
                },
                vendas: {
                  label: "Vendas",
                  color: "hsl(var(--chart-4))",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={conversionTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line yAxisId="left" type="monotone" dataKey="conversao" stroke="hsl(var(--chart-2))" strokeWidth={3} dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }} />
                  <Bar yAxisId="right" dataKey="leads" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="right" dataKey="vendas" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Ticket Médio por Mês */}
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
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ticketTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    formatter={(value) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Ticket Médio']}
                  />
                  <Line type="monotone" dataKey="ticket" stroke="hsl(var(--chart-4))" strokeWidth={3} dot={{ fill: "hsl(var(--chart-4))", strokeWidth: 2, r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Detalhada por Vendedor */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Detalhada por Vendedor</CardTitle>
          <CardDescription>Análise completa de faturamento, conversão e ticket médio por vendedor</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sellerRevenueData.map((seller, index) => (
              <div key={seller.seller} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{seller.seller}</div>
                    <div className="text-sm text-muted-foreground">
                      {seller.leads} leads • {seller.vendas} vendas
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Faturamento</div>
                    <div className="font-bold text-lg">R$ {seller.faturamento.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Ticket Médio</div>
                    <div className="font-bold text-lg">R$ {seller.ticket.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Conversão</div>
                    <div className="font-bold text-lg text-primary">{seller.conversao}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Faturamento por Produto */}
      <Card>
        <CardHeader>
          <CardTitle>Faturamento por Produto</CardTitle>
          <CardDescription>Distribuição do faturamento entre diferentes produtos</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              faturamento: {
                label: "Faturamento (R$)",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByProductData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="produto" type="category" width={100} />
                <ChartTooltip 
                  content={<ChartTooltipContent />}
                  formatter={(value) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Faturamento']}
                />
                <Bar dataKey="faturamento" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
