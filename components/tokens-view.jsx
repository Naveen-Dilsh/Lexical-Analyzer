import { Card } from "@/components/ui/card"
import { Hash } from "lucide-react"

export function TokensView({ tokens }) {
  const getTokenColor = (type) => {
    switch (type) {
      case "ID":
        return "bg-primary/20 text-primary border border-primary/30"
      case "PLUS":
      case "MULTIPLY":
        return "bg-warning/20 text-warning border border-warning/30"
      case "LPAREN":
      case "RPAREN":
        return "bg-accent/20 text-accent border border-accent/30"
      case "EOF":
        return "bg-muted text-muted-foreground border border-border"
      default:
        return "bg-secondary text-foreground border border-border"
    }
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="overflow-x-auto rounded-lg border border-border/50">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border/50 bg-secondary/30">
              <th className="text-left p-4 font-semibold text-sm uppercase tracking-wider">Position</th>
              <th className="text-left p-4 font-semibold text-sm uppercase tracking-wider">Lexeme</th>
              <th className="text-left p-4 font-semibold text-sm uppercase tracking-wider">Token Type</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token, idx) => (
              <tr key={idx} className="border-b border-border/30 hover:bg-secondary/50 transition-colors">
                <td className="p-4 font-mono text-muted-foreground">{token.position}</td>
                <td className="p-4 font-mono font-bold text-lg">{token.value || "EOF"}</td>
                <td className="p-4">
                  <span
                    className={`inline-block px-3 py-1.5 rounded-md text-sm font-semibold ${getTokenColor(token.type)}`}
                  >
                    {token.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Card className="p-4 bg-secondary/30 border-border/50">
        <div className="flex items-center gap-2">
          <Hash className="w-5 h-5 text-primary" />
          <p className="text-sm text-muted-foreground">
            Total tokens: <span className="font-bold text-foreground text-lg ml-1">{tokens.length}</span>
          </p>
        </div>
      </Card>
    </div>
  )
}
