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
import { AlertTriangle, Target, TrendingUp, Users, CheckCircle, DollarSign, Calendar, Award, Zap, XCircle } from "lucide-react"

// Mock data for loss analysis
const lossReasonsData = [
  { reason: "Concorrência", count: 28, percentage: 23.0, valor: 140000, categoria: "Externa" },
  { reason: "Preço muito alto", count: 22, percentage: 18.0, valor: 110000, categoria: "Financeira" },
  { reason: "Prazo inadequado", count: 18, percentage: 14.8, valor: 90000, categoria: "Operacional" },
  { reason: "Indecisão do cliente", count: 15, percentage: 12.3, valor: 75000, categoria: "Comportamental" },
  { reason: "Budget insuficiente", count: 12, percentage: 9.8, valor: 60000, categoria: "Financeira" },
  { reason: "Não aprovado internamente", count: 10, percentage: 8.2, valor: 50000, categoria: "Processo" },
  { reason: "Falta de urgência", count: 8, percentage: 6.6, valor: 40000, categoria: "Comportamental" },
  { reason: "Problemas técnicos", count: 5, percentage: 4.1, valor: 25000, categoria: "Técnica" },
  { reason: "Mudança de prioridades", count: 4, percentage: 3.3, valor: 20000, categoria: "Estratégica" },
]

const lossByCategoryData = [
  { categoria: "Externa", count: 28, percentage: 23.0, valor: 140000, color: "hsl(var(--destructive))" },
  { categoria: "Financeira", count: 34, percentage: 27.8, valor: 170000, color: "hsl(var(--chart-2))" },
  { categoria: "Operacional", count: 18, percentage: 14.8, valor: 90000, color: "hsl(var(--chart-3))" },
  { categoria: "Comportamental", count: 23, percentage: 18.9, valor: 115000, color: "hsl(var(--chart-4))" },
  { categoria: "Processo", count: 10, percentage: 8.2, valor: 50000, color: "hsl(var(--chart-5))" },
  { categoria: "Técnica", count: 5, percentage: 4.1, valor: 25000, color: "hsl(var(--chart-1))" },
  { categoria: "Estratégica", count: 4, percentage: 3.3, valor: 20000, color: "hsl(var(--muted-foreground))" },
]

const lossTrendData = [
  { month: "Jul", perdas: 18, valor: 90000, conversao: 78.6 },
  { month: "Ago", perdas: 22, valor: 110000, conversao: 75.0 },
  { month: "Set", perdas: 16, valor: 80000, conversao: 80.0 },
  { month: "Out", perdas: 25, valor: 125000, conversao: 73.5 },
  { month: "Nov", perdas: 20, valor: 100000, conversao: 76.9 },
  { month: "Dez", perdas: 15, valor: 75000, conversao: 81.8 },
]

const sellerLossData = [
  { seller: "João Silva", perdas: 8, valor: 40000, principalMotivo: "Concorrência", taxaPerda: 15.4 },
  { seller: "Maria Santos", perdas: 6, valor: 30000, principalMotivo: "Preço", taxaPerda: 12.0 },
  { seller: "Pedro Costa", perdas: 7, valor: 35000, principalMotivo: "Prazo", taxaPerda: 13.5 },
  { seller: "Ana Oliveira", perdas: 5, valor: 25000, principalMotivo: "Indecisão", taxaPerda: 10.9 },
  { seller: "Carlos Lima", perdas: 6, valor: 30000, principalMotivo: "Budget", taxaPerda: 12.5 },
]

const lossByStageData = [
  { stage: "Qualificação", perdas: 35, percentage: 28.7, valor: 175000 },
  { stage: "Proposta", perdas: 28, percentage: 23.0, valor: 140000 },
  { stage: "Negociação", perdas: 25, percentage: 20.5, valor: 125000 },
  { stage: "Fechamento", perdas: 20, percentage: 16.4, valor: 100000 },
  { stage: "Pós-venda", perdas: 14, percentage: 11.5, valor: 70000 },
]

const lossPreventionData = [
  { acao: "Melhorar qualificação inicial", impacto: 85, facilidade: 70, prioridade: "Alta" },
  { acao: "Ajustar estratégia de preços", impacto: 80, facilidade: 60, prioridade: "Alta" },
  { acao: "Treinar objeções de concorrência", impacto: 75, facilidade: 80, prioridade: "Média" },
  { acao: "Melhorar follow-up", impacto: 70, facilidade: 90, prioridade: "Média" },
  { acao: "Criar casos de sucesso", impacto: 65, facilidade: 50, prioridade: "Baixa" },
]

export function LossPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground text-balance">Motivos de Perda no Fechamento</h1>
        <p className="text-muted-foreground mt-2">
          Análise detalhada dos motivos de perda de negócios e estratégias de prevenção
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Perdas</CardTitle>
            <XCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">122</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-red-600 font-medium">↓ 5</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Negócios perdidos
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-2/20 bg-chart-2/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Perdido</CardTitle>
            <DollarSign className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-2">R$ 610k</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-red-600 font-medium">↓ R$ 25k</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Receita perdida
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-3/20 bg-chart-3/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Perda</CardTitle>
            <AlertTriangle className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-3">18.2%</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">↓ 2.1%</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Leads → Perdas
            </div>
          </CardContent>
        </Card>

        <Card className="border-chart-4/20 bg-chart-4/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio Perdido</CardTitle>
            <Award className="h-4 w-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4">R$ 5.0k</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-red-600 font-medium">↓ R$ 0.2k</span> vs. mês anterior
            </p>
            <div className="text-xs text-muted-foreground mt-1">
              Por negócio perdido
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Loss Reasons Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Principais Motivos de Perda</CardTitle>
          <CardDescription>
            Análise detalhada dos motivos de perda com frequência e valor perdido
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              count: {
                label: "Quantidade",
                color: "hsl(var(--chart-1))",
              },
              valor: {
                label: "Valor (R$)",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[400px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lossReasonsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="reason" type="category" width={140} />
                <ChartTooltip 
                  content={<ChartTooltipContent />}
                  formatter={(value, name) => {
                    if (name === 'valor') {
                      return [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Valor Perdido']
                    }
                    return [value, 'Quantidade']
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loss by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Perdas por Categoria</CardTitle>
            <CardDescription>Distribuição das perdas por tipo de motivo</CardDescription>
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
                <PieChart>
                  <Pie
                    data={lossByCategoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {lossByCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Loss Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução das Perdas</CardTitle>
            <CardDescription>Acompanhamento mensal de perdas e taxa de conversão</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                perdas: {
                  label: "Perdas",
                  color: "hsl(var(--destructive))",
                },
                conversao: {
                  label: "Conversão (%)",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={lossTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar yAxisId="left" dataKey="perdas" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="conversao" stroke="hsl(var(--chart-2))" strokeWidth={3} dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Loss by Stage */}
        <Card>
          <CardHeader>
            <CardTitle>Perdas por Etapa do Funil</CardTitle>
            <CardDescription>Onde as perdas ocorrem no processo de vendas</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                perdas: {
                  label: "Perdas",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={lossByStageData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="stage" type="category" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="perdas" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Loss Prevention Matrix */}
        <Card>
          <CardHeader>
            <CardTitle>Matriz de Prevenção de Perdas</CardTitle>
            <CardDescription>Ações para reduzir perdas por impacto e facilidade</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lossPreventionData.map((acao, index) => (
                <div key={acao.acao} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{acao.acao}</div>
                    <div className="text-xs text-muted-foreground">
                      Impacto: {acao.impacto}% • Facilidade: {acao.facilidade}%
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      acao.prioridade === 'Alta' ? 'bg-destructive/10 text-destructive' :
                      acao.prioridade === 'Média' ? 'bg-chart-2/10 text-chart-2' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {acao.prioridade}
                    </div>
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(acao.impacto + acao.facilidade) / 2}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Seller Loss Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Análise de Perdas por Vendedor</CardTitle>
          <CardDescription>Performance individual na prevenção de perdas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sellerLossData.map((seller, index) => (
              <div key={seller.seller} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center text-destructive font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{seller.seller}</div>
                    <div className="text-sm text-muted-foreground">
                      Principal motivo: {seller.principalMotivo}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Perdas</div>
                    <div className="font-bold text-lg text-destructive">{seller.perdas}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Valor Perdido</div>
                    <div className="font-bold text-lg">R$ {seller.valor.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Taxa de Perda</div>
                    <div className="font-bold text-lg text-chart-2">{seller.taxaPerda}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Loss Reasons */}
      <Card>
        <CardHeader>
          <CardTitle>Detalhamento dos Motivos de Perda</CardTitle>
          <CardDescription>Análise completa com quantidade, percentual e valor perdido</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {lossReasonsData.map((reason, index) => (
              <div key={reason.reason} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{reason.reason}</div>
                    <div className="text-sm text-muted-foreground">
                      Categoria: {reason.categoria}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Quantidade</div>
                    <div className="font-bold text-lg">{reason.count}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Percentual</div>
                    <div className="font-bold text-lg text-primary">{reason.percentage}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Valor Perdido</div>
                    <div className="font-bold text-lg text-destructive">R$ {reason.valor.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-destructive h-2 rounded-full transition-all duration-500"
                      style={{ width: `${reason.percentage}%` }}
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

