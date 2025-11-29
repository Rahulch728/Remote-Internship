import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { UserPlus, Mail, Phone, GraduationCap, Briefcase, FileText, LogIn } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [registerRole, setRegisterRole] = useState<"admin" | "applicant">("applicant");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }
      setResumeFile(file);
      toast.success("Resume uploaded successfully!");
    }
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsRegistering(true);
    
    const formData = new FormData(e.currentTarget);
    const userData = {
      name: `${formData.get("firstName")} ${formData.get("lastName")}`,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      role: registerRole,
      studentId: registerRole === "applicant" ? (formData.get("studentId") as string) : undefined,
      university: registerRole === "applicant" ? (formData.get("university") as string) : undefined,
      major: registerRole === "applicant" ? (formData.get("major") as string) : undefined,
      phone: formData.get("phone") as string,
    };

    const success = await register(userData);
    
    setIsRegistering(false);
    
    if (success) {
      toast.success(`Registration successful! Redirecting to ${registerRole === "admin" ? "admin" : "student"} portal...`);
      setTimeout(() => {
        navigate(registerRole === "admin" ? "/admin" : "/student-portal");
      }, 1500);
    } else {
      toast.error("Registration failed. Email already exists.");
    }
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoggingIn(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("login-email") as string;
    const password = formData.get("login-password") as string;

    const success = await login(email, password);
    
    setIsLoggingIn(false);
    
    if (success) {
      // Get user role from localStorage
      const currentUserJson = localStorage.getItem("current_user");
      if (currentUserJson) {
        const currentUser = JSON.parse(currentUserJson);
        toast.success(`Login successful! Redirecting to ${currentUser.role === "admin" ? "admin" : "student"} portal...`);
        setTimeout(() => {
          navigate(currentUser.role === "admin" ? "/admin" : "/student-portal");
        }, 1500);
      }
    } else {
      toast.error("Invalid email or password. Please try again.");
    }
  };
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Registration & Login
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Register or login to access the internship management platform. Choose between Admin or Applicant role.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="register" className="animate-slide-up">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="register">Register</TabsTrigger>
              <TabsTrigger value="login">Login</TabsTrigger>
            </TabsList>

            <TabsContent value="register" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Registration Form */}
                <Card className="shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <UserPlus className="h-5 w-5 mr-2 text-primary" />
                      Registration
                    </CardTitle>
                    <CardDescription>
                      Create your account to access the platform
                    </CardDescription>
                  </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleRegister}>
              <div className="space-y-2">
                <Label htmlFor="role">Account Type</Label>
                <Select value={registerRole} onValueChange={(value: "admin" | "applicant") => setRegisterRole(value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select account type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="applicant">Applicant (Student)</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" name="firstName" placeholder="Enter your first name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" name="lastName" placeholder="Enter your last name" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" name="email" type="email" placeholder="your.email@example.com" className="pl-10" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" placeholder="Enter your password" required minLength={6} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" className="pl-10" />
                </div>
              </div>

              {registerRole === "applicant" && (
                <>
                  <div className="pt-2 pb-3 border-b-2 border-primary/20">
                    <h3 className="font-semibold text-sm text-primary">Student Details</h3>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input id="studentId" name="studentId" placeholder="SID123456" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="university">University</Label>
                    <Input id="university" name="university" placeholder="e.g., University of Technology" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="major">Major/Field of Study</Label>
                    <Input id="major" name="major" placeholder="e.g., Computer Science, Business" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="year">Academic Year</Label>
                    <Select name="year">
                      <SelectTrigger>
                        <SelectValue placeholder="Select your year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="freshman">Freshman</SelectItem>
                        <SelectItem value="sophomore">Sophomore</SelectItem>
                        <SelectItem value="junior">Junior</SelectItem>
                        <SelectItem value="senior">Senior</SelectItem>
                        <SelectItem value="graduate">Graduate Student</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {registerRole === "admin" && (
                <>
                  <div className="pt-2 pb-3 border-b-2 border-primary/20">
                    <h3 className="font-semibold text-sm text-primary">Admin Details</h3>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adminDepartment">Department</Label>
                    <Input id="adminDepartment" name="adminDepartment" placeholder="e.g., HR, Operations, Management" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="adminRole">Admin Role</Label>
                    <Select name="adminRole">
                      <SelectTrigger>
                        <SelectValue placeholder="Select admin role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="super-admin">Super Admin</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="moderator">Moderator</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="adminCompany">Company/Organization</Label>
                    <Input id="adminCompany" name="adminCompany" placeholder="e.g., TechCorp Solutions" />
                  </div>
                </>
              )}

              {registerRole === "applicant" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="resume">Resume/CV (Upload)</Label>
                    <label htmlFor="resume" className="cursor-pointer">
                      <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary transition-colors">
                        <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        {resumeFile ? (
                          <p className="text-sm text-primary font-medium">{resumeFile.name}</p>
                        ) : (
                          <>
                            <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                            <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX (Max 5MB)</p>
                          </>
                        )}
                      </div>
                      <input
                        id="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                    <Textarea 
                      id="coverLetter" 
                      name="coverLetter"
                      placeholder="Tell us why you're interested in remote internships..."
                      className="min-h-[100px]"
                    />
                  </div>
                </>
              )}

              <div className="pt-4">
                <Button variant="hero" size="lg" className="w-full" type="submit" disabled={isRegistering}>
                  {isRegistering ? "Registering..." : "Complete Registration"}
                </Button>
              </div>
              </form>
            </CardContent>
          </Card>

                {/* Information Panel */}
                <div className="space-y-6">
                  <Card className="shadow-card">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Briefcase className="h-5 w-5 mr-2 text-primary" />
                        What's Included
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                        <div>
                          <h4 className="font-medium">Browse Internships</h4>
                          <p className="text-sm text-muted-foreground">Access to 50+ remote internship opportunities</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                        <div>
                          <h4 className="font-medium">Apply Easily</h4>
                          <p className="text-sm text-muted-foreground">Submit applications with your resume and track status</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                        <div>
                          <h4 className="font-medium">Task Management</h4>
                          <p className="text-sm text-muted-foreground">Track assigned tasks and submit your work</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                        <div>
                          <h4 className="font-medium">Receive Feedback</h4>
                          <p className="text-sm text-muted-foreground">Get valuable feedback from mentors and supervisors</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-card">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <GraduationCap className="h-5 w-5 mr-2 text-primary" />
                        Benefits
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-sm">Remote Work Experience</span>
                        <span className="font-medium">✓</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-sm">Mentor Support</span>
                        <span className="font-medium">✓</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-sm">Skill Development</span>
                        <span className="font-medium">✓</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-sm">Career Growth</span>
                        <span className="font-medium">✓</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="login" className="mt-6">
              <Card className="shadow-card hover:shadow-elegant transition-all duration-300 max-w-md mx-auto">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <LogIn className="h-5 w-5 mr-2 text-primary" />
                    Admin & Student Login
                  </CardTitle>
                  <CardDescription>
                    Sign in to access your portal
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form onSubmit={handleLogin}>
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="login-email" name="login-email" type="email" placeholder="your.email@example.com" className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input id="login-password" name="login-password" type="password" placeholder="Enter your password" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remember" />
                      <Label htmlFor="remember" className="text-sm">Remember me</Label>
                    </div>
                    <Link to="#" className="text-sm text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <Button variant="hero" size="lg" className="w-full" type="submit" disabled={isLoggingIn}>
                    {isLoggingIn ? "Logging in..." : "Login"}
                  </Button>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-primary hover:underline">
                        Register here
                      </Link>
                    </p>
                  </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Register;