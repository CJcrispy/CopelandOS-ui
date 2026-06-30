"use client";

import { Download, ExternalLink, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OPENAPI_SPEC_URL } from "@/features/developer/constants";

interface DeveloperToolbarProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
}

async function downloadOpenApiSpec() {
  const response = await fetch(OPENAPI_SPEC_URL);

  if (!response.ok) {
    throw new Error("Failed to download OpenAPI specification.");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "openapi.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

export function DeveloperToolbar({ onRefresh, isRefreshing = false }: DeveloperToolbarProps) {
  const handleDownload = async () => {
    try {
      await downloadOpenApiSpec();
    } catch {
      window.open(OPENAPI_SPEC_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">Developer Tools</h2>
        <p className="text-sm text-muted-foreground">
          Internal tools for maintaining CopelandOS.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={handleDownload}>
          <Download className="size-4" />
          Download OpenAPI JSON
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => window.open(OPENAPI_SPEC_URL, "_blank", "noopener,noreferrer")}
        >
          <ExternalLink className="size-4" />
          Open Raw JSON
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={isRefreshing ? "size-4 animate-spin" : "size-4"} />
          Refresh Specification
        </Button>
      </div>
    </div>
  );
}
