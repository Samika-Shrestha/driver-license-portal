import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg mb-4">About Portal</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Official government portal for driver's license services. Apply, renew, and track your license applications online.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-gray-300">1-800-GOV-DLICENSE</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-gray-300">support@govdl.gov</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-gray-300">123 Government Plaza, Capital City</span>
              </div>
            </div>
          </div>

          {/* Office Hours */}
          <div>
            <h3 className="text-lg mb-4">Office Hours</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div>
                <p className="font-medium text-white">Monday - Friday</p>
                <p>8:00 AM - 5:00 PM</p>
              </div>
              <div>
                <p className="font-medium text-white">Saturday</p>
                <p>9:00 AM - 1:00 PM</p>
              </div>
              <div>
                <p className="font-medium text-white">Sunday</p>
                <p>Closed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Government Driver's License Portal. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
