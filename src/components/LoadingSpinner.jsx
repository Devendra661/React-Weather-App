import React from "react";
import { Loader2 } from "lucide-react";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center mt-6">
      <Loader2 className="animate-spin text-blue-500" size={40} />
    </div>
  );
};

export default LoadingSpinner;
