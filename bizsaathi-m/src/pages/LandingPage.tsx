import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/LanguageToggle";
import {
  Shield,
  BarChart3,
  Smartphone,
  Globe,
  ChevronRight,
  CheckCircle2,
  Zap,
  Lock,
  Languages,
} from "lucide-react";

const features = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Unified Data",
    description: "Connect all your business tools in one place",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Real-time Insights",
    description: "See what matters at a glance",
  },
  {
    icon: <Lock className="h-6 w-6" />,
    title: "DPDP Compliant",
    description: "Your data stays private and secure",
  },
  {
    icon: <Languages className="h-6 w-6" />,
    title: "Regional Languages",
    description: "Use in Hindi, Tamil, Telugu & more",
  },
];

const trustedBy = [
  "10,000+ MSMEs",
  "Offline Ready",
  "100% Indian",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">BIZSAATHI</span>
          </div>
          <LanguageToggle />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-16 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="container max-w-lg mx-auto text-center">
          {/* Trust badges */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {trustedBy.map((text, i) => (
              <span
                key={i}
                className="text-[10px] font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full"
              >
                {text}
              </span>
            ))}
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4 animate-fade-in">
            All Your Business Data.{" "}
            <span className="text-primary">One Dashboard.</span>
          </h1>

          <p className="text-muted-foreground text-base mb-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
            Designed for Indian MSMEs. Privacy-first. Works offline.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up" style={{ animationDelay: "200ms" }}>
            <Button asChild variant="hero" size="lg" className="w-full sm:w-auto">
              <Link to="/auth?mode=signup">
                Get Started
                <ChevronRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link to="/dashboard">
                View Demo Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-12 bg-muted/50">
        <div className="container max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-center text-foreground mb-8">
            Why Choose BIZSAATHI?
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-4 rounded-xl border border-border shadow-sm animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-4 py-12">
        <div className="container max-w-lg mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-full mb-4">
            <Shield className="h-5 w-5" />
            <span className="font-semibold text-sm">DPDP Act 2025 Compliant</span>
          </div>
          <h2 className="text-xl font-bold text-foreground mb-3">
            Your Data, Your Control
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            We follow India's Digital Personal Data Protection Act. You decide
            what data to share and can delete it anytime.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["End-to-end encryption", "No data selling", "Download anytime"].map(
              (item, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 text-xs font-medium text-foreground bg-muted px-3 py-1.5 rounded-full"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-12 bg-primary text-primary-foreground">
        <div className="container max-w-lg mx-auto text-center">
          <Smartphone className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-xl font-bold mb-2">
            Ready to simplify your business?
          </h2>
          <p className="text-sm opacity-80 mb-6">
            Join thousands of MSMEs already using BIZSAATHI
          </p>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="bg-background text-primary hover:bg-background/90"
          >
            <Link to="/auth?mode=signup">
              Start Free Today
              <ChevronRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 bg-card border-t border-border">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BarChart3 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">BIZSAATHI</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 mb-6">
            <Link
              to="/privacy"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/help"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Help & Support
            </Link>
          </nav>
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Shield className="h-4 w-4 text-success" />
            <span>DPDP Act 2025 Compliant</span>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">
            © 2025 BIZSAATHI. Made with ❤️ in India
          </p>
        </div>
      </footer>
    </div>
  );
}
