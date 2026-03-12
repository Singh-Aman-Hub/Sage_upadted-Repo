import { GraduationCap, Users, MessageCircle, Shield, Target, Heart } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

const values = [
  { icon: Users, title: "Community First", desc: "We believe in the power of peer-to-peer learning and building a strong mentorship community." },
  { icon: Shield, title: "Trust & Safety", desc: "Every mentor is verified. We maintain a safe, respectful environment for all users." },
  { icon: Target, title: "Goal-Oriented", desc: "Our platform is designed to help students achieve tangible academic and career goals." },
  { icon: Heart, title: "Accessible to All", desc: "Quality mentorship should be free and accessible to every student, regardless of background." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-hero">
        <div className="container py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
              <GraduationCap className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-extrabold text-foreground">About EduBridge</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              We're on a mission to bridge the gap between aspiring students and experienced college mentors, making quality guidance accessible to everyone.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-foreground">Our Story</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              EduBridge was born from a simple observation: students preparing for competitive exams and college admissions often lack access to reliable, personalized guidance. While coaching classes provide academic knowledge, they rarely offer the real-world insights that come from someone who has recently navigated the same journey.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We built EduBridge to connect school students (Juniors) with verified college students (Seniors) who can share their experiences, strategies, and support. Our AI-powered matching system ensures every student finds the right mentor for their unique goals.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16">
        <div className="container">
          <h2 className="text-center text-2xl font-bold text-foreground">Our Values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-xl border border-border bg-background p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
                  <v.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-foreground">Built for Students, by Students</h2>
            <p className="mt-4 text-muted-foreground">
              Our team understands the challenges of college preparation because we've been through it ourselves. EduBridge is backed by a robust Spring Boot backend with secure JWT authentication, real-time chat, community forums, and AI-powered mentor matching — all designed to give you the best mentorship experience.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-extrabold text-primary">10K+</div>
                <div className="mt-1 text-sm text-muted-foreground">Students</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-primary">2.5K+</div>
                <div className="mt-1 text-sm text-muted-foreground">Mentors</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-primary">50K+</div>
                <div className="mt-1 text-sm text-muted-foreground">Sessions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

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

export default AboutPage;
