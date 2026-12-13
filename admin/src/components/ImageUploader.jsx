import { useRef, useState } from 'react';
import {
  HiOutlinePhotograph,
  HiOutlineTrash,
  HiOutlineStar,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlinePlus,
  HiOutlineLink,
} from 'react-icons/hi';
import Button from './ui/Button';
import Field from './ui/Field';

export const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB, matches multer limit

export function uploadsBase() {
  return import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '') : '';
}

export function resolveImageUrl(url) {
  if (!url) return null;
  return url.startsWith('/') ? `${uploadsBase()}${url}` : url;
}

function itemId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function existingItem(url) {
  return { id: itemId(), type: 'existing', url };
}

export function fileItem(file) {
  return { id: itemId(), type: 'file', file, url: URL.createObjectURL(file) };
}

export default function ImageUploader({ items, onChange, mainId, onMainChange, urlInput = true }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [urlValue, setUrlValue] = useState('');

  const addFiles = (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const room = Math.max(0, 8 - items.length); // server accepts up to 8 uploaded images
    const accepted = [];
    const rejected = [];
    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) rejected.push(`${file.name}: not an image`);
      else if (file.size > MAX_FILE_SIZE) rejected.push(`${file.name}: larger than 5 MB`);
      else accepted.push(file);
    }
    if (accepted.length > room) rejected.push(`only ${room} more image${room === 1 ? '' : 's'} allowed`);
    setError(rejected.length ? rejected.join(', ') : '');
    if (accepted.length) {
      const limited = accepted.slice(0, room);
      const next = [...items, ...limited.map(fileItem)];
      onChange(next);
      if (!mainId && next.length) onMainChange(next[0].id);
    }
  };

  const removeItem = (id) => {
    const next = items.filter((it) => it.id !== id);
    onChange(next);
    if (mainId === id) onMainChange(next[0]?.id ?? null);
  };

  const move = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const addUrl = () => {
    const value = urlValue.trim();
    if (!value) return;
    const next = [...items, existingItem(value)];
    onChange(next);
    if (!mainId) onMainChange(next[0].id);
    setUrlValue('');
  };

  const mainIndex = items.findIndex((it) => it.id === mainId);

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
          dragging ? 'border-warm-gold bg-warm-gold/10' : 'border-ink-line bg-cream-50 hover:border-warm-gold/60 hover:bg-cream-100'
        }`}
      >
        <HiOutlinePhotograph className="mb-2 h-8 w-8 text-ink-muted" />
        <p className="text-sm font-medium text-ink">Drop images here or click to browse</p>
        <p className="mt-1 text-xs text-ink-muted">JPEG, PNG, WEBP or GIF · up to 5 MB each · multiple allowed</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ALLOWED_TYPES.join(',')}
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {items.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              {items.length} image{items.length > 1 ? 's' : ''}
            </p>
            <p className="text-xs text-ink-muted">
              Main image: <span className="text-warm-brown">#{mainIndex >= 0 ? mainIndex + 1 : '–'}</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {items.map((item, index) => {
              const isMain = item.id === mainId;
              return (
                <div
                  key={item.id}
                  className={`group relative overflow-hidden rounded-lg border bg-white ${
                    isMain ? 'border-warm-gold ring-2 ring-warm-gold/25' : 'border-ink-line'
                  }`}
                >
                  <div className="aspect-[3/4] bg-cream-200">
                    <img
                      src={resolveImageUrl(item.url)}
                      alt=""
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  {isMain && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-warm-gold px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-noir">
                      Main
                    </span>
                  )}
                  {item.type === 'file' && (
                    <span className="absolute right-1.5 top-1.5 rounded-full bg-noir/80 px-1.5 py-0.5 text-[10px] text-cream-50">
                      new
                    </span>
                  )}
                  <div className="flex items-center justify-between gap-1 border-t border-ink-line p-1">
                    <div className="flex">
                      <button
                        type="button"
                        onClick={() => move(index, -1)}
                        disabled={index === 0}
                        className="rounded p-1 text-ink-muted hover:bg-cream-200 disabled:opacity-30"
                        title="Move left"
                      >
                        <HiOutlineArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => move(index, 1)}
                        disabled={index === items.length - 1}
                        className="rounded p-1 text-ink-muted hover:bg-cream-200 disabled:opacity-30"
                        title="Move right"
                      >
                        <HiOutlineArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="flex">
                      <button
                        type="button"
                        onClick={() => onMainChange(item.id)}
                        className={`rounded p-1 hover:bg-cream-200 ${isMain ? 'text-warm-gold' : 'text-ink-muted'}`}
                        title="Set as main image"
                      >
                        <HiOutlineStar className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="rounded p-1 text-red-600 hover:bg-red-50"
                        title="Remove"
                      >
                        <HiOutlineTrash className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {urlInput && (
        <div className="flex items-end gap-2">
          <Field
            label="Or add an image URL"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addUrl())}
            placeholder="/uploads/photo.jpg or https://..."
            className="flex-1"
          />
          <Button type="button" variant="outline" onClick={addUrl} className="mb-[1px]">
            <HiOutlineLink className="h-4 w-4" /> Add
          </Button>
        </div>
      )}
    </div>
  );
}
