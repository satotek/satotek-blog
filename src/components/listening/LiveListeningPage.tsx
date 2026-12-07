import { ListeningPage } from "./ListeningPage";
import { useMusicSnapshot } from "./useMusicSnapshot";

// 再生記録は表示後に /api/music から取る。
export function LiveListeningPage() {
  const listening = useMusicSnapshot();
  return <ListeningPage snapshot={listening.snapshot} status={listening.status} />;
}
