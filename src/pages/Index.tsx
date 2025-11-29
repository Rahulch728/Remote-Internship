import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Briefcase, 
  Users, 
  FileText, 
  CheckCircle2, 
  Award,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingUp,
  Target
} from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const Index = () => {
  const { user } = useAuth();

  // Redirect authenticated users to their respective portals
  if (user && user.role === "admin") {
    return <Navigate to="/admin" replace />;
  }
  
  if (user && user.role === "applicant") {
    return <Navigate to="/student-portal" replace />;
  }
  const features = [
    {
      icon: Briefcase,
      title: "Browse Internships",
      description: "Explore remote internship opportunities from top companies across various industries and fields."
    },
    {
      icon: FileText,
      title: "Apply Remotely",
      description: "Submit your applications online, track status, and manage all your internship applications in one place."
    },
    {
      icon: Target,
      title: "Track Progress",
      description: "Monitor your assigned tasks, submit work, and track your internship progress in real-time."
    },
    {
      icon: CheckCircle2,
      title: "Receive Feedback",
      description: "Get valuable feedback from mentors and supervisors to improve your skills and performance."
    }
  ];

  const stats = [
    { label: "Active Internships", value: "50+" },
    { label: "Students Enrolled", value: "800+" },
    { label: "Companies", value: "30+" },
    { label: "Completion Rate", value: "92%" }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Development Intern",
      quote: "InternHub made it so easy to find and apply for remote internships. The task tracking and feedback system helped me grow tremendously."
    },
    {
      name: "Marcus Johnson",
      role: "Marketing Intern",
      quote: "The platform streamlined my entire internship experience. I could track my tasks, submit work, and receive feedback all in one place."
    },
    {
      name: "Emily Rodriguez",
      role: "Data Science Intern",
      quote: "I loved how organized everything was. The clear task assignments and mentor feedback helped me excel in my remote internship."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4 text-center animate-fade-in">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Launch Your Career. Remotely.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your comprehensive platform for remote internship management. Discover opportunities, apply seamlessly, track your progress, and receive valuable feedback.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/register">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/internships">
              <Button variant="outline" size="xl" className="w-full sm:w-auto">
                Browse Internships
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to <span className="bg-gradient-secondary bg-clip-text text-transparent">Succeed</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and resources you need to excel in your remote internship experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portal Access Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your <span className="bg-gradient-hero bg-clip-text text-transparent">Portal</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Access your personalized dashboard based on your role
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-slide-up">
            <Card className="shadow-elegant hover:shadow-primary transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Student Portal</CardTitle>
                <CardDescription className="text-base">
                  View internships, apply for opportunities, track tasks, and receive feedback
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="space-y-2 mb-6 text-sm">
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Browse and apply for internships
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    Track assigned tasks and submit progress
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2" />
                    View feedback from mentors
                  </li>
                </ul>
                <Link to="/student-portal">
                  <Button variant="student" size="lg" className="w-full">
                    Access Student Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="shadow-elegant hover:shadow-primary transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Admin Portal</CardTitle>
                <CardDescription className="text-base">
                  Post internships, manage applicants, assign tasks, and provide feedback
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="space-y-2 mb-6 text-sm">
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Post internship opportunities
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Review and approve applications
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Assign tasks and provide feedback
                  </li>
                </ul>
                <Link to="/admin">
                  <Button variant="admin" size="lg" className="w-full">
                    Access Admin Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Students Are <span className="bg-gradient-secondary bg-clip-text text-transparent">Saying</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear from students who have excelled in their remote internships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300" style={{animationDelay: `${index * 0.1}s`}}>
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your <span className="bg-gradient-hero bg-clip-text text-transparent">Journey</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of students who are already gaining valuable experience through remote internships managed on our platform.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="hero" size="xl">
                Register Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/internships">
              <Button variant="secondary" size="xl">
                Browse Internships
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
