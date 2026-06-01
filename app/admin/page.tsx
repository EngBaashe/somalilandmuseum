// app/admin/page.tsx

import Link from "next/link";

export default function AdminPage() {
  const stats = [
    { title: "Artifacts", value: "248" },
    { title: "Exhibitions", value: "12" },
    { title: "Virtual Tours", value: "4" },
    { title: "Visitors Today", value: "127" },
  ];

  const sections = [
    {
      title: "Manage Artifacts",
      description: "Add, edit, and organize museum artifacts.",
      href: "/admin/artifacts",
    },
    {
      title: "Manage Exhibitions",
      description: "Create and update exhibitions.",
      href: "/admin/exhibitions",
    },
    {
      title: "Virtual Tours",
      description: "Manage 360° museum experiences.",
      href: "/admin/virtual-tours",
    },
    {
      title: "Media Library",
      description: "Upload images, videos, and documents.",
      href: "/admin/media",
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--color-beige)]">
      {/* Header */}
      <section className="bg-[var(--color-deep-green)] text-white">
        <div className="container-custom py-12">
          <h1>Somaliland National Museum CMS</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Manage collections, exhibitions, media, and virtual experiences
            from a single dashboard.
          </p>
        </div>
      </section>

      <div className="container-custom py-10">
        {/* Stats */}
        <section className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="card p-6 border-t-4 border-[var(--color-gold)]"
            >
              <p className="text-sm text-gray-500">{stat.title}</p>
              <h2 className="mt-2 text-3xl font-bold">{stat.value}</h2>
            </div>
          ))}
        </section>

        {/* Management Sections */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2>Content Management</h2>

            <button className="btn-primary">
              + New Content
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((section) => (
              <div
                key={section.title}
                className="card p-6 bg-white"
              >
                <h3 className="mb-2 text-xl">
                  {section.title}
                </h3>

                <p className="mb-5 text-gray-600">
                  {section.description}
                </p>

                <Link
                  href={section.href}
                  className="inline-flex items-center font-medium text-[var(--color-green)] hover:underline"
                >
                  Open →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mt-12">
          <div className="card p-6">
            <h2 className="mb-4">Recent Activity</h2>

            <div className="space-y-4">
              <div className="border-l-4 border-[var(--color-green)] pl-4">
                <p className="font-medium">
                  Ancient Somaliland Coin added
                </p>
                <p className="text-sm text-gray-500">
                  2 hours ago
                </p>
              </div>

              <div className="border-l-4 border-[var(--color-red)] pl-4">
                <p className="font-medium">
                  Exhibition updated: Heritage of the Horn
                </p>
                <p className="text-sm text-gray-500">
                  Yesterday
                </p>
              </div>

              <div className="border-l-4 border-[var(--color-gold)] pl-4">
                <p className="font-medium">
                  New virtual tour published
                </p>
                <p className="text-sm text-gray-500">
                  3 days ago
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}