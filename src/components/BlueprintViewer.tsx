'use client';

import { useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { BlueprintItem } from '@/lib/content';

interface BlueprintViewerProps {
  blueprints: BlueprintItem[];
}

const SECTOR_PRESETS = [
  { label: 'Vista general', scale: 1, x: 0, y: 0 },
  { label: 'Edificio gastronómico', scale: 2.0, x: 160, y: 120 },
  { label: 'Sectores de amarre', scale: 1.9, x: -40, y: -20 },
  { label: 'Cortes y elevaciones', scale: 2.1, x: 120, y: -180 },
];

export function BlueprintViewer({ blueprints }: BlueprintViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const current = blueprints[selectedIndex] || blueprints[0];

  function resetView() {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }

  function zoomIn() {
    setScale((prev) => Math.min(4, Number((prev + 0.35).toFixed(2))));
  }

  function zoomOut() {
    setScale((prev) => {
      const next = Math.max(1, Number((prev - 0.35).toFixed(2)));
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  }

  function applyPreset(preset: (typeof SECTOR_PRESETS)[number]) {
    setScale(preset.scale);
    setPosition({ x: preset.x, y: preset.y });
  }

  async function toggleFullscreen() {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  }

  function handlePointerDown(e: React.PointerEvent) {
    if (scale <= 1) return;
    setDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!dragging) return;
    setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  }

  function handlePointerUp() {
    setDragging(false);
  }

  if (!current) return null;

  return (
    <div
      ref={containerRef}
      className={`rounded-xl border border-slate-300 bg-[#0B1F3A] text-white shadow-lg ${
        isFullscreen ? 'flex h-screen flex-col p-4' : 'overflow-hidden'
      }`}
    >
      {/* Selector de láminas */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-[#08172B] px-4 py-3">
        <div className="flex flex-wrap gap-2">
          {blueprints.map((bp, idx) => (
            <button
              key={bp.id}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                resetView();
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                idx === selectedIndex
                  ? 'bg-[#2563A6] text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {bp.category}: {bp.title.split('—')[0].trim()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={zoomOut}
            className="rounded bg-slate-800 p-2 text-slate-200 hover:bg-slate-700"
            title="Reducir"
            aria-label="Reducir plano"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[52px] text-center text-xs font-mono text-slate-300">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            className="rounded bg-slate-800 p-2 text-slate-200 hover:bg-slate-700"
            title="Ampliar"
            aria-label="Ampliar plano"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="inline-flex items-center gap-1.5 rounded bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            title="Volver a vista general"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Vista general
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="rounded bg-slate-800 p-2 text-slate-200 hover:bg-slate-700"
            title="Pantalla completa"
            aria-label="Alternar pantalla completa"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Presets de detalle */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 bg-[#0B1F3A] px-4 py-2 text-xs">
        <span className="font-semibold text-slate-400">Consultar detalle:</span>
        {SECTOR_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyPreset(preset)}
            className="rounded border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-slate-200 transition-colors hover:border-[#2563A6] hover:bg-slate-700"
          >
            {preset.label}
          </button>
        ))}
        <span className="ml-auto text-[11px] text-slate-400">
          {scale > 1 ? 'Arrastrá la lámina para desplazarte' : 'Ampliá para inspeccionar detalles'}
        </span>
      </div>

      {/* Canvas del plano sin recorte ni deformación */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative flex items-center justify-center overflow-hidden bg-[#061222] select-none ${
          isFullscreen ? 'flex-1' : 'h-[520px] sm:h-[620px]'
        } ${scale > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'}`}
      >
        <img
          src={current.image_url}
          alt={current.title}
          draggable={false}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transition: dragging ? 'none' : 'transform 180ms ease-out',
          }}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Pie del visor */}
      <div className="flex flex-col justify-between gap-2 border-t border-slate-800 bg-[#08172B] px-5 py-3.5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold text-white">{current.title}</p>
          <p className="text-xs text-slate-400">{current.subtitle}</p>
        </div>
        {current.dimensions_note && (
          <p className="rounded bg-slate-800 px-3 py-1.5 text-xs text-emerald-300">
            {current.dimensions_note}
          </p>
        )}
      </div>
    </div>
  );
}
