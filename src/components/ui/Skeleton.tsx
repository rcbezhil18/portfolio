import React from "react";

export function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton-shimmer rounded-lg ${className}`} />;
}

export function AboutSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading biography profile" className="space-y-6 sm:space-y-8">
      <div className="p-4 sm:p-6 rounded-2xl border border-white/10 bg-slate-950/40 space-y-4">
        <SkeletonBlock className="h-3 w-28" />
        <div className="grid grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <SkeletonBlock className="h-7 w-16" />
              <SkeletonBlock className="h-2.5 w-24" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <SkeletonBlock className="h-3.5 w-full" />
        <SkeletonBlock className="h-3.5 w-11/12" />
        <SkeletonBlock className="h-3.5 w-4/5" />
      </div>

      <div className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/40 space-y-2.5">
        <SkeletonBlock className="h-3.5 w-32" />
        <SkeletonBlock className="h-3 w-full" />
        <SkeletonBlock className="h-3 w-5/6" />
      </div>

      <div className="space-y-4 pt-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="p-4 rounded-2xl border border-white/10 bg-slate-950/40 space-y-2">
            <SkeletonBlock className="h-4 w-24 rounded-full" />
            <SkeletonBlock className="h-4 w-2/3" />
            <SkeletonBlock className="h-3 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading amazing works" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex flex-col rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden"
        >
          {/* Desktop banner */}
          <SkeletonBlock className="hidden sm:block aspect-video w-full rounded-none" />
          {/* Mobile row */}
          <div className="sm:hidden flex items-start gap-3 p-3.5 pb-2">
            <SkeletonBlock className="w-24 h-20 rounded-xl shrink-0" />
            <div className="flex-1 space-y-2">
              <SkeletonBlock className="h-3.5 w-24" />
              <SkeletonBlock className="h-4 w-11/12" />
              <SkeletonBlock className="h-3 w-4/5" />
            </div>
          </div>
          <div className="p-3.5 sm:p-6 space-y-4">
            <div className="hidden sm:block space-y-2">
              <SkeletonBlock className="h-5 w-3/4" />
              <SkeletonBlock className="h-3.5 w-full" />
              <SkeletonBlock className="h-3.5 w-5/6" />
            </div>
            <div className="flex gap-2">
              <SkeletonBlock className="h-5 w-14" />
              <SkeletonBlock className="h-5 w-16" />
              <SkeletonBlock className="h-5 w-14" />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div className="flex gap-2">
                <SkeletonBlock className="w-8 h-8 rounded-full" />
                <SkeletonBlock className="w-8 h-8 rounded-full" />
              </div>
              <SkeletonBlock className="h-7 w-24 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading project case study" className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8">
      <SkeletonBlock className="h-4 w-28" />
      <SkeletonBlock className="aspect-[16/10] sm:aspect-video w-full rounded-2xl sm:rounded-3xl" />
      <div className="space-y-3 sm:hidden">
        <SkeletonBlock className="h-5 w-36" />
        <SkeletonBlock className="h-7 w-11/12" />
        <div className="flex gap-2">
          <SkeletonBlock className="h-8 w-20 rounded-full" />
          <SkeletonBlock className="h-8 w-20 rounded-full" />
          <SkeletonBlock className="h-8 w-24 rounded-full" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {[0, 1].map((i) => (
          <div key={i} className="p-4 sm:p-6 rounded-2xl border border-white/10 bg-slate-950/40 space-y-3">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="h-3.5 w-full" />
            <SkeletonBlock className="h-3.5 w-11/12" />
            <SkeletonBlock className="h-3.5 w-4/5" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading capabilities database" className="space-y-6">
      <div className="grid grid-cols-2 sm:flex sm:justify-center gap-2 sm:gap-4 border-b border-white/5 pb-3">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonBlock key={i} className="h-9 sm:w-32 rounded-xl sm:rounded-lg" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="p-4 sm:p-6 rounded-2xl border border-white/10 bg-slate-950/40 space-y-3">
            <div className="flex justify-between gap-2">
              <div className="space-y-2 flex-1">
                <SkeletonBlock className="h-4 w-2/3" />
                <SkeletonBlock className="h-3 w-24" />
              </div>
              <SkeletonBlock className="h-5 w-16" />
            </div>
            <SkeletonBlock className="h-2 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CertificationsSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading credentials" className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="flex flex-row sm:flex-col rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden"
        >
          <SkeletonBlock className="w-28 sm:w-full aspect-[4/3] rounded-none shrink-0" />
          <div className="p-3.5 sm:p-5 flex-1 space-y-2.5">
            <SkeletonBlock className="h-4 w-11/12" />
            <SkeletonBlock className="h-3 w-3/4" />
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-8 w-full rounded-lg mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EducationSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading academic records" className="space-y-5 sm:space-y-8">
      {[0, 1].map((i) => (
        <div key={i} className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-2 flex-1">
              <SkeletonBlock className="h-5 w-3/4" />
              <SkeletonBlock className="h-3.5 w-1/2" />
            </div>
            <SkeletonBlock className="h-12 w-32 rounded-xl" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-white/5">
            <div className="space-y-2">
              <SkeletonBlock className="h-3.5 w-32" />
              <SkeletonBlock className="h-3 w-full" />
              <SkeletonBlock className="h-3 w-4/5" />
            </div>
            <div className="space-y-2">
              <SkeletonBlock className="h-3.5 w-36" />
              <SkeletonBlock className="h-3 w-full" />
              <SkeletonBlock className="h-3 w-3/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function GallerySkeleton() {
  const heights = ["aspect-[4/3]", "aspect-[3/4]", "aspect-video", "aspect-square", "aspect-[4/3]", "aspect-video"];
  return (
    <div role="status" aria-busy="true" aria-label="Loading photos" className="columns-2 md:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
      {heights.map((h, i) => (
        <SkeletonBlock key={i} className={`w-full ${h} rounded-xl sm:rounded-2xl break-inside-avoid`} />
      ))}
    </div>
  );
}

export function BlogListSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Fetching articles" className="space-y-4 sm:space-y-8">
      {[0, 1, 2].map((i) => (
        <div key={i} className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 space-y-3">
          <div className="flex gap-3">
            <SkeletonBlock className="h-3.5 w-24" />
            <SkeletonBlock className="h-3.5 w-20" />
            <SkeletonBlock className="h-4 w-24 ml-auto" />
          </div>
          <SkeletonBlock className="h-5 w-4/5" />
          <SkeletonBlock className="h-3.5 w-full" />
          <SkeletonBlock className="h-3.5 w-2/3" />
        </div>
      ))}
    </div>
  );
}

export function BlogDetailSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading article" className="max-w-3xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6">
      <SkeletonBlock className="h-4 w-28" />
      <div className="space-y-3 border-b border-white/10 pb-6">
        <SkeletonBlock className="h-4 w-24" />
        <SkeletonBlock className="h-8 w-full" />
        <SkeletonBlock className="h-8 w-3/4" />
        <SkeletonBlock className="h-3.5 w-40" />
      </div>
      <div className="space-y-3">
        <SkeletonBlock className="h-5 w-48" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-11/12" />
        <SkeletonBlock className="h-32 w-full rounded-xl my-2" />
        <SkeletonBlock className="h-4 w-5/6" />
      </div>
    </div>
  );
}

export function RoleFitSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Analyzing role fit" className="pt-3 border-t border-white/10 space-y-4">
      <div className="flex justify-between">
        <SkeletonBlock className="h-4 w-32" />
        <SkeletonBlock className="h-3.5 w-24" />
      </div>
      <div className="space-y-2">
        <SkeletonBlock className="h-3.5 w-full" />
        <SkeletonBlock className="h-3.5 w-4/5" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="p-3 rounded-xl border border-white/10 space-y-2">
            <SkeletonBlock className="h-3.5 w-3/4" />
            <SkeletonBlock className="h-3 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading admin workspace" className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6">
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="space-y-2">
          <SkeletonBlock className="h-7 w-48" />
          <SkeletonBlock className="h-3.5 w-64" />
        </div>
        <SkeletonBlock className="h-9 w-36 rounded-full" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="p-4 rounded-2xl border border-white/10 bg-slate-950/40 space-y-2">
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="h-7 w-12" />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <SkeletonBlock key={i} className="h-24 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
