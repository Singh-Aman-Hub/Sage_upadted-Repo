import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, CheckCircle, Users, MessageCircle, Shield, Target, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

const stats = [
  { value: "10K+", label: "Students Helped" },
  { value: "2.5K+", label: "Verified Mentors" },
  { value: "50K+", label: "Sessions Completed" },
  { value: "95%", label: "Satisfaction Rate" },
];

const features = [
  { icon: Sparkles, title: "AI Mentor Matching", desc: "Our advanced AI analyzes your goals, interests, and aspirations to connect you with the perfect mentor." },
  { icon: MessageCircle, title: "Real-Time Chat", desc: "Instant messaging with your mentors. Get answers when you need them most with WebSocket-powered chat." },
  { icon: Shield, title: "Verified Seniors", desc: "Every mentor is verified through our rigorous process. Learn from students who've walked your path." },
  { icon: Target, title: "Goal Tracking", desc: "Set milestones and track your progress. Your mentor helps you stay accountable and motivated." },
];

const trustPoints = [
  { icon: CheckCircle, text: "Free to get started" },
  { icon: CheckCircle, text: "2,500+ verified mentors" },
  { icon: CheckCircle, text: "24/7 real-time chat" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero">
        <div className="container py-20 text-center md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            AI-Powered Mentorship Platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl"
          >
            Bridge the Gap to{" "}
            <span className="text-primary">Your Dream College</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
          >
            Connect with verified senior mentors who've walked your path. Get personalized guidance, real-time support, and AI-powered recommendations for your college journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/login">
              <Button size="lg" className="gap-2 px-8">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/mentors">
              <Button size="lg" variant="outline" className="px-8">
                Find a Mentor
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6"
          >
            {trustPoints.map((tp) => (
              <div key={tp.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                <tp.icon className="h-4 w-4 text-success" />
                {tp.text}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card">
        <div className="container grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center"
            >
              <div className="text-3xl font-extrabold text-primary md:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-20">
        <div className="container text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
            Why Choose EduBridge
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Everything you need to succeed
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Our platform combines cutting-edge AI with human expertise to provide you with the ultimate mentorship experience.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">EduBridge</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 EduBridge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
