"use client";
import React, { useState, useEffect } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  MapPin,
  PackageCheck,
  Search,
  ShieldCheck,
  Truck,
  Weight,
  X,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/app/PageHeader";
import { EmptyState } from "@/components/app/EmptyState";
import { Dropzone } from "@/components/app/Dropzone";
import { toast } from "react-hot-toast";
import {
  getWasteCollectionTasks,
  updateTaskStatus,
  saveReward,
  saveCollectedWaste,
  getUserByEmail,
} from "@/utils/db/actions";
import { analyzeWaste } from "@/utils/ai";
import { cn } from "@/lib/utils";
import { wasteTone } from "@/lib/waste";

type CollectionTask = {
  id: number;
  location: string;
  wasteType: string;
  amount: string;
  status: "pending" | "in_progress" | "completed" | "verified";
  date: string;
  collectorId: number | null;
};

const ITEMS_PER_PAGE = 9;

const filters = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "verified", label: "Verified" },
] as const;

export default function CollectPage() {
  const [tasks, setTasks] = useState<CollectionTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [user, setUser] = useState<{
    id: number;
    email: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    const fetchUserAndTasks = async () => {
      setLoading(true);
      try {
        // Fetch user
        const userEmail = localStorage.getItem("userEmail");
        if (userEmail) {
          const fetchedUser = await getUserByEmail(userEmail);
          if (fetchedUser) {
            setUser(fetchedUser);
          } else {
            toast.error("User not found. Please log in again.");
          }
        } else {
          toast.error("User not logged in. Please log in.");
        }

        // Fetch tasks
        const fetchedTasks = await getWasteCollectionTasks();
        setTasks(fetchedTasks as CollectionTask[]);
      } catch (error) {
        console.error("Error fetching user and tasks:", error);
        toast.error("Failed to load user data and tasks. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndTasks();
  }, []);

  const [selectedTask, setSelectedTask] = useState<CollectionTask | null>(null);
  const [verificationImage, setVerificationImage] = useState<string | null>(
    null
  );
  const [verificationStatus, setVerificationStatus] = useState<
    "idle" | "verifying" | "success" | "failure"
  >("idle");
  const [verificationResult, setVerificationResult] = useState<{
    wasteTypeMatch: boolean;
    quantityMatch: boolean;
    confidence: number;
  } | null>(null);
  const [reward, setReward] = useState<number | null>(null);

  const handleStatusChange = async (
    taskId: number,
    newStatus: CollectionTask["status"]
  ) => {
    if (!user) {
      toast.error("Please log in to collect waste.");
      return;
    }

    try {
      const updatedTask = await updateTaskStatus(taskId, newStatus, user.id);
      if (updatedTask) {
        setTasks((current) =>
          current.map((task) =>
            task.id === taskId
              ? { ...task, status: newStatus, collectorId: user.id }
              : task
          )
        );
        toast.success("Task status updated successfully");
      } else {
        toast.error("Failed to update task status. Please try again.");
      }
    } catch (error) {
      console.error("Error updating task status:", error);
      toast.error("Failed to update task status. Please try again.");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVerificationImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVerify = async () => {
    if (!selectedTask || !verificationImage || !user) {
      toast.error("Missing required information for verification.");
      return;
    }

    setVerificationStatus("verifying");

    try {
      const parsedResult = await analyzeWaste("verify", verificationImage, {
        wasteType: selectedTask.wasteType,
        amount: selectedTask.amount,
      });
      setVerificationResult({
        wasteTypeMatch: parsedResult.wasteTypeMatch,
        quantityMatch: parsedResult.quantityMatch,
        confidence: parsedResult.confidence,
      });
      setVerificationStatus("success");

      if (
        parsedResult.wasteTypeMatch &&
        parsedResult.quantityMatch &&
        parsedResult.confidence > 0.7
      ) {
        await handleStatusChange(selectedTask.id, "verified");
        const earnedReward = Math.floor(Math.random() * 50) + 10; // Random reward between 10 and 59

        // Save the reward
        await saveReward(user.id, earnedReward);

        // Save the collected waste
        await saveCollectedWaste(selectedTask.id, user.id, parsedResult);

        setReward(earnedReward);
        toast.success(
          `Verification successful! You earned ${earnedReward} tokens!`,
          {
            duration: 5000,
            position: "top-center",
          }
        );
      } else {
        toast.error(
          "Verification failed. The collected waste does not match the reported waste.",
          {
            duration: 5000,
            position: "top-center",
          }
        );
      }
    } catch (error) {
      console.error("Error verifying waste:", error);
      setVerificationStatus("failure");
    }
  };

  const closeModal = () => {
    setSelectedTask(null);
    setVerificationImage(null);
    setVerificationStatus("idle");
    setVerificationResult(null);
    setReward(null);
  };

  const filteredTasks = tasks.filter(
    (task) =>
      task.location.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (statusFilter === "all" || task.status === statusFilter)
  );

  const pageCount = Math.max(1, Math.ceil(filteredTasks.length / ITEMS_PER_PAGE));
  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const counts = {
    pending: tasks.filter((t) => t.status === "pending").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    verified: tasks.filter((t) => t.status === "verified").length,
  };

  const matched =
    verificationResult &&
    verificationResult.wasteTypeMatch &&
    verificationResult.quantityMatch &&
    verificationResult.confidence > 0.7;

  return (
    <div>
      <PageHeader
        eyebrow="Earn 10–59 points per pickup"
        icon={Truck}
        title="Collection Tasks"
        description="Pick a reported spot, collect the waste, then verify it with a photo to earn points."
        actions={
          <div className="flex gap-2">
            {[
              { label: "Pending", value: counts.pending, className: "bg-lime-600 text-white" },
              { label: "In progress", value: counts.in_progress, className: "bg-lime-600 text-white" },
              { label: "Verified", value: counts.verified, className: "bg-lime-600 text-white" },
            ].map((s) => (
              <div key={s.label} className="surface px-4 py-3 text-center">
                <p className="font-display text-xl font-semibold tabular-nums">{loading ? "–" : s.value}</p>
                <p className={cn("chip mt-1 px-2 py-0.5 text-[0.6875rem]", s.className)}>{s.label}</p>
              </div>
            ))}
          </div>
        }
      />

      {/* Search and filters */}
      <div className="surface mb-6 flex flex-col gap-3 p-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-ink-400" />
          <Input
            type="text"
            placeholder="Search by area..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="border-transparent bg-ink-50/70 pl-11 focus:bg-white"
          />
        </div>
        <div className="flex gap-1 overflow-x-auto rounded-2xl bg-ink-50/70 p-1 scrollbar-none">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => {
                setStatusFilter(f.value);
                setCurrentPage(1);
              }}
              className={cn(
                "whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition",
                statusFilter === f.value ? "bg-white text-ink shadow-soft" : "text-ink-500 hover:text-ink"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="surface space-y-4 p-5">
              <div className="flex justify-between">
                <span className="skeleton h-6 w-24 rounded-full" />
                <span className="skeleton h-4 w-20" />
              </div>
              <span className="skeleton block h-5 w-4/5" />
              <span className="skeleton block h-4 w-1/2" />
              <span className="skeleton block h-10 w-full rounded-full" />
            </div>
          ))}
        </div>
      ) : paginatedTasks.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No tasks found"
          description={searchTerm ? `Nothing matches “${searchTerm}”. Try another area.` : "There are no collection tasks here right now."}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {paginatedTasks.map((task) => (
            <article
              key={task.id}
              className="surface group flex flex-col p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex items-center justify-between gap-3">
                <StatusBadge status={task.status} />
                <span className="flex items-center gap-1.5 text-xs font-medium text-ink-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {task.date}
                </span>
              </div>

              <h3 className="mt-4 flex items-start gap-2 font-sans text-[0.9375rem] font-semibold leading-snug text-ink">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-700" />
                <span className="line-clamp-2">{task.location}</span>
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className={cn("chip capitalize", wasteTone(task.wasteType))}>{task.wasteType}</span>
                <span className="chip bg-ink-50 text-ink-600">
                  <Weight className="h-3.5 w-3.5" />
                  {task.amount}
                </span>
              </div>

              <div className="mt-auto pt-5">
                {task.status === "pending" && (
                  <Button onClick={() => handleStatusChange(task.id, "in_progress")} className="w-full">
                    <Truck />
                    Start Collection
                  </Button>
                )}
                {task.status === "in_progress" && task.collectorId === user?.id && (
                  <Button onClick={() => setSelectedTask(task)} variant="brand" className="w-full">
                    <ShieldCheck />
                    Complete & Verify
                  </Button>
                )}
                {task.status === "in_progress" && task.collectorId !== user?.id && (
                  <p className="rounded-full bg-ink-50 py-2.5 text-center text-xs font-semibold text-ink-400">
                    Another collector is on it
                  </p>
                )}
                {(task.status === "verified" || task.status === "completed") && (
                  <p className="flex items-center justify-center gap-1.5 rounded-full bg-lime-50 py-2.5 text-xs font-semibold text-ink-700">
                    <PackageCheck className="h-4 w-4" /> Collected
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && filteredTasks.length > ITEMS_PER_PAGE && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            variant="outline"
          >
            <ChevronLeft />
            Previous
          </Button>
          <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-600 ring-1 ring-ink-900/10">
            Page {currentPage} of {pageCount}
          </span>
          <Button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, pageCount))}
            disabled={currentPage === pageCount}
            variant="outline"
          >
            Next
            <ChevronRight />
          </Button>
        </div>
      )}

      {/* Verification Modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm animate-in fade-in-0" onClick={closeModal} />
          <div className="surface relative max-h-[92vh] w-full max-w-xl overflow-y-auto p-6 shadow-lift animate-in fade-in-0 zoom-in-95 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">Verify Collection</h3>
                <p className="mt-1 text-sm text-ink-500">
                  Upload a photo of the waste you collected. AI checks it against the report.
                </p>
              </div>
              <Button variant="ghost" size="icon" onClick={closeModal} aria-label="Close" className="-mr-2 -mt-1 shrink-0">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 rounded-2xl bg-ink-50/70 p-3 text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-ink-600">
                <MapPin className="h-3.5 w-3.5 text-ink-700" />
                <span className="line-clamp-1">{selectedTask.location}</span>
              </span>
              <span className={cn("chip capitalize", wasteTone(selectedTask.wasteType))}>{selectedTask.wasteType}</span>
              <span className="chip bg-white text-ink-600">{selectedTask.amount}</span>
            </div>

            <div className="mt-5 space-y-5">
              <Dropzone
                id="verification-image"
                onChange={handleImageUpload}
                preview={verificationImage}
                onClear={() => setVerificationImage(null)}
                title="Upload verification image"
              />

              <Button
                onClick={handleVerify}
                variant="brand"
                size="lg"
                className="w-full"
                disabled={!verificationImage || verificationStatus === "verifying"}
              >
                {verificationStatus === "verifying" ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <ShieldCheck />
                    Verify Collection
                  </>
                )}
              </Button>

              {verificationStatus === "success" && verificationResult && (
                <div
                  className={cn(
                    "rounded-2xl p-4 ring-1 animate-in fade-in-0 slide-in-from-bottom-1",
                    matched ? "bg-lime-50 ring-lime-100" : "bg-lime-50 ring-lime-100"
                  )}
                >
                  <div className={cn("flex items-center gap-2 font-semibold", matched ? "text-ink-700" : "text-ink-700")}>
                    {matched ? <CheckCircle2 className="h-5 w-5 text-ink-700" /> : <XCircle className="h-5 w-5 text-ink-700" />}
                    {matched ? "Verification Successful" : "Verification finished: it does not match"}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
                    <p>
                      <span className="block text-xs text-ink-500">Waste Type Match</span>
                      <span className="font-semibold">{verificationResult.wasteTypeMatch ? "Yes" : "No"}</span>
                    </p>
                    <p>
                      <span className="block text-xs text-ink-500">Quantity Match</span>
                      <span className="font-semibold">{verificationResult.quantityMatch ? "Yes" : "No"}</span>
                    </p>
                    <p>
                      <span className="block text-xs text-ink-500">Confidence</span>
                      <span className="font-semibold">{(verificationResult.confidence * 100).toFixed(0)}%</span>
                    </p>
                  </div>
                  {reward !== null && matched && (
                    <p className="mt-3 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-ink-700">
                      +{reward} points added to your balance
                    </p>
                  )}
                </div>
              )}

              {verificationStatus === "failure" && (
                <p className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-800 ring-1 ring-rose-100">
                  Verification could not run. Please try again.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const StatusBadge = ({ status }: { status: CollectionTask["status"] }) => {
  const config = {
    pending: { color: "bg-lime-100 text-ink ring-lime-500/70", icon: Clock },
    in_progress: { color: "bg-lime-100 text-ink ring-lime-500/70", icon: Truck },
    completed: { color: "bg-lime-100 text-ink ring-lime-500/70", icon: CheckCircle2 },
    verified: { color: "bg-lime-100 text-ink ring-lime-500/70", icon: ShieldCheck },
  };

  const { color, icon: Icon } = config[status] ?? config.pending;

  return (
    <span className={cn("chip capitalize ring-1", color)}>
      <Icon className="h-3.5 w-3.5" />
      {status.replace("_", " ")}
    </span>
  );
};
