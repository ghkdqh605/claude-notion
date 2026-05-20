export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-2xl font-semibold">견적서를 찾을 수 없습니다</h1>
      <p className="text-muted-foreground text-sm text-center max-w-sm">
        링크가 올바른지 확인하거나 발행자에게 문의해 주세요.
      </p>
    </main>
  )
}
