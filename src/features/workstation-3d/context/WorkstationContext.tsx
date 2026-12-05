"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  isValidPartId,
} from "@/features/diagnostics/data/hardware-catalog";
import type {
  HardwareCatalog,
  HardwarePartId,
} from "@/features/diagnostics/types";
import { useStudioTheme, type StudioTheme } from "@/hooks/useStudioTheme";
import {
  isValidViewMode,
  type CameraControlsHandle,
  type HoveredPartState,
  type ProjectedPin,
  type ViewMode,
} from "../types";

interface WorkstationContextValue {
  catalog: HardwareCatalog;
  selectedPartId: HardwarePartId;
  selectPart: (partId: HardwarePartId) => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  hoveredPart: HoveredPartState | null;
  setHoveredPart: (hover: HoveredPartState | null) => void;
  zoomPercent: number;
  setZoomPercent: (pct: number) => void;
  theme: StudioTheme;
  toggleTheme: () => void;
  projectedPins: ProjectedPin[];
  setProjectedPins: (pins: ProjectedPin[]) => void;
  registerCameraControls: (handle: CameraControlsHandle | null) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetCamera: () => void;
}

const WorkstationContext = createContext<WorkstationContextValue | null>(null);

interface WorkstationProviderProps {
  catalog: HardwareCatalog;
  children: ReactNode;
}

function WorkstationUrlSync({
  selectedPartId,
  viewMode,
  onHydrateFromUrl,
}: {
  selectedPartId: HardwarePartId;
  viewMode: ViewMode;
  onHydrateFromUrl: (part: HardwarePartId | null, mode: ViewMode | null) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hydratedRef = useRef(false);

  useEffect(() => {
    if (!hydratedRef.current) {
      hydratedRef.current = true;
      const urlPart = searchParams.get("part");
      const urlMode = searchParams.get("mode");
      onHydrateFromUrl(
        isValidPartId(urlPart) ? urlPart : null,
        isValidViewMode(urlMode) ? urlMode : null
      );
      return;
    }

    const params = new URLSearchParams(window.location.search);
    params.set("part", selectedPartId);
    params.set("mode", viewMode);
    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      query ? `${pathname}?${query}` : pathname
    );
  }, [onHydrateFromUrl, pathname, searchParams, selectedPartId, viewMode]);

  return null;
}

/** Coordinates 3D viewport state, URL search params, theme, and diagnostic drawer. */
export function WorkstationProvider({
  catalog,
  children,
}: WorkstationProviderProps) {
  const [selectedPartId, setSelectedPartId] =
    useState<HardwarePartId>("motherboard");
  const [viewMode, setViewModeState] = useState<ViewMode>("open");
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(true);
  const [hoveredPart, setHoveredPart] = useState<HoveredPartState | null>(null);
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [projectedPins, setProjectedPins] = useState<ProjectedPin[]>([]);

  const { theme, toggleTheme } = useStudioTheme("dark");
  const cameraHandleRef = useRef<CameraControlsHandle | null>(null);

  const handleHydrateFromUrl = useCallback(
    (part: HardwarePartId | null, mode: ViewMode | null) => {
      if (part) setSelectedPartId(part);
      if (mode) setViewModeState(mode);
    },
    []
  );

  const registerCameraControls = useCallback(
    (handle: CameraControlsHandle | null) => {
      cameraHandleRef.current = handle;
    },
    []
  );

  const value = useMemo<WorkstationContextValue>(
    () => ({
      catalog,
      selectedPartId,
      selectPart: (partId: HardwarePartId) => {
        setSelectedPartId(partId);
        setIsDrawerOpen(true);
      },
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      viewMode,
      setViewMode: (mode: ViewMode) => setViewModeState(mode),
      hoveredPart,
      setHoveredPart,
      zoomPercent,
      setZoomPercent,
      theme,
      toggleTheme,
      projectedPins,
      setProjectedPins,
      registerCameraControls,
      zoomIn: () => cameraHandleRef.current?.zoomIn(),
      zoomOut: () => cameraHandleRef.current?.zoomOut(),
      resetCamera: () => cameraHandleRef.current?.resetCamera(),
    }),
    [
      catalog,
      selectedPartId,
      isDrawerOpen,
      viewMode,
      hoveredPart,
      zoomPercent,
      theme,
      toggleTheme,
      projectedPins,
      registerCameraControls,
    ]
  );

  return (
    <WorkstationContext.Provider value={value}>
      <WorkstationUrlSync
        selectedPartId={selectedPartId}
        viewMode={viewMode}
        onHydrateFromUrl={handleHydrateFromUrl}
      />
      {children}
    </WorkstationContext.Provider>
  );
}

export function useWorkstation(): WorkstationContextValue {
  const ctx = useContext(WorkstationContext);
  if (!ctx) {
    throw new Error("useWorkstation must be used inside WorkstationProvider");
  }
  return ctx;
}
