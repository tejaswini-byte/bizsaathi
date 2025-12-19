import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Lightbulb,
  Send,
  TrendingDown,
  Package,
  AlertTriangle,
  Sparkles,
  Bot,
  User,
  BarChart3,
  ChevronRight,
} from "lucide-react";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

const initialInsights = [
  {
    icon: <TrendingDown className="h-5 w-5 text-warning" />,
    title: "Sales dropped 12% this week",
    description: "Compared to last week. Tuesday and Wednesday had the lowest sales.",
    color: "bg-warning/10 border-warning/30",
    link: "/sales",
  },
  {
    icon: <Package className="h-5 w-5 text-destructive" />,
    title: "Product X needs restocking",
    description: "At current sales rate, you'll run out in 5 days.",
    color: "bg-destructive/10 border-destructive/30",
    link: "/inventory",
  },
  {
    icon: <AlertTriangle className="h-5 w-5 text-info" />,
    title: "Payment collection opportunity",
    description: "₹32,000 in invoices are due in 3 days. Send reminders now.",
    color: "bg-info/10 border-info/30",
    link: "/invoices",
  },
];

const suggestedQuestions = [
  "What was my best selling product last month?",
  "Show me customers with pending payments",
  "Compare this month to last month",
  "Which day has highest sales?",
];

export default function InsightsPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const aiResponses: Record<string, string> = {
      "best selling": "📊 Your best selling product last month was **Product A** with ₹1,45,000 in sales (128 units). It accounted for 32% of total revenue!",
      "pending payments": "💰 You have 5 customers with pending payments:\n\n1. ABC Store - ₹15,000 (7 days overdue)\n2. XYZ Traders - ₹12,500 (3 days overdue)\n3. Quick Mart - ₹8,000 (due today)\n\nWant me to help draft reminder messages?",
      "compare": "📈 **This Month vs Last Month:**\n\n• Sales: ₹4.2L → ₹4.8L (+14%)\n• Orders: 245 → 312 (+27%)\n• New Customers: 18 → 24 (+33%)\n\nGreat progress! Weekend promotions seem to be working well.",
      "highest sales": "🗓️ **Saturday** is your best day! Average sales of ₹28,500 compared to weekday average of ₹18,000. Consider running special Saturday offers!",
    };

    let response = "I understand you're asking about your business. Based on your data, I can help you with sales analysis, inventory management, and customer insights. Could you be more specific about what you'd like to know?";

    for (const [key, value] of Object.entries(aiResponses)) {
      if (input.toLowerCase().includes(key)) {
        response = value;
        break;
      }
    }

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "ai",
      content: response,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMessage]);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Lightbulb className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">AI Insights</h1>
              <p className="text-xs text-muted-foreground">Powered by BIZSAATHI AI</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-6 overflow-y-auto">
        {/* AI Insights Cards */}
        {messages.length === 0 && (
          <>
            <section className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-accent" />
                <h2 className="font-bold text-foreground">Today's Insights</h2>
              </div>
              <div className="space-y-3">
                {initialInsights.map((insight, index) => (
                  <Link to={insight.link} key={index}>
                    <div
                      className={`p-4 rounded-xl border ${insight.color} animate-fade-in hover:shadow-md transition-shadow`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">{insight.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground text-sm">
                            {insight.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {insight.description}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-bold text-foreground mb-3">Try asking...</h2>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuestion(question)}
                    className="text-xs bg-muted hover:bg-muted/80 text-muted-foreground px-3 py-2 rounded-full transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </section>

            {/* Quick Links */}
            <section className="mt-6">
              <h2 className="font-bold text-foreground mb-3">Quick Reports</h2>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/sales">
                  <Button variant="outline" className="w-full justify-start h-auto py-3">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Sales Report
                  </Button>
                </Link>
                <Link to="/products">
                  <Button variant="outline" className="w-full justify-start h-auto py-3">
                    <Package className="h-4 w-4 mr-2" />
                    Products
                  </Button>
                </Link>
                <Link to="/inventory">
                  <Button variant="outline" className="w-full justify-start h-auto py-3">
                    <Package className="h-4 w-4 mr-2" />
                    Inventory
                  </Button>
                </Link>
                <Link to="/invoices">
                  <Button variant="outline" className="w-full justify-start h-auto py-3">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Invoices
                  </Button>
                </Link>
              </div>
            </section>
          </>
        )}

        {/* Chat Messages */}
        {messages.length > 0 && (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 animate-fade-in ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.type === "ai" && (
                  <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-accent" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-muted text-foreground rounded-bl-md"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
                {message.type === "user" && (
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-accent" />
                </div>
                <div className="bg-muted p-3 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Input Area */}
      <div className="fixed bottom-16 left-0 right-0 bg-background border-t border-border p-4">
        <div className="container max-w-lg mx-auto">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask in simple English or Hindi..."
              className="h-12 text-base"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              size="icon"
              className="h-12 w-12"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
