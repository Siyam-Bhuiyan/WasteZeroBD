"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  Coins,
  Gift,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Save,
  Trophy,
  Truck,
  X,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { getUserByEmail, updateUser, getUserCertificateStats } from "@/utils/db/actions";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/app/StatCard";
import { LOGOUT_EVENT } from "@/lib/events";
import { Avatar } from "@/components/app/Avatar";
import { useProfileImage } from "@/lib/profileImage";

function Detail({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-ink-50/60 p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lime-600 text-white shadow-sm">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-ink-400">{label}</p>
        <p className="mt-0.5 truncate text-sm font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [missing, setMissing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bio: "",
    phone: "",
    location: "",
    joinDate: "",
    totalPoints: 0,
    wastesReported: 0,
    wastesCollected: 0,
  });
  const router = useRouter();
  const photo = useProfileImage();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const email = localStorage.getItem("userEmail");
        const userData = email ? await getUserByEmail(email) : null;
        if (userData) {
          // Bio, phone and location are not stored yet, so they are usually empty
          const extra = userData as typeof userData & { bio?: string; phone?: string; location?: string };
          setUser(userData);
          setFormData({
            name: userData.name || "",
            email: userData.email || "",
            bio: extra.bio || "",
            phone: extra.phone || "",
            location: extra.location || "",
            joinDate: "",
            totalPoints: 0,
            wastesReported: 0,
            wastesCollected: 0,
          });
          const stats = await getUserCertificateStats(userData.id);
          setFormData((prev) => ({
            ...prev,
            totalPoints: stats.points,
            wastesReported: stats.reportedWastes,
            wastesCollected: stats.collectedWastes,
          }));
        } else {
          setMissing(true);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        toast.error("Failed to load user data.");
      }
    };
    fetchUser();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateProfile = async () => {
    try {
      setLoading(true);
      const saved = await updateUser(user.id, formData);
      setUser((prev: any) => ({ ...prev, name: saved.name }));
      setFormData((prev) => ({ ...prev, name: saved.name }));
      localStorage.setItem("userName", saved.name);
      setEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData((prev) => ({ ...prev, name: user.name }));
    setEditing(false);
  };

  const handleLogout = () => {
    // Sign out of Web3Auth too (the header listens for this)
    window.dispatchEvent(new Event(LOGOUT_EVENT));
    localStorage.clear();
    router.push("/user");
  };

  if (missing) {
    return (
      <div className="mx-auto mt-16 max-w-md text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-lime-600 text-white">
          <BadgeCheck className="h-7 w-7" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-semibold">Log in to see your profile</h1>
        <p className="mt-2 text-sm text-ink-500">Use the Login button at the top of the page.</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-6 pt-2" aria-label="Loading user data...">
        <div className="skeleton h-60 rounded-4xl" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-32 rounded-3xl" />
          ))}
        </div>
        <div className="skeleton h-72 rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-2">
      {/* Identity */}
      <section className="surface overflow-hidden">
        <div className="relative isolate h-36 overflow-hidden bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 sm:h-44">
          <div className="absolute inset-0 -z-10 bg-grid opacity-70" />
          <div className="absolute -right-10 -top-24 -z-10 h-72 w-72 rounded-full bg-lime-300/30 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />
        </div>
        <div className="flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-end sm:px-8">
          <div className="relative z-10 -mt-14">
            <Avatar
              src={photo || user.avatar}
              name={user.name}
              className="h-28 w-28 rounded-[2rem] font-display text-4xl font-semibold shadow-lift ring-[6px] ring-white"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate font-display text-3xl font-semibold tracking-tight">{user.name}</h1>
              <span className="chip bg-lime-100 text-ink-700">
                <BadgeCheck className="h-3.5 w-3.5" /> Eco Warrior
              </span>
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-500">
              <span className="flex items-center gap-1.5">
                <Mail className="h-4 w-4" />
                {user.email}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                Joined {new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </span>
            </p>
          </div>
          {!editing && (
            <Button onClick={() => setEditing(true)} variant="outline">
              <Pencil />
              Edit Profile
            </Button>
          )}
        </div>
      </section>

      {/* Activity */}
      <section>
        <h2 className="mb-4 font-display text-xl font-semibold tracking-tight">Activity Stats</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Total Points" value={formData.totalPoints} icon={Coins} tone="amber" hint="Your current balance" />
          <StatCard label="Wastes Reported" value={formData.wastesReported} icon={MapPin} tone="emerald" hint="Spots you flagged" />
          <StatCard label="Wastes Collected" value={formData.wastesCollected} icon={Truck} tone="sky" hint="Pickups you verified" />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        {/* Details */}
        <section className="surface p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight">Profile Details</h2>
              <p className="text-sm text-ink-500">{editing ? "Only your name can be changed for now." : "How you appear on WasteZero."}</p>
            </div>
          </div>

          {!editing ? (
            <div className="grid gap-3 md:grid-cols-2">
              <Detail label="Full Name" value={formData.name} icon={BadgeCheck} />
              <Detail label="Email" value={formData.email} icon={Mail} />
              <Detail label="Phone" value={formData.phone || "Not provided"} icon={Phone} />
              <Detail label="Location" value={formData.location || "Not provided"} icon={MapPin} />
              <div className="rounded-2xl bg-ink-50/60 p-4 md:col-span-2">
                <p className="text-xs font-semibold text-ink-400">Bio</p>
                <p className="mt-1 text-sm text-ink">{formData.bio || "No bio provided"}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="field"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="email">Email</label>
                  <input id="email" type="email" name="email" value={formData.email} disabled className="field" />
                </div>
                <div>
                  <label className="field-label" htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Cannot be saved yet"
                    disabled
                    className="field"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="location">Location</label>
                  <input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Cannot be saved yet"
                    disabled
                    className="field"
                  />
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="bio">Bio</label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Cannot be saved yet"
                  disabled
                  rows={4}
                  className="field resize-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={handleUpdateProfile} disabled={loading}>
                  <Save />
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
                <Button onClick={handleCancel} variant="ghost">
                  <X />
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Shortcuts and logout */}
        <aside className="space-y-6">
          <div className="surface p-6">
            <h2 className="font-display text-lg font-semibold tracking-tight">Shortcuts</h2>
            <div className="mt-4 space-y-1">
              {[
                { href: "/user/rewards", icon: Gift, label: "Redeem rewards", className: "bg-lime-600 text-white" },
                { href: "/user/leaderboard", icon: Trophy, label: "See your rank", className: "bg-lime-100 text-lime-700" },
                { href: "/user/certificate/questions", icon: BadgeCheck, label: "Get certified", className: "bg-lime-600 text-white" },
              ].map(({ href, icon: Icon, label, className }) => (
                <Link key={href} href={href} className="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-ink-50">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${className}`}>
                    <Icon className="h-[1.125rem] w-[1.125rem]" />
                  </span>
                  <span className="flex-1 text-sm font-semibold">{label}</span>
                  <ChevronRight className="h-4 w-4 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              ))}
            </div>
          </div>
          <div className="surface p-6">
            <h2 className="font-display text-lg font-semibold tracking-tight">Session</h2>
            <p className="mt-1 text-sm text-ink-500">Sign out of WasteZero on this device.</p>
            <Button onClick={handleLogout} variant="outline" className="mt-4 w-full">
              <LogOut />
              Logout
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
