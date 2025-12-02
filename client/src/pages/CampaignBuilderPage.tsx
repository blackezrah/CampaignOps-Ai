import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Bot, 
  Wand2,
  Calendar as CalendarIcon
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const STEPS = [
  { id: 1, title: "Basics", description: "Name & Objective" },
  { id: 2, title: "Targeting", description: "Audience & Region" },
  { id: 3, title: "Creative", description: "Messaging & Assets" },
  { id: 4, title: "Budget", description: "Schedule & Spend" },
];

export default function CampaignBuilderPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, url: string, status: 'uploading' | 'done'}[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  // Form State (Simplified for mockup)
  const [formData, setFormData] = useState({
    name: "",
    objective: "",
    platforms: [] as string[],
    regions: [] as string[],
    budget: 5000,
    startDate: "",
    endDate: "",
    messaging: "",
  });

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Submit
      toast({
        title: "Campaign Created Successfully",
        description: "AI is now optimizing your launch strategy across platforms.",
      });
      setTimeout(() => setLocation("/campaigns"), 1500);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const generateAiSuggestions = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setFormData(prev => ({
        ...prev,
        messaging: "Unlock enterprise growth with our AI-driven solutions. Scale smarter, not harder. #SaaS #Growth",
        name: "Q1 Enterprise Growth Initiative - AI Optimized"
      }));
      toast({
        title: "AI Suggestions Applied",
        description: "Generated optimal campaign structure based on your objective.",
      });
    }, 1500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const newFile = {
      name: file.name,
      url: URL.createObjectURL(file),
      status: 'uploading' as const
    };

    setUploadedFiles(prev => [...prev, newFile]);
    
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setUploadedFiles(prev => prev.map(f => f.name === file.name ? {...f, status: 'done'} : f));
        toast({
          title: "File Uploaded",
          description: `${file.name} has been successfully added to your creative library.`,
        });
      }
    }, 200);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-muted-foreground mb-2 text-sm">
          <span className="cursor-pointer hover:text-foreground" onClick={() => setLocation("/campaigns")}>Campaigns</span>
          <span>/</span>
          <span className="text-foreground">New Campaign</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Create Campaign</h1>
        <p className="text-muted-foreground mt-1">Configure your campaign details and let AI handle the optimization.</p>
      </div>

      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-muted -z-10"></div>
          {STEPS.map((step) => {
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            
            return (
              <div key={step.id} className="flex flex-col items-center gap-2 bg-background px-4 z-10">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isActive ? "border-primary bg-primary/10 text-primary" : 
                    isCompleted ? "border-primary bg-primary text-primary-foreground" : 
                    "border-muted bg-background text-muted-foreground"}
                `}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span>{step.id}</span>}
                </div>
                <div className="text-center">
                  <p className={`text-sm font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>{step.title}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card overflow-hidden border-primary/20">
             {/* Progress Bar Top */}
             <div className="h-1 w-full bg-muted">
               <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(currentStep / STEPS.length) * 100}%` }}></div>
             </div>

            <CardHeader>
              <CardTitle>{STEPS[currentStep - 1].title}</CardTitle>
              <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
            </CardHeader>
            
            <CardContent className="min-h-[300px]">
              {currentStep === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="space-y-2">
                    <Label>Campaign Name</Label>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="e.g. Q4 Brand Awareness" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                      <Button variant="outline" size="icon" onClick={generateAiSuggestions} disabled={isGenerating}>
                        <Wand2 className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Objective</Label>
                    <Select onValueChange={(v) => setFormData({...formData, objective: v})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="leads">Lead Generation</SelectItem>
                        <SelectItem value="sales">Sales / Conversions</SelectItem>
                        <SelectItem value="awareness">Brand Awareness</SelectItem>
                        <SelectItem value="traffic">Website Traffic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Platforms</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {["Facebook", "Instagram", "LinkedIn", "Google Ads"].map((p) => (
                        <div key={p} className="flex items-center space-x-2 border p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                          <Checkbox id={p} />
                          <label htmlFor={p} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer w-full">
                            {p}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="space-y-2">
                    <Label>Target Regions</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select primary region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="na">North America</SelectItem>
                        <SelectItem value="emea">EMEA</SelectItem>
                        <SelectItem value="apac">APAC</SelectItem>
                        <SelectItem value="latam">LATAM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Audience Segments</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 border rounded-lg bg-primary/5 border-primary/20">
                        <div className="flex items-center gap-3">
                          <Sparkles className="w-4 h-4 text-primary" />
                          <div>
                            <p className="text-sm font-medium">AI Lookalike Audience</p>
                            <p className="text-xs text-muted-foreground">Based on your top 100 customers</p>
                          </div>
                        </div>
                        <Checkbox defaultChecked />
                      </div>
                      <div className="flex items-center space-x-2 border p-3 rounded-lg">
                        <Checkbox id="retargeting" />
                        <label htmlFor="retargeting" className="text-sm font-medium">Site Visitors (30 days)</label>
                      </div>
                      <div className="flex items-center space-x-2 border p-3 rounded-lg">
                        <Checkbox id="c-suite" />
                        <label htmlFor="c-suite" className="text-sm font-medium">C-Suite Decision Makers</label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Primary Ad Text</Label>
                      <Button variant="ghost" size="sm" className="h-6 text-xs gap-1 text-primary" onClick={generateAiSuggestions}>
                        <Bot className="w-3 h-3" /> Generate with AI
                      </Button>
                    </div>
                    <Textarea 
                      placeholder="Enter your ad copy..." 
                      className="min-h-[100px]"
                      value={formData.messaging}
                      onChange={(e) => setFormData({...formData, messaging: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Creative Assets</Label>
                    <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center hover:bg-muted/5 transition-colors relative">
                      <input 
                        type="file" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                        onChange={handleFileUpload}
                        accept="image/*,video/*"
                      />
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <span className="text-xl">+</span>
                        </div>
                        <p className="text-sm font-medium">Upload images or videos</p>
                        <p className="text-xs text-muted-foreground">Drag & drop supported</p>
                      </div>
                    </div>

                    {/* Uploaded Files List */}
                    {uploadedFiles.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                        {uploadedFiles.map((file, idx) => (
                          <div key={idx} className="relative group rounded-lg overflow-hidden border border-border/50 aspect-video bg-muted">
                             {file.status === 'uploading' && (
                               <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-10">
                                 <div className="w-full max-w-[80%] space-y-2">
                                   <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                                     <div className="h-full bg-primary transition-all duration-200" style={{ width: `${uploadProgress}%` }}></div>
                                   </div>
                                   <p className="text-xs text-center text-muted-foreground">Uploading...</p>
                                 </div>
                               </div>
                             )}
                             <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                               <p className="text-xs text-white truncate w-full">{file.name}</p>
                             </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <Label>Monthly Budget</Label>
                      <span className="font-mono font-medium">${formData.budget.toLocaleString()}</span>
                    </div>
                    <Slider 
                      value={[formData.budget]} 
                      max={50000} 
                      step={1000} 
                      onValueChange={(v) => setFormData({...formData, budget: v[0]})}
                    />
                    <p className="text-xs text-muted-foreground">
                      Estimated Reach: <span className="font-medium text-foreground">150k - 220k people</span> based on current targeting.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input type="date" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input type="date" className="pl-10" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                    <div className="flex gap-3">
                      <Bot className="w-5 h-5 text-primary shrink-0" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-primary">AI Budget Optimization</p>
                        <p className="text-xs text-muted-foreground">
                          We recommend allocating 60% of budget to LinkedIn for the first 2 weeks based on your B2B objective.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            
            <CardFooter className="flex justify-between border-t border-border/40 pt-6">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              <Button onClick={handleNext} className="shadow-lg shadow-primary/20">
                {currentStep === STEPS.length ? "Launch Campaign" : "Continue"} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Side Panel - AI Assistant */}
        <div className="hidden lg:block space-y-6">
          <Card className="glass-card bg-sidebar/50 border-sidebar-border sticky top-24">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                <CardTitle className="text-base">Campaign Assistant</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">
                I'm analyzing your inputs in real-time to ensure maximum ROI.
              </div>
              
              {currentStep === 1 && (
                <div className="space-y-3">
                  <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Objective Clear</Badge>
                  <p className="text-xs text-muted-foreground">
                    "Lead Generation" is the optimal choice for Q4. Historical data suggests a $45 CPL target.
                  </p>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-3">
                  <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Audience Narrow</Badge>
                  <p className="text-xs text-muted-foreground">
                    Your audience size is slightly small. Consider adding "Lookalike 5%" to expand reach without losing quality.
                  </p>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-3">
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Strong Copy</Badge>
                  <p className="text-xs text-muted-foreground">
                    Using power words like "Unlock" and "Scale" increases CTR by an average of 14% in your industry.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
