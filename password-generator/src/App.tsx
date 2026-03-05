import { useState, useCallback, useEffect, useRef } from 'react';

function App() {
  const [password, setPassword] = useState("");
  const [isNum, setIsNum] = useState(false);
  const [isSymbol, setIsSymbol] = useState(false);
  const [psRange, setPsRange] = useState(8);
  const [refresh, setRefresh] = useState(0);
  
  const passwordRef = useRef<any>(null);

  const str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
  const num = "0123456789";

  // Build the character pool
  const psString = str + (isNum ? num : "") + (isSymbol ? symbols : "");

  const psfun = useCallback(() => {
    let ps = "";
    for (let i = 0; i < psRange; i++) {
      let charIndex = Math.floor(Math.random() * psString.length);
      ps += psString.charAt(charIndex);
    }
    setPassword(ps);
  }, [psRange, psString]);

  // Run whenever range, numbers, symbols, or refresh trigger change
  useEffect(() => {
    psfun();
  }, [psfun, refresh, isNum, isSymbol]);

  const copyToClipboard = () => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
    // You could replace this alert with a toast notification later!
    alert("Copied: " + password);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-8 space-y-6">
        
        <h1 className="text-2xl font-bold text-white text-center">
          Password Generator
        </h1>

        {/* Display Box */}
        <div className="relative flex items-center bg-slate-900 rounded-lg overflow-hidden border border-slate-600 focus-within:border-blue-500 transition-all">
          <input
            type="text"
            value={password}
            className="w-full bg-transparent px-4 py-3 text-blue-400 font-mono text-lg outline-none"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyToClipboard}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 font-semibold transition-colors active:scale-95"
          >
            Copy
          </button>
        </div>

        {/* Controls Section */}
        <div className="space-y-4">
          <div className="flex flex-col space-y-2">
            <div className="flex justify-between text-slate-300 text-sm font-medium">
              <label>Character Length</label>
              <span className="text-blue-400">{psRange}</span>
            </div>
            <input
              type="range"
              min={6}
              max={25}
              value={psRange}
              onChange={(e) => setPsRange(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={isNum}
                onChange={() => setIsNum((prev) => !prev)}
                className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500"
              />
              <span className="text-slate-300 group-hover:text-white transition-colors">Numbers</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={isSymbol}
                onChange={() => setIsSymbol((prev) => !prev)}
                className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500"
              />
              <span className="text-slate-300 group-hover:text-white transition-colors">Symbols</span>
            </label>
          </div>
        </div>

        {/* Regenerate Button */}
        <button
          onClick={() => setRefresh(p => p + 1)}
          className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-all flex items-center justify-center space-x-2 border border-slate-500 active:scale-[0.98]"
        >
          <span>Try Another</span>
        </button>
      </div>
    </div>
  );
}

export default App;