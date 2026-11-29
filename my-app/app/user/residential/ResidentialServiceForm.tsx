'use client';

import { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, ImagePlus, Loader2, MapPin, Send, X } from 'lucide-react';
import { uploadImage } from '@/utils/uploadImage';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function ResidentialServiceForm() {
  const [location, setLocation] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUserId = localStorage.getItem('userId');
      setUserId(storedUserId);
    }
  }, []);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file, localStorage.getItem('userId') || 0);
      setUploadedFiles((prev) => [...prev, url]);
      setStatus(null);
    } catch (error: any) {
      setStatus(`Error: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId && !localStorage.getItem('userId')) {
      setStatus('Error: Please log in to request a service.');
      return;
    }
    if (!location || uploadedFiles.length === 0) {
      setStatus('Please fill in all fields and upload an image.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/user/api/residential/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          location,
          fileUrls: uploadedFiles,
          userId: localStorage.getItem('userId'), // Include the authenticated user ID
        }),
      });

      const data = await response.json();
      console.log(data)
      if (response.ok) {
        setStatus('Service requested successfully!');
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (error) {
      setStatus('Failed to request service. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  const removeImage = (indexToRemove: number) => {
    setUploadedFiles((files) => files.filter((_, index) => index !== indexToRemove));
  };

  const failed = status && (status.includes('Error') || status.includes('Failed') || status.includes('Please'));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight">Request a Residential Service</h2>
        <p className="mt-1 text-sm text-ink-500">Tell us where to come and show us what needs collecting.</p>
      </div>

      <div>
        <label htmlFor="service-location" className="field-label">Location</label>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-4 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-ink-400" />
          <input
            id="service-location"
            type="text"
            placeholder="Enter your location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="field pl-11"
          />
        </div>
        <p className="mt-1.5 text-xs text-ink-400">House, road and area, e.g. House 12, Road 7, Dhanmondi.</p>
      </div>

      <div>
        <p className="field-label">Waste Image</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {uploadedFiles.map((file, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden rounded-2xl ring-1 ring-ink-900/10">
              <img src={file} alt={`Uploaded waste ${index + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink shadow-soft transition hover:bg-white"
              >
                <X className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          ))}
          <label
            className={cn(
              'flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink-900/15 bg-ink-50/60 text-center transition hover:border-lime-600 hover:bg-lime-50/50',
              uploading && 'pointer-events-none opacity-60'
            )}
          >
            {uploading ? (
              <Loader2 className="h-6 w-6 animate-spin text-ink-700" />
            ) : (
              <ImagePlus className="h-6 w-6 text-ink-700" />
            )}
            <span className="mt-2 text-sm font-semibold text-ink">{uploading ? 'Uploading...' : 'Upload File'}</span>
            <span className="mt-0.5 text-[0.6875rem] text-ink-400">JPG, PNG · 5 MB</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={submitting || uploading}>
        {submitting ? <Loader2 className="animate-spin" /> : <Send />}
        Request Service
      </Button>

      {status && (
        <p
          className={cn(
            'flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium',
            failed ? 'bg-rose-50 text-rose-700' : 'bg-lime-100 text-ink'
          )}
        >
          {failed ? <AlertCircle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
          {status}
        </p>
      )}
    </form>
  );
}
