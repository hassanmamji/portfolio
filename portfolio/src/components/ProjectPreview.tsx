import ChatPreview from "@/components/ChatPreview";
import CvPreview from "@/components/CvPreview";
import HospitalPreview from "@/components/HospitalPreview";
import ShifaPreview from "@/components/ShifaPreview";
import TankerPreview from "@/components/TankerPreview";
import type { PreviewKind } from "@/lib/data";

export default function ProjectPreview({ kind }: { kind: PreviewKind }) {
  switch (kind) {
    case "chat": return <ChatPreview />;
    case "cv": return <CvPreview />;
    case "hospital": return <HospitalPreview />;
    case "tanker": return <TankerPreview />;
    case "shifa": return <ShifaPreview />;
  }
}