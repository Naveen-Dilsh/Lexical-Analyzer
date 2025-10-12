"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { lexicalAnalyzer } from "@/lib/lexer"
import { Parser } from "@/lib/parser"
import { ParseTreeVisualizer } from "@/components/parse-tree-visualizer"
import { SymbolTableView } from "@/components/symbol-table-view"
import { TokensView } from "@/components/tokens-view"
import { ReportGenerator } from "@/components/report-generator"
import { Play, Code2, Table, GitBranch, Plus, X, CheckCircle2, XCircle } from "lucide-react"

export default function LexicalAnalyzerPage() {
  const [input, setInput] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const [customTestCases, setCustomTestCases] = useState([])
  const [newTestLabel, setNewTestLabel] = useState("")
  const [newTestValue, setNewTestValue] = useState("")
  const [showAddTest, setShowAddTest] = useState(false)

  const [testResults, setTestResults] = useState([])

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    await new Promise((resolve) => setTimeout(resolve, 300))

    try {
      setError(null)

      const { tokens, symbolTable } = lexicalAnalyzer(input)
      const parser = new Parser(tokens)
      const parseResult = parser.parse()

      const newResult = {
        input,
        tokens,
        symbolTable,
        parseTree: parseResult.parseTree,
        accepted: parseResult.accepted,
        errorMessage: parseResult.errorMessage,
      }

      setResult(newResult)
      setTestResults((prev) => [...prev, newResult])
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleAddTestCase = () => {
    if (newTestValue.trim()) {
      const label = newTestLabel.trim() || newTestValue
      setCustomTestCases([...customTestCases, { label, value: newTestValue, custom: true }])
      setNewTestLabel("")
      setNewTestValue("")
      setShowAddTest(false)
    }
  }

  const handleRemoveTestCase = (index) => {
    setCustomTestCases(customTestCases.filter((_, i) => i !== index))
  }

  const testCases = [
    { label: "Valid: 3+4*5", value: "3+4*5" },
    { label: "Valid: (a+b)*c", value: "(a+b)*c" },
    { label: "Valid: x+y+z", value: "x+y+z" },
    { label: "Invalid: 3++4", value: "3++4" },
    { label: "Invalid: (a+b", value: "(a+b" },
  ]

  const allTestCases = [...testCases, ...customTestCases]

  return (
    <div className="min-h-screen bg-background">
      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-3 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Lexical Analyzer & Parser</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Tokenize and parse arithmetic expressions using top-down parsing
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground font-mono">
              <span className="px-2.5 py-1 bg-secondary rounded-md">E → TE´</span>
              <span className="px-2.5 py-1 bg-secondary rounded-md">E´→ +TE´|ε</span>
              <span className="px-2.5 py-1 bg-secondary rounded-md">T → FT´</span>
              <span className="px-2.5 py-1 bg-secondary rounded-md">T´→ *FT´|ε</span>
              <span className="px-2.5 py-1 bg-secondary rounded-md">F → (E)|id</span>
            </div>
          </div>

          <Card className="shadow-lg animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="w-5 h-5" />
                Input Expression
              </CardTitle>
              <CardDescription>Enter an arithmetic expression to analyze</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="e.g., 3+4*5, (a+b)*c"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !isAnalyzing && handleAnalyze()}
                  className="flex-1 font-mono"
                  disabled={isAnalyzing}
                />
                <Button onClick={handleAnalyze} disabled={!input.trim() || isAnalyzing} size="lg">
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                      Analyzing
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Analyze
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Quick Test Cases</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAddTest(!showAddTest)}
                    disabled={isAnalyzing}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add Custom
                  </Button>
                </div>

                {showAddTest && (
                  <div className="p-4 bg-muted/50 rounded-lg space-y-3 animate-scale-in">
                    <Input
                      placeholder="Label (optional)"
                      value={newTestLabel}
                      onChange={(e) => setNewTestLabel(e.target.value)}
                      className="text-sm"
                    />
                    <Input
                      placeholder="Expression"
                      value={newTestValue}
                      onChange={(e) => setNewTestValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTestCase()}
                      className="text-sm font-mono"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleAddTestCase} disabled={!newTestValue.trim()} className="flex-1">
                        Add
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setShowAddTest(false)
                          setNewTestLabel("")
                          setNewTestValue("")
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {allTestCases.map((test, idx) => (
                    <div key={idx} className="relative group">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setInput(test.value)}
                        className={`font-mono ${test.custom ? "pr-8" : ""}`}
                        disabled={isAnalyzing}
                      >
                        {test.label}
                      </Button>
                      {test.custom && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRemoveTestCase(idx - testCases.length)
                          }}
                          className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          disabled={isAnalyzing}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="animate-scale-in">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {testResults.length > 0 && (
                <div className="pt-4 border-t">
                  <ReportGenerator testResults={testResults} />
                </div>
              )}
            </CardContent>
          </Card>

          {result && (
            <Card className="shadow-lg animate-slide-up">
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
                <CardDescription>
                  Input: <span className="font-mono font-semibold text-foreground">{result.input}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Alert
                  variant={result.accepted ? "default" : "destructive"}
                  className={`mb-6 animate-scale-in ${result.accepted ? "bg-chart-2/10 border-chart-2" : ""}`}
                >
                  <AlertDescription className="font-semibold flex items-center gap-2">
                    {result.accepted ? (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        String ACCEPTED by the grammar
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5" />
                        String REJECTED: {result.errorMessage}
                      </>
                    )}
                  </AlertDescription>
                </Alert>

                <Tabs defaultValue="tokens" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="tokens" className="flex items-center gap-2">
                      <Code2 className="w-4 h-4" />
                      Tokens
                    </TabsTrigger>
                    <TabsTrigger value="symbol-table" className="flex items-center gap-2">
                      <Table className="w-4 h-4" />
                      Symbol Table
                    </TabsTrigger>
                    <TabsTrigger value="parse-tree" className="flex items-center gap-2">
                      <GitBranch className="w-4 h-4" />
                      Parse Tree
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="tokens" className="mt-6">
                    <TokensView tokens={result.tokens} />
                  </TabsContent>

                  <TabsContent value="symbol-table" className="mt-6">
                    <SymbolTableView symbolTable={result.symbolTable} />
                  </TabsContent>

                  <TabsContent value="parse-tree" className="mt-6">
                    <ParseTreeVisualizer parseTree={result.parseTree} />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
