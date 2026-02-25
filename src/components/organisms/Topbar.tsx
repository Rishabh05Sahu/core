
import { IconButton } from "../atoms/IconButton";
import { Bell, RotateCcw } from "lucide-react";
import {
  Avatar as UiAvatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

export const Topbar = () => {
  return (
    <div className="flex justify-between items-center bg-white rounded-3xl px-6 py-4 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold">People</h2>
        <p className="text-xs text-muted-foreground mt-1">
          View and manage people in your organization
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="rounded-full bg-[#F3F3F3] px-4 py-1 text-[11px] font-medium tracking-[0.18em]">
          MST
        </span>
        <span className="text-sm font-semibold tracking-[0.3em]">
          02:03:02
        </span>

        <IconButton>
          <RotateCcw className="w-4 h-4" />
        </IconButton>
        <IconButton>
          <Bell className="w-4 h-4" />
        </IconButton>

        <UiAvatar size="lg">
          <AvatarImage src="/avatars/user.jpg" alt="User" />
          <AvatarFallback>RS</AvatarFallback>
        </UiAvatar>
      </div>
    </div>
  );
};