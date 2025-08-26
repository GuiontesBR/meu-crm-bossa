import { useState } from "react";
import { Search, Plus, Building, Users, DollarSign, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data
const companies = [
  {
    id: 1,
    name: "TechCorp",
    industry: "Tecnologia",
    size: "Média",
    location: "São Paulo, SP",
    contacts: 3,
    deals: 2,
    revenue: "R$ 85.000",
    status: "Cliente"
  },
  {
    id: 2,
    name: "StartupXYZ",
    industry: "Fintech",
    size: "Pequena",
    location: "Rio de Janeiro, RJ",
    contacts: 2,
    deals: 1,
    revenue: "R$ 12.500",
    status: "Prospect"
  },
  {
    id: 3,
    name: "MegaCorp",
    industry: "Varejo",
    size: "Grande",
    location: "Belo Horizonte, MG",
    contacts: 5,
    deals: 3,
    revenue: "R$ 150.000",
    status: "Negociação"
  },
];

export default function Companies() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Cliente": return "bg-success text-success-foreground";
      case "Prospect": return "bg-warning text-warning-foreground";
      case "Negociação": return "bg-primary text-primary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getSizeColor = (size: string) => {
    switch (size) {
      case "Grande": return "bg-primary/10 text-primary";
      case "Média": return "bg-warning/10 text-warning";
      case "Pequena": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Empresas</h1>
          <p className="text-muted-foreground">Gerencie suas empresas cliente e prospects</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg">
          <Plus className="mr-2 h-4 w-4" />
          Nova Empresa
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar empresas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCompanies.map((company) => (
          <Card key={company.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{company.name}</h3>
                    <p className="text-sm text-muted-foreground">{company.industry}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(company.status)}>
                  {company.status}
                </Badge>
              </div>

              {/* Company Info */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Porte:</span>
                  <Badge variant="outline" className={getSizeColor(company.size)}>
                    {company.size}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{company.location}</span>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">{company.contacts}</p>
                  <p className="text-xs text-muted-foreground">Contatos</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Building className="h-4 w-4 text-warning" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">{company.deals}</p>
                  <p className="text-xs text-muted-foreground">Negócios</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <DollarSign className="h-4 w-4 text-success" />
                  </div>
                  <p className="text-sm font-semibold text-success">{company.revenue}</p>
                  <p className="text-xs text-muted-foreground">Receita</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}