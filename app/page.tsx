import { PeriodicTable } from "@/components/periodic-table"

export default function Home() {
  return (
    <main className="min-h-screen py-8 md:py-16 bg-background">
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, oklch(0.4 0 0) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <PeriodicTable />
      
      {/* Footer */}
      <footer className="mt-12 md:mt-20 pb-8 text-center">
        <p className="text-xs md:text-sm text-muted-foreground">
          Inspired by{" "}
          <a 
            href="https://bytebytego.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            ByteByteGo
          </a>
          {" "}— Visual guides for system design
        </p>
      </footer>
    </main>
  )
}
