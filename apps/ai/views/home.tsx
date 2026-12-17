import { Canvas } from "@/components/canvas";
import { Chat } from "@/components/chat";
import { Footer } from "@/components/footer";
import ThemeToggle from "@/components/theme-toggle";

export function Home() {
  return (
    <main className="relative isolate h-dvh overflow-hidden bg-app-background">
      <Canvas />
      <div className="absolute right-2 top-2 z-2 sm:right-4 sm:top-3">
        <ThemeToggle />
      </div>
      <Chat />
      <Footer />
    </main>
  );
}
