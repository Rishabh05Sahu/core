
import { DashboardLayout } from "@/components/templates/DashboardLayout";
import { Topbar } from "@/components/organisms/Topbar";
import { SearchBar } from "@/components/molecules/SearchBar";
import { PeopleGrid } from "@/components/organisms/PeopleGrid";
import { IconButton } from "@/components/atoms/IconButton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  Filter,
  ArrowDownToLine,
  ArrowUpDown,
  Plus,
  LayoutGrid,
  List,
} from "lucide-react";
import { PeopleFooter } from "@/components/organisms/PeopleFooter";

export default function Page() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <Topbar />

        <div className="flex justify-between items-center mt-2">
          <SearchBar />

          <div className="flex items-center gap-2">
            <IconButton>
              <Filter className="w-4 h-4" />
            </IconButton>
            <IconButton>
              <ArrowDownToLine className="w-4 h-4" />
            </IconButton>
            <IconButton>
              <ArrowUpDown className="w-4 h-4" />
            </IconButton>

            <Button className="rounded-xl h-10 px-4 text-sm font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>

            <Separator orientation="vertical" className="h-6 mx-2" />

            <IconButton>
              <LayoutGrid className="w-4 h-4" />
            </IconButton>
            <IconButton>
              <List className="w-4 h-4" />
            </IconButton>
          </div>
        </div>

        <PeopleGrid />

        <PeopleFooter />
      </div>
    </DashboardLayout>
  );
}