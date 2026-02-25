import { Button } from "@/components/ui/button";

export const IconButton = ({ children }: { children: React.ReactNode }) => {
  return (
    <Button variant="outline" size="icon" className="rounded-xl">
      {children}
    </Button>
  );
};