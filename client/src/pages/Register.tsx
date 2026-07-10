import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft, CheckCircle, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

type RegistrationStep = "personal" | "address" | "terms" | "review" | "submit" | "pending";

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

interface ValidationErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  company?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  province?: string;
  postalCode?: string;
}

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
};

const validatePostalCode = (postalCode: string): boolean => {
  return postalCode.length >= 4 && postalCode.length <= 10;
};

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (fieldName: string) => void;
  error?: string;
  isTouched: boolean;
  autoComplete?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  isTouched,
  autoComplete,
}) => {
  const isValid = isTouched && !error && value.length > 0;
  const isInvalid = isTouched && error;

  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={() => onBlur(name)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`pr-10 ${
            isInvalid ? "border-red-500 focus:ring-red-500" : ""
          } ${isValid ? "border-green-500 focus:ring-green-500" : ""}`}
        />
        {isValid && (
          <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-green-500" />
        )}
        {isInvalid && (
          <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-red-500" />
        )}
      </div>
      {isInvalid && (
        <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
          <AlertCircle className="h-4 w-4" />
          {error}
        </p>
      )}
      {isValid && (
        <p className="mt-1 text-sm text-green-600 flex items-center gap-1">
          <CheckCircle2 className="h-4 w-4" />
          Looks good!
        </p>
      )}
    </div>
  );
};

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
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const registerMutation = trpc.user.register.useMutation();

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "firstName":
        if (!value) return "First name is required";
        if (value.length < 2) return "First name must be at least 2 characters";
        return undefined;
      case "lastName":
        if (!value) return "Last name is required";
        if (value.length < 2) return "Last name must be at least 2 characters";
        return undefined;
      case "email":
        if (!value) return "Email is required";
        if (!validateEmail(value)) return "Please enter a valid email address";
        return undefined;
      case "phone":
        if (!value) return "Phone number is required";
        if (!validatePhone(value)) return "Please enter a valid phone number";
        return undefined;
      case "addressLine1":
        if (!value) return "Street address is required";
        if (value.length < 5) return "Please enter a complete address";
        return undefined;
      case "city":
        if (!value) return "City is required";
        if (value.length < 2) return "Please enter a valid city name";
        return undefined;
      case "province":
        if (!value) return "Province is required";
        if (value.length < 2) return "Please enter a valid province";
        return undefined;
      case "postalCode":
        if (!value) return "Postal code is required";
        if (!validatePostalCode(value)) return "Postal code must be 4-10 characters";
        return undefined;
      default:
        return undefined;
    }
  };

  // Calculate field completion for progress bar
  const getFieldCompletionPercentage = () => {
    const requiredFields: Record<string, string[]> = {
      personal: ["firstName", "lastName", "email", "phone"],
      address: ["addressLine1", "city", "province", "postalCode"],
      terms: ["ageConfirmed", "termsAccepted"],
    };

    const currentStepFields = requiredFields[step] || [];
    if (currentStepFields.length === 0) return 0;

    const completedFields = currentStepFields.filter((field) => {
      const value = formData[field as keyof RegistrationData];
      if (typeof value === "boolean") return value;
      const error = validateField(field, value as string);
      return !error && (value as string).length > 0;
    });

    return Math.round((completedFields.length / currentStepFields.length) * 100);
  };

  const progressPercentage = getFieldCompletionPercentage();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Real-time validation
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleFieldBlur = (fieldName: string) => {
    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));
    const error = validateField(
      fieldName,
      formData[fieldName as keyof RegistrationData] as string
    );
    setErrors((prev) => ({
      ...prev,
      [fieldName]: error,
    }));
  };

  const validatePersonal = () => {
    const personalErrors: ValidationErrors = {};
    personalErrors.firstName = validateField("firstName", formData.firstName);
    personalErrors.lastName = validateField("lastName", formData.lastName);
    personalErrors.email = validateField("email", formData.email);
    personalErrors.phone = validateField("phone", formData.phone);

    setErrors(personalErrors);
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
    });

    return !Object.values(personalErrors).some((error) => error);
  };

  const validateAddress = () => {
    const addressErrors: ValidationErrors = {};
    addressErrors.addressLine1 = validateField(
      "addressLine1",
      formData.addressLine1
    );
    addressErrors.city = validateField("city", formData.city);
    addressErrors.province = validateField("province", formData.province);
    addressErrors.postalCode = validateField("postalCode", formData.postalCode);

    setErrors(addressErrors);
    setTouched({
      addressLine1: true,
      city: true,
      province: true,
      postalCode: true,
    });

    return !Object.values(addressErrors).some((error) => error);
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
      setStep("review");
    } else if (step === "review") {
      setStep("submit");
    }
  };

  const handleBack = () => {
    if (step === "address") setStep("personal");
    else if (step === "terms") setStep("address");
    else if (step === "review") setStep("terms");
    else if (step === "submit") setStep("review");
  };

  const handleSubmit = async () => {
    try {
      await registerMutation.mutateAsync({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        addressLine1: formData.addressLine1,
        addressLine2: formData.addressLine2,
        city: formData.city,
        province: formData.province,
        postalCode: formData.postalCode,
        ageConfirmed: formData.ageConfirmed,
        termsAccepted: formData.termsAccepted,
      });
      setStep("pending");
      setTimeout(() => navigate("/"), 3000);
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    }
  };

  const stepNumber = {
    personal: 1,
    address: 2,
    terms: 3,
    review: 4,
    submit: 5,
    pending: 6,
  }[step] || 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4">
          <img
            src="/manus-storage/logo-1_2e613ecc.png"
            alt="Gorilla Gear Nutrition"
            className="h-10 w-auto"
          />
          <Button variant="ghost" asChild>
            <a href="/">Back to Home</a>
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        <div className="mx-auto max-w-2xl">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={num} className="flex items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                      num <= stepNumber
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border"
                    }`}
                  >
                    {num}
                  </div>
                  {num < 5 && (
                    <div
                      className={`h-1 w-12 mx-2 ${
                        num < stepNumber ? "bg-accent" : "bg-border"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Field Completion Progress Bar */}
          {step !== "pending" && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Step Progress
                </p>
                <p className="text-sm font-semibold text-accent">
                  {progressPercentage}%
                </p>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent to-accent/80 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          )}

          {/* Form Card */}
          <Card className="p-8">
            {step === "pending" ? (
              <div className="text-center py-12">
                <CheckCircle className="mx-auto h-16 w-16 text-accent mb-4" />
                <h2 className="text-2xl font-bold mb-2">
                  Registration Submitted!
                </h2>
                <p className="text-muted-foreground mb-4">
                  Your application is pending admin approval. You'll be notified
                  once approved.
                </p>
                <p className="text-sm text-muted-foreground">
                  Redirecting to home...
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-6">
                  {step === "personal" && "Personal Details"}
                  {step === "address" && "Address Information"}
                  {step === "terms" && "Terms & Conditions"}
                  {step === "review" && "Review Your Information"}
                  {step === "submit" && "Submission Complete"}
                </h2>

                {/* Personal Details Step */}
                {step === "personal" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        label="First Name *"
                        name="firstName"
                        type="text"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        onBlur={handleFieldBlur}
                        error={errors.firstName}
                        isTouched={touched.firstName || false}
                        autoComplete="given-name"
                      />
                      <FormField
                        label="Last Name *"
                        name="lastName"
                        type="text"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        onBlur={handleFieldBlur}
                        error={errors.lastName}
                        isTouched={touched.lastName || false}
                        autoComplete="family-name"
                      />
                    </div>
                    <FormField
                      label="Email *"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      onBlur={handleFieldBlur}
                      error={errors.email}
                      isTouched={touched.email || false}
                      autoComplete="email"
                    />
                    <FormField
                      label="Phone *"
                      name="phone"
                      type="tel"
                      placeholder="+27 123 456 7890"
                      value={formData.phone}
                      onChange={handleInputChange}
                      onBlur={handleFieldBlur}
                      error={errors.phone}
                      isTouched={touched.phone || false}
                      autoComplete="tel"
                    />
                    <div>
                      <Label htmlFor="company">Company Name</Label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Your Company"
                      />
                    </div>
                  </div>
                )}

                {/* Address Step */}
                {step === "address" && (
                  <div className="space-y-4">
                    <FormField
                      label="Street Address *"
                      name="addressLine1"
                      type="text"
                      placeholder="123 Main Street"
                      value={formData.addressLine1}
                      onChange={handleInputChange}
                      onBlur={handleFieldBlur}
                      error={errors.addressLine1}
                      isTouched={touched.addressLine1 || false}
                      autoComplete="street-address"
                    />
                    <div>
                      <Label htmlFor="addressLine2">
                        Apartment / Suite (Optional)
                      </Label>
                      <Input
                        id="addressLine2"
                        name="addressLine2"
                        type="text"
                        value={formData.addressLine2}
                        onChange={handleInputChange}
                        placeholder="Apt 4B"
                        autoComplete="address-line2"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        label="City *"
                        name="city"
                        type="text"
                        placeholder="Johannesburg"
                        value={formData.city}
                        onChange={handleInputChange}
                        onBlur={handleFieldBlur}
                        error={errors.city}
                        isTouched={touched.city || false}
                        autoComplete="address-level2"
                      />
                      <FormField
                        label="Province *"
                        name="province"
                        type="text"
                        placeholder="Gauteng"
                        value={formData.province}
                        onChange={handleInputChange}
                        onBlur={handleFieldBlur}
                        error={errors.province}
                        isTouched={touched.province || false}
                        autoComplete="address-level1"
                      />
                    </div>
                    <FormField
                      label="Postal Code *"
                      name="postalCode"
                      type="text"
                      placeholder="2000"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      onBlur={handleFieldBlur}
                      error={errors.postalCode}
                      isTouched={touched.postalCode || false}
                      autoComplete="postal-code"
                    />
                  </div>
                )}

                {/* Terms Step */}
                {step === "terms" && (
                  <div className="space-y-4">
                    <div className="bg-card border border-border p-4 rounded-lg max-h-64 overflow-y-auto">
                      <h3 className="font-semibold mb-2">
                        Terms & Conditions
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        By registering, you agree to our wholesale terms and
                        conditions. You must be at least 18 years old to use
                        this platform.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Your account will be reviewed by our team before
                        approval. We reserve the right to reject applications
                        that do not meet our criteria.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3 p-2 -m-2 rounded hover:bg-muted/50 transition-colors">
                      <Checkbox
                        id="ageConfirmed"
                        checked={formData.ageConfirmed}
                        onCheckedChange={(checked) =>
                          setFormData((prev) => ({
                            ...prev,
                            ageConfirmed: checked as boolean,
                          }))
                        }
                        className="mt-1"
                      />
                      <Label
                        htmlFor="ageConfirmed"
                        className="cursor-pointer text-sm leading-relaxed"
                      >
                        I confirm I am at least 18 years old
                      </Label>
                    </div>
                    <div className="flex items-start space-x-3 p-2 -m-2 rounded hover:bg-muted/50 transition-colors">
                      <Checkbox
                        id="termsAccepted"
                        checked={formData.termsAccepted}
                        onCheckedChange={(checked) =>
                          setFormData((prev) => ({
                            ...prev,
                            termsAccepted: checked as boolean,
                          }))
                        }
                        className="mt-1"
                      />
                      <Label
                        htmlFor="termsAccepted"
                        className="cursor-pointer text-sm leading-relaxed"
                      >
                        I accept the terms and conditions
                      </Label>
                    </div>
                  </div>
                )}

                {/* Review Step */}
                {step === "review" && (
                  <div className="space-y-6">
                    {/* Personal Information Section */}
                    <div>
                      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        Personal Information
                      </h3>
                      <div className="bg-muted p-4 rounded-lg space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground font-medium">First Name</p>
                            <p className="text-sm font-medium">{formData.firstName}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground font-medium">Last Name</p>
                            <p className="text-sm font-medium">{formData.lastName}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Email</p>
                          <p className="text-sm font-medium">{formData.email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Phone</p>
                          <p className="text-sm font-medium">{formData.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Company</p>
                          <p className="text-sm font-medium">{formData.company || "Not provided"}</p>
                        </div>
                      </div>
                    </div>

                    {/* Address Information Section */}
                    <div>
                      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        Address Information
                      </h3>
                      <div className="bg-muted p-4 rounded-lg space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Street Address</p>
                          <p className="text-sm font-medium">{formData.addressLine1}</p>
                        </div>
                        {formData.addressLine2 && (
                          <div>
                            <p className="text-xs text-muted-foreground font-medium">Apartment / Suite</p>
                            <p className="text-sm font-medium">{formData.addressLine2}</p>
                          </div>
                        )}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground font-medium">City</p>
                            <p className="text-sm font-medium">{formData.city}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground font-medium">Province</p>
                            <p className="text-sm font-medium">{formData.province}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Postal Code</p>
                          <p className="text-sm font-medium">{formData.postalCode}</p>
                        </div>
                      </div>
                    </div>

                    {/* Terms Confirmation Section */}
                    <div>
                      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        Confirmations
                      </h3>
                      <div className="bg-muted p-4 rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Age Confirmed (18+)</span>
                          <span className="text-sm font-medium text-green-600">✓ Yes</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Terms Accepted</span>
                          <span className="text-sm font-medium text-green-600">✓ Yes</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-900">
                        Please review all information above. Once submitted, your application will be sent to our team for approval.
                      </p>
                    </div>
                  </div>
                )}

                {/* Submit Confirmation Step */}
                {step === "submit" && (
                  <div className="space-y-6 text-center">
                    {/* Success Animation */}
                    <div className="flex justify-center py-8">
                      <div className="relative w-24 h-24">
                        {/* Outer circle pulse */}
                        <div className="absolute inset-0 rounded-full bg-green-200 animate-pulse" />
                        {/* Middle circle */}
                        <div className="absolute inset-2 rounded-full bg-green-100" />
                        {/* Checkmark icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <CheckCircle className="w-16 h-16 text-green-600" style={{
                            animation: 'bounce 0.6s ease-in-out 0.1s'
                          }} />
                        </div>
                      </div>
                    </div>

                    {/* Success Message */}
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-green-700">Registration Submitted!</h3>
                      <p className="text-muted-foreground">
                        Your application has been successfully submitted.
                      </p>
                    </div>

                    {/* Confirmation Details */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-3 text-left">
                      <h4 className="font-semibold text-blue-900 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        What Happens Next
                      </h4>
                      <ul className="space-y-2 text-sm text-blue-900">
                        <li className="flex gap-3">
                          <span className="font-bold text-blue-600">1.</span>
                          <span>Confirmation email sent to <strong>{formData.email}</strong></span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-blue-600">2.</span>
                          <span>Our team will review your application within 2-3 business days</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-blue-600">3.</span>
                          <span>You'll receive an approval or follow-up email</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-blue-600">4.</span>
                          <span>Once approved, you can start browsing and ordering products</span>
                        </li>
                      </ul>
                    </div>

                    {/* Application Summary */}
                    <div className="bg-muted p-4 rounded-lg space-y-2 text-left">
                      <h4 className="font-semibold mb-3">Application Summary</h4>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground">Name</p>
                          <p className="font-medium">{formData.firstName} {formData.lastName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="font-medium">{formData.email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Phone</p>
                          <p className="font-medium">{formData.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Company</p>
                          <p className="font-medium">{formData.company || "N/A"}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Button
                        variant="outline"
                        onClick={() => {
                          navigate("/");
                        }}
                        className="w-full sm:flex-1"
                      >
                        Back to Home
                      </Button>
                      <Button
                        onClick={() => {
                          navigate("/catalogue");
                        }}
                        className="w-full sm:flex-1"
                      >
                        Browse Products
                      </Button>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={step === "personal"}
                    className="w-full sm:w-auto"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  {step !== "submit" ? (
                    <Button
                      onClick={step === "review" ? handleSubmit : handleNext}
                      disabled={step === "review" && registerMutation.isPending}
                      className="w-full sm:w-auto sm:ml-auto"
                    >
                      {step === "review" ? (
                        registerMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Application
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )
                      ) : (
                        <>
                          Next
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  ) : null}
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
