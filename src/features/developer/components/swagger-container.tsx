"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { OPENAPI_SPEC_URL } from "@/features/developer/constants";

import "@/features/developer/styles/swagger-theme.css";
import "swagger-ui-react/swagger-ui.css";

const SwaggerUI = dynamic(() => import("swagger-ui-react"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-border/60 bg-muted/20">
      <LoadingSpinner size="lg" label="Loading API documentation" />
    </div>
  ),
});

interface SwaggerContainerProps {
  refreshKey: number;
}

export function SwaggerContainer({ refreshKey }: SwaggerContainerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-border/60 bg-muted/20">
        <LoadingSpinner size="lg" label="Loading API documentation" />
      </div>
    );
  }

  return (
    <div className="developer-swagger overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm">
      <SwaggerUI
        key={refreshKey}
        url={`${OPENAPI_SPEC_URL}?v=${refreshKey}`}
        docExpansion="list"
        defaultModelsExpandDepth={-1}
        tryItOutEnabled={false}
        supportedSubmitMethods={[]}
        persistAuthorization
      />
    </div>
  );
}
