import { FormEvent, useEffect, useMemo, useState } from "react";

const suggestedPrompts = [
  "What products has Kartik built?",
  "Tell me about Examination Management Systems.",
  "What is Kartik's Product Management philosophy?",
  "How does Kartik approach Product Leadership?",
  "Explain Timetable Automation.",
  "What makes Kartik effective as a Principal Product Manager?",
  "Tell me about his work in Higher Education SaaS.",
  "What product domains does Kartik specialize in?"
];

const commands = new Set(["about", "experience", "products", "leadership", "philosophy", "skills", "help"]);

export function AskKartikTerminal() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("Ask a question or try a command: about, products, leadership, philosophy, skills.");
  const [typedAnswer, setTypedAnswer] = useState(answer);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [recentQuestions, setRecentQuestions] = useState<string[]>([]);

  useEffect(() => {
    const saved = window.localStorage.getItem("ask-kartik-recent");
    if (saved) setRecentQuestions(JSON.parse(saved));
  }, []);

  useEffect(() => {
    setTypedAnswer("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedAnswer(answer.slice(0, index));
      if (index >= answer.length) window.clearInterval(timer);
    }, 14);
    return () => window.clearInterval(timer);
  }, [answer]);

  const placeholder = useMemo(() => {
    return "Ask about Kartik's products, experience, leadership, or product philosophy...";
  }, []);

  async function submitQuestion(nextQuery: string) {
    const cleanQuery = nextQuery.trim();
    if (!cleanQuery || isLoading) return;

    setQuery("");
    setIsLoading(true);
    setAnswer("");

    const nextRecent = [cleanQuery, ...recentQuestions.filter((item) => item !== cleanQuery)].slice(0, 5);
    setRecentQuestions(nextRecent);
    window.localStorage.setItem("ask-kartik-recent", JSON.stringify(nextRecent));

    const loadingStates = [
      "Retrieving portfolio context...",
      "Searching product knowledge base...",
      "Generating response..."
    ];

    for (const state of loadingStates) {
      setStatus(state);
      await new Promise((resolve) => window.setTimeout(resolve, commands.has(cleanQuery.toLowerCase()) ? 160 : 520));
    }

    try {
      const response = await fetch("/api/ask-kartik", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: cleanQuery })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to answer right now.");
      setAnswer(data.answer);
      setStatus("Response ready.");
    } catch {
      setAnswer("ASK KARTIK is online, but the intelligence layer could not respond right now. Please try again.");
      setStatus("Connection interrupted.");
    } finally {
      setIsLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitQuestion(query);
  }

  return (
    <section aria-label="ASK KARTIK portfolio intelligence terminal">
      <header>
        <span>ASK-KARTIK.AI</span>
        <span>STATUS: ONLINE</span>
      </header>
      <p>Principal Product Manager<br />Enterprise SaaS • Higher Education Technology</p>
      <div aria-live="polite">
        {status && <span>{status}</span>}
        <p>{typedAnswer}</p>
      </div>
      <form onSubmit={onSubmit}>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} />
      </form>
      <div>
        {suggestedPrompts.map((prompt) => (
          <button key={prompt} type="button" onClick={() => submitQuestion(prompt)}>{prompt}</button>
        ))}
      </div>
      {recentQuestions.length > 0 && (
        <aside>
          <strong>Recent Questions</strong>
          {recentQuestions.map((question) => (
            <button key={question} type="button" onClick={() => submitQuestion(question)}>{question}</button>
          ))}
        </aside>
      )}
      <footer>Portfolio Intelligence Layer<br />Powered by Retrieval-Augmented Generation</footer>
    </section>
  );
}
