import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { CheckCircle2, Upload } from "lucide-react";
import { useNavigate } from "react-router";

type RenewalFormData = {
  licenseNumber: string;
  fullName: string;
  dateOfBirth: string;
  currentLicense: File | null;
  updateAddress: boolean;
  newAddress: string;
  updatePhone: boolean;
  newPhone: string;
};

export default function RenewLicense() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RenewalFormData>({
    licenseNumber: "",
    fullName: "",
    dateOfBirth: "",
    currentLicense: null,
    updateAddress: false,
    newAddress: "",
    updatePhone: false,
    newPhone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [renewalNumber, setRenewalNumber] = useState("");

  const updateFormData = (field: keyof RenewalFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (file: File | null) => {
    updateFormData("currentLicense", file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate a mock renewal number
    const renewalNum = `RN${Date.now().toString().slice(-8)}`;
    setRenewalNumber(renewalNum);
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
          <h2 className="text-2xl mb-4">Renewal Submitted Successfully!</h2>
          <p className="text-muted-foreground mb-6">
            Your license renewal request has been received and is being processed.
          </p>
          <div className="bg-accent p-4 rounded-lg mb-6">
            <p className="text-sm text-muted-foreground mb-1">Your Renewal Number</p>
            <p className="text-xl font-mono">{renewalNumber}</p>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Your new license will be mailed to your address within 10-15 business days.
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
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl mb-2">Renew Driver's License</h1>
          <p className="text-muted-foreground">
            Renew your existing driver's license online
          </p>
        </div>

        {/* Form */}
        <Card className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* License Information */}
            <div>
              <h3 className="text-xl mb-4">License Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="licenseNumber">License Number *</Label>
                  <Input
                    id="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={(e) => updateFormData("licenseNumber", e.target.value)}
                    placeholder="Enter your license number"
                    required
                  />
                </div>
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
              </div>
            </div>

            {/* Upload Current License */}
            <div>
              <h3 className="text-xl mb-4">Upload Current License</h3>
              <div className="space-y-2">
                <Label htmlFor="currentLicense">Current License Copy *</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
                  <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                  <Input
                    id="currentLicense"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <label htmlFor="currentLicense" className="cursor-pointer">
                    <p className="text-sm text-muted-foreground mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PDF, JPG, PNG (MAX. 5MB)
                    </p>
                  </label>
                  {formData.currentLicense && (
                    <p className="text-sm text-green-600 mt-2">
                      ✓ {formData.currentLicense.name}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Update Information */}
            <div>
              <h3 className="text-xl mb-4">Update Information (Optional)</h3>
              <div className="space-y-6">
                {/* Address Update */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="updateAddress"
                      checked={formData.updateAddress}
                      onCheckedChange={(checked) =>
                        updateFormData("updateAddress", checked)
                      }
                    />
                    <Label htmlFor="updateAddress" className="cursor-pointer">
                      Update my address
                    </Label>
                  </div>
                  {formData.updateAddress && (
                    <div className="space-y-2 pl-6">
                      <Label htmlFor="newAddress">New Address</Label>
                      <Input
                        id="newAddress"
                        value={formData.newAddress}
                        onChange={(e) => updateFormData("newAddress", e.target.value)}
                        placeholder="Enter your new address"
                      />
                    </div>
                  )}
                </div>

                {/* Phone Update */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="updatePhone"
                      checked={formData.updatePhone}
                      onCheckedChange={(checked) =>
                        updateFormData("updatePhone", checked)
                      }
                    />
                    <Label htmlFor="updatePhone" className="cursor-pointer">
                      Update my phone number
                    </Label>
                  </div>
                  {formData.updatePhone && (
                    <div className="space-y-2 pl-6">
                      <Label htmlFor="newPhone">New Phone Number</Label>
                      <Input
                        id="newPhone"
                        type="tel"
                        value={formData.newPhone}
                        onChange={(e) => updateFormData("newPhone", e.target.value)}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Important Information */}
            <div className="bg-accent p-4 rounded-lg border-l-4 border-primary">
              <h4 className="font-medium mb-2">Important Information:</h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Renewal is available up to 6 months before expiration</li>
                <li>Processing time is typically 10-15 business days</li>
                <li>Your new license will be mailed to your registered address</li>
                <li>Continue using your current license until the new one arrives</li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button type="submit" className="w-full">
                Submit Renewal Request
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
