export default async function InvoicePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <p className="text-muted-foreground text-sm">견적서 ID: {id}</p>
        {/* TODO: Notion API 연동 및 견적서 렌더링 */}
      </div>
    </main>
  )
}
