import type { Preset, InsertPreset } from "@shared/schema";

export async function getAllPresets(): Promise<Preset[]> {
  const response = await fetch("/api/presets");
  if (!response.ok) {
    throw new Error("Failed to fetch presets");
  }
  return response.json();
}

export async function createPreset(preset: InsertPreset): Promise<Preset> {
  const response = await fetch("/api/presets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(preset),
  });
  
  if (!response.ok) {
    throw new Error("Failed to create preset");
  }
  
  return response.json();
}

export async function deletePreset(id: string): Promise<void> {
  const response = await fetch(`/api/presets/${id}`, {
    method: "DELETE",
  });
  
  if (!response.ok) {
    throw new Error("Failed to delete preset");
  }
}
