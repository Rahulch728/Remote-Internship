import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Briefcase, 
  FileText, 
  TrendingUp, 
  AlertTriangle,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  MessageSquare,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/AuthContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const AdminPortal = () => {
  const [postedInternships, setPostedInternships] = useState<any[]>([]);
  const [registeredStudents, setRegisteredStudents] = useState<Array<{name: string, email: string}>>([]);

  // Get all registered students from localStorage
  useEffect(() => {
    const usersJson = localStorage.getItem("internship_users");
    if (usersJson) {
      try {
        const users = JSON.parse(usersJson);
        const students = users
          .filter((u: any) => u.role === "applicant")
          .map((u: any) => ({ name: u.name, email: u.email }));
        setRegisteredStudents(students);
      } catch (error) {
        console.error("Error loading students:", error);
      }
    }
  }, []);

  const [applicants, setApplicants] = useState([
    {
      id: 1,
      studentName: "Sarah Chen",
      internshipTitle: "Software Development Intern",
      company: "TechCorp Solutions",
      appliedDate: "2024-03-05",
      status: "Pending",
      email: "sarah.chen@email.com",
    },
    {
      id: 2,
      studentName: "Marcus Johnson",
      internshipTitle: "Marketing Intern",
      company: "Digital Marketing Pro",
      appliedDate: "2024-03-08",
      status: "Pending",
      email: "marcus.j@email.com",
    },
    {
      id: 3,
      studentName: "Emily Rodriguez",
      internshipTitle: "Data Science Intern",
      company: "Analytics Inc.",
      appliedDate: "2024-03-10",
      status: "Approved",
      email: "emily.r@email.com",
    },
    {
      id: 4,
      studentName: "David Park",
      internshipTitle: "UI/UX Design Intern",
      company: "Creative Studio",
      appliedDate: "2024-03-12",
      status: "Pending",
      email: "david.p@email.com",
    },
  ]);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Build User Authentication System",
      assignedTo: "Sarah Chen",
      internship: "Software Development Intern",
      dueDate: "2024-03-20",
      status: "In Progress",
      submission: null,
    },
    {
      id: 2,
      title: "Create Marketing Campaign Analysis",
      assignedTo: "Marcus Johnson",
      internship: "Marketing Intern",
      dueDate: "2024-03-18",
      status: "Submitted",
      submission: "Completed analysis with 5 campaign insights and visualizations",
    },
    {
      id: 3,
      title: "Data Cleaning and Preprocessing",
      assignedTo: "Emily Rodriguez",
      internship: "Data Science Intern",
      dueDate: "2024-03-25",
      status: "Assigned",
      submission: null,
    },
  ]);

  const handlePostInternship = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newInternship = {
      id: Date.now(),
      title: formData.get("title") as string,
      company: formData.get("company") as string,
      description: formData.get("description") as string,
      duration: formData.get("duration") as string,
      category: formData.get("category") as string,
      requirements: (formData.get("requirements") as string)?.split(",").map(r => r.trim()) || [],
      status: "Open",
      postedDate: new Date().toISOString().split("T")[0],
      applicants: 0,
    };
    setPostedInternships([...postedInternships, newInternship]);
    toast.success("Internship posted successfully!");
    e.currentTarget.reset();
  };

  const handleApprove = (id: number) => {
    setApplicants(applicants.map(app => 
      app.id === id ? { ...app, status: "Approved" } : app
    ));
    toast.success("Application approved!");
  };

  const handleReject = (id: number) => {
    setApplicants(applicants.map(app => 
      app.id === id ? { ...app, status: "Rejected" } : app
    ));
    toast.success("Application rejected!");
  };

  const handleView = (id: number) => {
    const applicant = applicants.find(app => app.id === id);
    toast.info(`Viewing application from ${applicant?.studentName} for ${applicant?.internshipTitle}`);
  };

  const handleAssignTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTask = {
      id: Date.now(),
      title: formData.get("task-title") as string,
      assignedTo: formData.get("task-intern") as string,
      internship: "Internship",
      dueDate: formData.get("task-due") as string,
      status: "Assigned",
      submission: null,
    };
    setTasks([...tasks, newTask]);
    toast.success("Task assigned successfully!");
    e.currentTarget.reset();
  };

  const handleSubmitFeedback = (taskId: number, e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    toast.success("Feedback submitted successfully!");
    e.currentTarget.reset();
  };

  const { user } = useAuth();

  const handleDeleteTask = (taskId: number) => {
    // ensure only admin can delete
    if (!user || user.role !== "admin") {
      toast.error("Only admins can delete tasks.");
      return;
    }

    const confirmed = window.confirm("Are you sure you want to delete this task? This action cannot be undone.");
    if (!confirmed) return;

    setTasks(tasks.filter((t) => t.id !== taskId));
    toast.success("Task deleted successfully.");
  };

  const dashboardStats = [
    {
      title: "Total Internships",
      value: (50 + postedInternships.length).toString(),
      change: `+${postedInternships.length}`,
      icon: Briefcase,
      trend: "up",
    },
    {
      title: "Applicants",
      value: applicants.length.toString(),
      change: "+32",
      icon: Users,
      trend: "up",
    },
    {
      title: "Active Interns",
      value: applicants.filter(a => a.status === "Approved").length.toString(),
      change: "+12",
      icon: CheckCircle,
      trend: "up",
    },
    {
      title: "Tasks Assigned",
      value: tasks.length.toString(),
      change: "+18",
      icon: FileText,
      trend: "up",
    },
  ];

  const recentActivities = [
    {
      action: "New application",
      details: "Sarah Chen applied for Software Development Intern",
      time: "5 minutes ago",
      type: "application",
    },
    {
      action: "Task submitted",
      details: "Marcus Johnson submitted Marketing Campaign Analysis",
      time: "2 hours ago",
      type: "submission",
    },
    {
      action: "Internship posted",
      details: "New UI/UX Design Intern position created",
      time: "4 hours ago",
      type: "posting",
    },
    {
      action: "Application approved",
      details: "Emily Rodriguez approved for Data Science Intern",
      time: "1 day ago",
      type: "approval",
    },
  ];


  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-hero bg-clip-text text-transparent">Admin Portal</span>
          </h1>
          <p className="text-muted-foreground">Post internships, manage applicants, assign tasks, and provide feedback</p>
        </div>

        <Tabs defaultValue="dashboard" className="animate-slide-up">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="post-internship">Post Internship</TabsTrigger>
            <TabsTrigger value="applicants">Applicants</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {dashboardStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <IconComponent className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className={`text-xs ${stat.trend === 'up' ? 'text-secondary' : 'text-muted-foreground'}`}>
                        {stat.change} from last month
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates and changes in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-accent/50">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.details}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="post-internship" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="h-5 w-5 mr-2 text-primary" />
                  Post New Internship
                </CardTitle>
                <CardDescription>Create a new internship opportunity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handlePostInternship}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Internship Title</Label>
                    <Input id="title" name="title" placeholder="e.g., Software Development Intern" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" name="company" placeholder="e.g., TechCorp Solutions" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" placeholder="Describe the internship role and responsibilities..." className="min-h-[100px]" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Select name="duration" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3 months">3 months</SelectItem>
                        <SelectItem value="4 months">4 months</SelectItem>
                        <SelectItem value="6 months">6 months</SelectItem>
                        <SelectItem value="12 months">12 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select name="category" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Technology">Technology</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Business">Business</SelectItem>
                        <SelectItem value="Data Science">Data Science</SelectItem>
                        <SelectItem value="Content">Content</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requirements">Requirements (comma-separated)</Label>
                  <Input id="requirements" name="requirements" placeholder="e.g., React, JavaScript, Git" required />
                </div>
                <Button variant="admin" size="lg" className="w-full" type="submit">
                  <Plus className="h-4 w-4 mr-2" />
                  Post Internship
                </Button>
                </form>
                {postedInternships.length > 0 && (
                  <div className="mt-6 space-y-2">
                    <h3 className="font-semibold">Recently Posted Internships:</h3>
                    {postedInternships.map((internship) => (
                      <Card key={internship.id} className="p-3">
                        <p className="font-medium">{internship.title} - {internship.company}</p>
                        <p className="text-sm text-muted-foreground">{internship.category} • {internship.duration}</p>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applicants" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-primary" />
                  Applications
                </CardTitle>
                <CardDescription>Review and manage internship applications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applicants.map((applicant, index) => {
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
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{applicant.studentName}</h4>
                          <p className="text-sm text-muted-foreground">{applicant.internshipTitle}</p>
                          <p className="text-xs text-muted-foreground">{applicant.company} • {applicant.email}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Applied: {new Date(applicant.appliedDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(applicant.status)}>
                            {applicant.status}
                          </Badge>
                          <Button size="sm" variant="outline" onClick={() => handleView(applicant.id)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          {applicant.status === "Pending" && (
                            <>
                              <Button size="sm" variant="secondary" onClick={() => handleApprove(applicant.id)}>
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => handleReject(applicant.id)}>
                                <XCircle className="h-4 w-4 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tasks" className="mt-6">
            <div className="space-y-4">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      Assign New Task
                    </span>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="admin">
                          <Plus className="h-4 w-4 mr-2" />
                          Assign Task
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Assign Task to Intern</DialogTitle>
                          <DialogDescription>Create a new task assignment</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleAssignTask}>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="task-title">Task Title</Label>
                            <Input id="task-title" name="task-title" placeholder="e.g., Build User Authentication System" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="task-intern">Assign To</Label>
                            <Select name="task-intern" required>
                              <SelectTrigger>
                                <SelectValue placeholder="Select intern" />
                              </SelectTrigger>
                              <SelectContent>
                                {registeredStudents.length > 0 ? (
                                  registeredStudents.map((student, idx) => (
                                    <SelectItem key={idx} value={student.name}>
                                      {student.name} ({student.email})
                                    </SelectItem>
                                  ))
                                ) : (
                                  <SelectItem value="No students registered" disabled>
                                    No students registered yet
                                  </SelectItem>
                                )}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="task-description">Description</Label>
                            <Textarea id="task-description" name="task-description" placeholder="Describe the task..." className="min-h-[100px]" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="task-due">Due Date</Label>
                            <Input id="task-due" name="task-due" type="date" required />
                          </div>
                          <Button variant="admin" className="w-full" type="submit">
                            Assign Task
                          </Button>
                        </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </CardTitle>
                </CardHeader>
              </Card>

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
                      default:
                        return "bg-muted text-muted-foreground";
                    }
                  };
                  return (
                    <Card key={index} className="shadow-card">
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span>{task.title}</span>
                          <Badge className={getStatusColor(task.status)}>
                            {task.status}
                          </Badge>
                        </CardTitle>
                        <CardDescription>
                          {task.assignedTo} • {task.internship}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-2" />
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </div>
                        {task.submission && (
                          <div className="p-3 bg-accent/50 rounded-lg">
                            <p className="text-sm font-medium mb-1">Submission:</p>
                            <p className="text-sm text-muted-foreground">{task.submission}</p>
                          </div>
                        )}
                        {task.status === "Submitted" && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="admin" size="sm" className="w-full">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Provide Feedback
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Provide Feedback</DialogTitle>
                                <DialogDescription>Review and provide feedback on the submission</DialogDescription>
                              </DialogHeader>
                              <form onSubmit={(e) => { e.preventDefault(); handleSubmitFeedback(task.id, e); }}>
                              <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                  <Label htmlFor="feedback-text">Feedback</Label>
                                  <Textarea id="feedback-text" name="feedback-text" placeholder="Provide detailed feedback..." className="min-h-[150px]" required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="feedback-rating">Rating (1-5)</Label>
                                  <Select name="feedback-rating" required>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select rating" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="1">1 - Poor</SelectItem>
                                      <SelectItem value="2">2 - Fair</SelectItem>
                                      <SelectItem value="3">3 - Good</SelectItem>
                                      <SelectItem value="4">4 - Very Good</SelectItem>
                                      <SelectItem value="5">5 - Excellent</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <Button variant="admin" className="w-full" type="submit">
                                  Submit Feedback
                                </Button>
                              </div>
                              </form>
                            </DialogContent>
                          </Dialog>
                        )}
                        {user?.role === "admin" && (
                          <div className="mt-3">
                            <Button size="sm" variant="destructive" onClick={() => handleDeleteTask(task.id)}>
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Task
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="feedback" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2 text-primary" />
                  Feedback History
                </CardTitle>
                <CardDescription>View all feedback provided to interns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks.filter(t => t.submission).map((task, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{task.title}</h4>
                        <Badge variant="secondary">Feedback Given</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {task.assignedTo} • {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm">
                        "Great work on the submission! The analysis is thorough and well-presented. Keep up the excellent work!"
                      </p>
                      <div className="flex items-center mt-2">
                        <span className="text-sm text-muted-foreground">Rating: </span>
                        <div className="flex ml-2">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < 4 ? "text-yellow-400" : "text-gray-300"}>★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminPortal;