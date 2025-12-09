"use client";

import { useState } from "react";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function ChatbotFloatButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 悬浮按钮 */}
      <Button
        onClick={() => setOpen(true)}
        size="icon"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all z-40"
        aria-label="打开智能客服"
      >
        <Bot className="h-6 w-6" />
      </Button>

      {/* 对话框 */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[90vw] w-full sm:max-w-[600px] h-[80vh] max-h-[800px] p-0 gap-0">
          <DialogHeader className="px-6 py-4 border-b">
            <DialogTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              智能客服
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 w-full h-full min-h-[500px]">
            <iframe
              src="https://udify.app/chatbot/6f52T5adAD0Marfr"
              style={{ width: "100%", height: "100%", minHeight: "500px" }}
              frameBorder="0"
              allow="microphone"
              title="智能客服"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

