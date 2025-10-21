import MaxWidthWrapper from "@/components/MaxWidthWrapper";

export default function Home() {
  return (
    <MaxWidthWrapper className="flex flex-col items-center justify-center min-h-screen gap-16">
      <div>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            Manage your products with ease
          </h1>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="/products"
              className="rounded-md bg-accent px-3.5 py-2.5 text-sm font-semibold text-background shadow-sm hover:bg-accent/80"
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </MaxWidthWrapper>
  );
}
