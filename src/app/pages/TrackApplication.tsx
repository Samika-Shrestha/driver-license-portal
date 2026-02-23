import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { Search, CheckCircle2, Clock, XCircle, AlertCircle, Download } from "lucide-react";

type ApplicationStatus = "pending" | "approved" | "rejected" | null;

type StatusInfo = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  bgColor: string;
};

export default function TrackApplication() {
  const [applicationNumber, setApplicationNumber] = useState("");
  const [status, setStatus] = useState<ApplicationStatus>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    
    // Mock status logic based on application number
    const lastDigit = parseInt(applicationNumber.slice(-1)) || 0;
    if (lastDigit < 3) {
      setStatus("rejected");
    } else if (lastDigit < 7) {
      setStatus("pending");
    } else {
      setStatus("approved");
    }
  };

  const downloadReceipt = () => {
    // Create receipt content
    const receiptContent = `
      ╔══════════════════════════════════════════════════════╗
      ║                                                      ║
      ║        GOVERNMENT DRIVER'S LICENSE PORTAL            ║
      ║              APPLICATION RECEIPT                     ║
      ║                                                      ║
      ╚══════════════════════════════════════════════════════╝

      Receipt Date: ${new Date().toLocaleDateString()}
      
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      APPLICATION DETAILS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      Application Number:    ${applicationNumber}
      Status:                ${status?.toUpperCase()}
      Submitted On:          Feb 15, 2026
      Last Updated:          Feb 21, 2026
      
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      STATUS INFORMATION
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      Your driver's license application has been approved.
      Your license will be mailed to your registered address
      within 7-10 business days.
      
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      NEXT STEPS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      1. Keep this receipt for your records
      2. Your license will arrive at your registered address
      3. Activate your license upon receipt
      4. For inquiries: 1-800-GOV-DLICENSE
      
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      CONTACT INFORMATION
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      Phone:  1-800-GOV-DLICENSE (1-800-468-3542)
      Email:  support@govdl.gov
      Web:    www.govdl.gov
      
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      
      This is an official government receipt.
      Please retain for your records.
      
      © ${new Date().getFullYear()} Government Driver's License Portal
      
      ╚══════════════════════════════════════════════════════╝
    `;

    // Create a blob and download
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DL_Receipt_${applicationNumber}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const statusConfig: Record<Exclude<ApplicationStatus, null>, StatusInfo> = {
    pending: {
      icon: <Clock className="h-12 w-12 text-yellow-600" />,
      title: "Application Pending",
      description: "Your application is being reviewed. This typically takes 5-10 business days.",
      color: "text-yellow-700",
      bgColor: "bg-yellow-50",
    },
    approved: {
      icon: <CheckCircle2 className="h-12 w-12 text-green-600" />,
      title: "Application Approved",
      description: "Congratulations! Your application has been approved. Your license will be mailed within 7-10 business days.",
      color: "text-green-700",
      bgColor: "bg-green-50",
    },
    rejected: {
      icon: <XCircle className="h-12 w-12 text-red-600" />,
      title: "Application Rejected",
      description: "Your application has been rejected. Please contact our support team for more information.",
      color: "text-red-700",
      bgColor: "bg-red-50",
    },
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl mb-2">Track Your Application</h1>
          <p className="text-muted-foreground">
            Enter your application number to check the status
          </p>
        </div>

        {/* Search Form */}
        <Card className="p-6 md:p-8 mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="applicationNumber">Application Number</Label>
              <div className="flex gap-3">
                <Input
                  id="applicationNumber"
                  value={applicationNumber}
                  onChange={(e) => setApplicationNumber(e.target.value)}
                  placeholder="Enter your application number (e.g., DL12345678)"
                  required
                  className="flex-1"
                />
                <Button type="submit" className="px-6">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Your application number was provided when you submitted your application
              </p>
            </div>
          </form>
        </Card>

        {/* Status Display */}
        {searched && status && (
          <Card className="p-6 md:p-8">
            <div className={`${statusConfig[status].bgColor} p-6 rounded-lg`}>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4">{statusConfig[status].icon}</div>
                <h2 className={`text-2xl mb-3 ${statusConfig[status].color}`}>
                  {statusConfig[status].title}
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md">
                  {statusConfig[status].description}
                </p>

                {/* Application Details */}
                <div className="w-full max-w-md bg-white p-4 rounded-lg shadow-sm">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-left">
                      <p className="text-muted-foreground">Application Number</p>
                      <p className="font-mono font-medium">{applicationNumber}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-muted-foreground">Status</p>
                      <p className="font-medium capitalize">{status}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-muted-foreground">Submitted On</p>
                      <p className="font-medium">Feb 15, 2026</p>
                    </div>
                    <div className="text-left">
                      <p className="text-muted-foreground">Last Updated</p>
                      <p className="font-medium">Feb 21, 2026</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  {status === "rejected" && (
                    <Button>Contact Support</Button>
                  )}
                  {status === "pending" && (
                    <Button variant="outline">Check Again Later</Button>
                  )}
                  {status === "approved" && (
                    <Button onClick={downloadReceipt}>Download Receipt</Button>
                  )}
                </div>
              </div>
            </div>

            {/* Timeline/Progress */}
            {status === "pending" && (
              <div className="mt-8">
                <h3 className="text-lg mb-4">Application Progress</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-white" />
                      </div>
                      <div className="w-0.5 h-12 bg-green-500" />
                    </div>
                    <div className="flex-1 pb-8">
                      <h4 className="font-medium">Application Submitted</h4>
                      <p className="text-sm text-muted-foreground">Feb 15, 2026</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-white" />
                      </div>
                      <div className="w-0.5 h-12 bg-green-500" />
                    </div>
                    <div className="flex-1 pb-8">
                      <h4 className="font-medium">Documents Verified</h4>
                      <p className="text-sm text-muted-foreground">Feb 18, 2026</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center animate-pulse">
                        <Clock className="h-5 w-5 text-white" />
                      </div>
                      <div className="w-0.5 h-12 bg-gray-200" />
                    </div>
                    <div className="flex-1 pb-8">
                      <h4 className="font-medium">Under Review</h4>
                      <p className="text-sm text-muted-foreground">In Progress</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-gray-400" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-muted-foreground">License Issued</h4>
                      <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* No Results */}
        {searched && !status && (
          <Card className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl mb-2">No Application Found</h3>
            <p className="text-muted-foreground mb-4">
              We couldn't find an application with that number. Please check and try again.
            </p>
            <Button variant="outline" onClick={() => setSearched(false)}>
              Try Again
            </Button>
          </Card>
        )}

        {/* Help Section */}
        <Card className="mt-8 p-6 bg-accent">
          <h3 className="text-lg mb-3">Need Help?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If you're having trouble tracking your application or have questions about the process, please contact our support team.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline">Call: 1-800-GOV-DLICENSE</Button>
            <Button variant="outline">Email Support</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}