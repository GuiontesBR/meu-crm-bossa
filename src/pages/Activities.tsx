import { useState } from "react";
import { Search, Plus, Phone, Mail, Calendar, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data
const activities = [
  {
    id: 1,
    type: "Reunião",
    title: "Apresentação da proposta - TechCorp",
    description: "Apresentar proposta do sistema ERP para o time de TI",
    contact: "João Silva",
    company: "TechCorp",
    date: "2024-01-08",
    time: "14:00",
    status: "Agendada",
    priority: "Alta"
  },
  {
    id: 2,
    type: "Ligação",
    title: "Follow-up StartupXYZ",
    description: "Ligar para verificar status da decisão",
    contact: "Maria Santos",
    company: "StartupXYZ",
    date: "2024-01-07",
    time: "10:30",
    status: "Concluída",
    priority: "Média"
  },
  {
    id: 3,
    type: "Email",
    title: "Envio de documentação - MegaCorp",
    description: "Enviar documentos técnicos e referências",
    contact: "Carlos Oliveira",
    company: "MegaCorp",
    date: "2024-01-09",
    time: "09:00",
    status: "Pendente",
    priority: "Baixa"
  },
  {
    id: 4,
    type: "Reunião",
    title: "Demo do produto - DataTech",
    description: "Demonstração das funcionalidades do CRM",
    contact: "Ana Costa",
    company: "DataTech",
    date: "2024-01-10",
    time: "16:00",
    status: "Agendada",
    priority: "Alta"
  },
];

export default function Activities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Todas");

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "Todas" || activity.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Reunião": return Users;
      case "Ligação": return Phone;
      case "Email": return Mail;
      default: return Calendar;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Concluída": return "bg-success text-success-foreground";
      case "Agendada": return "bg-primary text-primary-foreground";
      case "Pendente": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Alta": return "bg-destructive/10 text-destructive";
      case "Média": return "bg-warning/10 text-warning";
      case "Baixa": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const statuses = ["Todas", "Agendada", "Pendente", "Concluída"];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Atividades</h1>
          <p className="text-muted-foreground">Gerencie suas tarefas e compromissos</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg">
          <Plus className="mr-2 h-4 w-4" />
          Nova Atividade
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar atividades..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map((status) => (
            <Button
              key={status}
              variant={selectedStatus === status ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {/* Activities List */}
      <div className="space-y-4">
        {filteredActivities.map((activity) => {
          const IconComponent = getTypeIcon(activity.type);
          return (
            <Card key={activity.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start space-x-4">
                {/* Icon */}
                <div className="p-3 bg-primary/10 rounded-lg">
                  <IconComponent className="h-6 w-6 text-primary" />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{activity.title}</h3>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getPriorityColor(activity.priority)}>
                        {activity.priority}
                      </Badge>
                      <Badge className={getStatusColor(activity.status)}>
                        {activity.status}
                      </Badge>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{activity.contact} - {activity.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{activity.date} às {activity.time}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  {activity.status === "Pendente" && (
                    <div className="pt-2">
                      <Button size="sm" variant="outline" className="text-success hover:bg-success/10">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Marcar como Concluída
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}