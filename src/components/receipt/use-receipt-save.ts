"use client";

import { useState } from "react";
import {
  createReceiptImage,
  downloadBlob,
  type ReceiptImageContent,
} from "./receipt-image";

export type SaveState = "idle" | "saving" | "failed";

/** 접수증을 PNG로 그려서 내려받는다. 실패하면 saveState가 "failed"가 된다. */
export function useReceiptSave(logTag: string) {
  const [saveState, setSaveState] = useState<SaveState>("idle");

  async function save(content: ReceiptImageContent, fileName: string) {
    setSaveState("saving");
    try {
      const blob = await createReceiptImage(content);
      downloadBlob(blob, fileName);
      setSaveState("idle");
    } catch (error) {
      console.error(`[${logTag}] receipt image failed`, error);
      setSaveState("failed");
    }
  }

  return { saveState, save };
}
