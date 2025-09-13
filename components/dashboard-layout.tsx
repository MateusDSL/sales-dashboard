"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, Filter, BarChart3, Target, CheckCircle, DollarSign, Phone, Clock, AlertTriangle } from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const [selectedPeriod, setSelectedPeriod] = useState("este-mes")
  const [selectedSeller, setSelectedSeller] = useState("todos")
  const [selectedState, setSelectedState] = useState("todos")
  const [selectedTemperature, setSelectedTemperature] = useState("todos")
  const [selectedLeadType, setSelectedLeadType] = useState("todos")

  const navigation = [
    {
      name: "Análise de Pré-vendas (SDR)",
      href: "/",
      icon: Target,
      current: pathname === "/",
    },
    {
      name: "Análise de Vendas",
      href: "/vendas",
      icon: TrendingUp,
      current: pathname === "/vendas",
    },
    {
      name: "Análise de Vendas (Closer)",
      href: "/closer",
      icon: CheckCircle,
      current: pathname === "/closer",
    },
    {
      name: "Resultados Financeiros",
      href: "/financeiro",
      icon: DollarSign,
      current: pathname === "/financeiro",
    },
    {
      name: "Análise de Follow-ups",
      href: "/followup",
      icon: Phone,
      current: pathname === "/followup",
    },
    {
      name: "Ciclo de Vendas e Metas",
      href: "/ciclo",
      icon: Clock,
      current: pathname === "/ciclo",
    },
    {
      name: "Motivos de Perda",
      href: "/perdas",
      icon: AlertTriangle,
      current: pathname === "/perdas",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border">
        <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
          <BarChart3 className="h-8 w-8 text-sidebar-primary" />
          <span className="ml-2 text-lg font-semibold text-sidebar-foreground">Sales Analytics</span>
        </div>
        <nav className="mt-6 px-3">
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    item.current
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main content */}
      <div className="pl-64">
        {/* Global Filters */}
        <div className="bg-card border-b border-border">
          <div className="px-6 py-4">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-lg font-semibold text-card-foreground">Filtros Globais</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-card-foreground">Período</label>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hoje">Hoje</SelectItem>
                    <SelectItem value="esta-semana">Esta Semana</SelectItem>
                    <SelectItem value="este-mes">Este Mês</SelectItem>
                    <SelectItem value="customizado">Período Customizado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-card-foreground">Vendedor</label>
                <Select value={selectedSeller} onValueChange={setSelectedSeller}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="joao">João Silva</SelectItem>
                    <SelectItem value="maria">Maria Santos</SelectItem>
                    <SelectItem value="pedro">Pedro Costa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-card-foreground">Estado</label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="sp">São Paulo</SelectItem>
                    <SelectItem value="rj">Rio de Janeiro</SelectItem>
                    <SelectItem value="mg">Minas Gerais</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-card-foreground">Temperatura</label>
                <Select value={selectedTemperature} onValueChange={setSelectedTemperature}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="quente">Quente</SelectItem>
                    <SelectItem value="morno">Morno</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-card-foreground">Tipo de Lead</label>
                <Select value={selectedLeadType} onValueChange={setSelectedLeadType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="novo">Novo</SelectItem>
                    <SelectItem value="recorrente">Recorrente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
