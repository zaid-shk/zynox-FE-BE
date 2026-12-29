import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import Navbar from "./components/Navbar";
import heroImg from "../../assets/hero.png";

const Landing = () => {
  const features = [
    {
      icon: FolderKanban,
      title: "Project Management",
      description:
        "Organize your work into projects with statuses, colors and favorites for a clear overview.",
    },
    {
      icon: ListChecks,
      title: "Task Tracking",
      description:
        "Track tasks across projects with priorities, due dates, and one-click status changes.",
    },
    {
      icon: Zap,
      title: "Fast & Productive",
      description:
        "A clean, keyboard-friendly workspace that keeps distractions away and momentum high.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Invite teammates, share projects, and keep everyone aligned on what matters.",
    },
    {
      icon: CheckCircle2,
      title: "Smart Filtering",
      description:
        "Filter and sort projects and tasks instantly to focus on exactly what is important.",
    },
    {
      icon: LayoutDashboard,
      title: "Beautiful Dashboard",
      description:
        "Get an at-a-glance view of your productivity, active tasks and completed work.",
    },
  ];

  const stats = [
    { value: "10k+", label: "Active Users" },
    { value: "50k+", label: "Tasks Completed" },
    { value: "99.9%", label: "Uptime" },
    { value: "4.9/5", label: "User Rating" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#ADC6FF]/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#ADC6FF]">
              <Sparkles size={13} />
              Built for developers
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Manage your
              <span className="block text-[#ADC6FF]">projects & tasks</span>
              in one place
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-400 sm:text-lg lg:mx-0">
              TaskFlow keeps your development workflow organized — track
              projects, tasks, and progress with a clean and focused workspace.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to="/register"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ADC6FF] px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90 sm:w-auto"
              >
                Get Started Free
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/login"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white sm:w-auto"
              >
                Sign In
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500 lg:justify-start">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#ADC6FF]" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#ADC6FF]" />
                Free to start
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl">
              <img
                src={heroImg}
                alt="TaskFlow hero"
                className="mx-auto w-64 rounded-xl lg:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/10 bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to stay{" "}
              <span className="text-[#ADC6FF]">productive</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-400">
              Powerful features designed for developers who want to focus on
              shipping, not on managing their tasks.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-white/10 bg-[#15181e] p-6 transition hover:-translate-y-1 hover:border-[#ADC6FF]/30"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#ADC6FF]/10 text-[#ADC6FF] transition group-hover:bg-[#ADC6FF] group-hover:text-black">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-4 font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/10 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why developers{" "}
              <span className="text-[#ADC6FF]">choose TaskFlow</span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-400">
              TaskFlow was built to solve a simple problem: developers waste too
              much time bouncing between tools. We combine projects, tasks, and
              progress tracking into a single focused workspace.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Organize work by project with statuses and colors",
                "Track tasks with priorities and due dates",
                "Filter, sort, and search everything instantly",
                "Mark favorites for quick access",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#ADC6FF]" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-[#15181e] p-6 text-center"
              >
                <p className="text-3xl font-bold text-[#ADC6FF]">{stat.value}</p>

                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to get organized?
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-400">
            Join developers who use TaskFlow to keep their projects on track.
            Create your free account and start building.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#ADC6FF] px-8 py-3 text-sm font-semibold text-black transition hover:opacity-90"
          >
            Create Your Account
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-md bg-[#ADC6FF] p-1">
              <LayoutDashboard color="#002E6A" size={16} />
            </div>

            <span className="font-semibold text-white">TaskFlow</span>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} TaskFlow. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-500 transition hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;