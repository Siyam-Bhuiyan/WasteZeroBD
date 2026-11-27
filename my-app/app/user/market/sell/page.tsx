"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadImage } from "@/utils/uploadImage";
import { toast } from "react-hot-toast";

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
    try {
      setUploadedFiles([await uploadImage(file, localStorage.getItem("userId") || 0)]);
      toast.success("Image uploaded.");
    } catch (error: any) {
      toast.error(error.message);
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
    <>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-lg mx-auto p-6 bg-white shadow-md rounded-lg"
      >
        <h1 className="text-2xl font-bold text-green-600">Sell Waste</h1>

        {/* Form Fields */}
        <div>
          <label className="block text-gray-700 font-medium">Title</label>
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Description</label>
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Location</label>
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Waste Type</label>
          <select
            name="wasteType"
            value={formData.wasteType}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md"
          >
            <option value="plastic">Plastic</option>
            <option value="metal">Metal</option>
            <option value="paper">Paper</option>
            <option value="electronic">Electronic</option>
            <option value="organic">Organic</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Quantity</label>
          <input
            type="text"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Price</label>
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md"
          />
        </div>

        {/* Upload Waste Image */}
        <div>
          <label className="block text-gray-700 font-medium">Upload Waste Image</label>
          <label className="block w-full mt-1 bg-blue-600 text-white text-center font-medium py-2 rounded-md hover:bg-blue-700 cursor-pointer">
            Upload File
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {uploadedFiles.map((file, index) => (
              <div key={index} className="relative">
                <img
                  src={file}
                  alt={`Uploaded waste ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-green-600 text-white font-medium py-2 rounded-md hover:bg-green-700"
        >
          {saving ? "Creating..." : "Create Listing"}
        </button>

        {/* Status Message */}
        {status && (
          <p
            className={`mt-2 text-center text-sm ${
              status.includes("Error") || status.includes("Failed")
                ? "text-red-600"
                : "text-green-600"
            }`}
          >
            {status}
          </p>
        )}
      </form>
    </>
  );
};

export default SellWaste;
