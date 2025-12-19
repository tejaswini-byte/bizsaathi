import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  BarChart3,
  ArrowLeft,
  Smartphone,
  Shield,
  Eye,
  EyeOff,
} from "lucide-react";
import { toast } from "sonner";

type AuthMode = "login" | "signup";

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialMode = (searchParams.get("mode") as AuthMode) || "login";
  
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    
    if (mode === "signup" && !consentGiven) {
      toast.error("Please accept the privacy policy to continue");
      return;
    }
    
    setIsLoading(true);
    // Simulate OTP send
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep(2);
    toast.success("OTP sent to +91 " + phone);
  };

  const handleVerifyOTP = async () => {
    if (!otp || otp.length < 4) {
      toast.error("Please enter a valid OTP");
      return;
    }
    
    setIsLoading(true);
    // Simulate verification
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    
    toast.success(mode === "signup" ? "Account created successfully!" : "Welcome back!");
    
    if (mode === "signup") {
      navigate("/onboarding");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center h-14 px-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col justify-center px-4 py-8">
        <div className="container max-w-sm mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {mode === "login"
                ? "Sign in to continue to BIZSAATHI"
                : "Start your business journey with BIZSAATHI"}
            </p>
          </div>

          {/* Form */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-md">
            {step === 1 ? (
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Mobile Number
                  </Label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-muted-foreground">
                      <Smartphone className="h-4 w-4" />
                      <span className="text-sm">+91</span>
                    </div>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter 10-digit number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="pl-20 h-12 text-base"
                      maxLength={10}
                    />
                  </div>
                </div>

                {mode === "signup" && (
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <Checkbox
                      id="consent"
                      checked={consentGiven}
                      onCheckedChange={(checked) => setConsentGiven(checked === true)}
                      className="mt-0.5"
                    />
                    <label
                      htmlFor="consent"
                      className="text-xs text-muted-foreground leading-relaxed cursor-pointer"
                    >
                      I agree to the{" "}
                      <Link to="/privacy" className="text-primary underline">
                        Privacy Policy
                      </Link>{" "}
                      and consent to data processing under DPDP Act 2025
                    </label>
                  </div>
                )}

                <Button
                  onClick={handleSendOTP}
                  disabled={isLoading || phone.length < 10 || (mode === "signup" && !consentGiven)}
                  className="w-full"
                  size="lg"
                >
                  {isLoading ? "Sending OTP..." : "Send OTP"}
                </Button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="text-center mb-4">
                  <p className="text-sm text-muted-foreground">
                    Enter the 6-digit code sent to
                  </p>
                  <p className="font-semibold text-foreground">+91 {phone}</p>
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-primary underline mt-1"
                  >
                    Change number
                  </button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-sm font-medium">
                    OTP Code
                  </Label>
                  <div className="relative">
                    <Input
                      id="otp"
                      type={showOtp ? "text" : "password"}
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      className="h-12 text-center text-xl tracking-[0.5em] font-mono"
                      maxLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowOtp(!showOtp)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showOtp ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleVerifyOTP}
                  disabled={isLoading || otp.length < 4}
                  className="w-full"
                  size="lg"
                >
                  {isLoading ? "Verifying..." : "Verify & Continue"}
                </Button>

                <button
                  onClick={handleSendOTP}
                  className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Didn't receive code? Resend OTP
                </button>
              </div>
            )}
          </div>

          {/* Toggle mode */}
          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              {mode === "login" ? "New to BIZSAATHI?" : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setStep(1);
                  setOtp("");
                }}
                className="text-primary font-semibold hover:underline"
              >
                {mode === "login" ? "Create Account" : "Sign In"}
              </button>
            </p>
          </div>

          {/* Trust badge */}
          <div className="flex items-center justify-center gap-2 mt-8 text-xs text-muted-foreground">
            <Shield className="h-4 w-4 text-success" />
            <span>Your data is protected under DPDP Act 2025</span>
          </div>
        </div>
      </main>
    </div>
  );
}
