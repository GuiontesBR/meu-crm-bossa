import { Users, Building, Target, TrendingUp, DollarSign, Activity } from "lucide-react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useContacts } from "@/hooks/useContacts";
import { useCompanies } from "@/hooks/useCompanies";
import { useDeals } from "@/hooks/useDeals";
import { useActivities } from "@/hooks/useActivities";
import { useMemo } from "react";

export default function Dashboard() {
  const { contacts } = useContacts();
  const { companies } = useCompanies();
  const { deals } = useDeals();
  const { activities } = useActivities();

  const metrics = useMemo(() => [
    {
      title: "Total de Contatos",
      value: contacts.length.toString(),
      change: `${contacts.length} contatos`,
      icon: Users,
      trend: "neutral" as const,
    },
    {
      title: "Empresas Cadastradas",
      value: companies.length.toString(),
      change: `${companies.length} empresas`,
      icon: Building,
      trend: "neutral" as const,
    },
    {
      title: "Negócios Ativos",
      value: deals.length.toString(),
      change: `${deals.filter(d => d.status !== 'closed-won' && d.status !== 'closed-lost').length} em progresso`,
      icon: Target,
      trend: "neutral" as const,
    },
    {
      title: "Receita Prevista",
      value: `R$ ${deals.reduce((sum, deal) => sum + (deal.value || 0), 0).toLocaleString('pt-BR', { minimumFractionDigits: 0 })}`,
      change: `${deals.filter(d => d.status === 'closed-won').length} fechados`,
      icon: DollarSign,
      trend: "up" as const,
    },
  ], [contacts, companies, deals]);

  const recentDeals = useMemo(() => 
    deals.slice(0, 3).map(deal => ({
      id: deal.id,
      title: deal.title,
      value: deal.value ? `R$ ${deal.value.toLocaleString('pt-BR')}` : 'Valor não definido',
      status: deal.status,
    }))
  , [deals]);

  const recentActivities = useMemo(() => 
    activities.slice(0, 3).map(activity => ({
      id: activity.id,
      type: activity.type,
      title: activity.title,
      description: activity.description,
      created_at: new Date(activity.created_at).toLocaleDateString('pt-BR'),
    }))
  , [activities]);
  
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral das suas vendas</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg">
          <Activity className="mr-2 h-4 w-4" />
          Nova Atividade
        </Button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Deals */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Negócios Recentes</h3>
            <Button variant="outline" size="sm">Ver Todos</Button>
          </div>
          <div className="space-y-4">
            {recentDeals.length > 0 ? recentDeals.map((deal) => (
              <div key={deal.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/30">
                <div>
                  <p className="font-medium text-foreground">{deal.title}</p>
                  <p className="text-sm text-muted-foreground">{deal.status}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-success">{deal.value}</p>
                </div>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                Nenhum negócio encontrado. Crie seu primeiro negócio!
              </p>
            )}
          </div>
        </Card>

        {/* Recent Activities */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Atividades Recentes</h3>
            <Button variant="outline" size="sm">Ver Todas</Button>
          </div>
          <div className="space-y-4">
            {recentActivities.length > 0 ? recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{activity.type}</p>
                  <p className="text-sm text-muted-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.created_at}</p>
                </div>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                Nenhuma atividade encontrada. Crie sua primeira atividade!
              </p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}