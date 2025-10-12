"use client"

import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

export function ReportGenerator({ testResults }) {
  const generateDocumentationPDF = () => {
    const reportHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lexical Analyzer & Parser - Technical Documentation</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 900px;
            margin: 0 auto;
            padding: 40px 20px;
            background: #f5f5f5;
        }
        
        .report-container {
            background: white;
            padding: 60px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        h1 {
            color: #1a1a1a;
            font-size: 32px;
            margin-bottom: 10px;
            border-bottom: 3px solid #3b82f6;
            padding-bottom: 15px;
        }
        
        h2 {
            color: #2563eb;
            font-size: 24px;
            margin-top: 40px;
            margin-bottom: 20px;
            border-left: 4px solid #3b82f6;
            padding-left: 15px;
        }
        
        h3 {
            color: #1e40af;
            font-size: 18px;
            margin-top: 25px;
            margin-bottom: 15px;
        }
        
        h4 {
            color: #1e3a8a;
            font-size: 16px;
            margin-top: 20px;
            margin-bottom: 10px;
        }
        
        p {
            margin-bottom: 15px;
            text-align: justify;
        }
        
        .meta-info {
            color: #666;
            font-size: 14px;
            margin-bottom: 30px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 5px;
        }
        
        code {
            background: #f4f4f4;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            font-size: 14px;
            color: #e11d48;
        }
        
        pre {
            background: #1e293b;
            color: #e2e8f0;
            padding: 20px;
            border-radius: 8px;
            overflow-x: auto;
            margin: 20px 0;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            line-height: 1.5;
        }
        
        .grammar-box {
            background: #eff6ff;
            border: 2px solid #3b82f6;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            font-family: 'Courier New', monospace;
        }
        
        .grammar-box div {
            margin: 8px 0;
            font-size: 15px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        th {
            background: #3b82f6;
            color: white;
            padding: 12px;
            text-align: left;
            font-weight: 600;
        }
        
        td {
            padding: 12px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        tr:nth-child(even) {
            background: #f9fafb;
        }
        
        tr:hover {
            background: #f3f4f6;
        }
        
        .accepted {
            color: #16a34a;
            font-weight: bold;
        }
        
        .rejected {
            color: #dc2626;
            font-weight: bold;
        }
        
        ul, ol {
            margin-left: 30px;
            margin-bottom: 15px;
        }
        
        li {
            margin-bottom: 10px;
        }
        
        .highlight-box {
            background: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 15px;
            margin: 20px 0;
        }
        
        .info-box {
            background: #dbeafe;
            border-left: 4px solid #3b82f6;
            padding: 15px;
            margin: 20px 0;
        }
        
        .page-break {
            page-break-after: always;
        }
        
        @media print {
            body {
                background: white;
                padding: 0;
            }
            
            .report-container {
                box-shadow: none;
                padding: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="report-container">
        <h1>Lexical Analyzer & Parser</h1>
        <div class="meta-info">
            <strong>Technical Documentation</strong><br>
            Generated: ${new Date().toLocaleString()}<br>
            Grammar: LL(1) Arithmetic Expression Parser
        </div>

        <h2>1. Program Design</h2>
        
        <h3>1.1 Architecture Overview</h3>
        <p>
            The program is designed using a modular architecture with clear separation of concerns. 
            It consists of three main components: the Lexical Analyzer (Lexer), the Parser, and the 
            User Interface. This design follows the classic compiler construction pipeline where the 
            input string is first tokenized and then parsed to verify grammatical correctness.
        </p>

        <h3>1.2 Grammar Specification</h3>
        <p>The parser implements the following LL(1) grammar for arithmetic expressions:</p>
        <div class="grammar-box">
            <div><strong>E</strong> → TE´</div>
            <div><strong>E´</strong> → +TE´ | ε</div>
            <div><strong>T</strong> → FT´</div>
            <div><strong>T´</strong> → *FT´ | ε</div>
            <div><strong>F</strong> → (E) | id</div>
            <div><strong>id</strong> → 0|1|2|3|4|5|6|7|8|9|a…z|A…Z</div>
        </div>

        <h3>1.3 Component Design</h3>
        
        <h4>Lexical Analyzer (Lexer)</h4>
        <p>
            The lexer performs lexical analysis by scanning the input string character by character 
            and converting it into a sequence of tokens. It identifies five token types: identifiers (ID), 
            plus operator (+), multiply operator (*), left parenthesis, and right parenthesis.
        </p>
        
        <pre>
// Token Types
- ID: Alphanumeric characters (a-z, A-Z, 0-9)
- PLUS: Addition operator (+)
- MULTIPLY: Multiplication operator (*)
- LPAREN: Left parenthesis (()
- RPAREN: Right parenthesis ())
- EOF: End of file marker</pre>

        <h4>Parser</h4>
        <p>
            The parser implements a recursive descent parsing algorithm, which is a top-down parsing 
            technique. Each non-terminal in the grammar has a corresponding parsing function. The parser 
            constructs a parse tree while validating the input against the grammar rules.
        </p>

        <h4>User Interface</h4>
        <p>
            Built with Next.js and React, the UI provides an interactive environment for testing the 
            lexer and parser. It displays tokens, symbol table, and parse tree in separate tabs for 
            easy visualization and analysis.
        </p>

        <div class="page-break"></div>

        <h2>2. Symbol Table Data Structure</h2>
        
        <h3>2.1 Data Structure Selection</h3>
        <p>
            A <strong>JavaScript Map</strong> was chosen as the data structure for the symbol table. 
            This decision was based on several key factors:
        </p>
        
        <ul>
            <li><strong>O(1) Average Time Complexity:</strong> Map provides constant-time average case 
            for insertion, lookup, and deletion operations using hash-based implementation.</li>
            
            <li><strong>Key-Value Storage:</strong> Map naturally supports the lexeme-to-information 
            mapping required for symbol tables, where lexemes serve as keys and token information 
            serves as values.</li>
            
            <li><strong>Duplicate Handling:</strong> Map automatically handles duplicate lexemes by 
            updating existing entries, which is perfect for tracking occurrence frequency.</li>
            
            <li><strong>Iteration Support:</strong> Map maintains insertion order and provides 
            efficient iteration methods for displaying the symbol table.</li>
        </ul>

        <h3>2.2 Symbol Table Entry Structure</h3>
        <p>Each entry in the symbol table contains the following information:</p>
        <pre>
{
  lexeme: string,           // The identifier itself
  token: TokenType,         // Token type (always ID for identifiers)
  firstOccurrence: number,  // Position of first occurrence
  occurrences: number       // Total number of occurrences
}</pre>

        <h3>2.3 Implementation Details</h3>
        <p>
            During lexical analysis, when an identifier is encountered, the lexer checks if it already 
            exists in the symbol table. If not, a new entry is created with occurrence count of 1. 
            If it exists, the occurrence count is incremented. This approach efficiently tracks all 
            identifiers and their usage statistics.
        </p>

        <div class="info-box">
            <strong>Alternative Considered:</strong> A plain JavaScript object was considered but 
            rejected because Map provides better performance characteristics and cleaner API for 
            symbol table operations.
        </div>

        <div class="page-break"></div>

        <h2>3. Implementation Challenges & Solutions</h2>

        <h3>3.1 Challenge: Handling Epsilon Productions</h3>
        <p>
            <strong>Problem:</strong> The grammar contains epsilon (ε) productions in E´ and T´ rules, 
            which represent empty productions. Determining when to apply epsilon productions versus 
            continuing with terminal symbols was initially challenging.
        </p>
        <p>
            <strong>Solution:</strong> Implemented lookahead checking in the parser. Before deciding 
            on epsilon production, the parser checks if the current token matches the FIRST set of 
            the alternative production. For example, in E´, if the current token is '+', we continue 
            with +TE´; otherwise, we apply the epsilon production.
        </p>

        <h3>3.2 Challenge: Parse Tree Visualization</h3>
        <p>
            <strong>Problem:</strong> Representing the hierarchical parse tree structure in a 
            user-friendly, interactive format was complex, especially for deeply nested expressions.
        </p>
        <p>
            <strong>Solution:</strong> Created a recursive React component that renders the tree 
            with expand/collapse functionality. Each node is assigned a unique ID, and the component 
            maintains state for which nodes are expanded. This allows users to explore the parse 
            tree at their own pace.
        </p>

        <h3>3.3 Challenge: Error Reporting</h3>
        <p>
            <strong>Problem:</strong> Generic error messages like "syntax error" were not helpful 
            for users trying to understand why their input was rejected.
        </p>
        <p>
            <strong>Solution:</strong> Enhanced error handling to include specific information about 
            what was expected versus what was found, along with the position in the input string. 
            For example: "Expected ')' at position 5" or "Unexpected token '+' at position 3".
        </p>

        <h3>3.4 Challenge: Token Position Tracking</h3>
        <p>
            <strong>Problem:</strong> Tracking the exact position of each token in the original input 
            string while handling whitespace and multi-character sequences.
        </p>
        <p>
            <strong>Solution:</strong> Maintained a position counter in the lexer that increments 
            with each character processed. Each token stores its starting position, which is used 
            for error reporting and symbol table entries.
        </p>

        <div class="page-break"></div>

        <h2>4. Sample Test Cases</h2>

        <h3>4.1 Valid Test Cases</h3>
        <table>
            <thead>
                <tr>
                    <th>Input String</th>
                    <th>Result</th>
                    <th>Description</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>3+4*5</code></td>
                    <td class="accepted">ACCEPTED</td>
                    <td>Simple expression with addition and multiplication</td>
                </tr>
                <tr>
                    <td><code>(a+b)*c</code></td>
                    <td class="accepted">ACCEPTED</td>
                    <td>Expression with parentheses and multiple identifiers</td>
                </tr>
                <tr>
                    <td><code>x+y+z</code></td>
                    <td class="accepted">ACCEPTED</td>
                    <td>Multiple addition operations</td>
                </tr>
                <tr>
                    <td><code>a*b*c*d</code></td>
                    <td class="accepted">ACCEPTED</td>
                    <td>Multiple multiplication operations</td>
                </tr>
                <tr>
                    <td><code>((a+b)*(c+d))</code></td>
                    <td class="accepted">ACCEPTED</td>
                    <td>Nested parentheses with multiple operations</td>
                </tr>
            </tbody>
        </table>

        <h3>4.2 Invalid Test Cases</h3>
        <table>
            <thead>
                <tr>
                    <th>Input String</th>
                    <th>Result</th>
                    <th>Error Message</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>3++4</code></td>
                    <td class="rejected">REJECTED</td>
                    <td>Unexpected token '+' - consecutive operators not allowed</td>
                </tr>
                <tr>
                    <td><code>(a+b</code></td>
                    <td class="rejected">REJECTED</td>
                    <td>Expected ')' - unmatched parenthesis</td>
                </tr>
                <tr>
                    <td><code>a+b)</code></td>
                    <td class="rejected">REJECTED</td>
                    <td>Unexpected token ')' - extra closing parenthesis</td>
                </tr>
                <tr>
                    <td><code>+a</code></td>
                    <td class="rejected">REJECTED</td>
                    <td>Unexpected token '+' - expression cannot start with operator</td>
                </tr>
                <tr>
                    <td><code>a b</code></td>
                    <td class="rejected">REJECTED</td>
                    <td>Unexpected token 'b' - missing operator between identifiers</td>
                </tr>
            </tbody>
        </table>

        <div class="page-break"></div>

        <h2>5. Instructions to Run the Program</h2>

        <h3>5.1 Prerequisites</h3>
        <ul>
            <li>Node.js (version 18.0 or higher)</li>
            <li>npm or yarn package manager</li>
            <li>Modern web browser (Chrome, Firefox, Safari, or Edge)</li>
        </ul>

        <h3>5.2 Installation Steps</h3>
        <ol>
            <li><strong>Extract the project files</strong> to a directory on your computer</li>
            <li><strong>Open a terminal/command prompt</strong> and navigate to the project directory</li>
            <li><strong>Install dependencies:</strong>
                <pre>npm install</pre>
            </li>
            <li><strong>Start the development server:</strong>
                <pre>npm run dev</pre>
            </li>
            <li><strong>Open your browser</strong> and navigate to:
                <pre>http://localhost:3000</pre>
            </li>
        </ol>

        <h3>5.3 Using the Application</h3>
        <ol>
            <li><strong>Enter an expression</strong> in the input field at the top of the page</li>
            <li><strong>Click "Analyze"</strong> or press Enter to process the input</li>
            <li><strong>View results</strong> in three tabs:
                <ul>
                    <li><strong>Tokens:</strong> Shows all tokens identified by the lexer</li>
                    <li><strong>Symbol Table:</strong> Displays all identifiers with their statistics</li>
                    <li><strong>Parse Tree:</strong> Interactive visualization of the parse tree</li>
                </ul>
            </li>
            <li><strong>Use Quick Test Cases</strong> for pre-defined examples</li>
            <li><strong>Add Custom Test Cases</strong> to save your own test expressions</li>
            <li><strong>Generate Reports</strong> to export documentation and test results</li>
        </ol>

        <h3>5.4 Building for Production</h3>
        <p>To create an optimized production build:</p>
        <pre>npm run build
npm start</pre>

        <div class="info-box">
            <strong>Note:</strong> The application runs entirely in the browser and does not require 
            a backend server. All parsing and analysis is performed client-side using JavaScript.
        </div>

        <h2>6. Technical Specifications</h2>

        <h3>6.1 Technology Stack</h3>
        <ul>
            <li><strong>Framework:</strong> Next.js 15 (React-based)</li>
            <li><strong>Language:</strong> JavaScript (ES6+)</li>
            <li><strong>UI Components:</strong> shadcn/ui with Tailwind CSS</li>
            <li><strong>Icons:</strong> Lucide React</li>
        </ul>

        <h3>6.2 File Structure</h3>
        <pre>
project/
├── app/
│   ├── page.jsx              # Main application page
│   ├── layout.jsx            # Root layout
│   └── globals.css           # Global styles
├── lib/
│   ├── lexer.js              # Lexical analyzer implementation
│   └── parser.js             # Parser implementation
├── components/
│   ├── tokens-view.jsx       # Token display component
│   ├── symbol-table-view.jsx # Symbol table display
│   ├── parse-tree-visualizer.jsx # Parse tree visualization
│   └── report-generator.jsx  # Report generation component
└── components/ui/            # UI component library</pre>

        <h3>6.3 Algorithm Complexity</h3>
        <ul>
            <li><strong>Lexical Analysis:</strong> O(n) where n is the input length</li>
            <li><strong>Parsing:</strong> O(n) for LL(1) grammar with single lookahead</li>
            <li><strong>Symbol Table Operations:</strong> O(1) average case for lookup/insert</li>
        </ul>

        <h2>7. Conclusion</h2>
        <p>
            This lexical analyzer and parser successfully implements a complete front-end compiler 
            phase for arithmetic expressions. The modular design allows for easy extension to support 
            additional operators or grammar rules. The interactive web interface makes it an effective 
            educational tool for understanding compiler construction concepts.
        </p>
        
        <p>
            The implementation demonstrates key compiler design principles including tokenization, 
            symbol table management, recursive descent parsing, and parse tree construction. The use 
            of modern web technologies ensures the tool is accessible and easy to use without requiring 
            complex installation procedures.
        </p>

        <div class="highlight-box">
            <strong>Future Enhancements:</strong> Potential improvements include support for additional 
            operators (subtraction, division), semantic analysis, intermediate code generation, and 
            the ability to save/load test cases.
        </div>
    </div>
</body>
</html>
    `

    const blob = new Blob([reportHTML], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `lexical-analyzer-documentation-${new Date().toISOString().split("T")[0]}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const generateResultsPDF = () => {
    if (!testResults || testResults.length === 0) {
      alert("No test results available. Please analyze some expressions first.")
      return
    }

    const resultsHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lexical Analyzer - Test Results</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 1000px;
            margin: 0 auto;
            padding: 40px 20px;
            background: #f5f5f5;
        }
        
        .report-container {
            background: white;
            padding: 60px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        h1 {
            color: #1a1a1a;
            font-size: 32px;
            margin-bottom: 10px;
            border-bottom: 3px solid #3b82f6;
            padding-bottom: 15px;
        }
        
        h2 {
            color: #2563eb;
            font-size: 24px;
            margin-top: 40px;
            margin-bottom: 20px;
            border-left: 4px solid #3b82f6;
            padding-left: 15px;
        }
        
        h3 {
            color: #1e40af;
            font-size: 18px;
            margin-top: 25px;
            margin-bottom: 15px;
        }
        
        .meta-info {
            color: #666;
            font-size: 14px;
            margin-bottom: 30px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 5px;
        }
        
        .test-result {
            margin: 30px 0;
            padding: 25px;
            border: 2px solid #e5e7eb;
            border-radius: 8px;
            background: #fafafa;
        }
        
        .test-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #e5e7eb;
        }
        
        .test-input {
            font-family: 'Courier New', monospace;
            font-size: 18px;
            font-weight: bold;
            color: #1a1a1a;
        }
        
        .test-status {
            padding: 8px 16px;
            border-radius: 6px;
            font-weight: bold;
            font-size: 14px;
        }
        
        .accepted {
            background: #dcfce7;
            color: #16a34a;
            border: 2px solid #16a34a;
        }
        
        .rejected {
            background: #fee2e2;
            color: #dc2626;
            border: 2px solid #dc2626;
        }
        
        .error-message {
            background: #fef2f2;
            border-left: 4px solid #dc2626;
            padding: 12px;
            margin: 15px 0;
            color: #991b1b;
            font-weight: 500;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        th {
            background: #3b82f6;
            color: white;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            font-size: 14px;
        }
        
        td {
            padding: 10px 12px;
            border-bottom: 1px solid #e5e7eb;
            font-size: 13px;
        }
        
        tr:nth-child(even) {
            background: #f9fafb;
        }
        
        tr:hover {
            background: #f3f4f6;
        }
        
        .token-type {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 600;
            font-family: 'Courier New', monospace;
        }
        
        .token-id { background: #dbeafe; color: #1e40af; }
        .token-plus { background: #fef3c7; color: #92400e; }
        .token-multiply { background: #fce7f3; color: #9f1239; }
        .token-lparen { background: #e0e7ff; color: #3730a3; }
        .token-rparen { background: #e0e7ff; color: #3730a3; }
        .token-eof { background: #f3f4f6; color: #374151; }
        
        .parse-tree {
            background: #f8fafc;
            border: 1px solid #cbd5e1;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            line-height: 1.8;
            overflow-x: auto;
        }
        
        .tree-node {
            margin-left: 20px;
        }
        
        .tree-label {
            color: #1e40af;
            font-weight: bold;
        }
        
        .summary-box {
            background: #eff6ff;
            border: 2px solid #3b82f6;
            padding: 20px;
            border-radius: 8px;
            margin: 30px 0;
        }
        
        .summary-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin-top: 15px;
        }
        
        .stat-item {
            text-align: center;
            padding: 15px;
            background: white;
            border-radius: 6px;
        }
        
        .stat-value {
            font-size: 28px;
            font-weight: bold;
            color: #1e40af;
        }
        
        .stat-label {
            font-size: 12px;
            color: #64748b;
            margin-top: 5px;
        }
        
        .page-break {
            page-break-after: always;
        }
        
        @media print {
            body {
                background: white;
                padding: 0;
            }
            
            .report-container {
                box-shadow: none;
                padding: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="report-container">
        <h1>Test Results Report</h1>
        <div class="meta-info">
            <strong>Lexical Analyzer & Parser - User Test Results</strong><br>
            Generated: ${new Date().toLocaleString()}<br>
            Total Tests: ${testResults.length}
        </div>

        <div class="summary-box">
            <h3 style="margin: 0 0 10px 0;">Summary Statistics</h3>
            <div class="summary-stats">
                <div class="stat-item">
                    <div class="stat-value">${testResults.length}</div>
                    <div class="stat-label">Total Tests</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" style="color: #16a34a;">${testResults.filter((r) => r.accepted).length}</div>
                    <div class="stat-label">Accepted</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" style="color: #dc2626;">${testResults.filter((r) => !r.accepted).length}</div>
                    <div class="stat-label">Rejected</div>
                </div>
            </div>
        </div>

        ${testResults
          .map(
            (result, index) => `
        <div class="test-result">
            <div class="test-header">
                <div>
                    <div style="color: #64748b; font-size: 12px; margin-bottom: 5px;">Test #${index + 1}</div>
                    <div class="test-input">${result.input}</div>
                </div>
                <div class="test-status ${result.accepted ? "accepted" : "rejected"}">
                    ${result.accepted ? "✓ ACCEPTED" : "✗ REJECTED"}
                </div>
            </div>

            ${
              !result.accepted && result.errorMessage
                ? `
            <div class="error-message">
                <strong>Error:</strong> ${result.errorMessage}
            </div>
            `
                : ""
            }

            <h3>Tokens (${result.tokens ? result.tokens.length - 1 : 0} tokens)</h3>
            <table>
                <thead>
                    <tr>
                        <th>Position</th>
                        <th>Type</th>
                        <th>Lexeme</th>
                    </tr>
                </thead>
                <tbody>
                    ${
                      result.tokens
                        ? result.tokens
                            .filter((t) => t.type !== "EOF")
                            .map(
                              (token) => `
                    <tr>
                        <td>${token.position}</td>
                        <td><span class="token-type token-${token.type.toLowerCase()}">${token.type}</span></td>
                        <td style="font-family: 'Courier New', monospace;">${token.value || token.lexeme || ""}</td>
                    </tr>
                    `,
                            )
                            .join("")
                        : ""
                    }
                </tbody>
            </table>

            ${
              result.symbolTable && result.symbolTable.size > 0
                ? `
            <h3>Symbol Table (${result.symbolTable.size} identifiers)</h3>
            <table>
                <thead>
                    <tr>
                        <th>Lexeme</th>
                        <th>Token Type</th>
                        <th>First Occurrence</th>
                        <th>Total Occurrences</th>
                    </tr>
                </thead>
                <tbody>
                    ${Array.from(result.symbolTable.values())
                      .map(
                        (entry) => `
                    <tr>
                        <td style="font-family: 'Courier New', monospace; font-weight: bold;">${entry.lexeme}</td>
                        <td><span class="token-type token-id">${entry.token}</span></td>
                        <td>${entry.firstOccurrence}</td>
                        <td>${entry.occurrences}</td>
                    </tr>
                    `,
                      )
                      .join("")}
                </tbody>
            </table>
            `
                : ""
            }

            ${
              result.parseTree && result.accepted
                ? `
            <h3>Parse Tree</h3>
            <div class="parse-tree">
                ${renderParseTree(result.parseTree, 0)}
            </div>
            `
                : ""
            }
        </div>
        ${index < testResults.length - 1 ? '<div class="page-break"></div>' : ""}
        `,
          )
          .join("")}
    </div>
</body>
</html>
    `

    const blob = new Blob([resultsHTML], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `test-results-${new Date().toISOString().split("T")[0]}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Helper function to render parse tree recursively
  function renderParseTree(node, depth) {
    if (!node) return ""

    const indent = "&nbsp;".repeat(depth * 4)
    let html = `<div class="tree-node">${indent}<span class="tree-label">${node.symbol || "undefined"}</span>`

    html += "</div>"

    if (node.children && node.children.length > 0) {
      node.children.forEach((child) => {
        html += renderParseTree(child, depth + 1)
      })
    }

    return html
  }

  return (
    <div className="flex gap-3">
      <Button onClick={generateDocumentationPDF} variant="outline" size="lg" className="flex-1 bg-transparent">
        <FileText className="w-4 h-4 mr-2" />
        Documentation PDF
      </Button>

      <Button
        onClick={generateResultsPDF}
        variant="default"
        size="lg"
        className="flex-1"
        disabled={!testResults || testResults.length === 0}
      >
        <Download className="w-4 h-4 mr-2" />
        Results PDF ({testResults?.length || 0})
      </Button>
    </div>
  )
}
