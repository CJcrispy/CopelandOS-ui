"use client";

import { Share2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export interface ShareContent {
  title: string;
  /** The item itself, not a link: the site only opens on the family's own network. */
  text?: string;
  file?: () => Promise<File>;
}

function download(file: File) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  // Some browsers start the download after click() returns.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

async function share({ title, text, file: makeFile }: ShareContent) {
  const file = await makeFile?.();
  const data: ShareData = file ? { title, files: [file] } : { title, text };

  if (navigator.canShare?.(data)) {
    await navigator.share(data);
  } else if (file) {
    download(file);
    toast.success("Picture saved. You can send it to anyone.");
  } else {
    await navigator.clipboard.writeText(text ?? title);
    toast.success("Copied. Paste it into a message to share it.");
  }
}

interface ShareButtonProps extends Omit<
  React.ComponentProps<typeof Button>,
  "content" | "onClick" | "children"
> {
  content: ShareContent;
  /** Shows only the icon; the label is still read out. */
  iconOnly?: boolean;
}

/** Opens the phone's share sheet, or copies or saves the item where there isn't one. */
export function ShareButton({ content, iconOnly, ...props }: ShareButtonProps) {
  const handleClick = () =>
    share(content).catch((error: unknown) => {
      // Closing the share sheet without picking anyone is not an error.
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast.error("We couldn't share that. Please try again.");
    });

  return (
    <Button
      type="button"
      variant="outline"
      aria-label={`Share ${content.title}`}
      onClick={handleClick}
      {...props}
    >
      <Share2 />
      {iconOnly ? null : "Share"}
    </Button>
  );
}
