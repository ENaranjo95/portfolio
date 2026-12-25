import { Button } from '@/components/ui/button'

function App() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-semibold">Portfolio</h1>
      <Button asChild>
        <a href="https://github.com/ENaranjo95">GitHub</a>
      </Button>
    </main>
  )
}

export default App
