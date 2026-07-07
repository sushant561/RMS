import { DoorOpen } from "lucide-react";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { TenantCard } from "@/modules/landlord/components/property-details/tenant-card";
import type { Room } from "@/modules/landlord/types/room";

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const girls = room.tenants.filter((tenant) => tenant.gender === "female").length;
  const boys = room.tenants.filter((tenant) => tenant.gender === "male").length;

  return (
    <AccordionItem value={room.id} className="rounded-xl border px-4 shadow-sm">
      <AccordionTrigger className="py-4 hover:no-underline">
        <div className="flex flex-1 flex-col gap-3 pr-4 text-left sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <DoorOpen className="size-4" />
            </div>
            <div>
              <p className="font-semibold">Room {room.roomNumber}</p>
              <p className="text-xs text-muted-foreground">
                {room.tenants.length} tenant{room.tenants.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">Girls: {girls}</Badge>
            <Badge variant="outline">Boys: {boys}</Badge>
            <Badge variant={room.status === "occupied" ? "secondary" : "outline"}>
              {room.status === "occupied" ? "Occupied" : "Vacant"}
            </Badge>
          </div>
        </div>
      </AccordionTrigger>

      <AccordionContent className="pb-4">
        {room.tenants.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {room.tenants.map((tenant) => (
              <TenantCard key={tenant.id} tenant={tenant} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-24 flex-col items-center justify-center rounded-lg border border-dashed bg-muted/30 p-6 text-center">
            <p className="text-sm font-medium">No tenants in this room</p>
            <p className="mt-1 text-xs text-muted-foreground">
              This room is currently vacant.
            </p>
          </div>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}
