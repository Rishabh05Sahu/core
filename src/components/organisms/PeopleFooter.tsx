
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const PeopleFooter = () => {
  return (
    <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <span>Rows per page:</span>
        <select
          defaultValue="100"
          className="rounded-xl border border-[#E0E0E0] bg-white px-3 py-1 text-xs focus:outline-none focus:ring-0"
        >
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </div>

      <div className="flex items-center gap-3">
        <span>1-100 of 500</span>
        <Button
          variant="outline"
          size="icon-xs"
          className="rounded-lg border-[#DFDFDF]"
        >
          <ChevronLeft className="w-3 h-3" />
        </Button>
        <Button
          variant="outline"
          size="icon-xs"
          className="rounded-lg border-[#DFDFDF]"
        >
          <ChevronRight className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );
};