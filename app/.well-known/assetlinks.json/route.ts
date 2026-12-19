export function GET() {
  const body = [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "com.tribeo.app",
        sha256_cert_fingerprints: [
          "REPLACE_WITH_YOUR_RELEASE_SIGNING_CERT_SHA256_FINGERPRINT",
        ],
      },
    },
  ];
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
