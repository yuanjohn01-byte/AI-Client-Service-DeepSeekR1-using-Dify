"use client";

import { useState } from "react";
import { Bot, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function ChatbotFloatButton() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setIsLoading(false);
    setHasError(true);
  };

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
            <DialogDescription className="text-xs text-muted-foreground">
              我们的 AI 助手随时为您服务
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 w-full h-full min-h-[500px] overflow-hidden relative">
            {/* 加载状态 */}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-2">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <p className="text-sm text-muted-foreground">加载中...</p>
                </div>
              </div>
            )}

            {/* 错误状态 */}
            {hasError && (
              <div className="absolute inset-0 flex items-center justify-center bg-background p-6">
                <div className="flex flex-col items-center gap-3 text-center max-w-md">
                  <AlertCircle className="h-12 w-12 text-destructive" />
                  <h3 className="font-semibold text-lg">聊天机器人暂时无法使用</h3>
                  <p className="text-sm text-muted-foreground">
                    抱歉，智能客服当前遇到了一些问题。请稍后再试，或通过其他方式联系我们。
                  </p>
                  <Button 
                    onClick={() => {
                      setHasError(false);
                      setIsLoading(true);
                    }}
                    variant="outline"
                    className="mt-2"
                  >
                    重试
                  </Button>
                </div>
              </div>
            )}

            {/* iframe */}
            <iframe
              src="https://udify.app/chatbot/6f52T5adAD0Marfr"
              style={{ 
                width: "100%", 
                height: "100%", 
                minHeight: "500px", 
                border: "none",
                display: hasError ? "none" : "block"
              }}
              allow="microphone"
              title="智能客服"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

