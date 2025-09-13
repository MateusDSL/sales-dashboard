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
import { Clock, Target, TrendingUp, Users, CheckCircle, Phone, Mail, Calendar, MessageSquare } from "lucide-react"

// Mock data for follow-up analysis
const followUpConversionData = [
  { followUp: "1º Follow-up", vendas: 12, leads: 156, conversao: 7.7, tempoMedio: 2.5 },
  { followUp: "2º Follow-up", vendas: 8, leads: 89, conversao: 9.0, tempoMedio: 4.2 },
  { followUp: "3º Follow-up", vendas: 6, leads: 45, conversao: 13.3, tempoMedio: 6.8 },
  { followUp: "4º Follow-up", vendas: 4, leads: 23, conversao: 17.4, tempoMedio: 9.1 },
  { followUp: "5º+ Follow-up", vendas: 4, leads: 12, conversao: 33.3, tempoMedio: 12.5 },
]

const followUpTimingData = [
  { followUp: "1º", tempoMedio: 2.5, vendas: 12, leads: 156 },
  { followUp: "2º", tempoMedio: 4.2, vendas: 8, leads: 89 },
  { followUp: "3º", tempoMedio: 6.8, vendas: 6, leads: 45 },
  { followUp: "4º", tempoMedio: 9.1, vendas: 4, leads: 23 },
  { followUp: "5º+", tempoMedio: 12.5, vendas: 4, leads: 12 },
]

const followUpChannelData = [
  { canal: "Telefone", vendas: 18, leads: 120, conversao: 15.0, tempoMedio: 3.2 },
  { canal: "Email", vendas: 8, leads: 95, conversao: 8.4, tempoMedio: 5.8 },
  { canal: "WhatsApp", vendas: 6, leads: 78, conversao: 7.7, tempoMedio: 2.1 },
  { canal: "LinkedIn", vendas: 2, leads: 45, conversao: 4.4, tempoMedio: 7.5 },
]

const sellerFollowUpData = [
  { seller: "João Silva", totalFollowUps: 45, vendas: 8, conversao: 17.8, tempoMedio: 3.2 },
  { seller: "Maria Santos", totalFollowUps: 38, vendas: 6, conversao: 15.8, tempoMedio: 4.1 },
  { seller: "Pedro Costa", totalFollowUps: 42, vendas: 7, conversao: 16.7, tempoMedio: 3.8 },
  { seller: "Ana Oliveira", totalFollowUps: 35, vendas: 5, conversao: 14.3, tempoMedio: 4.5 },
  { seller: "Carlos Lima", totalFollowUps: 40, vendas: 6, conversao: 15.0, tempoMedio: 3.9 },
]

const followUpTrendData = [
  { month: "Jul", followUps: 120, vendas: 25, conversao: 20.8 },
  { month: "Ago", followUps: 135, vendas: 28, conversao: 20.7 },
  { month: "Set", followUps: 110, vendas: 22, conversao: 20.0 },
  { month: "Out", followUps: 145, vendas: 34, conversao: 23.4 },
  { month: "Nov", followUps: 158, vendas: 38, conversao: 24.1 },
  { month: "Dez", followUps: 165, vendas: 42, conversao: 25.5 },
]

const followUpEfficiencyData = [
  { followUp: "1º", eficiencia: 7.7, vendas: 12 },
  { followUp: "2º", eficiencia: 9.0, vendas: 8 },
  { followUp: "3º", eficiencia: 13.3, vendas: 6 },
  { followUp: "4º", eficiencia: 17.4, vendas: 4 },
  { followUp: "5º+", eficiencia: 33.3, vendas: 4 },
]

export function FollowUpPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Análise de Follow-ups</h1>
        <p className="text-muted-foreground mt-2">
          Acompanhe a eficiência dos follow-ups e a conversão por número de contatos
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Follow-ups</CardTitle>
            <Phone className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">165</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 12%</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Este mês
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-2/20 bg-chart-2/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
            <Target className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-2">25.5%</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 1.4%</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Follow-ups → Vendas
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-3/20 bg-chart-3/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
            <Clock className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-3">4.2 dias</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-red-600 font-medium">↑ 0.3 dias</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Entre follow-ups
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-4/20 bg-chart-4/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas por Follow-up</CardTitle>
            <CheckCircle className="h-4 w-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4">0.25</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↑ 0.02</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Vendas por contato
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Follow-up Analysis Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Conversão por Número de Follow-ups</CardTitle>
          <CardDescription>
            Vendas fechadas após cada follow-up e tempo médio entre contatos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              vendas: {
                label: "Vendas Fechadas",
                color: "hsl(var(--chart-1))",
              },
              conversao: {
                label: "Taxa de Conversão (%)",
                color: "hsl(var(--chart-2))",
              },
              tempoMedio: {
                label: "Tempo Médio (dias)",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[400px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={followUpConversionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="followUp" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar yAxisId="left" dataKey="vendas" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="conversao" stroke="hsl(var(--chart-2))" strokeWidth={3} dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }} />
                <Line yAxisId="right" type="monotone" dataKey="tempoMedio" stroke="hsl(var(--chart-3))" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: "hsl(var(--chart-3))", strokeWidth: 2, r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Follow-up por Canal */}
        <Card>
          <CardHeader>
            <CardTitle>Eficiência por Canal de Follow-up</CardTitle>
            <CardDescription>Conversão e tempo médio por canal de comunicação</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                conversao: {
                  label: "Taxa de Conversão (%)",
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
                <ComposedChart data={followUpChannelData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="canal" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar yAxisId="left" dataKey="conversao" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="right" dataKey="vendas" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Evolução dos Follow-ups */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução dos Follow-ups</CardTitle>
            <CardDescription>Acompanhamento mensal de follow-ups e conversão</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                followUps: {
                  label: "Follow-ups",
                  color: "hsl(var(--chart-3))",
                },
                vendas: {
                  label: "Vendas",
                  color: "hsl(var(--chart-4))",
                },
                conversao: {
                  label: "Conversão (%)",
                  color: "hsl(var(--chart-5))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={followUpTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar yAxisId="left" dataKey="followUps" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="left" dataKey="vendas" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="conversao" stroke="hsl(var(--chart-5))" strokeWidth={3} dot={{ fill: "hsl(var(--chart-5))", strokeWidth: 2, r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance por Vendedor */}
      <Card>
        <CardHeader>
          <CardTitle>Performance de Follow-ups por Vendedor</CardTitle>
          <CardDescription>Análise da eficiência de follow-ups de cada vendedor</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sellerFollowUpData.map((seller, index) => (
              <div key={seller.seller} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{seller.seller}</div>
                    <div className="text-sm text-muted-foreground">
                      {seller.totalFollowUps} follow-ups • {seller.vendas} vendas
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Conversão</div>
                    <div className="font-bold text-lg text-primary">{seller.conversao}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Tempo Médio</div>
                    <div className="font-bold text-lg">{seller.tempoMedio} dias</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Eficiência</div>
                    <div className="font-bold text-lg text-chart-2">
                      {((seller.vendas / seller.totalFollowUps) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Eficiência por Follow-up */}
      <Card>
        <CardHeader>
          <CardTitle>Eficiência por Número de Follow-up</CardTitle>
          <CardDescription>Taxa de conversão crescente conforme aumenta o número de follow-ups</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              eficiencia: {
                label: "Eficiência (%)",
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
              <ComposedChart data={followUpEfficiencyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="followUp" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar yAxisId="left" dataKey="eficiencia" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="vendas" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

