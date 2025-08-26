import { useState } from "react";
import { Search, Plus, Target, Building, User, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// Mock data
const deals = [
  {
    id: 1,
    name: "Sistema ERP - TechCorp",
    company: "TechCorp",
    contact: "João Silva",
    value: 25000,
    stage: "Proposta",
    probability: 75,
    closeDate: "2024-01-15",
    lastActivity: "2 dias atrás"
  },
  {
    id: 2,
    name: "Consultoria - StartupXYZ",
    company: "StartupXYZ",
    contact: "Maria Santos",
    value: 12500,
    stage: "Negociação",
    probability: 60,
    closeDate: "2024-01-10",
    lastActivity: "4 horas atrás"
  },
  {
    id: 3,
    name: "Software CRM - MegaCorp",
    company: "MegaCorp",
    contact: "Carlos Oliveira",
    value: 50000,
    stage: "Análise",
    probability: 40,
    closeDate: "2024-02-01",
    lastActivity: "1 semana atrás"
  },
  {
    id: 4,
    name: "Migração Cloud - DataTech",
    company: "DataTech",
    contact: "Ana Costa",
    value: 35000,
    stage: "Fechado",
    probability: 100,
    closeDate: "2023-12-20",
    lastActivity: "Fechado"
  },
];

const stages = ["Prospecção", "Análise", "Proposta", "Negociação", "Fechado"];

export default function Deals() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStage, setSelectedStage] = useState("Todos");

  const filteredDeals = deals.filter(deal => {
    const matchesSearch = deal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = selectedStage === "Todos" || deal.stage === selectedStage;
    return matchesSearch && matchesStage;
  });

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "Prospecção": return "bg-muted text-muted-foreground";
      case "Análise": return "bg-warning/10 text-warning";
      case "Proposta": return "bg-primary/10 text-primary";
      case "Negociação": return "bg-primary text-primary-foreground";
      case "Fechado": return "bg-success text-success-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Negócios</h1>
          <p className="text-muted-foreground">Gerencie seu pipeline de vendas</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg">
          <Plus className="mr-2 h-4 w-4" />
          Novo Negócio
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar negócios..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedStage === "Todos" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedStage("Todos")}
          >
            Todos
          </Button>
          {stages.map((stage) => (
            <Button
              key={stage}
              variant={selectedStage === stage ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedStage(stage)}
            >
              {stage}
            </Button>
          ))}
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDeals.map((deal) => (
          <Card key={deal.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{deal.name}</h3>
                    <p className="text-lg font-bold text-success">{formatCurrency(deal.value)}</p>
                  </div>
                </div>
                <Badge className={getStageColor(deal.stage)}>
                  {deal.stage}
                </Badge>
              </div>

              {/* Deal Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{deal.company}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{deal.contact}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Fechamento: {deal.closeDate}</span>
                </div>
              </div>

              {/* Probability Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Probabilidade</span>
                  <span className="text-sm font-medium text-foreground">{deal.probability}%</span>
                </div>
                <Progress value={deal.probability} className="h-2" />
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Última atividade: {deal.lastActivity}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}