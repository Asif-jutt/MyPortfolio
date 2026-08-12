import { create } from 'zustand';

interface ModalState {
  isOpen: boolean;
  activeProjectSlug: string | null;
  openModal: (slug: string) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isOpen: false,
  activeProjectSlug: null,
  openModal: (slug: string) => {
    document.body.style.overflow = 'hidden';
    set({ isOpen: true, activeProjectSlug: slug });
  },
  closeModal: () => {
    document.body.style.overflow = 'auto';
    set({ isOpen: false, activeProjectSlug: null });
  },
}));
