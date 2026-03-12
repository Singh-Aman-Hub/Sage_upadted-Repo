import { useState } from "react";
import { MessageSquare, ThumbsUp, Clock, Plus, Search, User, Users, LogIn, LogOut, ChevronRight, GraduationCap, Trophy, Building2, Landmark, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";

interface Forum {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  members: number;
  posts: number;
  joined: boolean;
  category: string;
}

interface ForumPost {
  id: string;
  forumId: string;
  title: string;
  content: string;
  authorName: string;
  createdAt: string;
  commentsCount: number;
  likes: number;
}

const allForums: Forum[] = [
  { id: "iit", name: "IIT Elite", description: "Community for all IIT aspirants and students — IIT Delhi, Bombay, Madras, Kanpur & more", icon: GraduationCap, members: 4520, posts: 312, joined: true, category: "Premier" },
  { id: "nit", name: "NIT Network", description: "Connect with NIT students across India — Trichy, Warangal, Surathkal & all NITs", icon: Landmark, members: 3800, posts: 245, joined: true, category: "Premier" },
  { id: "bits", name: "BITS Connect", description: "Forum for BITS Pilani, Goa & Hyderabad campuses", icon: Building2, members: 2100, posts: 178, joined: false, category: "Premier" },
  { id: "srm", name: "SRM Family", description: "Community for all SRM Institute colleges — KTR, Ramapuram, Vadapalani & more", icon: Building2, members: 3200, posts: 201, joined: false, category: "Private" },
  { id: "state", name: "State Colleges Hub", description: "Forum for state government engineering colleges across all states", icon: Globe, members: 5100, posts: 410, joined: true, category: "Government" },
  { id: "sports", name: "Sports Scholars", description: "For students with sports scholarships — share tips, openings & experiences", icon: Trophy, members: 980, posts: 67, joined: false, category: "Scholarship" },
];

const forumPosts: ForumPost[] = [
  { id: "1", forumId: "iit", title: "How to prepare for JEE Advanced in 3 months?", content: "I have 3 months left and I'm scoring around 150 in mocks. What strategy should I follow?", authorName: "Rahul Verma", createdAt: "2 hours ago", commentsCount: 12, likes: 24 },
  { id: "2", forumId: "iit", title: "College life at IIT Delhi - AMA", content: "I'm a 3rd year CS student at IIT Delhi. Ask me anything about campus life, placements, or academics!", authorName: "Priya Sharma", createdAt: "2 days ago", commentsCount: 45, likes: 67 },
  { id: "3", forumId: "nit", title: "BITS vs NIT — Which is better for CS?", content: "Got BITS Pilani CS and NIT Trichy CS. Confused about which to choose.", authorName: "Ananya Gupta", createdAt: "5 hours ago", commentsCount: 18, likes: 31 },
  { id: "4", forumId: "nit", title: "Best resources for Physics preparation", content: "Can someone recommend good YouTube channels and books for JEE Physics?", authorName: "Vikram Singh", createdAt: "1 day ago", commentsCount: 8, likes: 15 },
  { id: "5", forumId: "state", title: "Tips for managing stress during entrance exams", content: "Feeling overwhelmed with preparation. How do you all manage stress?", authorName: "Sneha Reddy", createdAt: "3 days ago", commentsCount: 22, likes: 41 },
];

const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("");

type Tab = "my-forums" | "discover";

const ForumPage = () => {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("my-forums");
  const [activeForum, setActiveForum] = useState<string | null>(null);
  const [forums, setForums] = useState(allForums);

  const toggleJoin = (forumId: string) => {
    setForums(prev => prev.map(f => f.id === forumId ? { ...f, joined: !f.joined } : f));
  };

  const displayedForums = forums.filter(f => {
    const matchesTab = activeTab === "my-forums" ? f.joined : true;
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.description.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const selectedForum = forums.find(f => f.id === activeForum);
  const selectedPosts = forumPosts.filter(p => p.forumId === activeForum);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-8">
        <AnimatePresence mode="wait">
          {activeForum && selectedForum ? (
            <motion.div key="forum-detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              {/* Forum detail view */}
              <button onClick={() => setActiveForum(null)} className="mb-4 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                ← Back to forums
              </button>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <selectedForum.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">{selectedForum.name}</h1>
                    <p className="text-sm text-muted-foreground">{selectedForum.members.toLocaleString()} members • {selectedForum.posts} posts</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant={selectedForum.joined ? "outline" : "default"} onClick={() => toggleJoin(selectedForum.id)} className="gap-2">
                    {selectedForum.joined ? <><LogOut className="h-4 w-4" /> Leave</> : <><LogIn className="h-4 w-4" /> Join</>}
                  </Button>
                  {selectedForum.joined && (
                    <Button className="gap-2"><Plus className="h-4 w-4" /> New Post</Button>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {selectedPosts.length === 0 && (
                  <div className="rounded-xl border border-border bg-card p-12 text-center text-muted-foreground">
                    No posts yet in this forum. Be the first to start a discussion!
                  </div>
                )}
                {selectedPosts.map((post, i) => (
                  <motion.div key={post.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {getInitials(post.authorName)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-foreground hover:text-primary transition-colors">{post.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{post.content}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.authorName}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.createdAt}</span>
                          <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {post.commentsCount} comments</span>
                          <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" /> {post.likes}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="forum-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Community Forums</h1>
                  <p className="mt-1 text-muted-foreground">Join college communities, ask questions & share experiences</p>
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-6 flex gap-1 rounded-lg bg-muted p-1 w-fit">
                <button onClick={() => setActiveTab("my-forums")} className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${activeTab === "my-forums" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                  My Forums
                </button>
                <button onClick={() => setActiveTab("discover")} className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${activeTab === "discover" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                  Discover
                </button>
              </div>

              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder={activeTab === "discover" ? "Search all forums..." : "Search your forums..."} className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {displayedForums.map((forum, i) => (
                  <motion.div key={forum.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="group rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <forum.icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{forum.category}</span>
                    </div>
                    <h3 className="mt-3 font-semibold text-foreground">{forum.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{forum.description}</p>
                    <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {forum.members.toLocaleString()}</span>
                      <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {forum.posts} posts</span>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => setActiveForum(forum.id)}>
                        <ChevronRight className="h-3.5 w-3.5" /> Open
                      </Button>
                      <Button variant={forum.joined ? "secondary" : "default"} size="sm" className="gap-1" onClick={() => toggleJoin(forum.id)}>
                        {forum.joined ? <><LogOut className="h-3.5 w-3.5" /> Leave</> : <><LogIn className="h-3.5 w-3.5" /> Join</>}
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {displayedForums.length === 0 && (
                <div className="mt-12 text-center text-muted-foreground">
                  {activeTab === "my-forums" ? "You haven't joined any forums yet. Switch to Discover to find communities!" : "No forums found matching your search."}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ForumPage;
