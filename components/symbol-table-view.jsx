import { Card } from "@/components/ui/card"
import { Database } from "lucide-react"

export function SymbolTableView({ symbolTable }) {
  const entries = Array.from(symbolTable.entries())

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="overflow-x-auto rounded-lg border border-border/50">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border/50 bg-secondary/30">
              <th className="text-left p-4 font-semibold text-sm uppercase tracking-wider">Lexeme</th>
              <th className="text-left p-4 font-semibold text-sm uppercase tracking-wider">Token Type</th>
              <th className="text-left p-4 font-semibold text-sm uppercase tracking-wider">First Occurrence</th>
              <th className="text-left p-4 font-semibold text-sm uppercase tracking-wider">Occurrences</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(([key, value], idx) => (
              <tr key={idx} className="border-b border-border/30 hover:bg-secondary/50 transition-colors">
                <td className="p-4 font-mono font-bold text-lg">{value.lexeme}</td>
                <td className="p-4">
                  <span className="inline-block px-3 py-1.5 rounded-md text-sm font-semibold bg-primary/20 text-primary border border-primary/30">
                    {value.token}
                  </span>
                </td>
                <td className="p-4 font-mono text-muted-foreground">{value.firstOccurrence}</td>
                <td className="p-4">
                  <span className="font-mono font-bold text-lg">{value.occurrences}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Card className="p-4 bg-secondary/30 border-border/50">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-primary" />
          <p className="text-sm text-muted-foreground">
            Total unique identifiers: <span className="font-bold text-foreground text-lg ml-1">{entries.length}</span>
          </p>
        </div>
      </Card>
    </div>
  )
}
