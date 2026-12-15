import React from "react";

/**
 * Renders structured Schema.org JSON-LD safely in React 19 via escaped inline JSON text.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replace(/</g, "\\u003c")}
    </script>
  );
}
