export default function Home() {
  // Ek array generate karte hain 200 bar "Ali Ahmad" ke liye
  const names = Array.from({ length: 200 }, () => "Ali Ahmad");

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-white mb-6">My Name Showcase</h1>

      <div className="grid grid-cols-4 gap-4">
        {names.map((name, index) => (
          <p
            key={index}
            className="text-lg font-semibold text-white animate-highlight"
            style={{ animationDelay: `${index * 0.05}s` }} // har naam thoda delay se highlight hoga
          >
            {name}
          </p>
        ))}
      </div>
    </main>
  );
}
