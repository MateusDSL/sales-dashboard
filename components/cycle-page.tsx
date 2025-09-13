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
  RadialBarChart,
  RadialBar,
} from "recharts"
import { Clock, Target, TrendingUp, Users, CheckCircle, DollarSign, Calendar, Award, Zap } from "lucide-react"

// Mock data for cycle and goals analysis
const sellerGoalData = [
  { 
    seller: "João Silva", 
    meta: 50000, 
    atual: 47800, 
    percentual: 95.6, 
    ciclo: 28, 
    vendas: 8,
    projecao: 52000
  },
  { 
    seller: "Maria Santos", 
    meta: 45000, 
    atual: 34200, 
    percentual: 76.0, 
    ciclo: 35, 
    vendas: 6,
    projecao: 41000
  },
  { 
    seller: "Pedro Costa", 
    meta: 48000, 
    atual: 38900, 
    percentual: 81.0, 
    ciclo: 42, 
    vendas: 7,
    projecao: 45000
  },
  { 
    seller: "Ana Oliveira", 
    meta: 40000, 
    atual: 28500, 
    percentual: 71.3, 
    ciclo: 31, 
    vendas: 5,
    projecao: 35000
  },
  { 
    seller: "Carlos Lima", 
    meta: 42000, 
    atual: 32100, 
    percentual: 76.4, 
    ciclo: 38, 
    vendas: 6,
    projecao: 38000
  },
]

const cycleTrendData = [
  { month: "Jul", ciclo: 32, vendas: 25, meta: 150000, atual: 125000 },
  { month: "Ago", ciclo: 30, vendas: 28, meta: 150000, atual: 142000 },
  { month: "Set", ciclo: 35, vendas: 22, meta: 150000, atual: 118000 },
  { month: "Out", ciclo: 28, vendas: 34, meta: 150000, atual: 167000 },
  { month: "Nov", ciclo: 26, vendas: 38, meta: 150000, atual: 189000 },
  { month: "Dez", ciclo: 24, vendas: 42, meta: 150000, atual: 203000 },
]

const cycleStageData = [
  { stage: "Lead Recebido", tempo: 0, acumulado: 0 },
  { stage: "Primeiro Contato", tempo: 2, acumulado: 2 },
  { stage: "Qualificação", tempo: 5, acumulado: 7 },
  { stage: "Proposta", tempo: 8, acumulado: 15 },
  { stage: "Negociação", tempo: 12, acumulado: 27 },
  { stage: "Fechamento", tempo: 3, acumulado: 30 },
]

const goalAchievementData = [
  { range: "0-50%", count: 1, color: "hsl(var(--destructive))" },
  { range: "51-75%", count: 2, color: "hsl(var(--chart-2))" },
  { range: "76-90%", count: 1, color: "hsl(var(--chart-3))" },
  { range: "91-100%", count: 1, color: "hsl(var(--chart-4))" },
  { range: "100%+", count: 0, color: "hsl(var(--chart-5))" },
]

const cycleEfficiencyData = [
  { seller: "João Silva", ciclo: 28, vendas: 8, eficiencia: 0.29 },
  { seller: "Maria Santos", ciclo: 35, vendas: 6, eficiencia: 0.17 },
  { seller: "Pedro Costa", ciclo: 42, vendas: 7, eficiencia: 0.17 },
  { seller: "Ana Oliveira", ciclo: 31, vendas: 5, eficiencia: 0.16 },
  { seller: "Carlos Lima", ciclo: 38, vendas: 6, eficiencia: 0.16 },
]

// Custom Gauge Component
const GaugeChart = ({ value, max, label, color }: { value: number; max: number; label: string; color: string }) => {
  const percentage = Math.min((value / max) * 100, 100)
  
  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="8"
        />
        {/* Progress circle */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${percentage * 2.51} 251`}
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold" style={{ color }}>
          {percentage.toFixed(0)}%
        </div>
        <div className="text-xs text-muted-foreground text-center">
          {label}
        </div>
      </div>
    </div>
  )
}

export function CyclePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Análise do Ciclo de Vendas e Metas</h1>
        <p className="text-muted-foreground mt-2">
          Acompanhe o tempo do ciclo de vendas e o progresso das metas individuais
        </p>
      </div>

      {/* Main KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Médio do Ciclo</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">30 dias</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↓ 6 dias</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Lead → Fechamento
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-2/20 bg-chart-2/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meta Geral</CardTitle>
            <Target className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-2">R$ 203k</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 35%</span> vs. meta
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Meta: R$ 150k
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-3/20 bg-chart-3/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas no Ciclo</CardTitle>
            <CheckCircle className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-3">42</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 6</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Fechamentos
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-4/20 bg-chart-4/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eficiência Média</CardTitle>
            <Zap className="h-4 w-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4">0.19</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 0.02</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Vendas por dia
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goal Gauges for Each Seller */}
      <Card>
        <CardHeader>
          <CardTitle>Progresso das Metas Individuais</CardTitle>
          <CardDescription>
            Velocímetros mostrando o faturamento atual em relação à meta individual de cada vendedor
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {sellerGoalData.map((seller, index) => {
              const colors = [
                "hsl(var(--chart-1))",
                "hsl(var(--chart-2))",
                "hsl(var(--chart-3))",
                "hsl(var(--chart-4))",
                "hsl(var(--chart-5))"
              ]
              const color = colors[index % colors.length]
              
              return (
                <div key={seller.seller} className="text-center space-y-4">
                  <GaugeChart
                    value={seller.atual}
                    max={seller.meta}
                    label={seller.seller}
                    color={color}
                  />
                  <div className="space-y-1">
                    <div className="text-sm font-medium">{seller.seller}</div>
                    <div className="text-xs text-muted-foreground">
                      R$ {seller.atual.toLocaleString('pt-BR')} / R$ {seller.meta.toLocaleString('pt-BR')}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Ciclo: {seller.ciclo} dias
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Projeção: R$ {seller.projecao.toLocaleString('pt-BR')}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cycle Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução do Ciclo de Vendas</CardTitle>
            <CardDescription>Acompanhamento mensal do tempo de ciclo e vendas realizadas</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                ciclo: {
                  label: "Ciclo (dias)",
                  color: "hsl(var(--chart-1))",
                },
                vendas: {
                  label: "Vendas",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={cycleTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line yAxisId="left" type="monotone" dataKey="ciclo" stroke="hsl(var(--chart-1))" strokeWidth={3} dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }} />
                  <Bar yAxisId="right" dataKey="vendas" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Goal Achievement Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Atingimento de Metas</CardTitle>
            <CardDescription>Quantidade de vendedores por faixa de atingimento</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Vendedores",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={goalAchievementData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="range" type="category" width={80} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Cycle Stages Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Timeline do Ciclo de Vendas</CardTitle>
            <CardDescription>Tempo médio gasto em cada etapa do processo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cycleStageData.map((stage, index) => (
                <div key={stage.stage} className="flex items-center space-x-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{stage.stage}</div>
                    <div className="text-xs text-muted-foreground">
                      {stage.tempo} dias • Acumulado: {stage.acumulado} dias
                    </div>
                  </div>
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(stage.tempo / 15) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cycle Efficiency by Seller */}
        <Card>
          <CardHeader>
            <CardTitle>Eficiência do Ciclo por Vendedor</CardTitle>
            <CardDescription>Vendas por dia de ciclo para cada vendedor</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                eficiencia: {
                  label: "Eficiência",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cycleEfficiencyData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="seller" type="category" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="eficiencia" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Seller Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Detalhada por Vendedor</CardTitle>
          <CardDescription>Análise completa de ciclo, metas e projeções individuais</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sellerGoalData.map((seller, index) => (
              <div key={seller.seller} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{seller.seller}</div>
                    <div className="text-sm text-muted-foreground">
                      Ciclo: {seller.ciclo} dias • {seller.vendas} vendas
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Meta</div>
                    <div className="font-bold text-lg">R$ {seller.meta.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Atual</div>
                    <div className="font-bold text-lg">R$ {seller.atual.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Progresso</div>
                    <div className="font-bold text-lg text-primary">{seller.percentual}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Projeção</div>
                    <div className="font-bold text-lg text-chart-2">R$ {seller.projecao.toLocaleString('pt-BR')}</div>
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

