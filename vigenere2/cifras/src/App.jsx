import React, { useState } from 'react';
import { AlertCircle, Lock, Unlock } from 'lucide-react';

// --- Funções Utilitárias de Criptografia ---

const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

// Função Modulo que lida corretamente com números negativos
const mod = (n, m) => ((n % m) + m) % m;

const vigenereCipher = (text, key, decrypt = false) => {
  let result = "";
  let keyIndex = 0;
  const lowerKey = key.toLowerCase();

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (!/[a-z]/.test(char)) continue;

    const p = alphabet.indexOf(char);
    const k = alphabet.indexOf(lowerKey[keyIndex % lowerKey.length]);

    let c;
    if (decrypt) {
      c = mod(p - k, 26);
    } else {
      c = mod(p + k, 26);
    }

    result += alphabet[c];
    keyIndex++;
  }
  return result;
};

const caesarCipher = (text, shift, decrypt = false) => {
  let s = parseInt(shift);
  if (decrypt) s = -s;

  return text.split("").map(char => {
    if (!/[a-z]/.test(char)) return char;
    const p = alphabet.indexOf(char);
    const c = mod(p + s, 26);
    return alphabet[c];
  }).join("");
};

// --- Componentes da Interface ---

const VigenereMode = () => {
  const [key, setKey] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleAction = (decrypt) => {
    setError("");
    setResult("");

    if (!key || !text) {
      setError("Preencha a chave e o texto.");
      return;
    }
    const onlyLetters = /^[a-zA-Z]+$/;
    if (!onlyLetters.test(key) || !onlyLetters.test(text.replace(/\s/g, ''))) {
       setError("Atenção: Apenas letras são permitidas.");
       return;
    }

    const cleanText = text.toLowerCase().replace(/\s/g, '');
    const cleanKey = key.toLowerCase();

    const output = vigenereCipher(cleanText, cleanKey, decrypt);
    setResult(output);
  };

  return (
    <div className="p-6 border rounded-lg shadow-lg bg-white">
      <h3 className="text-xl font-bold mb-6 text-blue-600 border-b pb-2">Cifra de Vigenère</h3>
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-md flex items-center border border-red-200">
          <AlertCircle size={16} className="mr-2" /> {error}
        </div>
      )}

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Palavra Chave:</label>
        <input 
          type="text" 
          value={key}
          onChange={(e) => setKey(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none transition"
          placeholder="Ex: chave"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Mensagem:</label>
        <textarea 
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded h-24 focus:ring-2 focus:ring-blue-500 outline-none transition"
          placeholder="Digite o texto somente letras..."
        />
      </div>

      <div className="flex gap-3 mb-6">
        <button 
          onClick={() => handleAction(false)}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 font-medium flex items-center justify-center gap-2 transition">
          <Lock size={18} /> Criptografar
        </button>
        <button 
          onClick={() => handleAction(true)}
          className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded hover:bg-emerald-700 font-medium flex items-center justify-center gap-2 transition">
          <Unlock size={18} /> Descriptografar
        </button>
      </div>

      {result && (
        <div className="mt-4 p-4 bg-gray-50 rounded border border-gray-200">
          <p className="text-xs text-gray-500 font-bold uppercase mb-1">Resultado:</p>
          <p className="text-lg font-mono text-gray-800 break-all">{result}</p>
        </div>
      )}
    </div>
  );
};

const CaesarMode = () => {
  const [shift, setShift] = useState(0);
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handleAction = (decrypt) => {
    
    const shiftValue = Math.abs(parseInt(shift) || 0); 
    
    const cleanText = text.toLowerCase();
   
    const output = caesarCipher(cleanText, shiftValue, decrypt);
    setResult(output);
  };

  return (
    <div className="p-6 border rounded-lg shadow-lg bg-white">
      <h3 className="text-xl font-bold mb-6 text-purple-600 border-b pb-2">Cifra de César</h3>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Valor do Deslocamento (Chave):</label>
        <input 
          type="number" 
          min="0" 
          value={shift}
          onChange={(e) => setShift(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 outline-none transition"
          placeholder="Ex: 3"
        />
        <p className="text-xs text-gray-500 mt-1">
          Digite apenas números positivos.
        </p>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Mensagem:</label>
        <textarea 
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded h-24 focus:ring-2 focus:ring-purple-500 outline-none transition"
          placeholder="Digite o texto aqui..."
        />
      </div>

      <div className="flex gap-3 mb-6">
        <button 
          onClick={() => handleAction(false)}
          className="flex-1 bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 font-medium flex items-center justify-center gap-2 transition">
          <Lock size={18} /> Criptografar 
        </button>
        <button 
          onClick={() => handleAction(true)}
          className="flex-1 bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700 font-medium flex items-center justify-center gap-2 transition">
          <Unlock size={18} /> Descriptografar 
        </button>
      </div>

      {result && (
        <div className="mt-4 p-4 bg-gray-50 rounded border border-gray-200">
          <p className="text-xs text-gray-500 font-bold uppercase mb-1">Resultado:</p>
          <p className="text-lg font-mono text-gray-800 break-all">{result}</p>
        </div>
      )}
    </div>
  );
};

export default function CryptoApp() {
  const [mode, setMode] = useState('vigenere');

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-12 px-4 font-sans">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight">Criptografia Clássica</h1>
      
      <div className="w-full max-w-lg mb-8 flex rounded-lg shadow-sm overflow-hidden bg-white p-1">
        <button 
          onClick={() => setMode('vigenere')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-bold transition-all ${mode === 'vigenere' ? 'bg-blue-100 text-blue-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          Vigenère
        </button>
        <button 
          onClick={() => setMode('caesar')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-bold transition-all ${mode === 'caesar' ? 'bg-purple-100 text-purple-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          César
        </button>
      </div>

      <div className="w-full max-w-lg transition-all duration-500 ease-in-out">
        {mode === 'vigenere' ? <VigenereMode /> : <CaesarMode />}
      </div>
    </div>
  );
}