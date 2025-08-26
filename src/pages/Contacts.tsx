import { useState } from "react";
import { Search, Plus, Mail, Phone, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data
const contacts = [
  {
    id: 1,
    name: "João Silva",
    email: "joao@techcorp.com",
    phone: "(11) 99999-9999",
    company: "TechCorp",
    position: "CEO",
    status: "Ativo",
    lastContact: "2 dias atrás"
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria@startupxyz.com",
    phone: "(11) 88888-8888",
    company: "StartupXYZ",
    position: "CTO",
    status: "Prospect",
    lastContact: "1 semana atrás"
  },
  {
    id: 3,
    name: "Carlos Oliveira",
    email: "carlos@megacorp.com",
    phone: "(11) 77777-7777",
    company: "MegaCorp",
    position: "Diretor de TI",
    status: "Cliente",
    lastContact: "3 dias atrás"
  },
];

export default function Contacts() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo": return "bg-success text-success-foreground";
      case "Cliente": return "bg-primary text-primary-foreground";
      case "Prospect": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Contatos</h1>
          <p className="text-muted-foreground">Gerencie seus contatos e prospects</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg">
          <Plus className="mr-2 h-4 w-4" />
          Novo Contato
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar contatos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContacts.map((contact) => (
          <Card key={contact.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{contact.name}</h3>
                  <p className="text-sm text-muted-foreground">{contact.position}</p>
                </div>
                <Badge className={getStatusColor(contact.status)}>
                  {contact.status}
                </Badge>
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{contact.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{contact.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{contact.company}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Último contato: {contact.lastContact}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}