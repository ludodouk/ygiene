import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Phone, Mail, MapPin, Trash2, Eye, RefreshCw } from "lucide-react";

interface ContactRequest {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  client_type: string;
  profession: string | null;
  nuisible: string;
  message: string | null;
  city: string | null;
  department: string | null;
  source: string;
  status: string;
  created_at: string;
}

const AdminContactRequests = () => {
  const [requests, setRequests] = useState<ContactRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<ContactRequest | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } else {
      setRequests(data || []);
    }
    setLoading(false);
  };

  const updateStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from("contact_requests")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } else {
      toast({ title: "Succès", description: "Statut mis à jour" });
      fetchRequests();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer cette demande ?")) return;

    const { error } = await supabase
      .from("contact_requests")
      .delete()
      .eq("id", id);

    if (error) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } else {
      toast({ title: "Succès", description: "Demande supprimée" });
      fetchRequests();
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "nouveau":
        return <Badge variant="default" className="bg-blue-500">Nouveau</Badge>;
      case "traité":
        return <Badge variant="default" className="bg-green-500">Traité</Badge>;
      case "archivé":
        return <Badge variant="secondary">Archivé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getClientTypeBadge = (type: string) => {
    return type === "professionnel" 
      ? <Badge variant="outline" className="border-primary text-primary">Pro</Badge>
      : <Badge variant="outline">Particulier</Badge>;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Demandes de contact ({requests.length})</h2>
        <Button variant="outline" onClick={fetchRequests}>
          <RefreshCw className="w-4 h-4 mr-2" /> Actualiser
        </Button>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-12 bg-muted/30 rounded-xl">
          <p className="text-muted-foreground">Aucune demande de contact pour le moment</p>
        </div>
      ) : (
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Nuisible</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(new Date(request.created_at), "dd MMM yyyy HH:mm", { locale: fr })}
                  </TableCell>
                  <TableCell className="font-medium">{request.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <a href={`tel:${request.phone}`} className="text-sm flex items-center gap-1 text-primary hover:underline">
                        <Phone className="w-3 h-3" /> {request.phone}
                      </a>
                      {request.email && (
                        <a href={`mailto:${request.email}`} className="text-xs flex items-center gap-1 text-muted-foreground hover:underline">
                          <Mail className="w-3 h-3" /> {request.email}
                        </a>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getClientTypeBadge(request.client_type)}</TableCell>
                  <TableCell>
                    <span className="text-sm">{request.nuisible}</span>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={request.status}
                      onValueChange={(value) => updateStatus(request.id, value)}
                    >
                      <SelectTrigger className="w-[130px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nouveau">Nouveau</SelectItem>
                        <SelectItem value="traité">Traité</SelectItem>
                        <SelectItem value="archivé">Archivé</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => setSelectedRequest(request)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(request.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Détail de la demande</DialogTitle>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{selectedRequest.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(selectedRequest.created_at), "dd MMMM yyyy à HH:mm", { locale: fr })}
                  </p>
                </div>
                <div className="flex gap-2">
                  {getStatusBadge(selectedRequest.status)}
                  {getClientTypeBadge(selectedRequest.client_type)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Téléphone</p>
                  <a href={`tel:${selectedRequest.phone}`} className="font-medium text-primary hover:underline flex items-center gap-1">
                    <Phone className="w-4 h-4" /> {selectedRequest.phone}
                  </a>
                </div>
                {selectedRequest.email && (
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href={`mailto:${selectedRequest.email}`} className="font-medium hover:underline flex items-center gap-1">
                      <Mail className="w-4 h-4" /> {selectedRequest.email}
                    </a>
                  </div>
                )}
              </div>

              {(selectedRequest.city || selectedRequest.department) && (
                <div>
                  <p className="text-sm text-muted-foreground">Localisation</p>
                  <p className="font-medium flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {[selectedRequest.city, selectedRequest.department].filter(Boolean).join(", ")}
                  </p>
                </div>
              )}

              <div>
                <p className="text-sm text-muted-foreground">Nuisible concerné</p>
                <p className="font-medium">{selectedRequest.nuisible}</p>
              </div>

              {selectedRequest.profession && (
                <div>
                  <p className="text-sm text-muted-foreground">Profession</p>
                  <p className="font-medium">{selectedRequest.profession}</p>
                </div>
              )}

              {selectedRequest.message && (
                <div>
                  <p className="text-sm text-muted-foreground">Message</p>
                  <p className="bg-muted/50 p-3 rounded-lg text-sm">{selectedRequest.message}</p>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button asChild className="flex-1">
                  <a href={`tel:${selectedRequest.phone}`}>
                    <Phone className="w-4 h-4 mr-2" /> Appeler
                  </a>
                </Button>
                {selectedRequest.email && (
                  <Button asChild variant="outline" className="flex-1">
                    <a href={`mailto:${selectedRequest.email}`}>
                      <Mail className="w-4 h-4 mr-2" /> Email
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminContactRequests;
