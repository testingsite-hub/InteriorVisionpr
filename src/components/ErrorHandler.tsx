import React, { useState } from "react";
import { AlertCircle, ChevronDown, ChevronUp, RotateCcw, X } from "lucide-react";
import { StructuredError } from "../types/interior";

interface ErrorHandlerProps {
  error: StructuredError;
  onRetry?: () => void;
  retryLabel?: string;
  onDismiss?: () => void;
}

export const ErrorHandler: React.FC<ErrorHandlerProps> = ({
  error,
  onRetry,
  retryLabel = "Попробовать снова",
  onDismiss,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      role="alert"
      className="rounded-3xl bg-[#FAF9F5] border border-red-300/80 p-5 sm:p-6 shadow-sm space-y-4"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-red-700 mb-0.5 font-mono">
              {error.code}
            </p>
            <h4 className="font-display text-lg font-bold text-[#33343A]">
              {error.title}
            </h4>
          </div>
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Закрыть сообщение об ошибке"
            className="p-2 rounded-xl text-[#33343A]/60 hover:text-[#33343A] hover:bg-[#33343A]/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#33343A]/10 text-sm">
        <div>
          <p className="text-xs font-semibold text-[#33343A]/60 mb-1">Причина</p>
          <p className="text-[#33343A] leading-relaxed">{error.cause}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#33343A]/60 mb-1">
            Почему это произошло
          </p>
          <p className="text-[#33343A]/85 leading-relaxed">{error.explanation}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#33343A]/60 mb-1">
            Что можно сделать
          </p>
          <p className="text-[#33343A] font-medium leading-relaxed">
            {error.recommendation}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#33343A] text-[#FAF9F5] text-sm font-semibold hover:bg-[#33343A]/90 transition-colors cursor-pointer min-h-[42px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{retryLabel}</span>
            </button>
          )}

          {error.technicalDetails && (
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#EAE3F5]/65 hover:bg-[#EAE3F5] text-xs font-semibold text-[#33343A] transition-colors cursor-pointer min-h-[42px]"
            >
              <span>Подробнее</span>
              {showDetails ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {showDetails && error.technicalDetails && (
        <pre className="rounded-2xl bg-[#33343A] text-[#FAF9F5] p-4 text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
          {error.technicalDetails}
        </pre>
      )}
    </div>
  );
};
