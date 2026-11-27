// Shown inside the app frame while a page loads.
export default function Loading() {
  return (
    <div className="space-y-6 pt-2" aria-busy="true" aria-label="Loading">
      <div className="space-y-3">
        <div className="skeleton h-6 w-36 rounded-full" />
        <div className="skeleton h-11 w-80 max-w-full" />
        <div className="skeleton h-4 w-[28rem] max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-32 rounded-3xl" />
        ))}
      </div>
      <div className="skeleton h-80 rounded-3xl" />
    </div>
  );
}
