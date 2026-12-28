
export default function ExploreSideBar() {
  const links = [
    {
      name: "Videos",
      icon: "🎬",
      href: "/explore/videos",
    },
    {
      name: "Photos",
      icon: "🖼️",
      href: "/explore/photos",
    },
    {
      name: "MP3",
      icon: "🎵",
      href: "/explore/mp3",
    },
  ];

  return (
    <aside className="fixed left-0 top-20 h-[calc(100vh-80px)] w-64 bg-[#0a0a0f] border-r border-white/10 p-6">

      <h2 className="text-gray-500 text-xs font-bold uppercase tracking-[3px] mb-8">
        Explore
      </h2>

      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="flex items-center gap-4 px-4 py-4 rounded-xl text-gray-400 hover:text-white hover:bg-red-600/10 hover:border-red-500/30 border border-transparent transition-all duration-300 group"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">
              {link.icon}
            </span>

            <span className="font-semibold tracking-wide">
              {link.name}
            </span>

            <span className="ml-auto opacity-0 group-hover:opacity-100 text-red-500 transition">
              →
            </span>
          </a>
        ))}
      </div>

    </aside>
  );
}
