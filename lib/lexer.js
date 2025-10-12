// Token types
export const TokenType = {
  ID: "ID",
  PLUS: "PLUS",
  MULTIPLY: "MULTIPLY",
  LPAREN: "LPAREN",
  RPAREN: "RPAREN",
  EOF: "EOF",
}

// Token class
export class Token {
  constructor(type, value, position) {
    this.type = type
    this.value = value
    this.position = position
  }
}

// Lexical Analyzer
export function lexicalAnalyzer(input) {
  const tokens = []
  const symbolTable = new Map()
  let position = 0

  // Helper function to check if character is alphanumeric
  const isAlphaNumeric = (char) => {
    return /[a-zA-Z0-9]/.test(char)
  }

  while (position < input.length) {
    const char = input[position]

    // Skip whitespace
    if (/\s/.test(char)) {
      position++
      continue
    }

    // Check for operators and parentheses
    if (char === "+") {
      tokens.push(new Token(TokenType.PLUS, "+", position))
      position++
    } else if (char === "*") {
      tokens.push(new Token(TokenType.MULTIPLY, "*", position))
      position++
    } else if (char === "(") {
      tokens.push(new Token(TokenType.LPAREN, "(", position))
      position++
    } else if (char === ")") {
      tokens.push(new Token(TokenType.RPAREN, ")", position))
      position++
    } else if (isAlphaNumeric(char)) {
      // Handle identifiers (single alphanumeric character)
      const value = char
      const token = new Token(TokenType.ID, value, position)
      tokens.push(token)

      // Add to symbol table
      if (!symbolTable.has(value)) {
        symbolTable.set(value, {
          lexeme: value,
          token: TokenType.ID,
          firstOccurrence: position,
          occurrences: 1,
        })
      } else {
        const entry = symbolTable.get(value)
        entry.occurrences++
      }

      position++
    } else {
      throw new Error(`Invalid character '${char}' at position ${position}`)
    }
  }

  // Add EOF token
  tokens.push(new Token(TokenType.EOF, "", position))

  return { tokens, symbolTable }
}
