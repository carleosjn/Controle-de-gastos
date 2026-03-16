import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Mic } from 'lucide-react';
import { cn } from '../lib/utils';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'jarvis';
  timestamp: Date;
  isAlert?: boolean;
};

export default function Jarvis() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Olá! Sou o Jarvis, seu assistente financeiro. Como posso ajudar hoje? Você pode me dizer coisas como "Gastei 50 de gasolina no débito" e eu registro para você.',
      sender: 'jarvis',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInput('');

    // Simulate Jarvis response and budget alert
    setTimeout(() => {
      const isLargeExpense = input.match(/\b\d{2,}\b/) && parseInt(input.match(/\b\d{2,}\b/)![0]) > 50;

      const responseMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: isLargeExpense
          ? `⚠️ ALERTA: Este gasto de R$ ${input.match(/\b\d{2,}\b/)?.[0]},00 está acima de R$ 50,00. Fique atento ao seu orçamento! Registrei a transação.`
          : 'Transação registrada com sucesso na categoria correspondente.',
        sender: 'jarvis',
        timestamp: new Date(),
        isAlert: isLargeExpense !== null && isLargeExpense
      };

      setMessages((prev) => [...prev, responseMsg]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)] max-w-3xl mx-auto">
      <header className="flex items-center gap-4 mb-6 pb-4 border-b border-dark-border">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
          <Bot className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Jarvis IA</h1>
          <p className="text-gray-400 text-sm">Seu assistente financeiro inteligente</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-4 scrollbar-thin scrollbar-thumb-dark-border scrollbar-track-transparent">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex gap-3 max-w-[85%]",
              msg.sender === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1",
              msg.sender === 'user' ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"
            )}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={cn(
              "p-4 rounded-2xl",
              msg.sender === 'user'
                ? "bg-accent text-white rounded-tr-none"
                : msg.isAlert
                  ? "bg-red-500/10 border border-red-500/50 text-red-100 rounded-tl-none"
                  : "bg-dark-surface border border-dark-border text-gray-100 rounded-tl-none"
            )}>
              <p className="text-[15px] leading-relaxed">{msg.text}</p>
              <span className={cn(
                "text-[10px] block mt-2",
                msg.sender === 'user' ? "text-accent-100/70" : "text-gray-500"
              )}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4 flex items-center gap-2 bg-dark-surface p-2 rounded-2xl border border-dark-border focus-within:border-primary/50 transition-colors">
        <button className="p-3 text-gray-400 hover:text-primary transition-colors rounded-xl hover:bg-white/5">
          <Mic className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Digite um gasto (ex: 50 de gasolina)..."
          className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder:text-gray-500 px-2"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className="p-3 bg-primary text-white rounded-xl hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary transition-all"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
