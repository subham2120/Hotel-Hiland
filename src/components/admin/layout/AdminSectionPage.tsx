export default function AdminSectionPage({ title }: { title: string }) {
  return (
    <section aria-labelledby="admin-section-title">
      <h2
        id="admin-section-title"
        className="font-heading text-3xl font-semibold text-[#084C2B]"
      >
        {title}
      </h2>
    </section>
  );
}
