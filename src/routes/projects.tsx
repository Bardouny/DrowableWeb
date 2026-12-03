import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  Clock3,
  FilePlus2,
  FolderKanban,
  Grid2X2,
  LayoutGrid,
  List,
  MoreHorizontal,
  Palette,
  Search,
  Share2,
  Star,
  UserPlus,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { alertService } from "@/services/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

type ProjectCategory = "Logo" | "Thumbnail" | "Icon" | "Banner";
type ProjectFilter = "All" | ProjectCategory | "Favorites";

const projects: {
  name: string;
  category: ProjectCategory;
  modified: string;
  description: string;
  status: string;
  favorite: boolean;
  collaborators: number;
  gradient: string;
  icon: typeof Workflow;
  path: "/canvas" | "/thumbnail";
}[] = [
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

const initialRequests = [
  { name: "Marcus Chen", handle: "@marcus_design", role: "Senior Brand Designer", initials: "MC" },
  { name: "Aria Thorne", handle: "@aria_art", role: "3D Illustrator", initials: "AT" },
];

const connections = [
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
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-drowable-outline-variant bg-drowable-surface-container-low px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link to="/projects" className="flex shrink-0 items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-drowable-primary-container text-drowable-on-primary">
              <Workflow aria-hidden="true" size={18} />
            </span>
            <span className="hidden text-sm font-bold tracking-tight sm:inline">Drowable Sync</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
            <Link
              to="/projects"
              className="border-b-2 border-drowable-primary py-4 text-sm font-medium text-drowable-primary"
            >
              Dashboard
            </Link>
            <Link
              to="/canvas"
              className="py-4 text-sm text-drowable-on-surface-variant transition-colors hover:text-drowable-on-surface"
            >
              Canvas
            </Link>
            <button
              className="py-4 text-sm text-drowable-on-surface-variant transition-colors hover:text-drowable-on-surface"
              onClick={() => alertService.info("Connections are coming soon.")}
            >
              Connections
            </button>
            <button
              className="py-4 text-sm text-drowable-on-surface-variant transition-colors hover:text-drowable-on-surface"
              onClick={() => alertService.info("Templates are coming soon.")}
            >
              Templates
            </button>
          </nav>
          <label className="relative hidden w-64 lg:block">
            <Search
              aria-hidden="true"
              className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-drowable-outline"
            />
            <input
              aria-label="Search projects"
              className="h-9 w-full rounded-md border border-drowable-outline-variant bg-drowable-surface-container pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-drowable-outline focus:border-drowable-primary"
              onChange={(event) => setProjectSearch(event.target.value)}
              placeholder="Search projects..."
              value={projectSearch}
            />
          </label>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden border-drowable-outline-variant bg-drowable-surface-container text-drowable-on-surface hover:bg-drowable-surface-container-high sm:inline-flex"
            onClick={() => alertService.info("Sharing is not available in this preview.")}
          >
            <Share2 aria-hidden="true" />
            Share
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-drowable-primary-container text-drowable-on-primary hover:bg-drowable-primary-container/90"
          >
            <Link to="/new-project">
              <FilePlus2 aria-hidden="true" />
              <span className="hidden sm:inline">New Project</span>
              <span className="sm:hidden">New</span>
            </Link>
          </Button>
          <span className="mx-1 hidden h-6 w-px bg-drowable-outline-variant sm:block" />
          <button
            aria-label="Notifications"
            className="relative grid size-9 place-items-center rounded-md text-drowable-on-surface-variant hover:bg-drowable-surface-container-high hover:text-drowable-on-surface"
            onClick={() => alertService.info("You're all caught up.")}
          >
            <Bell aria-hidden="true" size={18} />
            <span className="absolute right-2 top-2 size-1.5 rounded-full bg-drowable-tertiary" />
          </button>
          <button
            aria-label={
              loggedInUser ? `Signed in as ${displayName} (${userEmail})` : "User profile"
            }
            className="grid size-9 place-items-center overflow-hidden rounded-full border border-drowable-outline-variant bg-drowable-primary-container/20 text-xs font-semibold text-drowable-primary"
            title={userEmail || displayName}
          >
            {loggedInUser?.profile.profileImageLink ? (
              <img
                alt=""
                className="size-full object-cover"
                src={loggedInUser.profile.profileImageLink}
              />
            ) : (
              getInitials(displayName)
            )}
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1600px]">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 flex-col justify-between border-r border-drowable-outline-variant bg-drowable-surface-container-low p-3 lg:flex">
          <div className="space-y-4">
            <button
              className="flex w-full items-center justify-between rounded-lg border border-drowable-outline-variant/70 bg-drowable-surface-container p-2 text-left"
              onClick={() => alertService.info("Workspace settings are coming soon.")}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-drowable-surface-container-highest text-drowable-primary">
                  <LayoutGrid aria-hidden="true" size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">Drowable Studio</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-drowable-outline">
                    <span className="size-1.5 rounded-full bg-drowable-tertiary" />
                    Team Pro Plan
                  </span>
                </span>
              </span>
              <ChevronDown aria-hidden="true" className="size-4 text-drowable-outline" />
            </button>

            <nav aria-label="Workspace navigation" className="space-y-1">
              <Link
                to="/projects"
                className="flex items-center gap-3 rounded-md border-l-2 border-drowable-primary bg-drowable-surface-container-high px-3 py-2 text-sm font-medium text-drowable-primary"
              >
                <FolderKanban aria-hidden="true" size={17} />
                User Dashboard
              </Link>
              {[
                { label: "Connections", icon: Users },
                { label: "Shared Files", icon: Share2 },
                { label: "Assets", icon: Palette },
              ].map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-drowable-on-surface-variant transition-colors hover:bg-drowable-surface-container-high hover:text-drowable-on-surface"
                  onClick={() => alertService.info(`${label} are coming soon.`)}
                >
                  <Icon aria-hidden="true" size={17} />
                  {label}
                  {label === "Connections" && (
                    <span className="ml-auto rounded-full border border-drowable-tertiary/30 bg-drowable-tertiary/10 px-1.5 py-0.5 text-[10px] text-drowable-tertiary">
                      {requests.length} new
                    </span>
                  )}
                </button>
              ))}
            </nav>

            <Card className="rounded-lg border-drowable-outline-variant/50 bg-drowable-surface-container p-3 text-drowable-on-surface shadow-none">
              <div className="text-sm font-medium">Invite Teammates</div>
              <p className="mt-1 text-xs leading-relaxed text-drowable-on-surface-variant">
                Collaborate in real time with your creative team.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3 w-full border-drowable-outline-variant bg-drowable-surface-container-high text-drowable-primary hover:bg-drowable-surface-bright"
                onClick={() => alertService.info("Invitations are not connected in this preview.")}
              >
                <UserPlus aria-hidden="true" />
                Invite
              </Button>
            </Card>
          </div>

          <div className="border-t border-drowable-outline-variant pt-3">
            <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-drowable-on-surface-variant">
              <Zap aria-hidden="true" className="size-3.5 text-drowable-tertiary" />
              All systems operational
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-6">
            <section className="flex flex-col justify-between gap-5 border-b border-drowable-outline-variant/60 pb-5 xl:flex-row xl:items-end">
              <div>
                <p className="mb-1 text-xs font-medium uppercase tracking-[0.16em] text-drowable-outline">
                  Workspace overview
                </p>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  User Dashboard
                </h1>
                <p className="mt-1 text-sm text-drowable-on-surface-variant">
                  Welcome back,{" "}
                  <span className="font-medium text-drowable-on-surface">{displayName}</span>
                  {userEmail && <span className="ml-2 break-all text-xs">· {userEmail}</span>}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <DashboardStat icon={FolderKanban} value="14" label="Active Projects" />
                <DashboardStat icon={Users} value="28" label="Connections" accent="tertiary" />
                <DashboardStat
                  icon={UserPlus}
                  value={String(requests.length)}
                  label="Pending Requests"
                  accent="secondary"
                />
              </div>
            </section>

            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
              <section className="flex min-w-0 flex-col gap-4 xl:col-span-8">
                <div className="flex flex-col justify-between gap-3 rounded-lg border border-drowable-outline-variant bg-drowable-surface-container-low p-2 sm:flex-row sm:items-center">
                  <div
                    className="flex gap-1 overflow-x-auto"
                    role="group"
                    aria-label="Filter projects"
                  >
                    {(["All", "Logo", "Thumbnail", "Icon", "Banner", "Favorites"] as const).map(
                      (option) => (
                        <button
                          key={option}
                          aria-pressed={filter === option}
                          className={`shrink-0 rounded-md px-3 py-1.5 text-xs transition-colors ${
                            filter === option
                              ? "border border-drowable-outline-variant/60 bg-drowable-surface-container-high font-medium text-drowable-primary"
                              : "text-drowable-on-surface-variant hover:bg-drowable-surface-container hover:text-drowable-on-surface"
                          }`}
                          onClick={() => setFilter(option)}
                        >
                          {option === "Thumbnail"
                            ? "Thumbnails"
                            : `${option}${option === "Logo" || option === "Icon" || option === "Banner" ? "s" : ""}`}
                        </button>
                      ),
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1 self-end sm:self-auto">
                    <button
                      aria-label="Grid view"
                      aria-pressed={!listView}
                      className={`rounded p-1.5 ${listView ? "text-drowable-outline hover:bg-drowable-surface-container-high" : "bg-drowable-surface-container-high text-drowable-primary"}`}
                      onClick={() => setListView(false)}
                    >
                      <Grid2X2 aria-hidden="true" size={17} />
                    </button>
                    <button
                      aria-label="List view"
                      aria-pressed={listView}
                      className={`rounded p-1.5 ${listView ? "bg-drowable-surface-container-high text-drowable-primary" : "text-drowable-outline hover:bg-drowable-surface-container-high"}`}
                      onClick={() => setListView(true)}
                    >
                      <List aria-hidden="true" size={17} />
                    </button>
                  </div>
                </div>

                <div
                  className={
                    listView ? "flex flex-col gap-3" : "grid grid-cols-1 gap-4 md:grid-cols-2"
                  }
                >
                  <Link
                    to="/new-project"
                    className={`group flex min-h-56 flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-drowable-outline-variant bg-drowable-surface-container-low/40 p-6 text-center transition-colors hover:border-drowable-primary/80 hover:bg-drowable-surface-container-low ${listView ? "min-h-32" : ""}`}
                  >
                    <span className="grid size-12 place-items-center rounded-full border border-drowable-outline-variant bg-drowable-surface-container-high text-drowable-primary transition-colors group-hover:bg-drowable-primary-container group-hover:text-drowable-on-primary">
                      <FilePlus2 aria-hidden="true" size={22} />
                    </span>
                    <span>
                      <span className="block font-semibold text-drowable-on-surface group-hover:text-drowable-primary">
                        Create New Project
                      </span>
                      <span className="mt-1 block text-xs text-drowable-on-surface-variant">
                        Start with a blank canvas or choose a template
                      </span>
                    </span>
                    <span className="rounded border border-drowable-outline-variant bg-drowable-surface-container px-2 py-0.5 font-mono text-[10px] text-drowable-outline">
                      Ctrl + N
                    </span>
                  </Link>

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
                <Card className="rounded-lg border-drowable-outline-variant bg-drowable-surface-container-low text-drowable-on-surface shadow-none">
                  <CardContent className="space-y-3 p-4">
                    <div className="flex items-center justify-between">
                      <h2 className="flex items-center gap-2 text-sm font-semibold">
                        <UserPlus aria-hidden="true" className="size-4 text-drowable-secondary" />
                        Connection Requests
                      </h2>
                      <span className="rounded-full bg-drowable-secondary-container px-2 py-0.5 text-[11px] font-semibold text-drowable-on-secondary-container">
                        {requests.length}
                      </span>
                    </div>
                    {requests.length ? (
                      requests.map((request) => (
                        <div
                          key={request.name}
                          className="rounded-md border border-drowable-outline-variant/60 bg-drowable-surface-container p-3"
                        >
                          <div className="flex items-center gap-2.5">
                            <UserAvatar initials={request.initials} />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{request.name}</p>
                              <p className="truncate text-xs text-drowable-on-surface-variant">
                                {request.handle} · {request.role}
                              </p>
                            </div>
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <Button
                              size="sm"
                              className="h-8 bg-drowable-primary-container text-xs text-drowable-on-primary hover:bg-drowable-primary-container/90"
                              onClick={() => respondToRequest(request.name, true)}
                            >
                              <Check aria-hidden="true" />
                              Accept
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 text-xs text-drowable-on-surface-variant hover:bg-drowable-surface-container-high hover:text-drowable-on-surface"
                              onClick={() => respondToRequest(request.name, false)}
                            >
                              <X aria-hidden="true" />
                              Decline
                            </Button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="rounded-md bg-drowable-surface-container p-3 text-sm text-drowable-on-surface-variant">
                        You have no pending requests.
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card className="rounded-lg border-drowable-outline-variant bg-drowable-surface-container-low text-drowable-on-surface shadow-none">
                  <CardContent className="space-y-3 p-4">
                    <div className="flex items-center justify-between">
                      <h2 className="flex items-center gap-2 text-sm font-semibold">
                        <Users aria-hidden="true" className="size-4 text-drowable-tertiary" />
                        Active Connections
                      </h2>
                      <span className="text-xs text-drowable-outline">12 online</span>
                    </div>
                    <label className="relative block">
                      <Search
                        aria-hidden="true"
                        className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-drowable-outline"
                      />
                      <input
                        aria-label="Search connections"
                        className="h-8 w-full rounded border border-drowable-outline-variant bg-drowable-surface-container pl-8 pr-3 text-xs outline-none placeholder:text-drowable-outline focus:border-drowable-primary"
                        onChange={(event) => setConnectionSearch(event.target.value)}
                        placeholder="Search your network..."
                        value={connectionSearch}
                      />
                    </label>
                    <div className="space-y-2">
                      {visibleConnections.map((connection) => (
                        <div
                          key={connection.name}
                          className="flex items-center justify-between gap-3 rounded-md border border-drowable-outline-variant/50 bg-drowable-surface-container p-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="relative">
                              <UserAvatar initials={connection.initials} small />
                              <span
                                className={`absolute -bottom-0.5 -right-0.5 size-2 rounded-full border border-drowable-surface-container ${
                                  connection.status === "active"
                                    ? "bg-drowable-tertiary"
                                    : "bg-drowable-outline"
                                }`}
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-xs font-medium">
                                {connection.name}
                              </span>
                              <span className="block truncate text-[10px] text-drowable-on-surface-variant">
                                {connection.activity}
                              </span>
                            </span>
                          </div>
                          <button
                            aria-label={`Open ${connection.name}'s profile`}
                            className="rounded p-1 text-drowable-outline hover:bg-drowable-surface-container-high hover:text-drowable-on-surface"
                            onClick={() =>
                              alertService.info(`${connection.name}'s profile is coming soon.`)
                            }
                          >
                            <ArrowUpRight aria-hidden="true" size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 border-t border-drowable-outline-variant pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-drowable-outline-variant bg-drowable-surface-container-high text-xs text-drowable-on-surface hover:bg-drowable-surface-bright"
                        onClick={() => alertService.info("Connections are coming soon.")}
                      >
                        <UserPlus aria-hidden="true" />
                        Add Connection
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label="Copy invite link"
                        className="border-drowable-outline-variant bg-drowable-surface-container-high text-drowable-on-surface hover:bg-drowable-surface-bright"
                        onClick={() =>
                          alertService.info("Invite links are not available in this preview.")
                        }
                      >
                        <Share2 aria-hidden="true" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function DashboardStat({
  icon: Icon,
  value,
  label,
  accent = "primary",
}: {
  icon: typeof FolderKanban;
  value: string;
  label: string;
  accent?: "primary" | "tertiary" | "secondary";
}) {
  const accentClasses = {
    primary: "text-drowable-primary",
    tertiary: "text-drowable-tertiary",
    secondary: "text-drowable-secondary",
  };

  return (
    <div className="flex items-center gap-2 rounded-md border border-drowable-outline-variant bg-drowable-surface-container px-3 py-2">
      <Icon aria-hidden="true" className={`size-4 shrink-0 ${accentClasses[accent]}`} />
      <span className="text-sm font-semibold">{value}</span>
      <span className="whitespace-nowrap text-xs text-drowable-on-surface-variant">{label}</span>
    </div>
  );
}

function ProjectCard({
  project,
  listView,
}: {
  project: (typeof projects)[number];
  listView: boolean;
}) {
  const Icon = project.icon;

  return (
    <Card
      className={`group overflow-hidden rounded-lg border-drowable-outline-variant bg-drowable-surface-container-low text-drowable-on-surface shadow-none transition-colors hover:border-drowable-primary/50 ${
        listView ? "flex flex-row" : "flex flex-col"
      }`}
    >
      <Link
        to={project.path}
        aria-label={`Open ${project.name}`}
        className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient} ${
          listView ? "w-32" : "h-28"
        }`}
      >
        <Icon
          aria-hidden="true"
          className="size-12 text-white/80 transition-transform group-hover:scale-110"
          strokeWidth={1.2}
        />
        <span className="absolute left-2 top-2 rounded border border-white/10 bg-black/30 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur">
          {project.status}
        </span>
        <span className="absolute right-2 top-2 rounded border border-white/10 bg-black/30 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur">
          {project.category}
        </span>
      </Link>
      <CardContent className="flex min-w-0 flex-1 flex-col justify-between p-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                to={project.path}
                className="block truncate text-sm font-semibold transition-colors group-hover:text-drowable-primary"
              >
                {project.name}
              </Link>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-drowable-on-surface-variant">
                <Clock3 aria-hidden="true" size={12} />
                {project.modified} · {project.description}
              </p>
            </div>
            <button
              aria-label={`More options for ${project.name}`}
              className="rounded p-1 text-drowable-outline hover:bg-drowable-surface-container-high hover:text-drowable-on-surface"
              onClick={() => alertService.info("Project options are coming soon.")}
            >
              <MoreHorizontal aria-hidden="true" size={17} />
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-drowable-outline-variant/50 pt-2">
          <span className="flex items-center gap-1.5 text-[11px] text-drowable-on-surface-variant">
            <Users aria-hidden="true" size={13} />
            {project.collaborators} {project.collaborators === 1 ? "Collaborator" : "Collaborators"}
          </span>
          <span
            aria-label={project.favorite ? "Favorite project" : "Not a favorite"}
            className={project.favorite ? "text-drowable-secondary" : "text-drowable-outline"}
          >
            <Star
              aria-hidden="true"
              className="size-4"
              fill={project.favorite ? "currentColor" : "none"}
            />
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function UserAvatar({ initials, small = false }: { initials: string; small?: boolean }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full border border-drowable-outline-variant bg-drowable-primary-container/20 font-semibold text-drowable-primary ${
        small ? "size-8 text-[10px]" : "size-9 text-xs"
      }`}
    >
      {initials}
    </span>
  );
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
