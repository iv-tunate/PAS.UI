"use client";

import { useMemo } from "react";
import { useContent } from "@/contexts/ContentContext";
import { optimizedImage } from "@/lib/cloudinary";
import {
  ABOUT_PHOTO_COUNT,
  CHURCH_PHOTO_COUNT,
  HERO_PHOTO_FALLBACK,
  HERO_PHOTO_KEY,
  STAGE_PHOTO_COUNT,
  aboutPhotoFallback,
  aboutPhotoKey,
  churchPhotoFallback,
  churchPhotoKey,
  stagePhotoFallback,
  stagePhotoKey,
} from "@/lib/content-defaults";

export type Photo = { src: string; fallback: string };

/**
 * Single image for the Hero section.
 * Configurable by the admin through the "hero.photo" key.
 * Returns null while loading or when no real photo is saved,
 * so test/placeholder images never flash before Cloudinary photos load.
 */
export function useHeroPhoto(width = 1600): Photo | null {
  const { get, isCustom, ready } = useContent();

  return useMemo(() => {
    if (!ready) return null;
    const custom =
      (isCustom(HERO_PHOTO_KEY) && get(HERO_PHOTO_KEY)) ||
      (isCustom("hero.image") && get("hero.image")) ||
      "";
    if (!custom) return null;
    return {
      src: optimizedImage(custom, width),
      fallback: HERO_PHOTO_FALLBACK,
    };
  }, [get, isCustom, ready, width]);
}

/**
 * Up to 3 photos of Pastor Akin for the About section card.
 * Returns [] while loading or if none are uploaded,
 * so test/placeholder images never flash before Cloudinary photos load.
 */
export function useAboutPhotos(width = 900): Photo[] {
  const { get, isCustom, ready } = useContent();

  return useMemo(() => {
    if (!ready) return [];
    const customPhotos: Photo[] = [];
    for (let i = 1; i <= ABOUT_PHOTO_COUNT; i++) {
      const customUrl = get(aboutPhotoKey(i));
      const hasCustom = isCustom(aboutPhotoKey(i));
      if (hasCustom && customUrl) {
        customPhotos.push({
          src: optimizedImage(customUrl, width),
          fallback: aboutPhotoFallback(i),
        });
      }
    }

    return customPhotos;
  }, [get, isCustom, ready, width]);
}

/**
 * Up to 4 full-screen photos beneath the About section (PhotoStage).
 * Completely separate from the About section photos.
 * Returns [] while loading or if none are uploaded.
 */
export function useStagePhotos(width = 1600): Photo[] {
  const { get, isCustom, ready } = useContent();

  return useMemo(() => {
    if (!ready) return [];
    const customPhotos: Photo[] = [];
    for (let i = 1; i <= STAGE_PHOTO_COUNT; i++) {
      const customUrl = get(stagePhotoKey(i));
      const hasCustom = isCustom(stagePhotoKey(i));
      if (hasCustom && customUrl) {
        customPhotos.push({
          src: optimizedImage(customUrl, width),
          fallback: stagePhotoFallback(i),
        });
      }
    }

    return customPhotos;
  }, [get, isCustom, ready, width]);
}

/**
 * Photos of Pastor Akin for the stage section.
 */
export function usePastorPhotos(offset = 0, width = 1600): Photo[] {
  const photos = useStagePhotos(width);
  return useMemo(() => {
    if (photos.length === 0) return [];
    return photos.map((_, i) => photos[(i + offset) % photos.length]);
  }, [photos, offset]);
}

/**
 * Up to 4 church photos for the Gateway Nation section.
 * Returns [] while loading or if none are uploaded.
 */
export function useChurchPhotos(width = 1200): Photo[] {
  const { get, isCustom, ready } = useContent();

  return useMemo(() => {
    if (!ready) return [];
    const customPhotos: Photo[] = [];
    for (let i = 1; i <= CHURCH_PHOTO_COUNT; i++) {
      const customUrl = get(churchPhotoKey(i));
      const hasCustom = isCustom(churchPhotoKey(i));
      if (hasCustom && customUrl) {
        customPhotos.push({
          src: optimizedImage(customUrl, width),
          fallback: churchPhotoFallback(i),
        });
      }
    }

    return customPhotos;
  }, [get, isCustom, ready, width]);
}
