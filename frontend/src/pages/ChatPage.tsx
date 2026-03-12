import { useState } from "react";
import { ArrowLeft, Phone, Video, Info, Paperclip, Smile, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

const contacts = [
  { name: "Priya Sharma", college: "IIT Delhi", lastMsg: "Sure! I can help you with JEE pr...", time: "2 min ago", unread: 2, online: true },
  { name: "Arjun Patel", college: "IIT Bombay", lastMsg: "Good luck with your entrance exam!", time: "1 hour ago", unread: 0, online: true },
  { name: "Sneha Reddy", college: "BITS Pilani", lastMsg: "Let's schedule a call for tomorrow", time: "Yesterday", unread: 0, online: false },
];

const messages = [
  { id: 1, sender: "mentor", text: "Hi! Welcome to EduBridge. I'm Priya, and I'm here to help you with your college preparation journey. How can I assist you today?", time: "06:10 am" },
  { id: 2, sender: "user", text: "Hi Priya! Thank you for accepting my request. I'm preparing for JEE Advanced and need some guidance on study strategy.", time: "06:12 am" },
  { id: 3, sender: "mentor", text: "That's great! JEE Advanced requires a structured approach. Let me share some strategies that worked for me. First, could you tell me about your current preparation level and which subjects you find most challenging?", time: "06:14 am" },
];

const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("");

const ChatPage = () => {
  const [activeContact, setActiveContact] = useState(0);
  const [newMessage, setNewMessage] = useState("");
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className={`${showSidebar ? "flex" : "hidden"} w-full flex-col border-r border-border bg-card md:flex md:w-80`}>
        <div className="flex items-center gap-3 border-b border-border p-4">
          <Link to="/dashboard">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <h2 className="font-semibold text-foreground">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact, i) => (
            <button
              key={contact.name}
              onClick={() => { setActiveContact(i); setShowSidebar(false); }}
              className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-accent ${i === activeContact ? "bg-accent" : ""}`}
            >
              <div className="relative flex-shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {getInitials(contact.name)}
                </div>
                {contact.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-success" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-foreground">{contact.name}</h4>
                  <span className="text-xs text-muted-foreground">{contact.time}</span>
                </div>
                <p className="mt-0.5 truncate text-sm text-muted-foreground">{contact.lastMsg}</p>
              </div>
              {contact.unread > 0 && (
                <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {contact.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className={`${!showSidebar ? "flex" : "hidden"} flex-1 flex-col md:flex`}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
          <div className="flex items-center gap-3">
            <button className="md:hidden" onClick={() => setShowSidebar(true)}>
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {getInitials(contacts[activeContact].name)}
              </div>
              {contacts[activeContact].online && (
                <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-success" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-1">
                <h3 className="font-semibold text-foreground">{contacts[activeContact].name}</h3>
                <CheckCircle className="h-4 w-4 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground">
                {contacts[activeContact].online ? "Online" : "Offline"} • {contacts[activeContact].college}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><Video className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><Info className="h-4 w-4" /></Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                msg.sender === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}>
                <p className="text-sm">{msg.text}</p>
                <p className={`mt-1 text-xs ${msg.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-border bg-card p-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon"><Paperclip className="h-4 w-4" /></Button>
            <Input
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1"
            />
            <Button variant="ghost" size="icon"><Smile className="h-4 w-4" /></Button>
            <Button size="icon" disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
