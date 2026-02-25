
import type { ReactNode } from "react";
import { Avatar } from "../atoms/Avatar";
import { StatusDot } from "../atoms/StatusDot";

interface PeopleCardProps {
  name: string;
  role: string;
  image: string;
  badge?: ReactNode;
}

export const PeopleCard = ({ name, role, image, badge }: PeopleCardProps) => {
  return (
    <div className="bg-card rounded-3xl p-5 flex flex-col items-center shadow-sm hover:shadow-md transition">
      <Avatar src={image} alt={name} badge={badge} />

      <h3 className="mt-4 font-semibold text-primaryText">{name}</h3>
      <p className="text-sm text-mutedText">{role}</p>

      <div className="flex gap-2 mt-3">
        <StatusDot color="#F4C430" />
        <StatusDot color="#4CAF50" />
        <StatusDot color="#2196F3" />
        <StatusDot color="#FF7043" />
      </div>
    </div>
  );
};