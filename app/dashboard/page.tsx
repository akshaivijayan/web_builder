import Link from "next/link";
import { Clock3, FileText, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const projects = [
  { name: "Orbitly Launch Page", updated: "2 hours ago", status: "Live" },
  { name: "Fluxbase Waitlist", updated: "Yesterday", status: "Draft" },
  { name: "Northgrid Campaign", updated: "3 days ago", status: "Review" }
];

export default function DashboardPage() {
  return (
    <div className="app-shell min-h-screen">
      <header className="border-b border-slate-200/70 bg-white/65 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
            PromptSite
          </Link>
          <Button asChild size="sm">
            <Link href="/editor">
              <Plus className="mr-1.5 h-4 w-4" />
              New Website
            </Link>
          </Button>
        </div>
      </header>

      <main className="container py-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Dashboard</h1>
            <p className="mt-1 text-slate-600">
              Manage your generated landing pages and continue editing.
            </p>
          </div>
          <div className="w-full max-w-sm">
            <Input placeholder="Search projects..." />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="rounded-2xl border-slate-200/70">
            <CardHeader>
              <CardDescription>Total Projects</CardDescription>
              <CardTitle>24</CardTitle>
            </CardHeader>
          </Card>
          <Card className="rounded-2xl border-slate-200/70">
            <CardHeader>
              <CardDescription>Generated This Week</CardDescription>
              <CardTitle>8</CardTitle>
            </CardHeader>
          </Card>
          <Card className="rounded-2xl border-slate-200/70">
            <CardHeader>
              <CardDescription>Avg. Build Time</CardDescription>
              <CardTitle>42 sec</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card className="mt-6 rounded-2xl border-slate-200/70">
          <CardHeader>
            <CardTitle>Recent Websites</CardTitle>
            <CardDescription>Open any project to continue editing and publish.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {projects.map((project) => (
                <div
                  key={project.name}
                  className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-slate-900">{project.name}</p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                      <Clock3 className="h-3.5 w-3.5" />
                      Updated {project.updated}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge>{project.status}</Badge>
                    <Button asChild size="sm" variant="secondary">
                      <Link href="/editor">
                        <FileText className="mr-1.5 h-4 w-4" />
                        Open
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
