import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Card } from "../components/ui/card";
import { CheckCircle2, Upload } from "lucide-react";
import { useNavigate } from "react-router";

type FormData = {
  fullName: string;
  dateOfBirth: string;
  address: string;
  email: string;
  phone: string;
  licenseType: string;
  photo: File | null;
  idProof: File | null;
};

export default function ApplyNewLicense() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    dateOfBirth: "",
    address: "",
    email: "",
    phone: "",
    licenseType: "",
    photo: null,
    idProof: null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [applicationNumber, setApplicationNumber] = useState("");

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (field: "photo" | "idProof", file: File | null) => {
    updateFormData(field, file);
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate a mock application number
    const appNumber = `DL${Date.now().toString().slice(-8)}`;
    setApplicationNumber(appNumber);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[600px] flex items-center justify-center py-12 px-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl mb-4">Application Submitted Successfully!</h2>
          <p className="text-muted-foreground mb-6">
            Your application has been received and is being processed.
          </p>
          <div className="bg-accent p-4 rounded-lg mb-6">
            <p className="text-sm text-muted-foreground mb-1">Your Application Number</p>
            <p className="text-xl font-mono">{applicationNumber}</p>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Please save this number to track your application status.
          </p>
          <div className="flex flex-col gap-3">
            <Button onClick={() => navigate("/track")}>Track Application</Button>
            <Button variant="outline" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl mb-2">Apply for New Driver's License</h1>
          <p className="text-muted-foreground">
            Complete the application form to get your driver's license
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      currentStep >= step
                        ? "bg-primary text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step}
                  </div>
                  <span className="text-xs mt-2 hidden sm:block">
                    {step === 1 && "Personal Info"}
                    {step === 2 && "Documents"}
                    {step === 3 && "Review"}
                  </span>
                </div>
                {step < 3 && (
                  <div
                    className={`w-16 sm:w-24 h-1 mx-2 ${
                      currentStep > step ? "bg-primary" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <Card className="p-6 md:p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => updateFormData("fullName", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Residential Address *</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => updateFormData("address", e.target.value)}
                      placeholder="Enter your full address"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="licenseType">License Type *</Label>
                    <Select
                      value={formData.licenseType}
                      onValueChange={(value) => updateFormData("licenseType", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select license type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="learner">Learner's Permit</SelectItem>
                        <SelectItem value="permanent">Permanent License</SelectItem>
                        <SelectItem value="commercial">Commercial License</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Documents */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl mb-4">Upload Documents</h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="photo">Passport Photo *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
                      <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                      <Input
                        id="photo"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileChange("photo", e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />
                      <label htmlFor="photo" className="cursor-pointer">
                        <p className="text-sm text-muted-foreground mb-1">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground">
                          JPG, PNG (MAX. 5MB)
                        </p>
                      </label>
                      {formData.photo && (
                        <p className="text-sm text-green-600 mt-2">
                          ✓ {formData.photo.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="idProof">ID Proof (Passport/Birth Certificate) *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
                      <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                      <Input
                        id="idProof"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) =>
                          handleFileChange("idProof", e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />
                      <label htmlFor="idProof" className="cursor-pointer">
                        <p className="text-sm text-muted-foreground mb-1">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PDF, JPG, PNG (MAX. 5MB)
                        </p>
                      </label>
                      {formData.idProof && (
                        <p className="text-sm text-green-600 mt-2">
                          ✓ {formData.idProof.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bg-accent p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Document Requirements:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                      <li>Photo must be recent (within 6 months)</li>
                      <li>Photo must have plain white background</li>
                      <li>ID proof must be a valid government-issued document</li>
                      <li>All documents must be clear and readable</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-xl mb-4">Review Your Application</h3>
                <div className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-3">Personal Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Full Name</p>
                        <p>{formData.fullName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Date of Birth</p>
                        <p>{formData.dateOfBirth}</p>
                      </div>
                      <div className="md:col-span-2">
                        <p className="text-muted-foreground">Address</p>
                        <p>{formData.address}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Email</p>
                        <p>{formData.email}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Phone</p>
                        <p>{formData.phone}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">License Type</p>
                        <p className="capitalize">{formData.licenseType}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-3">Documents</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span>Passport Photo: {formData.photo?.name || "Not uploaded"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span>ID Proof: {formData.idProof?.name || "Not uploaded"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-accent border-l-4 border-primary p-4 rounded-lg">
                    <p className="text-sm">
                      By submitting this application, you confirm that all information provided is accurate and true to the best of your knowledge.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {currentStep > 1 ? (
                <Button type="button" variant="outline" onClick={handleBack}>
                  Back
                </Button>
              ) : (
                <div />
              )}
              {currentStep < 3 ? (
                <Button type="button" onClick={handleNext}>
                  Next
                </Button>
              ) : (
                <Button type="submit">Submit Application</Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
