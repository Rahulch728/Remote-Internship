import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users, Clock, Calendar, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const Internships = () => {
  const internships = [
    {
      id: 1,
      title: "Software Development Intern",
      company: "TechCorp Solutions",
      description: "Work on cutting-edge web applications using React, Node.js, and cloud technologies. Gain hands-on experience in agile development practices.",
      category: "Technology",
      duration: "3 months",
      requirements: ["React", "JavaScript", "Git"],
      status: "Open",
      postedDate: "2024-03-01",
      applicants: 24,
    },
    {
      id: 2,
      title: "Marketing Intern",
      company: "Digital Marketing Pro",
      description: "Assist with social media campaigns, content creation, and market research. Learn digital marketing strategies and analytics tools.",
      category: "Marketing",
      duration: "4 months",
      requirements: ["Social Media", "Content Writing", "Analytics"],
      status: "Open",
      postedDate: "2024-03-05",
      applicants: 18,
    },
    {
      id: 3,
      title: "Data Science Intern",
      company: "Analytics Inc.",
      description: "Analyze large datasets, build predictive models, and create data visualizations. Work with Python, SQL, and machine learning libraries.",
      category: "Data Science",
      duration: "6 months",
      requirements: ["Python", "SQL", "Machine Learning"],
      status: "Open",
      postedDate: "2024-02-28",
      applicants: 31,
    },
    {
      id: 4,
      title: "UI/UX Design Intern",
      company: "Creative Studio",
      description: "Design user interfaces and experiences for web and mobile applications. Collaborate with developers and conduct user research.",
      category: "Design",
      duration: "3 months",
      requirements: ["Figma", "User Research", "Prototyping"],
      status: "Open",
      postedDate: "2024-03-10",
      applicants: 15,
    },
    {
      id: 5,
      title: "Business Development Intern",
      company: "Growth Ventures",
      description: "Support business strategy, market analysis, and client relationship management. Learn sales processes and business operations.",
      category: "Business",
      duration: "4 months",
      requirements: ["Communication", "Market Research", "CRM"],
      status: "Open",
      postedDate: "2024-03-08",
      applicants: 12,
    },
    {
      id: 6,
      title: "Content Writing Intern",
      company: "Media House",
      description: "Create engaging content for blogs, social media, and marketing materials. Develop writing skills and learn SEO best practices.",
      category: "Content",
      duration: "3 months",
      requirements: ["Writing", "SEO", "Content Strategy"],
      status: "Closed",
      postedDate: "2024-02-20",
      applicants: 28,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-secondary text-secondary-foreground";
      case "Closed":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Available Internships
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover remote internship opportunities from top companies. Apply now and kickstart your career journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {internships.map((internship, index) => (
            <Card key={internship.id} className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105" style={{animationDelay: `${index * 0.1}s`}}>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg font-semibold">{internship.title}</CardTitle>
                  <Badge className={getStatusColor(internship.status)}>
                    {internship.status}
                  </Badge>
                </div>
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                  <Building2 className="h-4 w-4 mr-2" />
                  {internship.company}
                </div>
                <CardDescription>{internship.description}</CardDescription>
                <Badge variant="outline" className="w-fit mt-2">{internship.category}</Badge>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  Duration: {internship.duration}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  Posted: {formatDate(internship.postedDate)}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  {internship.applicants} applicants
                </div>
                <div className="pt-2">
                  <p className="text-xs font-medium mb-1">Requirements:</p>
                  <div className="flex flex-wrap gap-1">
                    {internship.requirements.map((req, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              
              <CardFooter>
                <Link to={`/register?internship=${internship.id}`} className="w-full">
                  <Button 
                    variant={internship.status === "Open" ? "student" : "outline"} 
                    size="lg" 
                    className="w-full"
                    disabled={internship.status === "Closed"}
                  >
                    {internship.status === "Open" ? "Apply Now" : "Closed"}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/register">
            <Button variant="hero" size="xl">
              Register to Apply
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Internships;

