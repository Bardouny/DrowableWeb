import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Grid2X2, Palette, Workflow, Zap } from "lucide-react";
import {
  ActiveConnections,
  ConnectionRequests,
  CreateProjectCard,
  DashboardHeader,
  DashboardOverview,
  DashboardSidebar,
  ProjectCard,
  ProjectToolbar,
  type DashboardConnection,
  type DashboardProject,
  type DashboardRequest,
  type ProjectFilter,
} from "@/components/UserDashboardComponents";
import { alertService } from "@/services/alert";
import { useLoggedInUser } from "@/stores/user-store";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "User Dashboard — Drowable Sync" },
      {
        name: "description",
        content: "View your Drowable workspace, creative projects and connections.",
      },
      { property: "og:title", content: "User Dashboard — Drowable Sync" },
      {
        property: "og:description",
        content: "View your Drowable workspace, creative projects and connections.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UserDashboard,
});

const projects: DashboardProject[] = [
  {
    name: "CyberPulse Logo & Wordmark",
    category: "Logo",
    modified: "Modified 12m ago",
    description: "Vector Canvas",
    status: "In progress",
    favorite: true,
    collaborators: 4,
    gradient: "from-cyan-500/50 via-blue-600/20 to-indigo-950",
    icon: Workflow,
    path: "/canvas",
  },
  {
    name: "AI Tech Review Ep. 42 Thumbnail",
    category: "Thumbnail",
    modified: "Modified 1h ago",
    description: "YouTube Thumbnail",
    status: "High CTR draft",
    favorite: true,
    collaborators: 2,
    gradient: "from-indigo-500/60 via-purple-600/30 to-slate-950",
    icon: Zap,
    path: "/thumbnail",
  },
  {
    name: "NeoPay App Icon System",
    category: "Icon",
    modified: "Modified 4h ago",
    description: "Multi-density Assets",
    status: "iOS / Android",
    favorite: false,
    collaborators: 3,
    gradient: "from-violet-500/50 via-fuchsia-700/30 to-slate-950",
    icon: Grid2X2,
    path: "/canvas",
  },
  {
    name: "Twitter/X Summer Launch Banner",
    category: "Banner",
    modified: "Modified yesterday",
    description: "Social Banner",
    status: "Ready for review",
    favorite: false,
    collaborators: 1,
    gradient: "from-emerald-500/40 via-teal-700/30 to-slate-950",
    icon: Palette,
    path: "/canvas",
  },
];

const initialRequests: DashboardRequest[] = [
  { name: "Marcus Chen", handle: "@marcus_design", role: "Senior Brand Designer", initials: "MC" },
  { name: "Aria Thorne", handle: "@aria_art", role: "3D Illustrator", initials: "AT" },
];

const connections: DashboardConnection[] = [
  { name: "Devon Lane", activity: "CyberPulse Logo", status: "active", initials: "DL" },
  { name: "Sophia Martinez", activity: "Idle · 25m ago", status: "idle", initials: "SM" },
  { name: "Kenji Sato", activity: "Designing banners", status: "active", initials: "KS" },
];

function UserDashboard() {
  const loggedInUser = useLoggedInUser();
  const [rememberedEmail, setRememberedEmail] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [projectSearch, setProjectSearch] = useState("");
  const [connectionSearch, setConnectionSearch] = useState("");
  const [requests, setRequests] = useState(initialRequests);
  const [listView, setListView] = useState(false);

  useEffect(() => {
    setRememberedEmail(localStorage.getItem("drowable.rememberedEmail")?.trim() ?? "");
  }, []);

  const userEmail = loggedInUser?.authontication.email ?? rememberedEmail;
  const rememberedName = rememberedEmail
    ? (rememberedEmail.split("@")[0] || rememberedEmail)
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "";
  const displayName =
    [loggedInUser?.personalInfo.firstName, loggedInUser?.personalInfo.lastName]
      .filter(Boolean)
      .join(" ") ||
    loggedInUser?.userName ||
    rememberedName ||
    "your workspace";

  const visibleProjects = useMemo(
    () =>
      projects.filter((project) => {
        const matchesFilter =
          filter === "All" ||
          (filter === "Favorites" ? project.favorite : project.category === filter);
        const matchesSearch = project.name.toLowerCase().includes(projectSearch.toLowerCase());
        return matchesFilter && matchesSearch;
      }),
    [filter, projectSearch],
  );

  const visibleConnections = connections.filter((connection) =>
    connection.name.toLowerCase().includes(connectionSearch.toLowerCase()),
  );

  function respondToRequest(name: string, accepted: boolean) {
    setRequests((current) => current.filter((request) => request.name !== name));
    alertService.success(
      accepted ? `${name} is now connected.` : `The request from ${name} was declined.`,
    );
  }

  return (
    <div className="min-h-screen bg-drowable-surface text-drowable-on-surface">
      <DashboardHeader
        displayName={displayName}
        userEmail={userEmail}
        profileImageLink={loggedInUser?.profile.profileImageLink ?? null}
        projectSearch={projectSearch}
        onProjectSearchChange={setProjectSearch}
      />

      <div className="mx-auto flex max-w-[1600px]">
        <DashboardSidebar requestCount={requests.length} />

        <main className="min-w-0 flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-6">
            <DashboardOverview
              displayName={displayName}
              userEmail={userEmail}
              pendingRequests={requests.length}
            />

            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
              <section className="flex min-w-0 flex-col gap-4 xl:col-span-8">
                <ProjectToolbar
                  filter={filter}
                  onFilterChange={setFilter}
                  listView={listView}
                  onListViewChange={setListView}
                />

                <div
                  className={
                    listView ? "flex flex-col gap-3" : "grid grid-cols-1 gap-4 md:grid-cols-2"
                  }
                >
                  <CreateProjectCard listView={listView} />

                  {visibleProjects.map((project) => (
                    <ProjectCard key={project.name} project={project} listView={listView} />
                  ))}
                  {visibleProjects.length === 0 && (
                    <p className="col-span-full rounded-lg border border-dashed border-drowable-outline-variant p-8 text-center text-sm text-drowable-on-surface-variant">
                      No projects match your search.
                    </p>
                  )}
                </div>
              </section>

              <aside className="flex flex-col gap-5 xl:col-span-4">
                <ConnectionRequests requests={requests} onRespond={respondToRequest} />
                <ActiveConnections
                  connections={visibleConnections}
                  search={connectionSearch}
                  onSearchChange={setConnectionSearch}
                />
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
