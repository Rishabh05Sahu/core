import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export const SearchBar = () => {
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-3 w-4 h-4 text-mutedText" />
      <Input
        placeholder="Search by Employee Name or Number"
        className="pl-10 rounded-full h-11"
      />
    </div>
  );
};