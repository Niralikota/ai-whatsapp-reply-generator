import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import Sidebar from './Sidebar';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 left-0 flex flex-col w-64 shadow-xl animate-[slideInLeft_0.25s_ease-out]">
        <Sidebar onClose={onClose} />
        <button
          onClick={onClose}
          className="absolute top-4 right-[-44px] p-2 rounded-lg bg-white shadow-md text-gray-600 hover:text-gray-900"
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default MobileMenu;
