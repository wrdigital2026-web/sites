export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 animate-pulse">
      <div className="h-4 w-32 rounded bg-line mb-6" />
      <div className="h-10 w-2/3 rounded bg-line mb-4" />
      <div className="h-10 w-1/2 rounded bg-line mb-10" />
      <div className="h-4 w-full max-w-md rounded bg-line mb-2" />
      <div className="h-4 w-full max-w-sm rounded bg-line" />
    </div>
  );
}
