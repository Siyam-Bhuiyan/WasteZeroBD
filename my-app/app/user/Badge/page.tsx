"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Fraunces } from 'next/font/google';
import { ArrowLeft, Award, Globe, Leaf, Printer, Shield, Trophy } from 'lucide-react';
import { getUserCertificateStats } from '@/utils/db/actions';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/app/PageHeader';
import { LogoMark } from '@/components/app/Logo';
import signature1 from '@/app/user/Badge/signature1.png';
import signature2 from '@/app/user/Badge/signature2.png';
import signature3 from '@/app/user/Badge/signature3.png'

const serif = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });

type Level = 'platinum' | 'gold' | 'silver' | 'bronze' | 'starter';

const getBadgeIcon = (type: Level) => {
  switch (type) {
    case 'platinum': return Globe;
    case 'gold': return Trophy;
    case 'silver': return Award;
    case 'bronze': return Shield;
    default: return Leaf;
  }
};

const getCertificateType = (points: number, reported: number, collected: number): Level => {
  if (points === 0 && reported === 0 && collected === 0) return 'starter';
  if (points > 300 && reported > 150 && collected > 90) return 'platinum';
  if (points > 200 && reported > 100 && collected > 60) return 'gold';
  if (points >= 100 && reported >= 50 && collected >= 30) return 'silver';
  return 'bronze';
};

// Accent colours for each level
const colorSchemes: Record<Level, { main: string; light: string; seal: string }> = {
  platinum: { main: '#0F2018', light: '#98DB7C', seal: 'linear-gradient(135deg,#33443A,#0F2018)' },
  gold: { main: '#203128', light: '#98DB7C', seal: 'linear-gradient(135deg,#44574B,#14251C)' },
  silver: { main: '#33443A', light: '#C6EBB6', seal: 'linear-gradient(135deg,#5A6F62,#203128)' },
  bronze: { main: '#44574B', light: '#C6EBB6', seal: 'linear-gradient(135deg,#5A6F62,#33443A)' },
  starter: { main: '#33443A', light: '#C6EBB6', seal: 'linear-gradient(135deg,#5A6F62,#203128)' },
};

const signatures = [
  { src: signature1, title: 'Director of Sustainability', team: 'Environmental Protection Division' },
  { src: signature2, title: 'Program Coordinator', team: 'Zero Waste Initiative' },
  { src: signature3, title: 'Director of Renewable Resources', team: 'Clean Energy Solutions Division' },
];

// A small leafy flourish for the certificate corners
const Corner = ({ color, className }: { color: string; className: string }) => (
  <svg viewBox="0 0 60 60" className={`absolute h-[7%] w-auto ${className}`} fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
    <path d="M4 56V20C4 11 11 4 20 4h36" />
    <path d="M12 56V26c0-8 6-14 14-14h30" opacity=".5" />
    <path d="M20 4c-2 7 2 13 9 14-1-7-4-12-9-14Z" fill={color} fillOpacity=".25" />
    <path d="M4 20c7 2 13-2 14-9-7 1-12 4-14 9Z" fill={color} fillOpacity=".25" />
  </svg>
);

const CertificatePage = () => {
  const [userData, setUserData] = useState({
    points: 0,
    reportedWastes: 0,
    collectedWastes: 0,
    name: '',
    date: new Date().toLocaleDateString(),
    certificateNumber: Math.random().toString(36).substr(2, 9).toUpperCase()
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userId = Number(localStorage.getItem('userId'));
        if (!userId) return;
        const stats = await getUserCertificateStats(userId);
        setUserData({
          ...stats,
          certificateNumber: Math.random().toString(36).substr(2, 9).toUpperCase()
        });
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const certificateType = getCertificateType(
    userData.points,
    userData.reportedWastes,
    userData.collectedWastes
  );

  const colors = colorSchemes[certificateType];
  const SealIcon = getBadgeIcon(certificateType);

  return (
    <div>
      <PageHeader
        eyebrow="Your certificate"
        icon={Award}
        title="Certificate of Excellence"
        description="Print it, or choose “Save as PDF” in the print window to download it."
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/user/certificate/status">
                <ArrowLeft />
                Back
              </Link>
            </Button>
            <Button onClick={() => window.print()} disabled={loading} aria-label="Download Certificate">
              <Printer />
              Download / Print
            </Button>
          </>
        }
      />

      {loading ? (
        <div className="skeleton mx-auto aspect-[1.414/1] w-full max-w-5xl rounded-3xl" />
      ) : (
        <div
          id="certificate"
          className={`${serif.variable} relative mx-auto aspect-[1.414/1] w-full max-w-5xl overflow-hidden rounded-3xl bg-[#FBFAF4] p-[2.2%] shadow-lift [container-type:inline-size]`}
        >
          {/* soft paper texture */}
          <div className="pointer-events-none absolute inset-0 bg-dots opacity-[0.25]" />
          <div className="absolute -right-[10%] -top-[25%] h-[60%] w-[45%] rounded-full blur-3xl" style={{ background: colors.light, opacity: 0.25 }} />

          <div className="relative h-full w-full rounded-[1.2cqw] border-[0.35cqw] p-[1.6%]" style={{ borderColor: colors.main }}>
            <div
              className="relative flex h-full w-full flex-col items-center justify-between rounded-[0.8cqw] border px-[7%] py-[3.2%] text-center"
              style={{ borderColor: colors.light }}
            >
              <Corner color={colors.main} className="left-[1.5%] top-[2%]" />
              <Corner color={colors.main} className="right-[1.5%] top-[2%] -scale-x-100" />
              <Corner color={colors.main} className="bottom-[2%] left-[1.5%] -scale-y-100" />
              <Corner color={colors.main} className="bottom-[2%] right-[1.5%] -scale-100" />

              {/* Brand and seal */}
              <div className="flex w-full items-center justify-between">
                <div className="flex items-center gap-[1cqw] text-left">
                  <LogoMark tone="ink" className="h-[4.2cqw] w-[4.2cqw] rounded-[1cqw]" />
                  <div className="leading-tight">
                    <p className="font-display text-[1.7cqw] font-bold text-ink">WasteZero</p>
                    <p className="text-[0.95cqw] font-semibold uppercase tracking-[0.2em] text-ink-400">Bangladesh</p>
                  </div>
                </div>
                <div className="relative grid h-[8.5cqw] w-[8.5cqw] place-items-center rounded-full text-white shadow-lift" style={{ background: colors.seal }}>
                  <span className="absolute inset-[6%] rounded-full border border-dashed border-white/70" />
                  <SealIcon className="h-[3.6cqw] w-[3.6cqw] drop-shadow" />
                </div>
                <div className="text-right text-[1cqw] leading-relaxed text-ink-500">
                  <p className="font-semibold text-ink-700">No. {userData.certificateNumber}</p>
                  <p>Issued on {userData.date}</p>
                </div>
              </div>

              {/* Title */}
              <div>
                <p className="text-[1.1cqw] font-bold uppercase tracking-[0.4em]" style={{ color: colors.main }}>
                  {certificateType} Level Achievement
                </p>
                <h1 className="mt-[1cqw] font-serif text-[4.6cqw] font-medium leading-none tracking-tight text-ink">
                  Certificate of Excellence
                </h1>
                <p className="mt-[0.8cqw] font-serif text-[2cqw] italic text-ink-500">in Environmental Stewardship</p>
              </div>

              {/* Recipient */}
              <div className="w-full">
                <p className="text-[1.35cqw] text-ink-500">This certificate proudly recognizes</p>
                <p className="mx-auto mt-[0.6cqw] w-fit border-b px-[3cqw] pb-[0.6cqw] font-serif text-[5cqw] italic leading-tight text-ink" style={{ borderColor: colors.light }}>
                  {userData.name}
                </p>
                <p className="mx-auto mt-[1.2cqw] max-w-[70%] text-[1.3cqw] leading-relaxed text-ink-500">
                  for outstanding contributions to environmental conservation: exemplary dedication to waste reduction and
                  community leadership for a cleaner, greener Bangladesh.
                </p>
              </div>

              {/* Achievements */}
              <div className="flex items-center justify-center gap-[3cqw] text-[1.15cqw]">
                {[
                  { label: 'Points earned', value: userData.points },
                  { label: 'Wastes reported', value: userData.reportedWastes },
                  { label: 'Wastes collected', value: userData.collectedWastes },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-serif text-[2.4cqw] font-semibold leading-none text-ink">{s.value}</p>
                    <p className="mt-[0.4cqw] uppercase tracking-[0.14em] text-ink-400">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Signatures */}
              <div className="grid w-full grid-cols-3 gap-[3cqw]">
                {signatures.map(({ src, title, team }) => (
                  <div key={title} className="text-center">
                    <img src={src.src} alt={`${title} signature`} className="mx-auto h-[3.4cqw] w-auto mix-blend-multiply" />
                    <div className="mx-auto mt-[0.4cqw] h-px w-4/5" style={{ background: colors.light }} />
                    <p className="mt-[0.6cqw] font-serif text-[1.2cqw] text-ink-700">{title}</p>
                    <p className="text-[0.95cqw] text-ink-400">{team}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificatePage;
