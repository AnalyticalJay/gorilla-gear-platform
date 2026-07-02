import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";

type RegistrationStep = "personal" | "address" | "terms" | "submit" | "pending";

interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  province: string;
  postalCode: string;
  ageConfirmed: boolean;
  termsAccepted: boolean;
}

export default function Register() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<RegistrationStep>("personal");
  const [formData, setFormData] = useState<RegistrationData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    province: "",
    postalCode: "",
    ageConfirmed: false,
    termsAccepted: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validatePersonal = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      toast.error("Please fill in all required fields");
      return false;
    }
    return true;
  };

  const validateAddress = () => {
    if (!formData.addressLine1 || !formData.city || !formData.province || !formData.postalCode) {
      toast.error("Please fill in all address fields");
      return false;
    }
    return true;
  };

  const validateTerms = () => {
    if (!formData.ageConfirmed || !formData.termsAccepted) {
      toast.error("Please confirm age and accept terms");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === "personal" && validatePersonal()) {
      setStep("address");
    } else if (step === "address" && validateAddress()) {
      setStep("terms");
    } else if (step === "terms" && validateTerms()) {
      setStep("submit");
    }
  };

  const handleBack = () => {
    if (step === "address") setStep("personal");
    else if (step === "terms") setStep("address");
    else if (step === "submit") setStep("terms");
  };

  const handleSubmit = async () => {
    try {
      // TODO: Call registration API endpoint
      // For now, just show pending state
      setStep("pending");
      toast.success("Registration submitted! Awaiting admin approval.");
      setTimeout(() => navigate("/"), 3000);
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    }
  };

  const stepNumber = {
    personal: 1,
    address: 2,
    terms: 3,
    submit: 4,
    pending: 5,
  }[step];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Gorilla Gear</div>
          <Button variant="ghost" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>
      </nav>

      <main className="container py-12">
        <div className="mx-auto max-w-2xl">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {["Personal", "Address", "Terms", "Confirm"].map((label, idx) => (
                <div key={label} className="flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${
                      idx + 1 <= stepNumber
                        ? "bg-accent text-accent-foreground"
                        : "bg-card border border-border text-muted-foreground"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className="mt-2 text-sm text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <Card className="border-border bg-card p-8">
            {step === "personal" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Personal Details</h2>
                  <p className="mt-2 text-muted-foreground">Let's start with your basic information.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="mt-2"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+27 123 456 7890"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Company Name</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Your Company"
                      className="mt-2"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === "address" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Delivery Address</h2>
                  <p className="mt-2 text-muted-foreground">Where should we deliver your orders?</p>
                </div>

                <div>
                  <Label htmlFor="addressLine1">Address Line 1 *</Label>
                  <Input
                    id="addressLine1"
                    name="addressLine1"
                    value={formData.addressLine1}
                    onChange={handleInputChange}
                    placeholder="123 Main Street"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="addressLine2">Address Line 2</Label>
                  <Input
                    id="addressLine2"
                    name="addressLine2"
                    value={formData.addressLine2}
                    onChange={handleInputChange}
                    placeholder="Suite 100"
                    className="mt-2"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Cape Town"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="province">Province *</Label>
                    <Input
                      id="province"
                      name="province"
                      value={formData.province}
                      onChange={handleInputChange}
                      placeholder="Western Cape"
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="postalCode">Postal Code *</Label>
                  <Input
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="8000"
                    className="mt-2"
                  />
                </div>
              </div>
            )}

            {step === "terms" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Terms & Conditions</h2>
                  <p className="mt-2 text-muted-foreground">Please review and accept our terms.</p>
                </div>

                <div className="space-y-4 rounded-lg border border-border bg-background p-4">
                  <div className="max-h-48 overflow-y-auto text-sm text-muted-foreground">
                    <p className="mb-4">
                      By registering for Gorilla Gear Nutrition's Private Wholesale Performance Platform, you agree to:
                    </p>
                    <ul className="list-inside list-disc space-y-2">
                      <li>You are 18 years or older</li>
                      <li>You will use this platform only for legitimate wholesale purposes</li>
                      <li>You agree to our privacy policy and data protection terms</li>
                      <li>You understand that all pricing is confidential and member-only</li>
                      <li>You agree to our order and payment terms</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="ageConfirmed"
                      name="ageConfirmed"
                      checked={formData.ageConfirmed}
                      onCheckedChange={(checked) =>
                        setFormData(prev => ({ ...prev, ageConfirmed: checked as boolean }))
                      }
                    />
                    <Label htmlFor="ageConfirmed" className="cursor-pointer">
                      I confirm that I am 18 years or older
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="termsAccepted"
                      name="termsAccepted"
                      checked={formData.termsAccepted}
                      onCheckedChange={(checked) =>
                        setFormData(prev => ({ ...prev, termsAccepted: checked as boolean }))
                      }
                    />
                    <Label htmlFor="termsAccepted" className="cursor-pointer">
                      I accept the terms and conditions
                    </Label>
                  </div>
                </div>
              </div>
            )}

            {step === "submit" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Review Your Information</h2>
                  <p className="mt-2 text-muted-foreground">Please review before submitting.</p>
                </div>

                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border border-border bg-background p-4">
                      <p className="text-sm text-muted-foreground">First Name</p>
                      <p className="font-semibold">{formData.firstName}</p>
                    </div>
                    <div className="rounded-lg border border-border bg-background p-4">
                      <p className="text-sm text-muted-foreground">Last Name</p>
                      <p className="font-semibold">{formData.lastName}</p>
                    </div>
                    <div className="rounded-lg border border-border bg-background p-4">
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-semibold">{formData.email}</p>
                    </div>
                    <div className="rounded-lg border border-border bg-background p-4">
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-semibold">{formData.phone}</p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-border bg-background p-4">
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-semibold">
                      {formData.addressLine1}, {formData.city}, {formData.province} {formData.postalCode}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {step === "pending" && (
              <div className="space-y-6 text-center">
                <div className="flex justify-center">
                  <CheckCircle className="h-16 w-16 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Registration Submitted!</h2>
                  <p className="mt-2 text-muted-foreground">
                    Your account is pending admin approval. We'll notify you via email once approved.
                  </p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {step !== "pending" && (
              <div className="mt-8 flex gap-4">
                {step !== "personal" && (
                  <Button variant="outline" onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                )}
                {step !== "submit" && (
                  <Button
                    className="ml-auto bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={handleNext}
                  >
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
                {step === "submit" && (
                  <Button
                    className="ml-auto bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={handleSubmit}
                  >
                    Submit Registration
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}
