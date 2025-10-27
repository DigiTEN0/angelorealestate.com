import { AdminLayout } from "@/components/AdminLayout";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import type { Property, Lead } from "@shared/schema";
import { Home, Users, TrendingUp, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const { data: properties } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const { data: leads } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });

  const activeProperties = properties?.filter(p => p.status === 'active').length || 0;
  const totalLeads = leads?.length || 0;
  const newLeads = leads?.filter(l => l.status === 'new').length || 0;

  const recentLeads = leads?.slice(0, 5) || [];

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Angelo. Here's your overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-card-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                <Home className="w-6 h-6 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{properties?.length || 0}</p>
            <p className="text-sm text-muted-foreground">Total Properties</p>
          </Card>

          <Card className="p-6 border-card-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-md bg-accent/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent-foreground" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{activeProperties}</p>
            <p className="text-sm text-muted-foreground">Active Listings</p>
          </Card>

          <Card className="p-6 border-card-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{totalLeads}</p>
            <p className="text-sm text-muted-foreground">Total Leads</p>
          </Card>

          <Card className="p-6 border-card-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-md bg-destructive/10 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-destructive" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{newLeads}</p>
            <p className="text-sm text-muted-foreground">New Leads</p>
          </Card>
        </div>

        {/* Recent Leads */}
        <Card className="p-6 border-card-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-semibold">Recent Leads</h2>
            <Link href="/admin/leads">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>

          {recentLeads.length > 0 ? (
            <div className="space-y-4">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-start justify-between p-4 rounded-md bg-muted/50 hover-elevate">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-semibold">{lead.name}</p>
                      {lead.status === 'new' && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-destructive/10 text-destructive rounded-full">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{lead.email} • {lead.phone}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{lead.message}</p>
                  </div>
                  <p className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No leads yet</p>
            </div>
          )}
        </Card>
      </div>
    </AdminLayout>
  );
}
