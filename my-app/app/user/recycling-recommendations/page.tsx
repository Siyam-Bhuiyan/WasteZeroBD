"use client";

import { useState } from "react";
import {
  Camera,
  Download,
  Factory,
  History,
  Leaf,
  ListChecks,
  Loader2,
  Recycle,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { Dropzone } from "@/components/app/Dropzone";
import { analyzeWaste } from "@/utils/ai";
import { jsPDF } from "jspdf";
import { toast } from "react-hot-toast";
import { cn } from "@/lib/utils";

interface RecyclingRecommendation {
  method: string;
  facilities: string;
  environmentalImpact: string;
  recommendations: string;
}

interface HistoryItem {
  timestamp: Date;
  recommendation: RecyclingRecommendation;
  imageUrl: string;
}

const sections: { key: keyof RecyclingRecommendation; title: string; icon: React.ElementType; className: string }[] = [
  { key: "method", title: "Recycling method", icon: Recycle, className: "bg-lime-600 text-white" },
  { key: "facilities", title: "Where to take it", icon: Factory, className: "bg-lime-600 text-white" },
  { key: "environmentalImpact", title: "Environmental impact", icon: Leaf, className: "bg-lime-100 text-lime-800" },
  { key: "recommendations", title: "Practical tips", icon: ListChecks, className: "bg-lime-600 text-white" },
];

export default function RecyclingRecommendationsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] =
    useState<RecyclingRecommendation | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);

      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const captureImage = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.createElement("video");
      const canvas = document.createElement("canvas");

      video.srcObject = stream;
      await video.play();

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d")?.drawImage(video, 0, 0);

      const blob = await new Promise<Blob>((resolve) =>
        canvas.toBlob((blob) => resolve(blob!))
      );
      const capturedFile = new File([blob], "captured-image.jpg", {
        type: "image/jpeg",
      });

      setFile(capturedFile);
      setPreview(canvas.toDataURL("image/jpeg"));

      stream.getTracks().forEach((track) => track.stop());
      toast.success("Image captured successfully!");
    } catch (error) {
      console.error("Error capturing image:", error);
      toast.error("Failed to capture image. Please try uploading instead.");
    }
  };

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const generateRecommendation = async () => {
    if (!file) {
      toast.error("Please upload or capture a waste image first.");
      return;
    }

    setLoading(true);
    try {
      const result = await analyzeWaste("recommend", await readFileAsBase64(file));
      setRecommendation(result);
      setHistory((prev) => [
        ...prev,
        { timestamp: new Date(), recommendation: result, imageUrl: preview! },
      ]);
      toast.success("Recycling recommendations generated successfully!");
    } catch (error) {
      console.error("Error generating recommendations:", error);
      toast.error("Failed to generate recommendations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!recommendation) {
      toast.error("No recommendations to download.");
      return;
    }

    try {
      const doc = new jsPDF();
      let yPosition = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - 2 * margin;

      // Helper function to add text with automatic page breaks
      const addText = (
        text: string,
        fontSize: number,
        isBold: boolean = false
      ) => {
        doc.setFontSize(fontSize);
        doc.setFont("helvetica", isBold ? "bold" : "normal");

        const lines = doc.splitTextToSize(text, contentWidth);

        // Check if we need a new page
        if (
          yPosition + lines.length * (fontSize * 0.5) >
          doc.internal.pageSize.getHeight() - margin
        ) {
          doc.addPage();
          yPosition = margin;
        }

        doc.text(lines, margin, yPosition);
        yPosition += lines.length * (fontSize * 0.5) + 10;
      };

      // Title
      doc.setTextColor(0, 100, 0);
      addText("Recycling Recommendations Report", 24, true);

      // Date
      doc.setTextColor(100, 100, 100);
      addText(`Generated on: ${new Date().toLocaleDateString()}`, 12);

      // Content sections
      doc.setTextColor(0, 0, 0);

      // Add preview image if available
      if (preview) {
        const imgWidth = 160;
        const imgHeight = 100;

        if (
          yPosition + imgHeight >
          doc.internal.pageSize.getHeight() - margin
        ) {
          doc.addPage();
          yPosition = margin;
        }

        doc.addImage(preview, "JPEG", margin, yPosition, imgWidth, imgHeight);
        yPosition += imgHeight + 20;
      }

      // Sections
      addText("Recycling Method:", 16, true);
      addText(recommendation.method, 12);

      addText("Recommended Facilities:", 16, true);
      addText(recommendation.facilities, 12);

      addText("Environmental Impact:", 16, true);
      addText(recommendation.environmentalImpact, 12);

      addText("Practical Recommendations:", 16, true);
      addText(recommendation.recommendations, 12);

      // Footer
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.text(
          `Page ${i} of ${pageCount}`,
          doc.internal.pageSize.getWidth() / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: "center" }
        );
      }

      doc.save("recycling_recommendations.pdf");
      toast.success("PDF report downloaded successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF. Please try again.");
    }
  };

  const clearAll = () => {
    setFile(null);
    setPreview(null);
    setRecommendation(null);
    toast.success("All data cleared successfully!");
  };

  return (
    <div>
      <PageHeader
        eyebrow="AI assistant"
        icon={Sparkles}
        title="Waste Management Assistant"
        description="Get expert recycling recommendations for your waste materials. Upload a photo and download the plan as a PDF."
        actions={
          <Button onClick={() => setShowHistory(!showHistory)} variant="outline">
            <History />
            {showHistory ? "Hide History" : "Show History"}
            {history.length > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-lime-600 px-1 text-[0.625rem] font-bold text-white">{history.length}</span>
            )}
          </Button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* Input */}
        <section className="surface flex flex-col p-6 sm:p-7">
          <h2 className="font-display text-lg font-semibold tracking-tight">Your item</h2>
          <p className="mb-5 text-sm text-ink-500">One item per photo works best.</p>

          <Dropzone id="file-upload" onChange={handleFileChange} preview={preview} onClear={() => { setFile(null); setPreview(null); }} />

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button onClick={captureImage} variant="outline">
              <Camera />
              Capture Image
            </Button>
            <Button onClick={clearAll} variant="ghost">
              <Trash2 />
              Clear All
            </Button>
          </div>

          <Button onClick={generateRecommendation} variant="brand" size="lg" className="mt-4 w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Analyzing Waste...
              </>
            ) : (
              <>
                <Sparkles />
                Get Recommendations
              </>
            )}
          </Button>
        </section>

        {/* Result */}
        <section className="surface relative overflow-hidden p-6 sm:p-7">
          {loading ? (
            <div aria-label="Analyzing">
              <div className="flex items-center gap-3">
                <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-lime-600 text-white">
                  <Sparkles className="h-5 w-5" />
                  <span className="absolute inset-0 animate-pulse-ring rounded-2xl ring-2 ring-lime-300" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">Analyzing your photo…</p>
                  <p className="text-sm text-ink-500">This usually takes a few seconds.</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="space-y-2 rounded-2xl bg-ink-50/50 p-4">
                    <span className="skeleton block h-4 w-40" />
                    <span className="skeleton block h-3 w-full" />
                    <span className="skeleton block h-3 w-4/5" />
                  </div>
                ))}
              </div>
            </div>
          ) : recommendation ? (
            <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="chip bg-lime-100 text-ink">
                    <Sparkles className="h-3.5 w-3.5" /> Plan ready
                  </span>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">Recycling Recommendations</h2>
                </div>
                <Button onClick={downloadPDF}>
                  <Download />
                  Download PDF Report
                </Button>
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {sections.map(({ key, title, icon: Icon, className }) => (
                  <div key={key} className="rounded-2xl bg-ink-50/50 p-4 ring-1 ring-ink-900/[0.04]">
                    <div className="flex items-center gap-2.5">
                      <span className={cn("grid h-8 w-8 place-items-center rounded-xl", className)}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <h4 className="text-sm font-bold text-ink">{title}</h4>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-600">{recommendation[key]}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[22rem] flex-col items-center justify-center text-center">
              <div className="relative">
                <span className="grid h-20 w-20 place-items-center rounded-[1.75rem] bg-lime-600 text-white">
                  <Recycle className="h-9 w-9" />
                </span>
                <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-lime-600 text-white shadow-lift">
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">Your recycling plan appears here</h3>
              <p className="mt-2 max-w-sm text-sm text-ink-500">
                Add a photo on the left. You will get the best recycling method, where to take it, its impact and practical tips.
              </p>
            </div>
          )}
        </section>
      </div>

      {showHistory && (
        <section className="mt-6">
          <h2 className="mb-4 font-display text-xl font-semibold tracking-tight">Analysis History</h2>
          {history.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {[...history].reverse().map((item, index) => (
                <div key={index} className="surface flex gap-4 p-4">
                  <img src={item.imageUrl} alt="Historical waste" className="h-24 w-24 shrink-0 rounded-2xl object-cover" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-ink-400">
                      {item.timestamp.toLocaleDateString()} at {item.timestamp.toLocaleTimeString()}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold">{item.recommendation.method}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-ink-500">{item.recommendation.recommendations}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="surface p-6 text-center text-sm text-ink-400">No analyses yet in this session.</p>
          )}
        </section>
      )}
    </div>
  );
}
