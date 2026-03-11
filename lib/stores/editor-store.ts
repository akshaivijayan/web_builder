import { create } from "zustand";

import { DEFAULT_LAYOUT, type DesignSystem, type PageLayout, type Section } from "@/lib/layout";

type EditorStoreState = {
  layout: PageLayout | null;
  selectedSectionId: string | null;
  designSystem: DesignSystem;
  setLayout: (layout: PageLayout) => void;
  setDesignSystem: (designSystem: DesignSystem) => void;
  selectSection: (sectionId: string | null) => void;
  updateSection: (sectionId: string, newSection: Section) => void;
};

export const useEditorStore = create<EditorStoreState>((set) => ({
  layout: DEFAULT_LAYOUT,
  selectedSectionId: DEFAULT_LAYOUT.sections[0]?.id ?? null,
  designSystem: DEFAULT_LAYOUT.designSystem,
  setLayout: (layout) =>
    set((state) => {
      const hasExistingSelection = layout.sections.some(
        (section) => section.id === state.selectedSectionId
      );
      return {
        layout,
        designSystem: layout.designSystem,
        selectedSectionId: hasExistingSelection
          ? state.selectedSectionId
          : layout.sections[0]?.id ?? null
      };
    }),
  setDesignSystem: (designSystem) =>
    set((state) => ({
      designSystem,
      layout: state.layout
        ? {
            ...state.layout,
            designSystem
          }
        : {
            ...DEFAULT_LAYOUT,
            designSystem
          }
    })),
  selectSection: (sectionId) => set({ selectedSectionId: sectionId }),
  updateSection: (sectionId, newSection) =>
    set((state) => {
      if (!state.layout) {
        return state;
      }

      return {
        layout: {
          ...state.layout,
          sections: state.layout.sections.map((section) =>
            section.id === sectionId ? newSection : section
          )
        }
      };
    })
}));
