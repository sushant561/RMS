import Image from "next/image";

import { PROPERTY_LAYOUT_IMAGE } from "@/modules/landlord/constants/property-details";
import type { Room } from "@/modules/landlord/types/room";
import { cn } from "@/lib/utils";

interface PropertyHeaderProps {
  rooms: Room[];
  propertyName: string;
  className?: string;
}

export function PropertyHeader({
  rooms,
  propertyName,
  className,
}: PropertyHeaderProps) {
  const markers = rooms
    .map((room) => room.marker)
    .filter((marker): marker is NonNullable<typeof marker> => Boolean(marker));

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-muted/30 shadow-sm",
        className,
      )}
    >
      <div className="relative aspect-[21/9] w-full">
        <Image
          src={PROPERTY_LAYOUT_IMAGE}
          alt={`${propertyName} layout`}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
        />

        {markers.map((marker) => (
          <div
            key={marker.roomNumber}
            className="absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-background bg-primary text-xs font-semibold text-primary-foreground shadow-md md:size-9 md:text-sm"
            style={{ top: `${marker.top}%`, left: `${marker.left}%` }}
          >
            {marker.roomNumber}
          </div>
        ))}
      </div>
    </div>
  );
}
