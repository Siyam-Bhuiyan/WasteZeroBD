"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ImagePlus, Loader2, MapPin, Tag, X } from "lucide-react";
import { uploadImage } from "@/utils/uploadImage";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { cn } from "@/lib/utils";
import { formatTk, wasteTone } from "@/lib/waste";

const SellWaste = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    wasteType: "plastic",
    quantity: "",
    price: "",
  });

  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();
  // Handle form input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Create a new listing
  const createListing = async () => {
    try {
      const response = await fetch("/user/api/market/sell", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          userId: localStorage.getItem("userId"),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        return data.listing.id;
      } else {
        setStatus(`Error: ${data.message}`);
        return null;
      }
    } catch (error) {
      console.error("Error in createListing:", error);
      setStatus("Failed to create listing. Please try again later.");
      return null;
    }
  };

  // Upload the chosen photo (one per listing)
  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      setUploadedFiles([await uploadImage(file, localStorage.getItem("userId") || 0)]);
      toast.success("Image uploaded.");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setUploading(false);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.location || !formData.quantity || !formData.price) {
      setStatus("Please fill in all required fields.");
      return;
    }

    if (!localStorage.getItem("userId")) {
      setStatus("Error: Please log in to sell waste.");
      return;
    }

    setSaving(true);
    const listingId = await createListing();
    if (!listingId) {
      setSaving(false);
      return;
    }
    if (uploadedFiles[0]) {
      await fetch("/user/api/fetchSalesPic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId, imageUrl: uploadedFiles[0] }),
      });
    }
    toast.success("Listing created successfully!");
    router.push("/user/market/buy");
  };

  // Remove an uploaded image
  const removeImage = (indexToRemove: number) => {
    setUploadedFiles((files) => files.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      <PageHeader
        eyebrow="Marketplace"
        icon={Tag}
        title="Sell Waste"
        description="List sorted recyclables in under a minute. Buyers see your listing straight away."
      />

      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22.5rem]">
        <section className="surface space-y-5 p-6 sm:p-8">
          <div>
            <label htmlFor="title" className="field-label">Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g. 20 kg of clean PET bottles"
              value={formData.title}
              onChange={handleChange}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="description" className="field-label">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Condition, how it is sorted, when it can be picked up"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="field resize-none"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="wasteType" className="field-label">Waste Type</label>
              <select
                id="wasteType"
                name="wasteType"
                value={formData.wasteType}
                onChange={handleChange}
                className="field field-select"
              >
                <option value="plastic">Plastic</option>
                <option value="metal">Metal</option>
                <option value="paper">Paper</option>
                <option value="electronic">Electronic</option>
                <option value="organic">Organic</option>
              </select>
            </div>
            <div>
              <label htmlFor="sell-location" className="field-label">Location *</label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-ink-400" />
                <input
                  id="sell-location"
                  type="text"
                  name="location"
                  placeholder="Area, city"
                  value={formData.location}
                  onChange={handleChange}
                  className="field pl-11"
                />
              </div>
            </div>
            <div>
              <label htmlFor="quantity" className="field-label">Quantity *</label>
              <input
                id="quantity"
                type="text"
                name="quantity"
                placeholder="e.g. 20 kg"
                value={formData.quantity}
                onChange={handleChange}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="price" className="field-label">Price per unit (Tk) *</label>
              <input
                id="price"
                type="number"
                name="price"
                placeholder="e.g. 120"
                value={formData.price}
                onChange={handleChange}
                className="field"
              />
            </div>
          </div>

          <div>
            <p className="field-label">Upload Waste Image</p>
            {uploadedFiles.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="relative aspect-square overflow-hidden rounded-2xl ring-1 ring-ink-900/10">
                    <img src={file} alt={`Uploaded waste ${index + 1}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink shadow-soft"
                    >
                      <X className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
            <label
              className={cn(
                "mt-3 flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-ink-900/15 bg-ink-50/60 p-4 transition hover:border-lime-600 hover:bg-lime-50/50",
                uploading && "pointer-events-none opacity-60"
              )}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime-600 text-white shadow-soft">
                {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">
                  {uploading ? "Uploading..." : uploadedFiles.length ? "Replace photo" : "Upload File"}
                </span>
                <span className="block text-xs text-ink-400">One clear photo · JPG, PNG or WEBP up to 5 MB</span>
              </span>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
          </div>
        </section>

        {/* Live preview and submit */}
        <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-ink-400">Preview</p>
          <article className="surface overflow-hidden">
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-ink-50 text-ink-300">
              {uploadedFiles[0] ? (
                <img src={uploadedFiles[0]} alt="Listing preview" className="h-full w-full object-cover" />
              ) : (
                <ImagePlus className="h-8 w-8" />
              )}
              <span className={cn("chip absolute left-3 top-3 capitalize shadow-soft", wasteTone(formData.wasteType))}>
                {formData.wasteType}
              </span>
            </div>
            <div className="p-5">
              <p className="line-clamp-1 font-display text-lg font-semibold">{formData.title || "Your listing title"}</p>
              <p className="mt-1 line-clamp-2 text-sm text-ink-500">{formData.description || "A short description helps buyers decide."}</p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-500">
                <MapPin className="h-3.5 w-3.5" /> {formData.location || "Location"}
                {formData.quantity && <span className="text-ink-300">· {formData.quantity}</span>}
              </p>
              <p className="mt-4">
                <span className="font-display text-2xl font-semibold">{formatTk(Number(formData.price) || 0)}</span>
                <span className="text-xs text-ink-400"> / unit</span>
              </p>
            </div>
          </article>

          <Button type="submit" size="lg" disabled={saving || uploading} className="w-full">
            {saving ? <Loader2 className="animate-spin" /> : <Tag />}
            {saving ? "Creating..." : "Create Listing"}
          </Button>

          {status && (
            <p
              className={cn(
                "flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium",
                status.includes("Error") || status.includes("Failed") || status.includes("Please")
                  ? "bg-rose-50 text-rose-700"
                  : "bg-lime-100 text-ink"
              )}
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              {status}
            </p>
          )}
        </aside>
      </form>
    </div>
  );
};

export default SellWaste;
