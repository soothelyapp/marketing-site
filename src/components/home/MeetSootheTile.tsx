import { Sea } from '@/components/Sea';

// Rounded calm sea tile (reused on Home and About).
export function MeetSootheTile() {
  return (
    <div className="sm-sea-tile">
      <Sea config={{ base: 185, amp: 14, f: 2, speed: 0.6 }} />
    </div>
  );
}
