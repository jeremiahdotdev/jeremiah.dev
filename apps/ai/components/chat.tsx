"use client";

import { IconButton } from "@/components/icon-button";
import { Input } from "@/components/chat-input";
import { ResponseMessage } from "@/components/response-message";
import { useChat } from "@/hooks/use-chat";

export function Chat() {
  const {
    currentMessage,
    errorMessage,
    formRef,
    getVoiceControlLabel,
    handleVoiceControlClick,
    isPending,
    messages,
    pendingRequest,
    playbackStates,
    responseRef,
    retryPendingRequest,
    setCurrentMessage,
    submitInput,
    thinkingLabel,
    turnstileRef,
  } = useChat();

  return (
    <div className="relative z-1 mx-auto flex h-dvh w-[calc(100%-2rem)] max-w-[740px] flex-col justify-end gap-4 pb-[max(3rem,env(safe-area-inset-bottom))] pt-16 sm:pb-[7vh]">
      <div
        className="min-h-0 space-y-4 overflow-y-auto overscroll-contain px-2 [scrollbar-width:thin]"
        ref={responseRef}
      >
        {messages.map((message) => {
          const playbackState = playbackStates[message.id] ?? "idle";
          const control = message.role === "assistant" && message.speechToken && (
            <IconButton
              active={playbackState === "speaking"}
              aria-label={getVoiceControlLabel(message)}
              disabled={playbackState === "loading"}
              icon={playbackState === "speaking" ? "pause" : "speaker"}
              onClick={() => {
                void handleVoiceControlClick(message);
              }}
              size="compact"
            />
          );

          return (
            <ResponseMessage
              animate={message.animate}
              control={control}
              key={message.id}
              kind={message.role}
              label={message.role === "assistant" ? "jeremiah.dev" : "you"}
            >
              {message.content}
            </ResponseMessage>
          );
        })}

        {pendingRequest && (
          <>
            <ResponseMessage kind="user" label="you">
              {pendingRequest.displayMessage}
            </ResponseMessage>
            <ResponseMessage
              control={
                errorMessage && (
                  <button
                    className="cursor-pointer rounded-full border border-app-line bg-transparent px-3 py-2 text-xs text-app-foreground focus-visible:border-app-line-strong focus-visible:outline-none disabled:cursor-wait disabled:opacity-70"
                    onClick={retryPendingRequest}
                    type="button"
                  >
                    Retry
                  </button>
                )
              }
              label="jeremiah.dev"
              tone={errorMessage ? "error" : "default"}
            >
              {errorMessage || thinkingLabel}
            </ResponseMessage>
          </>
        )}
      </div>

      <Input
        currentValue={currentMessage}
        disabled={isPending}
        formRef={formRef}
        onChangeValue={setCurrentMessage}
        onSubmitInput={submitInput}
        turnstileRef={turnstileRef}
      />
    </div>
  );
}
