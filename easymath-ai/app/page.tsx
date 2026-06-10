"use client";

import { useState } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [steps, setSteps] = useState("");

  function solveMath() {
  try {
    let clean = question
  .replace(/×/g, "*")
  .replace(/÷/g, "/")
  .replace(/\^/g, "**")
  .replace(/sqrt\((\d+)\)/gi, "Math.sqrt($1)");

    if (question.toLowerCase().includes("x") && question.includes("=")) {
      const algebraMatch = question.match(/x\s*([+-])\s*(\d+)\s*=\s*(\d+)/i);

      if (algebraMatch) {
        const operator = algebraMatch[1];
        const number = Number(algebraMatch[2]);
        const total = Number(algebraMatch[3]);
        const result = operator === "+" ? total - number : total + number;
        const finalAnswer = `x = ${result}`;

        setAnswer(finalAnswer);
        setSteps(`Math Type: Algebra

Expression:
${question}

Explanation:
We move the number to the other side of the equation.

Final Answer:
x = ${result}`);

        setHistory([finalAnswer, ...history]);
        setQuestion("");
        return;
      }
    }

    if (question.includes("%")) {
      const percentMatch = question.match(/(\d+)%\s*of\s*(\d+)/i);

      if (percentMatch) {
        const percentage = Number(percentMatch[1]);
        const number = Number(percentMatch[2]);
        const result = (percentage / 100) * number;
        const finalAnswer = `${question} = ${result}`;

        setAnswer(finalAnswer);
        setSteps(`Math Type: Percentage

Expression:
${question}

Explanation:
${percentage}% of ${number} means (${percentage}/100) × ${number}

Final Answer:
${result}`);

        setHistory([finalAnswer, ...history]);
        setQuestion("");
        return;
      }
    }

   if (!/^[0-9+\-*/().\sA-Za-z]+$/.test(clean)) {
      setAnswer("Please enter only numbers and math symbols.");
      return;
    }

    const result = Function(`"use strict"; return (${clean})`)();
    const finalAnswer = `${question} = ${result}`;

    setAnswer(finalAnswer);

let explanation = "";

if (question.includes("+")) {
  explanation = "Addition detected. We combine the numbers to get the total.";
} else if (question.includes("-")) {
  explanation = "Subtraction detected. We take one value away from another.";
} else if (question.includes("*") || question.includes("×")) {
  explanation = "Multiplication detected. We multiply the numbers together.";
} else if (question.includes("/") || question.includes("÷")) {
  explanation = "Division detected. We split the number into equal parts.";
} else if (question.includes("sqrt")) {
  explanation =
    "Square root detected. We find the number that multiplied by itself gives the original value.";
} else if (question.includes("^")) {
  explanation =
    "Exponent detected. We raise the base number to a power.";
} else {
  explanation =
    "EasyMath AI solves this using the standard order of operations.";
}

setSteps(`Math Type: Smart Explanation

Expression:
${question}

Explanation:
${explanation}

Final Answer:
${result}`);
setSteps(`Math Type: Smart Explanation

Expression:
${question}

Explanation:
${explanation}

Final Answer:
${result}`);

setHistory([finalAnswer, ...history]);

    setHistory([finalAnswer, ...history]);
    setQuestion("");
  } catch {
    setAnswer("Sorry, I could not solve this. Try like 25+65");
  }
}
return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-6">
      <nav className="max-w-6xl mx-auto flex justify-between items-center mb-18">
        <div className="text-2xl font-bold text-blue-700">EasyMath AI</div>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-xl">
          Sign In
        </button>
      </nav>

      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center mt-10">
        <div>
          <p className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full mb-5">
            ✨ AI Powered
          </p>

          <h1 className="text-6xl font-bold text-gray-900 mb-5">
            Making Math <span className="text-blue-600">Easy</span> for{" "}
            <span className="text-green-600">Everyone.</span>
          </h1>

          <p className="text-xl text-gray-600 mb-8">
            Get instant answers, smart calculations, and step-by-step solutions soon.
          </p>

          <div className="flex gap-4">
            <a
              href="#solver"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Ask a Math Question
            </a>
            <button className="border px-6 py-3 rounded-xl font-semibold">
              Try an Example
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-10 text-center border">
         <div className="text-7xl mb-4">🤖</div>
          <h2 className="text-4xl font-bold text-blue-700">EasyMath AI</h2>
          <p className="text-gray-600 mt-3">Making Math Easy for Everyone.</p>
        </div>
      </section>

      <section id="solver" className="max-w-2xl mx-auto mt-20 bg-white rounded-3xl shadow-xl p-8 text-center border">
        <h2 className="text-3xl font-bold mb-6 text-black">
  Learn, Solve & Understand Mathematics
</h2>

<p className="text-gray-600 text-lg mb-6">
  AI-powered math tutor that helps students solve problems and understand every step.
</p>

<input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && solveMath()}
          placeholder="Example: (25+15)*2"
          className="border text-black bg-white p-4 rounded-xl w-full mb-4 text-lg"
        />
<h3 className="text-lg font-bold text-gray-700 mb-3">
  What We Teach
</h3>
<div className="flex gap-2 flex-wrap justify-center mb-4">
  <button
    onClick={() => setQuestion("25+15")}
    className="bg-blue-600 text-white px-3 py-1 rounded-lg font-semibold"
  >
    25+15
  </button>

  <button
    onClick={() => setQuestion("50*12")}
    className="bg-blue-600 text-white px-3 py-1 rounded-lg font-semibold"
  >
    50×12
  </button>

  <button
    onClick={() => setQuestion("100/4")}
    className="bg-blue-600 text-white px-3 py-1 rounded-lg font-semibold"
  >
    100÷4
  </button><button
  onClick={() => setQuestion("sqrt(144)")}
  className="bg-green-600 text-white px-3 py-1 rounded-lg font-semibold"
>
  √144
</button>

<button
  onClick={() => setQuestion("25% of 200")}
  className="bg-purple-600 text-white px-3 py-1 rounded-lg font-semibold"
>
  25%
</button>

<button
  onClick={() => setQuestion("x-3=7")}
  className="bg-orange-600 text-white px-3 py-1 rounded-lg font-semibold"
>
  Algebra
</button>

<button
  onClick={() => setQuestion("2^3")}
  className="bg-pink-600 text-white px-3 py-1 rounded-lg font-semibold"
>
  Power
</button>
</div>
        <button
          onClick={solveMath}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-bold"
        >
          Solve Now →
        </button>

        {answer && (
          <div className="mt-6 bg-blue-100 text-blue-900 p-4 rounded-xl font-bold text-xl">
            {answer}
          </div>
        )}
        {steps && (
  <div className="mt-4 bg-yellow-100 text-gray-900 p-4 rounded-xl text-left">
    <h3 className="font-bold text-lg mb-2">Step-by-Step Solution</h3>
    <pre className="whitespace-pre-wrap">{steps}</pre>
  </div>
)}
        {history.length > 0 && (
          <div className="mt-8 text-left">
            <h3 className="font-bold mb-3 text-gray-900 text-xl">History</h3>
            <button
  onClick={() => setHistory([])}
  className="bg-red-500 text-white px-3 py-1 rounded-lg mb-3"
>
  Clear History
</button>
            {history.map((item, index) => (
              <div key={index} className="bg-gray-100 text-gray-900 p-3 rounded-lg mb-2">
                {item}
              </div>
            ))}
          </div>
        )}
      </section>
    <section className="max-w-6xl mx-auto mt-20">
  <h2 className="text-4xl font-bold text-center mb-10">
    Key Features
  </h2>

  <div className="grid md:grid-cols-5 gap-4">
    <div className="bg-white p-6 rounded-2xl shadow text-center">
      <div className="text-4xl mb-3">📷</div>
      <h3 className="font-bold">Scan & Solve</h3>
      <p className="text-sm text-gray-600 mt-2">
        Scan any math problem instantly.
      </p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow text-center">
      <div className="text-4xl mb-3">🤖</div>
      <h3 className="font-bold">AI Tutor</h3>
      <p className="text-sm text-gray-600 mt-2">
        Learn with AI explanations.
      </p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow text-center">
      <div className="text-4xl mb-3">📘</div>
      <h3 className="font-bold">Practice</h3>
      <p className="text-sm text-gray-600 mt-2">
        Practice with smart questions.
      </p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow text-center">
      <div className="text-4xl mb-3">📊</div>
      <h3 className="font-bold">Track Progress</h3>
      <p className="text-sm text-gray-600 mt-2">
        Monitor your learning journey.
      </p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow text-center">
      <div className="text-4xl mb-3">🔒</div>
      <h3 className="font-bold">Safe & Secure</h3>
      <p className="text-sm text-gray-600 mt-2">
        Your data stays protected.
      </p>
    </div>
  </div>
</section>
    </main>
  );
}