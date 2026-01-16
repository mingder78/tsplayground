import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Copy, Download } from 'lucide-react';

const TSPlayground = () => {
  const [code, setCode] = useState(`// TypeScript Playground
// Note: TypeScript syntax (interfaces, types) won't work here
// Use regular JavaScript instead

const user = {
  name: "Alice",
  age: 30,
  email: "alice@example.com"
};

console.log(\`Hello, \${user.name}!\`);
console.log(\`You are \${user.age} years old\`);

// Try some array operations
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// Function example
function greet(name) {
  return \`Welcome, \${name}!\`;
}

console.log(greet("Bob"));
`);

  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState('');
  const logsRef = useRef<string[]>([]);

  const transpileAndRun = async () => {
    setIsRunning(true);
    setError('');
    setOutput('');
    logsRef.current = [];

    try {
      // Create a new function from the code
      // In a real environment, you'd use TypeScript compiler, but for browser we'll use eval
      const customConsole = {
        log: (...args: any[]) => {
          const message = args
            .map(arg => {
              if (typeof arg === 'object') {
                return JSON.stringify(arg, null, 2);
              }
              return String(arg);
            })
            .join(' ');
          logsRef.current.push(message);
          setOutput(prev => prev + message + '\n');
        },
        error: (...args: any[]) => {
          const message = 'ERROR: ' + args.join(' ');
          logsRef.current.push(message);
          setOutput(prev => prev + message + '\n');
        },
        warn: (...args: any[]) => {
          const message = 'WARNING: ' + args.join(' ');
          logsRef.current.push(message);
          setOutput(prev => prev + message + '\n');
        }
      };

      // Execute the code with custom console
      const fn = new Function('console', code);
      fn(customConsole);

      if (logsRef.current.length === 0) {
        setOutput('Code executed successfully with no output.');
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setError(errorMsg);
      setOutput(`❌ Error: ${errorMsg}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(`// TypeScript Playground
// Note: TypeScript syntax (interfaces, types) won't work here
// Use regular JavaScript instead

const user = {
  name: "Alice",
  age: 30,
  email: "alice@example.com"
};

console.log(\`Hello, \${user.name}!\`);
console.log(\`You are \${user.age} years old\`);

// Try some array operations
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// Function example
function greet(name) {
  return \`Welcome, \${name}!\`;
}

console.log(greet("Bob"));
`);
    setOutput('');
    setError('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(code));
    element.setAttribute('download', 'playground.ts');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 px-6 py-4 w-full">
        <h1 className="text-2xl font-bold text-blue-400">TypeScript Playground</h1>
        <p className="text-sm text-slate-400 mt-1">Write and execute TypeScript code in your browser</p>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 gap-4 p-4 overflow-hidden w-full">
        {/* Code Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-slate-300">Code</h2>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-slate-200"
                title="Copy code"
              >
                <Copy size={16} />
              </button>
              <button
                onClick={handleDownload}
                className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-slate-200"
                title="Download code"
              >
                <Download size={16} />
              </button>
              <button
                onClick={handleReset}
                className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-slate-200"
                title="Reset code"
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg p-4 font-mono text-sm text-slate-100 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            spellCheck="false"
          />
        </div>

        {/* Output Panel */}
        <div className="flex-1 flex flex-col min-w-0">
          <h2 className="text-sm font-semibold text-slate-300 mb-2">Output</h2>
          <div className="flex-1 bg-slate-950 border border-slate-700 rounded-lg p-4 font-mono text-sm overflow-y-auto">
            <pre className="text-slate-100 whitespace-pre-wrap word-break">
              {output || (
                <span className="text-slate-500">
                  Click "Run" to execute your code...
                </span>
              )}
            </pre>
          </div>
        </div>
      </div>

      {/* Run Button Footer */}
      <div className="bg-slate-800 border-t border-slate-700 px-6 py-4 flex justify-between items-center w-full">
        <div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          {!error && output && (
            <p className="text-green-400 text-sm">✓ Executed successfully</p>
          )}
        </div>
        <button
          onClick={transpileAndRun}
          disabled={isRunning}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-50 px-6 py-2 rounded-lg font-semibold transition"
        >
          <Play size={18} />
          {isRunning ? 'Running...' : 'Run Code'}
        </button>
      </div>
    </div>
  );
};

export default TSPlayground;