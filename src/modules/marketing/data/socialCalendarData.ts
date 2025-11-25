import { Facebook, Instagram, Linkedin, Twitter, Youtube, Video, MessageCircle } from "lucide-react";

export const socialChannels = [
  { id: "facebook", name: "Facebook", icon: Facebook, color: "#1877F2" },
  { id: "instagram", name: "Instagram", icon: Instagram, color: "#E4405F" },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "#0A66C2" },
  { id: "twitter", name: "Twitter/X", icon: Twitter, color: "#000000" },
  { id: "tiktok", name: "TikTok", icon: Video, color: "#000000" },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "#FF0000" },
  { id: "threads", name: "Threads", icon: MessageCircle, color: "#000000" },
];

export const statusFilters = [
  { id: "scheduled", label: "Scheduled", color: "#0A66C2" },
  { id: "draft", label: "Draft", color: "#666666" },
  { id: "published", label: "Published", color: "#16A34A" },
];

export type SocialPost = {
  id: string;
  date: Date;
  time: string;
  channels: string[];
  text: string;
  mediaUrl?: string;
  status: "scheduled" | "draft" | "published";
};

// Mock data for demonstration
export const mockPosts: SocialPost[] = [
  {
    id: "1",
    date: new Date(2025, 10, 20, 8, 30),
    time: "08:30 AM",
    channels: ["facebook", "instagram"],
    text: "Discover our new luxury residential project in the heart of Milan. Modern design meets Italian elegance. 🏠✨",
    mediaUrl: "/placeholder.svg",
    status: "scheduled",
  },
  {
    id: "2",
    date: new Date(2025, 10, 22, 14, 0),
    time: "02:00 PM",
    channels: ["linkedin"],
    text: "Construction update: Phase 2 completed ahead of schedule! Our team's dedication to quality and efficiency continues to set new standards.",
    status: "scheduled",
  },
  {
    id: "3",
    date: new Date(2025, 10, 18, 10, 0),
    time: "10:00 AM",
    channels: ["instagram", "twitter"],
    text: "Behind the scenes at our latest development. Watch as we transform vision into reality.",
    mediaUrl: "/placeholder.svg",
    status: "published",
  },
  {
    id: "4",
    date: new Date(2025, 10, 25, 16, 30),
    time: "04:30 PM",
    channels: ["facebook", "linkedin", "instagram"],
    text: "Open house this weekend! Come experience luxury living in our flagship property. DM for exclusive viewing appointments.",
    status: "scheduled",
  },
  {
    id: "5",
    date: new Date(2025, 10, 19, 9, 0),
    time: "09:00 AM",
    channels: ["youtube"],
    text: "New video: Virtual tour of our completed Marina Bay project. Experience the stunning waterfront views.",
    mediaUrl: "/placeholder.svg",
    status: "draft",
  },
  {
    id: "6",
    date: new Date(2025, 10, 28, 11, 0),
    time: "11:00 AM",
    channels: ["instagram", "threads"],
    text: "Sustainability in construction: How we're building a greener future, one project at a time. 🌱",
    status: "scheduled",
  },
  {
    id: "7",
    date: new Date(2025, 10, 21, 15, 0),
    time: "03:00 PM",
    channels: ["linkedin"],
    text: "Proud to announce our latest partnership with leading architects for the Downtown Tower project.",
    status: "scheduled",
  },
];
