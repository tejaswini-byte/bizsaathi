import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProgressStepper } from "@/components/ProgressStepper";
import { IntegrationCard } from "@/components/IntegrationCard";
import { Switch } from "@/components/ui/switch";
import {
  BarChart3,
  ChevronRight,
  ChevronLeft,
  Building2,
  MapPin,
  Globe,
  FileSpreadsheet,
  MessageSquare,
  CreditCard,
  ShoppingBag,
  Calculator,
  Shield,
  Bell,
  Share2,
} from "lucide-react";
import { toast } from "sonner";

const steps = [
  { title: "Business", description: "Tell us about your business" },
  { title: "Connect", description: "Link your tools" },
  { title: "Privacy", description: "Set your preferences" },
];

const businessTypes = [
  { id: "retail", label: "Retail", icon: ShoppingBag },
  { id: "manufacturing", label: "Manufacturing", icon: Building2 },
  { id: "services", label: "Services", icon: Calculator },
  { id: "agriculture", label: "Agriculture", icon: Building2 },
];

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "mr", label: "Marathi" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "kn", label: "Kannada" },
];

const integrations = [
  { id: "tally", name: "Tally", icon: Calculator, description: "Accounting software" },
  { id: "whatsapp", name: "WhatsApp Business", icon: MessageSquare, description: "Customer messaging" },
  { id: "sheets", name: "Google Sheets", icon: FileSpreadsheet, description: "Spreadsheets" },
  { id: "razorpay", name: "Razorpay", icon: CreditCard, description: "Payment gateway" },
  { id: "shopify", name: "Shopify / Amazon", icon: ShoppingBag, description: "E-commerce" },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  
  // Step 1 state
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [location, setLocation] = useState("");
  const [language, setLanguage] = useState("en");
  
  // Step 2 state
  const [connectedIntegrations, setConnectedIntegrations] = useState<string[]>([]);
  
  // Step 3 state
  const [consents, setConsents] = useState({
    analytics: true,
    notifications: true,
    dataSharing: false,
  });

  const handleConnect = (id: string) => {
    setConnectedIntegrations((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
    toast.success(`${integrations.find((i) => i.id === id)?.name} connected!`);
  };

  const handleNext = () => {
    if (currentStep === 0) {
      if (!businessName.trim()) {
        toast.error("Please enter your business name");
        return;
      }
      if (!businessType) {
        toast.error("Please select your business type");
        return;
      }
    }
    
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Complete onboarding
      toast.success("Welcome to BIZSAATHI! 🎉");
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BarChart3 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">BIZSAATHI</span>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm text-muted-foreground hover:text-primary"
          >
            Skip for now
          </button>
        </div>
      </header>

      {/* Progress */}
      <div className="px-4 py-6 bg-muted/30">
        <div className="container max-w-lg mx-auto">
          <ProgressStepper steps={steps} currentStep={currentStep} />
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 px-4 py-6 pb-32">
        <div className="container max-w-lg mx-auto">
          {currentStep === 0 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">
                  Tell us about your business
                </h2>
                <p className="text-sm text-muted-foreground">
                  This helps us personalize your dashboard
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName" className="text-sm font-medium flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Business Name
                  </Label>
                  <Input
                    id="businessName"
                    placeholder="e.g., Sharma Electronics"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Business Type</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {businessTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setBusinessType(type.id)}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            businessType === type.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <Icon className={`h-5 w-5 mb-2 ${
                            businessType === type.id ? "text-primary" : "text-muted-foreground"
                          }`} />
                          <span className="text-sm font-medium text-foreground">
                            {type.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location" className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Location
                  </Label>
                  <Input
                    id="location"
                    placeholder="e.g., Mumbai, Maharashtra"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Preferred Language
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setLanguage(lang.code)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          language === lang.code
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">
                  Connect your tools
                </h2>
                <p className="text-sm text-muted-foreground">
                  Link your business apps to see all data in one place
                </p>
              </div>

              <div className="space-y-3">
                {integrations.map((integration) => {
                  const Icon = integration.icon;
                  return (
                    <IntegrationCard
                      key={integration.id}
                      name={integration.name}
                      description={integration.description}
                      icon={<Icon className="h-6 w-6 text-foreground" />}
                      connected={connectedIntegrations.includes(integration.id)}
                      onConnect={() => handleConnect(integration.id)}
                      onDisconnect={() => handleConnect(integration.id)}
                    />
                  );
                })}
              </div>

              <p className="text-xs text-muted-foreground text-center">
                You can connect more tools later from Settings
              </p>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">
                  Privacy & Consent
                </h2>
                <p className="text-sm text-muted-foreground">
                  We respect your data. Choose what you want to share.
                </p>
              </div>

              <div className="bg-success/10 border border-success/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">
                      DPDP Act 2025 Compliant
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Your data is processed according to India's Digital Personal
                      Data Protection Act. You can download or delete your data anytime.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border">
                  <div className="flex items-start gap-3">
                    <BarChart3 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium text-foreground text-sm">
                        Analytics
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Help us improve BIZSAATHI with usage data
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={consents.analytics}
                    onCheckedChange={(checked) =>
                      setConsents((prev) => ({ ...prev, analytics: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border">
                  <div className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium text-foreground text-sm">
                        Notifications
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Get alerts about your business
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={consents.notifications}
                    onCheckedChange={(checked) =>
                      setConsents((prev) => ({ ...prev, notifications: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border">
                  <div className="flex items-start gap-3">
                    <Share2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium text-foreground text-sm">
                        Data Sharing
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Share anonymized data for industry insights
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={consents.dataSharing}
                    onCheckedChange={(checked) =>
                      setConsents((prev) => ({ ...prev, dataSharing: checked }))
                    }
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 safe-bottom">
        <div className="container max-w-lg mx-auto flex gap-3">
          {currentStep > 0 && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              <ChevronLeft className="h-5 w-5" />
              Back
            </Button>
          )}
          <Button onClick={handleNext} className="flex-1">
            {currentStep === steps.length - 1 ? "Accept & Continue" : "Continue"}
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
