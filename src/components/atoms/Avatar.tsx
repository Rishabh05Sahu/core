
import type { ReactNode } from "react";

interface AvatarProps {
  src: string;
  alt?: string;
  badge?: ReactNode;
}

export const Avatar = ({ src, alt, badge }: AvatarProps) => {
  return (
    <div className="relative w-28 h-28 rounded-full overflow-hidden">
      <img src={src} alt={alt} className="object-cover w-full h-full" />
      {badge && (
        <div className="absolute -bottom-1 right-0 flex items-center justify-center rounded-full bg-white p-1 shadow-md">
          <div className="flex items-center justify-center rounded-full bg-black text-white p-1">
            {badge}
          </div>
        </div>
      )}
    </div>
  );
};