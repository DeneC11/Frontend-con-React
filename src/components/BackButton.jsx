import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BackButton() {
  const navigate = useNavigate();

  return (
    <div className="sticky top-4 z-50">
      <Button
        variant="outline"
        onClick={() => navigate("/")}
        className="
          flex items-center gap-2
          transition-all duration-200
          hover:scale-[1.03]
          active:scale-[0.97]
        "
      >
        <ArrowLeft className="w-4 h-4" />
        Volver
      </Button>
    </div>
  );
}
