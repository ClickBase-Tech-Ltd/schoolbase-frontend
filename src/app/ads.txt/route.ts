export const dynamic = "force-dynamic";

export function GET() {
  const configuredPublisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() ?? "";
  const publisherNumber = configuredPublisherId.match(/^ca-pub-(\d{16})$/)?.[1];

  if (!publisherNumber) {
    return new Response("AdSense publisher is not configured.\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  return new Response(`google.com, pub-${publisherNumber}, DIRECT, f08c47fec0942fa0\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
