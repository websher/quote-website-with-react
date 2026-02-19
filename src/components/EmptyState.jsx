import React from 'react';
import { CheckCircle2 } from 'lucide-react';

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <CheckCircle2 className="w-16 h-16 text-gray-300 mb-4" />
      <p className="text-xl text-gray-400 font-medium">Empty...</p>
    </div>
  );
}

export default EmptyState;