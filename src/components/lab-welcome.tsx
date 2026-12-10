import { ArrowRight, Info } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const WELCOME_DISMISSED_KEY = "pencil-lab:welcome-dismissed";

export function LabWelcome() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(WELCOME_DISMISSED_KEY) === "1") return;
    } catch {
      // Storage may be blocked. The welcome can still open and be dismissed.
    }
    setOpen(true);
  }, []);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) return;

    try {
      window.localStorage.setItem(WELCOME_DISMISSED_KEY, "1");
    } catch {
      // Without storage, the dismissal only applies to this visit.
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger className="lab-info" aria-label="About the lab" title="About the lab">
        <Info size={18} aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="lab-welcome motion-reduce:animate-none">
        <p className="lab-welcome-label">Pencil Lab</p>
        <DialogTitle className="lab-welcome-title">Think like a tester</DialogTitle>
        <DialogDescription asChild>
          <div className="lab-welcome-copy">
            <p>
              Explore a 3D pencil, try a few checks, and record what you notice. The goal is to
              build a habit you can use to test software.
            </p>
            <p className="lab-welcome-example">
              Checking whether a pencil leaves a clear mark is like checking whether a notes app
              saves your work. In both cases, decide what should happen, compare it with what
              happens, then try the limits and the unexpected.
            </p>
          </div>
        </DialogDescription>
        <DialogClose className="lab-primary">
          Continue to the lab <ArrowRight size={16} aria-hidden="true" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
