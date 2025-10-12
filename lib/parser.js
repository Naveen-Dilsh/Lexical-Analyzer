import { TokenType } from "./lexer"

// Parse Tree Node
class ParseTreeNode {
  constructor(symbol, children = []) {
    this.symbol = symbol
    this.children = children
    this.id = Math.random().toString(36).substr(2, 9)
  }
}

// Recursive Descent Parser
export class Parser {
  constructor(tokens) {
    this.tokens = tokens
    this.currentIndex = 0
    this.currentToken = tokens[0]
    this.errors = []
  }

  // Move to next token
  advance() {
    if (this.currentIndex < this.tokens.length - 1) {
      this.currentIndex++
      this.currentToken = this.tokens[this.currentIndex]
    }
  }

  // Check if current token matches expected type
  match(tokenType) {
    return this.currentToken.type === tokenType
  }

  // Consume token if it matches
  consume(tokenType, errorMessage) {
    if (this.match(tokenType)) {
      const token = this.currentToken
      this.advance()
      return token
    }
    throw new Error(errorMessage)
  }

  // Main parse function
  parse() {
    try {
      const parseTree = this.parseE()

      // Check if we've consumed all tokens (except EOF)
      if (!this.match(TokenType.EOF)) {
        throw new Error(`Unexpected token '${this.currentToken.value}' at position ${this.currentToken.position}`)
      }

      return {
        parseTree,
        accepted: true,
        errorMessage: null,
      }
    } catch (error) {
      return {
        parseTree: null,
        accepted: false,
        errorMessage: error.message,
      }
    }
  }

  // E → TE´
  parseE() {
    const node = new ParseTreeNode("E")
    node.children.push(this.parseT())
    node.children.push(this.parseEPrime())
    return node
  }

  // E´→ +TE´|ε
  parseEPrime() {
    const node = new ParseTreeNode("E'")

    if (this.match(TokenType.PLUS)) {
      // +TE´
      this.consume(TokenType.PLUS, "Expected +")
      node.children.push(new ParseTreeNode("+"))
      node.children.push(this.parseT())
      node.children.push(this.parseEPrime())
    } else {
      // ε (epsilon - empty production)
      node.children.push(new ParseTreeNode("ε"))
    }

    return node
  }

  // T → FT´
  parseT() {
    const node = new ParseTreeNode("T")
    node.children.push(this.parseF())
    node.children.push(this.parseTPrime())
    return node
  }

  // T´→ *FT´|ε
  parseTPrime() {
    const node = new ParseTreeNode("T'")

    if (this.match(TokenType.MULTIPLY)) {
      // *FT´
      this.consume(TokenType.MULTIPLY, "Expected *")
      node.children.push(new ParseTreeNode("*"))
      node.children.push(this.parseF())
      node.children.push(this.parseTPrime())
    } else {
      // ε (epsilon - empty production)
      node.children.push(new ParseTreeNode("ε"))
    }

    return node
  }

  // F → (E)|id
  parseF() {
    const node = new ParseTreeNode("F")

    if (this.match(TokenType.LPAREN)) {
      // (E)
      this.consume(TokenType.LPAREN, "Expected (")
      node.children.push(new ParseTreeNode("("))
      node.children.push(this.parseE())
      this.consume(TokenType.RPAREN, "Expected )")
      node.children.push(new ParseTreeNode(")"))
    } else if (this.match(TokenType.ID)) {
      // id
      const token = this.consume(TokenType.ID, "Expected identifier")
      node.children.push(new ParseTreeNode(`id(${token.value})`))
    } else {
      throw new Error(`Unexpected token '${this.currentToken.value}' at position ${this.currentToken.position}`)
    }

    return node
  }
}
