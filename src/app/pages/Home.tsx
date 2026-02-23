import { Link } from "react-router";
import { FileText, RefreshCw, Search, Mail, ShieldCheck, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export default function Home() {
  const services = [
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Apply for New License",
      description: "First time applicant? Start your driver's license application online.",
      link: "/apply",
    },
    {
      icon: <RefreshCw className="h-8 w-8 text-primary" />,
      title: "Renew License",
      description: "Renew your existing driver's license quickly and easily.",
      link: "/renew",
    },
    {
      icon: <Search className="h-8 w-8 text-primary" />,
      title: "Track Application",
      description: "Check the status of your submitted application.",
      link: "/track",
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: "Contact Us",
      description: "Need help? Get in touch with our support team.",
      link: "/contact",
    },
  ];

  const features = [
    {
      icon: <Clock className="h-6 w-6 text-secondary" />,
      title: "24/7 Online Access",
      description: "Apply and renew anytime, anywhere",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-secondary" />,
      title: "Secure & Verified",
      description: "Your data is protected with government-grade security",
    },
    {
      icon: <Search className="h-6 w-6 text-secondary" />,
      title: "Real-time Tracking",
      description: "Monitor your application status at every step",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6">
              <ShieldCheck className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl mb-6">
              Welcome to the Government Driver's License Portal
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Your trusted platform for driver's license services. Apply online, track your application, and renew with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/apply">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-lg px-8">
                  Get Started
                </Button>
              </Link>
              <Link to="/track">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-lg px-8">
                  Track Application
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need for your driver's license in one place
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link key={index} to={service.link}>
                <Card className="p-6 h-full hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary">
                  <div className="flex flex-col items-center text-center h-full">
                    <div className="mb-4">{service.icon}</div>
                    <h3 className="mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground flex-1">{service.description}</p>
                    <div className="mt-4 text-primary text-sm">Learn More →</div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Why Choose Our Portal?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We make getting your driver's license simple, secure, and convenient
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of citizens who have successfully obtained their driver's license through our portal
          </p>
          <Link to="/apply">
            <Button size="lg" className="px-8">
              Apply Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}