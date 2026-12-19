import type { Metadata } from "next";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  Bell,
  ChartNoAxesColumnIncreasing,
  Clock3,
  FolderClosed,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/nav/navbar";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SearchInput } from "@/components/ui/search-input";

export const metadata: Metadata = {
  title: "Cuepoint | Intelligent Learning",
  description:
    "Search your learning in plain English and find the exact lessons across all your courses.",
};

const courses = [
  {
    title: "Next.js for Production",
    description:
      "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    modules: "12 modules",
    mark: "next",
  },
  {
    title: "Docker Essentials",
    description:
      "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    modules: "8 modules",
    mark: "docker",
  },
  {
    title: "TypeScript Deep Dive",
    description: "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    modules: "10 modules",
    mark: "typescript",
  },
] as const;

const decorativeBars = [
  44, 80, 106, 148, 112, 62, 24, 0, 0, 26, 68, 96, 142, 110, 56, 22, 56, 94,
  132,
];

function CourseMark({ type }: { type: (typeof courses)[number]["mark"] }) {
  if (type === "docker") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 72 60"
        className="size-[60px] shrink-0"
      >
        <g fill="#2496ed" stroke="#0f172a" strokeWidth="1.25">
          <path d="M7 31h49c-2 12-10 19-25 19-10 0-17-4-22-12l-5-7h3Z" />
          <path d="M55 32c5-1 8-4 10-8-4-1-8 0-12 3l-4 5" />
          <rect x="14" y="21" width="8" height="8" rx="1" />
          <rect x="24" y="21" width="8" height="8" rx="1" />
          <rect x="34" y="21" width="8" height="8" rx="1" />
          <rect x="24" y="11" width="8" height="8" rx="1" />
          <rect x="34" y="11" width="8" height="8" rx="1" />
          <rect x="44" y="11" width="8" height="8" rx="1" />
          <rect x="34" y="1" width="8" height="8" rx="1" />
        </g>
        <circle cx="54" cy="37" r="1.3" fill="#0f172a" />
        <path
          d="M8 35c1 6 3 10 7 13"
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (type === "typescript") {
    return (
      <span className="flex size-[60px] shrink-0 items-center justify-center rounded-[7px] bg-[#3178c6] font-sans text-[29px] font-semibold tracking-tight text-white">
        TS
      </span>
    );
  }

  return (
    <span className="flex size-[60px] shrink-0 items-center justify-center rounded-[7px] bg-[#111111] font-sans text-[39px] leading-none font-medium text-white">
      N
    </span>
  );
}

export default function Home() {
  return (
    <main className="homepage-shell min-h-screen px-3 sm:px-6">
      <div className="homepage-canvas mx-auto min-h-screen max-w-[1280px] border-x border-[#eee5df]">
        <header className="border-b border-[#eee5df]">
          <div className="mx-auto flex h-[78px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
            <Navbar className="homepage-nav" />
            <div className="flex shrink-0 items-center gap-5 sm:gap-6">
              <button
                type="button"
                aria-label="Notifications"
                className="rounded-full p-1 text-neutral-900 transition-colors hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                <Bell className="size-5" strokeWidth={1.8} aria-hidden />
              </button>
              <Suspense
                fallback={
                  <span className="size-10 shrink-0 rounded-full bg-[#f1e5dc]" />
                }
              >
                <Show
                  when="signed-out"
                  fallback={
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: "size-10",
                        },
                      }}
                    />
                  }
                >
                  <div className="flex items-center gap-2">
                    <SignInButton mode="modal">
                      <button
                        type="button"
                        className="h-10 rounded-md border border-[#eee5df] bg-white px-3 text-[13px] font-medium text-[#111111] transition-colors hover:border-primary-300 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                      >
                        Sign in
                      </button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <button
                        type="button"
                        className="h-10 rounded-md bg-primary-600 px-3 text-[13px] font-medium text-white transition-colors hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                      >
                        Sign up
                      </button>
                    </SignUpButton>
                  </div>
                </Show>
              </Suspense>
            </div>
          </div>
        </header>

        <section className="border-b border-[#eee5df] px-5 pt-[52px] pb-[42px] text-center sm:px-8">
          <span className="inline-flex h-8 items-center rounded-md border border-[#f1e4dc] bg-[#fff9f5] px-3 text-[11px] font-semibold tracking-[0.16em] text-primary-600 uppercase">
            Intelligent Learning
          </span>
          <h1 className="mx-auto mt-5 max-w-[700px] font-display text-[clamp(2.75rem,6.2vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.045em] text-[#111111]">
            Search your learning
            <br className="hidden sm:block" /> in plain English.
          </h1>
          <p className="mx-auto mt-5 max-w-[570px] text-[16px] leading-7 text-[#59616b] sm:text-[17px]">
            Cuepoint understands what you want to learn and
            <br className="hidden sm:block" /> finds the exact lessons across
            all your courses.
          </p>
          <ButtonLink
            href="/courses"
            variant="primary"
            className="mt-7 h-[50px] px-5"
            icon={
              <ArrowRight className="size-5" strokeWidth={1.8} aria-hidden />
            }
          >
            Explore Courses
          </ButtonLink>
          <SearchInput
            className="homepage-search mx-auto mt-[34px] max-w-[608px]"
            label="Ask anything about your learning"
            placeholder="Ask anything about your learning..."
            shortcut="⌘ K"
          />
        </section>

        <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-0 sm:px-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="font-display text-[22px] leading-8 font-semibold tracking-tight text-[#111111]">
              All Courses
            </h2>
            <Link
              href="/courses"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm text-[13px] font-medium text-primary-600 transition-colors hover:text-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              View all courses
              <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {courses.map((course) => (
              <Card
                key={course.title}
                className="min-h-[304px] gap-0 rounded-[15px] border-[#eee5df] bg-white/70 p-[16px] shadow-[0_1px_2px_rgba(70,40,25,0.025)] sm:p-5"
              >
                <CourseMark type={course.mark} />
                <h3 className="mt-5 font-display text-[18px] leading-[1.35] font-medium tracking-[-0.025em] text-[#111111]">
                  {course.title}
                </h3>
                <p className="mt-3 text-[12px] leading-[1.65] text-[#626975]">
                  {course.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-1 border-t border-[#eee5df] pt-4 text-[9px] leading-4 text-[#505761] sm:text-[10px]">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <ChartNoAxesColumnIncreasing
                      className="size-[13px] shrink-0"
                      strokeWidth={1.8}
                      aria-hidden
                    />
                    {course.level}
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Clock3
                      className="size-[13px] shrink-0"
                      strokeWidth={1.8}
                      aria-hidden
                    />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <FolderClosed
                      className="size-[13px] shrink-0"
                      strokeWidth={1.8}
                      aria-hidden
                    />
                    {course.modules}
                  </span>
                </div>
              </Card>
            ))}
          </div>

          <div className="mx-auto mt-[46px] flex max-w-[700px] items-center gap-2 text-center sm:gap-4">
            <span className="h-px flex-1 bg-[#eee5df]" />
            <Star
              className="size-[18px] shrink-0 text-primary-600"
              strokeWidth={1.6}
              aria-hidden
            />
            <p className="min-w-0 text-[13px] leading-5 text-[#454b54] sm:text-[14px] sm:whitespace-nowrap">
              New courses and lessons added every week.
            </p>
            <span className="h-px flex-1 bg-[#eee5df]" />
          </div>
        </section>

        <div
          aria-hidden="true"
          className="homepage-bars mt-5 flex h-[168px] items-end justify-center overflow-hidden px-3"
        >
          {decorativeBars.map((height, index) => (
            <span
              key={`${height}-${index}`}
              className="homepage-bar w-[5.2%] max-w-[78px] shrink-0"
              style={{ height: `${height}px` }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
