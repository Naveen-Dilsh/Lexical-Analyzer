"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, ChevronDown, Maximize2, Minimize2, BookOpen } from "lucide-react"

export function ParseTreeVisualizer({ parseTree }) {
  const [expandedNodes, setExpandedNodes] = useState(new Set())

  if (!parseTree) {
    return (
      <Card className="p-12 text-center text-muted-foreground bg-secondary/30 border-border/50">
        <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p className="text-lg">No parse tree available</p>
      </Card>
    )
  }

  const toggleNode = (nodeId) => {
    setExpandedNodes((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId)
      } else {
        newSet.add(nodeId)
      }
      return newSet
    })
  }

  const expandAll = () => {
    const allIds = new Set()
    const collectIds = (node) => {
      allIds.add(node.id)
      node.children.forEach(collectIds)
    }
    collectIds(parseTree)
    setExpandedNodes(allIds)
  }

  const collapseAll = () => {
    setExpandedNodes(new Set())
  }

  const renderNode = (node, depth = 0) => {
    const hasChildren = node.children && node.children.length > 0
    const isExpanded = expandedNodes.has(node.id)
    const isTerminal =
      !hasChildren || node.symbol === "ε" || node.symbol.startsWith("id(") || ["+", "*", "(", ")"].includes(node.symbol)

    return (
      <div key={node.id} className="select-none">
        <div
          className={`flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-secondary/70 transition-all ${
            depth === 0 ? "font-bold text-lg" : ""
          } ${isTerminal ? "text-primary" : ""}`}
          style={{ paddingLeft: `${depth * 24 + 12}px` }}
        >
          {hasChildren && !isTerminal && (
            <button
              onClick={() => toggleNode(node.id)}
              className="w-5 h-5 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors hover:scale-110"
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          )}
          {(!hasChildren || isTerminal) && (
            <span className="w-5 h-5 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            </span>
          )}

          <span className={`font-mono ${isTerminal ? "font-bold" : ""}`}>{node.symbol}</span>

          {node.symbol === "ε" && (
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">epsilon</span>
          )}
        </div>

        {hasChildren && (isExpanded || depth === 0) && (
          <div className="animate-fade-in">{node.children.map((child) => renderNode(child, depth + 1))}</div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={expandAll}
          className="hover:bg-primary/10 hover:border-primary/50 transition-all bg-transparent"
        >
          <Maximize2 className="w-4 h-4 mr-2" />
          Expand All
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={collapseAll}
          className="hover:bg-primary/10 hover:border-primary/50 transition-all bg-transparent"
        >
          <Minimize2 className="w-4 h-4 mr-2" />
          Collapse All
        </Button>
      </div>

      <Card className="p-6 bg-secondary/30 border-border/50 font-mono text-sm overflow-x-auto">
        {renderNode(parseTree)}
      </Card>

      <Card className="p-6 bg-secondary/30 border-border/50">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          Grammar Productions Used
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground font-mono">
          <li className="flex items-center gap-2 p-2 rounded bg-secondary/50">
            <span className="text-primary">→</span> E → TE´
          </li>
          <li className="flex items-center gap-2 p-2 rounded bg-secondary/50">
            <span className="text-primary">→</span> E´→ +TE´ | ε
          </li>
          <li className="flex items-center gap-2 p-2 rounded bg-secondary/50">
            <span className="text-primary">→</span> T → FT´
          </li>
          <li className="flex items-center gap-2 p-2 rounded bg-secondary/50">
            <span className="text-primary">→</span> T´→ *FT´ | ε
          </li>
          <li className="flex items-center gap-2 p-2 rounded bg-secondary/50">
            <span className="text-primary">→</span> F → (E) | id
          </li>
        </ul>
      </Card>
    </div>
  )
}
