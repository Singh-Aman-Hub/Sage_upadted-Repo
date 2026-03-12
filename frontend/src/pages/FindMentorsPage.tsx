import { useState } from "react";
import { Search, Eye, MessageCircle, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

const mentors = [
  { name: "Priya Sharma", college: "IIT Delhi", branch: "Computer Science", year: "4th Year", rating: 4.9, sessions: "120+", online: true },
  { name: "Arjun Patel", college: "IIT Bombay", branch: "Mechanical", year: "3rd Year", rating: 4.8, sessions: "85+", online: true },
  { name: "Sneha Reddy", college: "BITS Pilani", branch: "Electronics", year: "4th Year", rating: 4.7, sessions: "65+", online: true },
  { name: "Vikram Singh", college: "NIT Trichy", branch: "Civil Engineering", year: "4th Year", rating: 4.6, sessions: "45+", online: true },
  { name: "Kavya Menon", college: "IIT Madras", branch: "Computer Science", year: "4th Year", rating: 4.9, sessions: "98+", online: true },
  { name: "Rohit Kumar", college: "IIT Kanpur", branch: "Electrical", year: "3rd Year", rating: 4.5, sessions: "32+", online: false },
  { name: "Ananya Gupta", college: "IIIT Hyderabad", branch: "Computer Science", year: "4th Year", rating: 4.8, sessions: "76+", online: true },
  { name: "Aditya Sharma", college: "NIT Warangal", branch: "Mechanical", year: "4th Year", rating: 4.7, sessions: "54+", online: false },
];

const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("");
const avatarColors = [
  "bg-primary", "bg-brand-dark", "bg-success", "bg-destructive",
  "bg-accent-foreground", "bg-primary", "bg-brand-dark", "bg-success",
];

const FindMentorsPage = () => {
  const [search, setSearch] = useState("");
  const [onlineOnly, setOnlineOnly] = useState(false);

  const filtered = mentors.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.college.toLowerCase().includes(search.toLowerCase());
    const matchOnline = !onlineOnly || m.online;
    return matchSearch && matchOnline;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-8">
        {/* Filters */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or college..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select>
              <SelectTrigger><SelectValue placeholder="All Colleges" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Colleges</SelectItem>
                <SelectItem value="iit">IITs</SelectItem>
                <SelectItem value="nit">NITs</SelectItem>
                <SelectItem value="bits">BITS</SelectItem>
                <SelectItem value="iiit">IIITs</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <Select>
              <SelectTrigger className="w-48"><SelectValue placeholder="All Branches" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                <SelectItem value="cs">Computer Science</SelectItem>
                <SelectItem value="mech">Mechanical</SelectItem>
                <SelectItem value="elec">Electrical</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant={onlineOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setOnlineOnly(!onlineOnly)}
              className="gap-2"
            >
              <div className={`h-2 w-2 rounded-full ${onlineOnly ? "bg-primary-foreground" : "bg-success"}`} />
              Online Only
            </Button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> mentors
          </p>
        </div>

        {/* Mentor Grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((mentor, i) => (
            <motion.div
              key={mentor.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-lg"
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-primary-foreground ${avatarColors[i % avatarColors.length]}`}>
                    {getInitials(mentor.name)}
                  </div>
                  {mentor.online && (
                    <div className="absolute -bottom-0.5 -left-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-success" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <h3 className="truncate font-semibold text-foreground">{mentor.name}</h3>
                    <CheckCircle className="h-4 w-4 flex-shrink-0 text-primary" />
                  </div>
                  <p className="text-sm text-primary">{mentor.college}</p>
                  <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {mentor.branch} • {mentor.year}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-foreground">{mentor.rating}</div>
                  <div className="text-xs text-muted-foreground">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-foreground">{mentor.sessions}</div>
                  <div className="text-xs text-muted-foreground">Sessions</div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Eye className="h-3.5 w-3.5" /> View
                </Button>
                <Link to="/chat">
                  <Button size="sm" className="w-full gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5" /> Chat
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FindMentorsPage;
