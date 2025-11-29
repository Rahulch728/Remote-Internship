import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, FileText, Bell, Briefcase, CheckCircle2, Clock, MessageSquare, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const StudentPortal = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Build User Authentication System",
      internship: "Software Development Intern - TechCorp",
      description: "Implement login, registration, and password reset functionality using React and Node.js",
      dueDate: "2024-03-20",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Create Marketing Campaign Analysis",
      internship: "Marketing Intern - Digital Marketing Pro",
      description: "Analyze Q1 marketing campaigns and provide insights with data visualizations",
      dueDate: "2024-03-18",
      status: "Submitted",
    },
    {
      id: 3,
      title: "Data Cleaning and Preprocessing",
      internship: "Data Science Intern - Analytics Inc.",
      description: "Clean and preprocess the customer dataset for machine learning model training",
      dueDate: "2024-03-25",
      status: "Assigned",
    },
  ]);
  
  const studentData = {
    name: user?.name || "Student",
    studentId: user?.studentId || "N/A",
    email: user?.email || "",
    joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  };

  const handleSubmitProgress = (taskId: number, e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const submission = formData.get("submission") as string;
    
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: "Submitted", submission }
        : task
    ));
    
    toast.success("Progress submitted successfully!");
    e.currentTarget.reset();
  };

  const myApplications = [
    {
      id: 1,
      internshipTitle: "Software Development Intern",
      company: "TechCorp Solutions",
      appliedDate: "2024-03-05",
      status: "Approved",
    },
    {
      id: 2,
      internshipTitle: "Data Science Intern",
      company: "Analytics Inc.",
      appliedDate: "2024-03-10",
      status: "Pending",
    },
    {
      id: 3,
      internshipTitle: "Marketing Intern",
      company: "Digital Marketing Pro",
      appliedDate: "2024-02-28",
      status: "Rejected",
    },
  ];

  const myTasks = [
    {
      id: 1,
      title: "Build User Authentication System",
      internship: "Software Development Intern - TechCorp",
      description: "Implement login, registration, and password reset functionality using React and Node.js",
      dueDate: "2024-03-20",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Create Marketing Campaign Analysis",
      internship: "Marketing Intern - Digital Marketing Pro",
      description: "Analyze Q1 marketing campaigns and provide insights with data visualizations",
      dueDate: "2024-03-18",
      status: "Submitted",
    },
    {
      id: 3,
      title: "Data Cleaning and Preprocessing",
      internship: "Data Science Intern - Analytics Inc.",
      description: "Clean and preprocess the customer dataset for machine learning model training",
      dueDate: "2024-03-25",
      status: "Assigned",
    },
  ];

  const feedback = [
    {
      id: 1,
      taskTitle: "Build User Authentication System",
      feedback: "Great work on the authentication flow! The code is well-structured and follows best practices. Consider adding rate limiting for security.",
      rating: 4,
      givenBy: "John Smith",
      date: "2024-03-15",
    },
    {
      id: 2,
      taskTitle: "Create Marketing Campaign Analysis",
      feedback: "Excellent analysis with clear visualizations. The insights are actionable. Keep up the good work!",
      rating: 5,
      givenBy: "Sarah Johnson",
      date: "2024-03-12",
    },
  ];

  const notifications = [
    {
      message: "New task assigned: Data Cleaning and Preprocessing",
      time: "2 hours ago",
      type: "update",
    },
    {
      message: "Your application for Software Development Intern has been approved",
      time: "1 day ago",
      type: "success",
    },
    {
      message: "Feedback received on Marketing Campaign Analysis",
      time: "3 days ago",
      type: "announcement",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome back, <span className="bg-gradient-hero bg-clip-text text-transparent">{studentData.name}</span>!
          </h1>
          <p className="text-muted-foreground">Student ID: {studentData.studentId} • Member since {studentData.joinDate}</p>
        </div>

        <Tabs defaultValue="overview" className="animate-slide-up">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="applications">My Applications</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="shadow-card hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2 text-primary" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Applied Internships:</span>
                      <span className="font-semibold">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Active Tasks:</span>
                      <span className="font-semibold">2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Pending Feedback:</span>
                      <span className="font-semibold">1</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 shadow-card hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2 text-primary" />
                    Recent Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.map((notif, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-accent/50">
                        <div className="flex-1">
                          <p className="text-sm">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="applications" className="mt-6">
            <div className="space-y-4">
              {myApplications.map((application, index) => {
                const getStatusColor = (status: string) => {
                  switch (status) {
                    case "Approved":
                      return "bg-secondary text-secondary-foreground";
                    case "Pending":
                      return "bg-primary text-primary-foreground";
                    case "Rejected":
                      return "bg-destructive text-destructive-foreground";
                    default:
                      return "bg-muted text-muted-foreground";
                  }
                };
                return (
                  <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardContent className="flex items-center justify-between p-6">
                      <div>
                        <h3 className="font-semibold">{application.internshipTitle}</h3>
                        <p className="text-sm text-muted-foreground">{application.company}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Applied: {new Date(application.appliedDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className={getStatusColor(application.status)}>
                        {application.status}
                      </Badge>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <div className="text-center mt-8">
              <Link to="/internships">
                <Button variant="student" size="lg">
                  Browse More Internships
                </Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="tasks" className="mt-6">
            <div className="space-y-4">
              {tasks.map((task, index) => {
                const getStatusColor = (status: string) => {
                  switch (status) {
                    case "Assigned":
                      return "bg-muted text-muted-foreground";
                    case "In Progress":
                      return "bg-primary text-primary-foreground";
                    case "Submitted":
                      return "bg-secondary text-secondary-foreground";
                    case "Completed":
                      return "bg-green-500 text-white";
                    default:
                      return "bg-muted text-muted-foreground";
                  }
                };
                return (
                  <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        {task.title}
                        <Badge className={getStatusColor(task.status)}>
                          {task.status}
                        </Badge>
                      </CardTitle>
                      <CardDescription>{task.internship}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm">{task.description}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                      {task.status !== "Submitted" && task.status !== "Completed" && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="student" size="sm" className="w-full">
                              <Upload className="h-4 w-4 mr-2" />
                              Submit Progress
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Submit Progress</DialogTitle>
                              <DialogDescription>
                                Submit your work progress for: {task.title}
                              </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={(e) => { e.preventDefault(); handleSubmitProgress(task.id, e); }}>
                              <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                  <Label htmlFor="submission">Progress/Work Submission</Label>
                                  <Textarea 
                                    id="submission" 
                                    name="submission" 
                                    placeholder="Describe your progress, attach links, or provide details about the work completed..."
                                    className="min-h-[150px]" 
                                    required 
                                  />
                                </div>
                                <Button variant="student" className="w-full" type="submit">
                                  Submit Progress
                                </Button>
                              </div>
                            </form>
                          </DialogContent>
                        </Dialog>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="feedback" className="mt-6">
            <div className="space-y-4">
              {feedback.map((item, index) => (
                <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg">{item.taskTitle}</span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < item.rating ? "text-yellow-400" : "text-gray-300"}>
                            ★
                          </span>
                        ))}
                      </div>
                    </CardTitle>
                    <CardDescription>
                      Feedback from {item.givenBy} • {new Date(item.date).toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.feedback}</p>
                  </CardContent>
                </Card>
              ))}
              {feedback.length === 0 && (
                <Card className="shadow-card">
                  <CardContent className="p-6 text-center">
                    <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No feedback received yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default StudentPortal;