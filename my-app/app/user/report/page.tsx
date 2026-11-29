"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { Dropzone } from "@/components/app/Dropzone";
import { analyzeWaste } from "@/utils/ai";
import { uploadImage } from "@/utils/uploadImage";
import {
  createUser,
  getUserByEmail,
  createReport,
  getRecentReports,
} from "@/utils/db/actions";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import type { Map as LeafletMap } from "leaflet";

// The parts of a leaflet-geosearch result that the map uses
type SearchResult = { x: number; y: number; label: string };
import { cn } from "@/lib/utils";
import { wasteTone } from "@/lib/waste";

// Dynamically import the Map component with no SSR
const MapComponent = dynamic(() => import("@/components/Map"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-ink-50">
      <Loader2 className="h-7 w-7 animate-spin text-ink-300" />
    </div>
  ),
});

interface Report {
  id: number;
  location: string;
  wasteType: string;
  amount: string;
  createdAt: string;
}

function Step({
  n,
  title,
  description,
  done,
  children,
}: {
  n: number;
  title: string;
  description: string;
  done: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="surface p-6 sm:p-7">
      <div className="mb-5 flex items-start gap-4">
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-2xl font-display text-base font-bold transition duration-300",
            done ? "bg-lime-600 text-white" : "bg-lime-600 text-white"
          )}
        >
          {done ? <Check className="h-5 w-5" /> : n}
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>
          <p className="text-sm text-ink-500">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function ReportPage() {
  const [user, setUser] = useState<{
    id: number;
    email: string;
    name: string;
  } | null>(null);
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>([]);
  const [reportsLoaded, setReportsLoaded] = useState(false);
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  const [newReport, setNewReport] = useState({
    location: "",
    type: "",
    amount: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<
    "idle" | "verifying" | "success" | "failure"
  >("idle");
  interface VerificationResult {
    wasteType: string;
    quantity: string;
    confidence: number;
  }

  const [verificationResult, setVerificationResult] =
    useState<VerificationResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searching, setSearching] = useState(false);

  const handleLocationSearch = async () => {
    if (!newReport.location) return;

    setSearching(true);
    try {
      // Loaded on demand: the library needs the browser's `window`.
      const { OpenStreetMapProvider } = await import("leaflet-geosearch");
      const results = await new OpenStreetMapProvider().search({ query: newReport.location });
      if (results.length > 0) {
        const { x, y, label } = results[0];
        setSearchResult(results[0]);
        setPosition([y, x]);
        setNewReport((prev) => ({ ...prev, location: label }));
      } else {
        toast.error("No place found with that name.");
      }
    } catch (error) {
      console.error("Error searching location:", error);
      toast.error("Failed to find location. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  const handleCurrentLocation = () => {
    if (mapRef.current) {
      mapRef.current.locate();
    }
  };

  const handleLocationFound = (latlng: { lat: number; lng: number }) => {
    setPosition([latlng.lat, latlng.lng]);
    fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`
    )
      .then((res) => res.json())
      .then((data) => {
        setNewReport((prev) => ({
          ...prev,
          location: data.display_name,
        }));
      });
  };

  const handleMapClick = (latlng: { lat: number; lng: number }) => {
    setPosition([latlng.lat, latlng.lng]);
    fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`
    )
      .then((res) => res.json())
      .then((data) => {
        setNewReport((prev) => ({
          ...prev,
          location: data.display_name,
        }));
      });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setVerificationStatus("idle");
      setVerificationResult(null);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const clearPhoto = () => {
    setFile(null);
    setPreview(null);
    setVerificationStatus("idle");
    setVerificationResult(null);
    setNewReport((prev) => ({ ...prev, type: "", amount: "" }));
  };

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };
  const handleVerify = async () => {
    if (!file) return;
    setVerificationStatus("verifying");
    try {
      const result = await analyzeWaste("identify", await readFileAsBase64(file));
      if (!result.wasteType || !result.quantity || result.confidence === undefined) {
        setVerificationStatus("failure");
        return;
      }
      const quantity = String(result.quantity);
      setVerificationResult({ ...result, quantity });
      setVerificationStatus("success");
      setNewReport((prev) => ({ ...prev, type: result.wasteType, amount: quantity }));
    } catch (error) {
      console.error("Error verifying waste:", error);
      setVerificationStatus("failure");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationStatus !== "success" || !user || !position) {
      toast.error(
        "Please verify the waste and select a location before submitting."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const imageUrl = file ? await uploadImage(file, user.id) : undefined;
      const report = await createReport(
        user.id,
        newReport.location,
        newReport.type,
        newReport.amount,
        imageUrl,
        "report",
        verificationResult ? JSON.stringify(verificationResult) : undefined
      );

      const formattedReport = {
        id: report?.id ?? 0,
        location: report?.location ?? "",
        wasteType: report?.wasteType ?? "",
        amount: report?.amount ?? "",
        createdAt: report
          ? new Date(report.createdAt).toISOString().split("T")[0]
          : "",
      };

      setReports([formattedReport, ...reports]);
      setNewReport({ location: "", type: "", amount: "" });
      setFile(null);
      setPreview(null);
      setVerificationStatus("idle");
      setVerificationResult(null);
      setPosition(null);

      toast.success(
        `Report submitted successfully! You've earned points for reporting waste.`
      );
    } catch (error) {
      console.error("Error submitting report:", error);
      toast.error("Failed to submit report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const checkUser = async () => {
      const email = localStorage.getItem("userEmail");
      if (email) {
        let user = await getUserByEmail(email);
        if (!user) {
          user = await createUser(email, "Anonymous User");
        }
        setUser(user);

        const recentReports = await getRecentReports();
        const formattedReports = recentReports.map((report) => ({
          id: report.id,
          location: report.location,
          wasteType: report.wasteType,
          amount: report.amount,
          createdAt: new Date(report.createdAt).toISOString().split("T")[0],
        }));
        setReports(formattedReports);
        setReportsLoaded(true);
      } else {
        // There is no separate login page: sign-in is the Login button in the header.
        toast.error("Please log in to report waste.");
        router.push("/user");
      }
    };
    checkUser();
  }, [router]);

  const verified = verificationStatus === "success";

  return (
    <div>
      <PageHeader
        eyebrow="Earn 10 points"
        icon={Camera}
        title="Report waste"
        description="Snap a photo, let AI identify it, pin the spot and submit. Collectors nearby will pick it up."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22.5rem]">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Step n={1} title="Add a photo" description="A clear, close photo helps the AI identify the waste." done={verified}>
            <Dropzone id="waste-image" onChange={handleFileChange} preview={preview} onClear={clearPhoto} />

            <Button
              type="button"
              onClick={handleVerify}
              variant="brand"
              size="lg"
              className="mt-4 w-full"
              disabled={!file || verificationStatus === "verifying"}
            >
              {verificationStatus === "verifying" ? (
                <>
                  <Loader2 className="animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <Sparkles />
                  Verify Waste
                </>
              )}
            </Button>

            {verified && verificationResult && (
              <div className="mt-4 rounded-2xl bg-lime-50 p-4 ring-1 ring-lime-100 animate-in fade-in-0 slide-in-from-bottom-1">
                <div className="flex items-center gap-2 text-ink-700">
                  <CheckCircle2 className="h-5 w-5 text-ink-700" />
                  <h3 className="font-sans text-sm font-bold">Verification Successful</h3>
                </div>
                <dl className="mt-3 grid grid-cols-3 gap-3">
                  <div>
                    <dt className="text-xs text-ink-700/60">Waste Type</dt>
                    <dd className="text-sm font-semibold capitalize text-ink-700">{verificationResult.wasteType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-700/60">Quantity</dt>
                    <dd className="text-sm font-semibold text-ink-700">{verificationResult.quantity}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-700/60">Confidence</dt>
                    <dd className="text-sm font-semibold text-ink-700">
                      {(verificationResult.confidence * 100).toFixed(0)}%
                    </dd>
                  </div>
                </dl>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-lime-100">
                  <div
                    className="h-full rounded-full bg-lime-600 transition-all duration-700"
                    style={{ width: `${Math.min(100, Math.max(0, verificationResult.confidence * 100))}%` }}
                  />
                </div>
              </div>
            )}

            {verificationStatus === "failure" && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-rose-50 p-4 text-sm text-rose-800 ring-1 ring-rose-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                We couldn&apos;t identify waste in this photo. Try a clearer, closer one.
              </div>
            )}
          </Step>

          <Step n={2} title="Pin the location" description="Search an address, use your location, or click on the map." done={!!position}>
            <label htmlFor="location" className="field-label">
              Location
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-ink-400" />
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={newReport.location}
                  onChange={(e) =>
                    setNewReport((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleLocationSearch();
                    }
                  }}
                  className="field pl-11"
                  placeholder="Area, road or landmark"
                />
              </div>
              <Button type="button" onClick={handleLocationSearch} variant="outline" className="h-12 px-5" disabled={searching}>
                {searching ? <Loader2 className="animate-spin" /> : null}
                Search
              </Button>
              <Button
                type="button"
                onClick={handleCurrentLocation}
                variant="outline"
                size="icon"
                className="h-12 w-12 shrink-0"
                title="Use my location"
                aria-label="Use my location"
              >
                <Navigation />
              </Button>
            </div>

            <div className="relative mt-4 h-80 overflow-hidden rounded-3xl ring-1 ring-ink-900/10 sm:h-96">
              <MapComponent
                position={position}
                onLocationFound={handleLocationFound}
                onMapClick={handleMapClick}
                searchResult={searchResult}
                mapRef={mapRef}
              />
              {!position && (
                <span className="chip pointer-events-none absolute bottom-3 left-1/2 z-[500] -translate-x-1/2 bg-white/95 text-ink shadow-soft">
                  Click the map to drop a pin
                </span>
              )}
            </div>
          </Step>

          <Step n={3} title="Review and submit" description="Filled in from the AI check. You earn 10 points once it's saved." done={false}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="type" className="field-label">
                  Waste Type
                </label>
                <input
                  type="text"
                  id="type"
                  name="type"
                  value={newReport.type}
                  className="field bg-ink-50/70 capitalize"
                  placeholder="Verified waste type"
                  readOnly
                />
              </div>
              <div>
                <label htmlFor="amount" className="field-label">
                  Estimated Amount
                </label>
                <input
                  type="text"
                  id="amount"
                  name="amount"
                  value={newReport.amount}
                  className="field bg-ink-50/70"
                  placeholder="Verified amount"
                  readOnly
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-5 w-full"
              disabled={isSubmitting || !position || verificationStatus !== "success"}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Report <ArrowRight />
                </>
              )}
            </Button>
            {(!position || !verified) && (
              <p className="mt-3 text-center text-xs text-ink-400">
                {!verified ? "Verify a photo" : "Pick a location"} to enable submitting.
              </p>
            )}
          </Step>
        </form>

        <aside className="space-y-6">
          <div className="surface p-6 xl:sticky xl:top-24">
            <h2 className="font-display text-lg font-semibold tracking-tight">Recent Reports</h2>
            <p className="text-sm text-ink-500">The latest spots from the community.</p>
            <ul className="-mx-2 mt-4 max-h-[34rem] space-y-1 overflow-y-auto pr-1">
              {!reportsLoaded &&
                reports.length === 0 &&
                [0, 1, 2, 3].map((i) => (
                  <li key={i} className="space-y-2 px-2 py-3">
                    <span className="skeleton block h-3.5 w-4/5" />
                    <span className="skeleton block h-3 w-1/2" />
                  </li>
                ))}
              {reportsLoaded && reports.length === 0 && (
                <li className="px-2 py-8 text-center text-sm text-ink-400">No reports yet.</li>
              )}
              {reports.map((report) => (
                <li key={report.id} className="rounded-2xl px-2 py-3 transition hover:bg-ink-50">
                  <p className="flex items-start gap-2 text-sm font-semibold leading-snug">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-700" />
                    <span className="line-clamp-2">{report.location}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 pl-6 text-xs text-ink-400">
                    <span className={cn("chip capitalize", wasteTone(report.wasteType))}>{report.wasteType}</span>
                    <span>{report.amount}</span>
                    <span>·</span>
                    <span>{report.createdAt}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
