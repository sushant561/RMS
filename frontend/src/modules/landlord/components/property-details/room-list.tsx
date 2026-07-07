import { Accordion } from "@/components/ui/accordion";
import { RoomCard } from "@/modules/landlord/components/property-details/room-card";
import type { Room } from "@/modules/landlord/types/room";

interface RoomListProps {
  rooms: Room[];
}

export function RoomList({ rooms }: RoomListProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Rooms & Tenant Details</h2>
        <p className="text-sm text-muted-foreground">
          Expand a room to view tenant information.
        </p>
      </div>

      <Accordion type="multiple" className="space-y-3">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </Accordion>
    </section>
  );
}
