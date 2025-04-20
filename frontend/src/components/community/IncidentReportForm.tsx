import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  AlertTriangle, ArrowRight, MapPin, Calendar, Clock, 
  Camera, FileUp, CheckCircle2, Info, Shield, AlertCircle, 
  X, UserRound, Eye, Upload, Send
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Destination } from '@/lib/types';

// Define the form schema with zod
const reportFormSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters" }),
  destinationId: z.string().min(1, { message: "Please select a destination" }),
  incidentType: z.string().min(1, { message: "Please select an incident type" }),
  description: z.string().min(20, { message: "Description must be at least 20 characters" }),
  date: z.string().min(1, { message: "Please provide the date of the incident" }),
  time: z.string().optional(),
  location: z.string().min(5, { message: "Please provide a specific location" }),
  severity: z.string().min(1, { message: "Please rate the severity" }),
  witnesses: z.boolean().optional(),
  reportedToAuthorities: z.boolean().optional(),
  authoritiesDetails: z.string().optional(),
  anonymousReport: z.boolean().optional(),
  attachments: z.array(z.any()).optional(),
  additionalNotes: z.string().optional(),
  agree: z.boolean().refine(val => val === true, { message: "You must agree to the terms" }),
});

type ReportFormValues = z.infer<typeof reportFormSchema>;

interface IncidentReportFormProps {
  destinations: Destination[];
  onSubmit: (data: ReportFormValues) => void;
  className?: string;
}

export default function IncidentReportForm({ 
  destinations, 
  onSubmit,
  className 
}: IncidentReportFormProps) {
  const [step, setStep] = useState<number>(1);
  const [attachments, setAttachments] = useState<File[]>([]);
  
  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportFormSchema),
    defaultValues: {
      title: "",
      destinationId: "",
      incidentType: "",
      description: "",
      date: new Date().toISOString().split('T')[0],
      time: "",
      location: "",
      severity: "medium",
      witnesses: false,
      reportedToAuthorities: false,
      authoritiesDetails: "",
      anonymousReport: false,
      attachments: [],
      additionalNotes: "",
      agree: false,
    },
  });
  
  const { watch, trigger } = form;
  
  // Watch for form values
  const currentValues = watch();
  
  // Handle step navigation
  const goToNextStep = async () => {
    let validationFields: (keyof ReportFormValues)[] = [];
    
    switch (step) {
      case 1:
        validationFields = ['title', 'destinationId', 'incidentType', 'description'];
        break;
      case 2:
        validationFields = ['date', 'location', 'severity'];
        break;
      case 3:
        validationFields = ['agree'];
        break;
    }
    
    const isStepValid = await trigger(validationFields);
    
    if (isStepValid) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };
  
  const goToPreviousStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };
  
  // Handle file attachments
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files);
      setAttachments([...attachments, ...fileArray]);
      form.setValue('attachments', [...attachments, ...fileArray]);
    }
  };
  
  const removeAttachment = (index: number) => {
    const newAttachments = [...attachments];
    newAttachments.splice(index, 1);
    setAttachments(newAttachments);
    form.setValue('attachments', newAttachments);
  };
  
  // Handle form submission
  const handleSubmit = form.handleSubmit((data) => {
    onSubmit({
      ...data,
      attachments
    });
    
    toast({
      title: "Report submitted successfully",
      description: "Thank you for helping to keep our community safe. Your report has been received.",
    });
    
    // Reset form
    form.reset();
    setAttachments([]);
    setStep(1);
  });
  
  // Calculate progress percentage
  const getProgressPercentage = () => {
    switch (step) {
      case 1: return 33;
      case 2: return 66;
      case 3: return 90;
      case 4: return 100;
      default: return 0;
    }
  };
  
  // Incident type options
  const incidentTypes = [
    { value: "theft", label: "Theft or Robbery" },
    { value: "assault", label: "Assault or Harassment" },
    { value: "scam", label: "Scam or Fraud" },
    { value: "transport", label: "Transportation Issue" },
    { value: "accommodation", label: "Accommodation Problem" },
    { value: "discrimination", label: "Discrimination" },
    { value: "health", label: "Health or Medical Issue" },
    { value: "natural_disaster", label: "Natural Disaster" },
    { value: "civil_unrest", label: "Civil Unrest or Protest" },
    { value: "other", label: "Other Safety Concern" },
  ];
  
  return (
    <div className={className}>
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
            Safety Incident Report
          </CardTitle>
          <CardDescription>
            Report a safety concern or incident to help keep other travelers safe
          </CardDescription>
          
          {/* Progress indicator */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs">
                Step {step} of {step === 4 ? '3 (Complete)' : '3'}
              </span>
              <span className="text-xs">{getProgressPercentage()}%</span>
            </div>
            <Progress value={getProgressPercentage()} className="h-2" />
          </div>
        </CardHeader>
        
        <CardContent>
          <form>
            {/* Step 1: Basic Information */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="bg-primary/5 p-3 rounded-md border border-primary/20 mb-6">
                  <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">What to Include in Your Report</h3>
                      <p className="text-xs text-gray-600">
                        Please provide as much detail as possible to help us understand 
                        the incident. Include what happened, when and where it occurred, 
                        and any other relevant information.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title of Report <span className="text-red-500">*</span></Label>
                    <Input
                      id="title"
                      placeholder="Brief summary of the incident"
                      {...form.register('title')}
                    />
                    {form.formState.errors.title && (
                      <p className="text-red-500 text-xs mt-1">{form.formState.errors.title.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="destinationId">Destination <span className="text-red-500">*</span></Label>
                    <Select onValueChange={(value) => form.setValue('destinationId', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select destination" />
                      </SelectTrigger>
                      <SelectContent>
                        {destinations.map((destination) => (
                          <SelectItem key={destination.id} value={destination.id.toString()}>
                            {destination.name}, {destination.country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.destinationId && (
                      <p className="text-red-500 text-xs mt-1">{form.formState.errors.destinationId.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="incidentType">Type of Incident <span className="text-red-500">*</span></Label>
                    <Select onValueChange={(value) => form.setValue('incidentType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select incident type" />
                      </SelectTrigger>
                      <SelectContent>
                        {incidentTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.incidentType && (
                      <p className="text-red-500 text-xs mt-1">{form.formState.errors.incidentType.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="description">
                      Description <span className="text-red-500">*</span>
                      <span className="ml-1 text-xs text-gray-500">(min. 20 characters)</span>
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Please provide a detailed description of what happened..."
                      rows={5}
                      {...form.register('description')}
                    />
                    {form.formState.errors.description && (
                      <p className="text-red-500 text-xs mt-1">{form.formState.errors.description.message}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
            
            {/* Step 2: Details */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-medium">Incident Details</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">
                      Date of Incident <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      <Input
                        id="date"
                        type="date"
                        {...form.register('date')}
                      />
                    </div>
                    {form.formState.errors.date && (
                      <p className="text-red-500 text-xs mt-1">{form.formState.errors.date.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="time">
                      Time (if known)
                    </Label>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      <Input
                        id="time"
                        type="time"
                        {...form.register('time')}
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="location">
                    Specific Location <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    <Input
                      id="location"
                      placeholder="Neighborhood, street name, landmark, etc."
                      {...form.register('location')}
                    />
                  </div>
                  {form.formState.errors.location && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.location.message}</p>
                  )}
                </div>
                
                <div>
                  <Label>Severity of Incident <span className="text-red-500">*</span></Label>
                  <RadioGroup 
                    defaultValue={form.getValues().severity}
                    onValueChange={(value) => form.setValue('severity', value)}
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      <RadioGroupItem value="low" id="severity-low" />
                      <Label htmlFor="severity-low" className="text-sm">Low - Concerning but no immediate danger</Label>
                    </div>
                    <div className="flex items-center space-x-2 mb-1">
                      <RadioGroupItem value="medium" id="severity-medium" />
                      <Label htmlFor="severity-medium" className="text-sm">Medium - Potentially dangerous situation</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="high" id="severity-high" />
                      <Label htmlFor="severity-high" className="text-sm">High - Serious threat to safety</Label>
                    </div>
                  </RadioGroup>
                  {form.formState.errors.severity && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.severity.message}</p>
                  )}
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="witnesses"
                      checked={form.getValues().witnesses}
                      onCheckedChange={(checked) => form.setValue('witnesses', checked === true)}
                    />
                    <div className="grid gap-1.5 leading-none">
                      <Label htmlFor="witnesses" className="text-sm font-normal">
                        There were witnesses to this incident
                      </Label>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="reportedToAuthorities"
                      checked={form.getValues().reportedToAuthorities}
                      onCheckedChange={(checked) => {
                        form.setValue('reportedToAuthorities', checked === true);
                      }}
                    />
                    <div className="grid gap-1.5 leading-none">
                      <Label htmlFor="reportedToAuthorities" className="text-sm font-normal">
                        This incident was reported to local authorities
                      </Label>
                    </div>
                  </div>
                  
                  {form.getValues().reportedToAuthorities && (
                    <div className="pl-6 mt-2">
                      <Label htmlFor="authoritiesDetails" className="text-sm">
                        Details about the report to authorities
                      </Label>
                      <Textarea
                        id="authoritiesDetails"
                        placeholder="Which authorities, case number if available, outcome, etc."
                        rows={2}
                        {...form.register('authoritiesDetails')}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Step 3: Attachments and Final Details */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-medium">Additional Information</h3>
                
                <div>
                  <Label htmlFor="attachments" className="mb-2 block">
                    Upload Photos or Documents (optional)
                  </Label>
                  <div className="border-2 border-dashed rounded-md p-6 text-center bg-gray-50">
                    <Camera className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Drag and drop files here, or click to select files
                    </p>
                    <p className="text-xs text-gray-500 mb-4">
                      Supported formats: JPG, PNG, PDF (Max 5MB each)
                    </p>
                    <Button type="button" variant="outline" onClick={() => document.getElementById('file-upload')?.click()}>
                      <Upload className="h-4 w-4 mr-2" />
                      Select Files
                    </Button>
                    <input
                      id="file-upload"
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,application/pdf"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
                
                {attachments.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm">Uploaded Files:</Label>
                    <div className="grid gap-2">
                      {attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded border">
                          <div className="flex items-center">
                            <FileUp className="h-4 w-4 mr-2 text-primary" />
                            <span className="text-sm truncate max-w-[200px]">{file.name}</span>
                            <span className="text-xs text-gray-500 ml-2">
                              ({Math.round(file.size / 1024)} KB)
                            </span>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => removeAttachment(index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div>
                  <Label htmlFor="additionalNotes">
                    Additional Notes (optional)
                  </Label>
                  <Textarea
                    id="additionalNotes"
                    placeholder="Any other details that might be helpful..."
                    rows={3}
                    {...form.register('additionalNotes')}
                  />
                </div>
                
                <div className="flex items-start space-x-2 mt-2">
                  <Checkbox 
                    id="anonymousReport"
                    checked={form.getValues().anonymousReport}
                    onCheckedChange={(checked) => form.setValue('anonymousReport', checked === true)}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="anonymousReport" className="text-sm font-normal">
                      Submit this report anonymously (your username will not be shown to other users)
                    </Label>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="bg-amber-50 p-4 rounded-md border border-amber-100">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 mr-2" />
                    <div>
                      <h4 className="font-medium text-sm">Important Information</h4>
                      <p className="text-xs text-gray-700 mt-1">
                        This report will be reviewed by our safety team and may be shared with other travelers 
                        on Preto.ai. Please ensure all information provided is accurate and factual. 
                        Misuse of the reporting system may result in account restrictions.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-2 mt-4">
                  <Checkbox 
                    id="agree"
                    checked={form.getValues().agree}
                    onCheckedChange={(checked) => form.setValue('agree', checked === true)}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="agree" className="text-sm font-normal">
                      I confirm that this report is accurate to the best of my knowledge and I agree 
                      to Preto.ai's <a href="#" className="text-primary underline">Community Guidelines</a> 
                      and <a href="/terms" className="text-primary underline">Terms of Service</a>
                      <span className="text-red-500">*</span>
                    </Label>
                  </div>
                </div>
                {form.formState.errors.agree && (
                  <p className="text-red-500 text-xs">{form.formState.errors.agree.message}</p>
                )}
              </div>
            )}
            
            {/* Step 4: Success */}
            {step === 4 && (
              <div className="text-center py-6">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                
                <h2 className="text-xl font-bold mb-2">Report Submitted Successfully</h2>
                <p className="text-gray-600 mb-6">
                  Thank you for helping to keep our community safe. Your report has been received and will be reviewed by our safety team.
                </p>
                
                <div className="bg-primary/5 p-4 rounded-md border border-primary/20 mb-4 text-left">
                  <h3 className="font-medium text-sm mb-1">What happens next?</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li className="flex items-center">
                      <Shield className="h-4 w-4 mr-2 text-primary" />
                      Our safety team will review your report within 24-48 hours
                    </li>
                    <li className="flex items-center">
                      <Shield className="h-4 w-4 mr-2 text-primary" />
                      You may be contacted for additional information if needed
                    </li>
                    <li className="flex items-center">
                      <Shield className="h-4 w-4 mr-2 text-primary" />
                      Verified reports will be anonymously shared with other travelers
                    </li>
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2 justify-center">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Submit Another Report
                  </Button>
                  <Button>
                    <UserRound className="h-4 w-4 mr-2" />
                    View My Reports
                  </Button>
                </div>
              </div>
            )}
          </form>
        </CardContent>
        
        <CardFooter className="flex justify-between border-t pt-4">
          {step < 4 && (
            <>
              <Button 
                variant="outline" 
                onClick={step === 1 ? undefined : goToPreviousStep}
                disabled={step === 1}
              >
                {step === 1 ? 'Cancel' : 'Previous Step'}
              </Button>
              
              <Button 
                onClick={step === 3 ? handleSubmit : goToNextStep}
              >
                {step === 3 ? (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Report
                  </>
                ) : (
                  <>
                    Next Step
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </>
          )}
          
          {step === 4 && (
            <div className="w-full text-center text-xs text-gray-500">
              <a href="#" className="text-primary hover:underline flex items-center justify-center">
                <Eye className="h-3 w-3 mr-1" />
                View Travel Safety Guidelines
              </a>
            </div>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}