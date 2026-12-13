import { create } from 'zustand';
import { HiOutlineCheckCircle, HiOutlineExclamationCircle } from 'react-icons/hi';

export const useToastStore = create((set) => ({
  toasts: [],
  push: (toast) => {
    const id = Date.now() + Math.random();
    set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 3500);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export function toast(message, type = 'success') {
  useToastStore.getState().push({ message, type });
}

export default function ToastHost() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-80 flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm shadow-float animate-slide-up ${
            t.type === 'error'
              ? 'border-red-200 bg-white text-red-700'
              : 'border-ink-line bg-white text-ink'
          }`}
        >
          {t.type === 'error' ? (
            <HiOutlineExclamationCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
          ) : (
            <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          )}
          <span className="flex-1">{t.message}</span>
          <button type="button" onClick={() => dismiss(t.id)} className="text-xs text-ink-muted hover:text-ink">
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
