import { useState } from "react";
import { GraduationCap, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";

const steps = [
  {
    title: "Preferred College Type",
    subtitle: "Select one or more college types you're targeting",
    options: [
      { id: "iit", label: "IITs", desc: "Indian Institutes of Technology" },
      { id: "nit", label: "NITs", desc: "National Institutes of Technology" },
      { id: "bits", label: "BITS", desc: "Birla Institute of Technology" },
      { id: "iiit", label: "IIITs", desc: "Indian Institutes of Information Technology" },
      { id: "other", label: "Other Premier", desc: "Other top engineering colleges" },
    ],
  },
  {
    title: "Preferred Branch",
    subtitle: "Select the branches you're interested in",
    options: [
      { id: "cs", label: "Computer Science", desc: "CS, IT, and related fields" },
      { id: "mech", label: "Mechanical", desc: "Mechanical Engineering" },
      { id: "elec", label: "Electrical", desc: "Electrical & Electronics" },
      { id: "civil", label: "Civil", desc: "Civil Engineering" },
    ],
  },
  {
    title: "Your Goals",
    subtitle: "What do you want help with?",
    options: [
      { id: "entrance", label: "Entrance Exams", desc: "JEE, BITSAT preparation" },
      { id: "counselling", label: "College Counselling", desc: "Branch and college selection" },
      { id: "career", label: "Career Guidance", desc: "Placements and internships" },
      { id: "life", label: "College Life", desc: "Hostel, clubs, and culture" },
    ],
  },
];

const AIMatchingPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, string[]>>({});

  const toggle = (id: string) => {
    const current = selections[currentStep] || [];
    setSelections({
      ...selections,
      [currentStep]: current.includes(id) ? current.filter(s => s !== id) : [...current, id],
    });
  };

  const selected = selections[currentStep] || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container max-w-3xl py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground">Find Your Perfect Mentor</h1>
          <p className="mt-2 text-muted-foreground">
            Answer a few questions and let our AI match you with the ideal mentor.
          </p>
        </div>

        {/* Step indicator */}
        <div className="mt-8 flex items-center justify-center gap-0">
          {steps.map((_, i) => (
            <div key={i} className="flex items-center">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                i <= currentStep ? "bg-primary text-primary-foreground" : "border-2 border-border text-muted-foreground"
              }`}>
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 w-16 ${i < currentStep ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-8 rounded-xl border border-border bg-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">{steps[currentStep].title}</h2>
                <p className="text-sm text-muted-foreground">{steps[currentStep].subtitle}</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {steps[currentStep].options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => toggle(opt.id)}
                  className={`rounded-xl border-2 p-4 text-left transition-colors ${
                    selected.includes(opt.id)
                      ? "border-primary bg-accent"
                      : "border-border bg-card hover:border-muted-foreground/30"
                  }`}
                >
                  <div className="font-semibold text-foreground">{opt.label}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{opt.desc}</div>
                </button>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <Button
                variant="ghost"
                disabled={currentStep === 0}
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <Button
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={selected.length === 0}
                className="gap-2"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AIMatchingPage;
