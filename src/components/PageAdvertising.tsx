/**
 * Page width for every route. Paid placements live inside the stories
 * themselves (see StoryPage); utility and legal routes carry none.
 */
export default function PageAdvertising({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full flex-1">
      <main className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">{children}</main>
    </div>
  );
}
