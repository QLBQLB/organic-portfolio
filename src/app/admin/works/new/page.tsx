import WorkForm from "@/components/admin/WorkForm";

export default function NewWorkPage() {
  return (
    <div>
      <div className="mb-8">
        <h1
          className="text-2xl font-semibold text-[var(--color-text-primary)]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          新建作品
        </h1>
      </div>
      <WorkForm />
    </div>
  );
}
