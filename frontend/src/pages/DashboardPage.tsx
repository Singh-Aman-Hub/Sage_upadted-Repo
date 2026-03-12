import { useState } from "react";
import { Users, MessageCircle, Calendar, TrendingUp, Sparkles, Eye, Bell, CheckCircle, MapPin, MessageSquare, GraduationCap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

type Role = "JUNIOR" | "SENIOR";

const juniorStats = [
  { icon: Users, value: "3", label: "Active Mentors" },
  { icon: MessageCircle, value: "28", label: "Messages" },
  { icon: Calendar, value: "12", label: "Sessions" },
  { icon: TrendingUp, value: "78%", label: "Progress" },
];

const seniorStats = [
  { icon: Users, value: "15", label: "Mentees" },
  { icon: MessageCircle, value: "42", label: "Messages" },
  { icon: MessageSquare, value: "8", label: "Forum Replies" },
  { icon: TrendingUp, value: "4.9", label: "Rating" },
];

const recommendedMentors = [
  { name: "Priya Sharma", college: "IIT Delhi", branch: "Computer Science • 4th Year", rating: 4.9, sessions: "120+", online: true },
  { name: "Arjun Patel", college: "IIT Bombay", branch: "Mechanical • 3rd Year", rating: 4.8, sessions: "85+", online: true },
];

const recentChats = [
  { name: "Priya Sharma", message: "Sure! I can help you with JEE pr...", time: "2 min ago", unread: 2 },
  { name: "Arjun Patel", message: "Good luck with your entrance exam!", time: "1 hour ago", unread: 0 },
  { name: "Sneha Reddy", message: "Let's schedule a call for tomorrow", time: "Yesterday", unread: 0 },
];

const enrolledForums = [
  { id: "iit", name: "IIT Elite", posts: 312, unread: 5 },
  { id: "nit", name: "NIT Network", posts: 245, unread: 2 },
  { id: "state", name: "State Colleges Hub", posts: 410, unread: 0 },
];

const incomingRequests = [
  { name: "Rahul Verma", message: "Hi! Can you help me with JEE strategy?", time: "5 min ago" },
  { name: "Ananya Gupta", message: "Need guidance on BITS vs NIT choice", time: "30 min ago" },
];

const pendingForumQuestions = [
  { forum: "IIT Elite", title: "How to prepare for JEE Advanced in 3 months?", replies: 12, time: "2 hours ago" },
  { forum: "NIT Network", title: "Best resources for Physics preparation", replies: 8, time: "1 day ago" },
];

const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("");

const DashboardPage = () => {
  // In production, this comes from auth context
  const [role] = useState<Role>("JUNIOR");
  const stats = role === "JUNIOR" ? juniorStats : seniorStats;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground">
            {role === "JUNIOR" ? "Welcome back, Rahul! 👋" : "Welcome back, Priya! 👋"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {role === "JUNIOR" ? "Here's what's happening with your mentorship journey today." : "Here's your mentoring activity today."}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-xl border border-border bg-card p-5">
              <stat.icon className="h-5 w-5 text-primary" />
              <div className="mt-3 text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {role === "JUNIOR" ? (
              <>
                {/* AI Recommended Mentors */}
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <h2 className="text-lg font-semibold text-foreground">AI Recommended Mentors</h2>
                    </div>
                    <Link to="/ai-matching">
                      <Button variant="outline" size="sm" className="gap-2"><Sparkles className="h-3.5 w-3.5" /> Get New Matches</Button>
                    </Link>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {recommendedMentors.map((mentor, i) => (
                      <div key={mentor.name} className="rounded-xl border border-border bg-card p-5">
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <div className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-primary-foreground ${i === 0 ? "bg-primary" : "bg-primary/80"}`}>
                              {getInitials(mentor.name)}
                            </div>
                            {mentor.online && <div className="absolute -bottom-0.5 -left-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-success" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-1">
                              <h3 className="font-semibold text-foreground">{mentor.name}</h3>
                              <CheckCircle className="h-4 w-4 text-primary" />
                            </div>
                            <p className="text-sm text-primary">{mentor.college}</p>
                            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {mentor.branch}</div>
                          </div>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
                          <div className="text-center"><div className="text-lg font-bold text-foreground">{mentor.rating}</div><div className="text-xs text-muted-foreground">Rating</div></div>
                          <div className="text-center"><div className="text-lg font-bold text-foreground">{mentor.sessions}</div><div className="text-xs text-muted-foreground">Sessions</div></div>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <Button variant="outline" size="sm" className="gap-1.5"><Eye className="h-3.5 w-3.5" /> View</Button>
                          <Link to="/chat"><Button size="sm" className="w-full gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> Chat</Button></Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Enrolled Forums */}
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      <h2 className="text-lg font-semibold text-foreground">Your Forums</h2>
                    </div>
                    <Link to="/forum" className="text-sm text-primary hover:underline">View All</Link>
                  </div>
                  <div className="mt-4 space-y-2">
                    {enrolledForums.map(forum => (
                      <Link to="/forum" key={forum.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-sm">
                        <div>
                          <h4 className="font-medium text-foreground">{forum.name}</h4>
                          <p className="text-xs text-muted-foreground">{forum.posts} posts</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {forum.unread > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">{forum.unread}</span>}
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Incoming Message Requests (Senior) */}
                <div>
                  <div className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Incoming Messages</h2>
                  </div>
                  <div className="mt-4 space-y-3">
                    {incomingRequests.map(req => (
                      <div key={req.name} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{getInitials(req.name)}</div>
                          <div>
                            <h4 className="font-medium text-foreground">{req.name}</h4>
                            <p className="text-sm text-muted-foreground">{req.message}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{req.time}</span>
                          <Link to="/chat"><Button size="sm" className="gap-1"><MessageCircle className="h-3.5 w-3.5" /> Reply</Button></Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Forum Questions to Respond (Senior) */}
                <div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Forum Activity</h2>
                  </div>
                  <div className="mt-4 space-y-3">
                    {pendingForumQuestions.map(q => (
                      <Link to="/forum" key={q.title} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-sm">
                        <div>
                          <span className="text-xs font-medium text-primary">{q.forum}</span>
                          <h4 className="mt-0.5 font-medium text-foreground">{q.title}</h4>
                          <p className="text-xs text-muted-foreground">{q.replies} replies • {q.time}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sidebar — shared */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Recent Chats</h3>
                <Link to="/chat" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="mt-4 space-y-4">
                {recentChats.map(chat => (
                  <Link to="/chat" key={chat.name} className="flex items-start gap-3 group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{getInitials(chat.name)}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-foreground group-hover:text-primary">{chat.name}</h4>
                        <span className="text-xs text-muted-foreground">{chat.time}</span>
                      </div>
                      <p className="mt-0.5 truncate text-sm text-muted-foreground">{chat.message}</p>
                    </div>
                    {chat.unread > 0 && <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{chat.unread}</div>}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground">Quick Actions</h3>
              <div className="mt-3 space-y-2">
                {role === "JUNIOR" && (
                  <Link to="/ai-matching">
                    <Button variant="outline" className="w-full justify-start gap-2"><Sparkles className="h-4 w-4 text-primary" /> AI Mentor Matching</Button>
                  </Link>
                )}
                <Link to="/mentors">
                  <Button variant="outline" className="w-full justify-start gap-2"><Users className="h-4 w-4 text-primary" /> Browse All Mentors</Button>
                </Link>
                <Link to="/forum">
                  <Button variant="outline" className="w-full justify-start gap-2"><MessageSquare className="h-4 w-4 text-primary" /> Community Forums</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
