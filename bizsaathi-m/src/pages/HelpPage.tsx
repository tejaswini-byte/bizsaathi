import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  HelpCircle,
  Search,
  PlayCircle,
  MessageCircle,
  ChevronRight,
  ChevronDown,
  Phone,
  Mail,
  Globe,
  Book,
  ArrowLeft,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toast } from "sonner";

const tutorials = [
  {
    id: "1",
    title: "Getting Started with BIZSAATHI",
    duration: "3 min",
    thumbnail: "📊",
    link: "/dashboard",
  },
  {
    id: "2",
    title: "Connecting Your First Tool",
    duration: "2 min",
    thumbnail: "🔗",
    link: "/integrations",
  },
  {
    id: "3",
    title: "Understanding Your Dashboard",
    duration: "4 min",
    thumbnail: "📈",
    link: "/sales",
  },
  {
    id: "4",
    title: "Using AI Insights",
    duration: "3 min",
    thumbnail: "💡",
    link: "/insights",
  },
];

const faqs = [
  {
    question: "How do I connect my Tally account?",
    answer: "Go to Integrations → Find Tally → Click Connect → Enter your Tally credentials. Your data will sync automatically within 5 minutes.",
    link: "/integrations",
  },
  {
    question: "Is my data safe with BIZSAATHI?",
    answer: "Yes! We follow DPDP Act 2025 guidelines. Your data is encrypted, never sold to third parties, and you can download or delete it anytime from Privacy settings.",
    link: "/privacy",
  },
  {
    question: "Can I use BIZSAATHI offline?",
    answer: "Yes! BIZSAATHI works offline. Your recent data is cached locally, and any changes sync automatically when you're back online.",
    link: "/dashboard",
  },
  {
    question: "How do I change my language?",
    answer: "Tap the language icon (globe) at the top of your dashboard. Select your preferred language from the dropdown. Changes apply immediately.",
    link: "/dashboard",
  },
  {
    question: "What if I see wrong data?",
    answer: "First, check if your connected tools are synced (look for 'Last sync' time). If the issue persists, go to Integrations → tap on the tool → Reconnect.",
    link: "/integrations",
  },
  {
    question: "How do I view my invoices?",
    answer: "Go to Invoices from the dashboard. You can see all pending, overdue, and paid invoices. You can also send payment reminders directly from there.",
    link: "/invoices",
  },
];

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी (Hindi)" },
  { code: "ta", label: "தமிழ் (Tamil)" },
  { code: "te", label: "తెలుగు (Telugu)" },
];

export default function HelpPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartChat = () => {
    toast.info("Opening chat support...");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container px-4 py-4">
          <div className="flex items-center gap-3">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon-sm">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="w-10 h-10 rounded-xl bg-info/10 flex items-center justify-center">
              <HelpCircle className="h-5 w-5 text-info" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">Help & Support</h1>
              <p className="text-xs text-muted-foreground">We're here to help</p>
            </div>
          </div>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 py-4 bg-muted/30 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>
      </div>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Language Selection */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Help in your language
          </h2>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedLanguage === lang.code
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground border border-border"
                }`}
              >
                <Globe className="h-4 w-4" />
                {lang.label}
              </button>
            ))}
          </div>
        </section>

        {/* Video Tutorials */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Video Tutorials</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {tutorials.map((tutorial) => (
              <button
                key={tutorial.id}
                className="bg-card rounded-xl border border-border p-4 text-left hover:shadow-md transition-shadow"
                onClick={() => {
                  toast.info("Opening tutorial: " + tutorial.title);
                  navigate(tutorial.link);
                }}
              >
                <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center mb-3 text-3xl">
                  {tutorial.thumbnail}
                </div>
                <h4 className="font-medium text-foreground text-sm line-clamp-2 mb-1">
                  {tutorial.title}
                </h4>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <PlayCircle className="h-3.5 w-3.5" />
                  {tutorial.duration}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {filteredFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-card rounded-xl border border-border px-4"
              >
                <AccordionTrigger className="text-sm font-medium text-foreground text-left hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4">
                  {faq.answer}
                  {faq.link && (
                    <Link to={faq.link}>
                      <Button variant="soft" size="sm" className="mt-3">
                        Learn more
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-8 bg-card rounded-xl border border-border">
              <Book className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                No FAQs found for "{searchQuery}"
              </p>
            </div>
          )}
        </section>

        {/* Contact Options */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Contact Us</h2>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-4"
              onClick={handleStartChat}
            >
              <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center mr-3">
                <MessageCircle className="h-5 w-5 text-success" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Chat with us</p>
                <p className="text-xs text-muted-foreground">
                  Get instant help via chat
                </p>
              </div>
              <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
            </Button>

            <a href="tel:+911234567890">
              <Button variant="outline" className="w-full justify-start h-auto py-4">
                <div className="w-10 h-10 rounded-xl bg-info/10 flex items-center justify-center mr-3">
                  <Phone className="h-5 w-5 text-info" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Call Support</p>
                  <p className="text-xs text-muted-foreground">
                    +91 123-456-7890 (10AM - 6PM)
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
              </Button>
            </a>

            <a href="mailto:support@bizsaathi.in">
              <Button variant="outline" className="w-full justify-start h-auto py-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mr-3">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Email Us</p>
                  <p className="text-xs text-muted-foreground">
                    support@bizsaathi.in
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
              </Button>
            </a>
          </div>
        </section>

        {/* Quick Links */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Quick Links</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/privacy">
              <Button variant="outline" className="w-full justify-start h-auto py-3">
                Privacy Settings
              </Button>
            </Link>
            <Link to="/integrations">
              <Button variant="outline" className="w-full justify-start h-auto py-3">
                Manage Tools
              </Button>
            </Link>
            <Link to="/notifications">
              <Button variant="outline" className="w-full justify-start h-auto py-3">
                Notifications
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" className="w-full justify-start h-auto py-3">
                Dashboard
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Floating Chat Button */}
      <button
        onClick={handleStartChat}
        className="fixed bottom-20 right-4 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
}
