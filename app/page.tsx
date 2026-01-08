import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { InputPanel } from "@/components/input-panel"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      <Header />
      <Hero />
      <InputPanel />
      <Footer />
    </main>
  )
}
