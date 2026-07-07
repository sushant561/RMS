import Link from "next/link";
import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Property } from "@/modules/landlord/types/property";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  return (
    <Card
      className={cn(
        "flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg",
        className,
      )}
    >
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <CardTitle className="truncate text-lg">{property.name}</CardTitle>
            <CardDescription className="flex items-center gap-1.5">
              <MapPin className="size-3.5 shrink-0" />
              <span className="truncate">{property.address}</span>
            </CardDescription>
          </div>
          <Badge variant="secondary" className="shrink-0 capitalize">
            {property.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3 rounded-lg bg-muted/50 p-3">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Total Rooms</p>
            <p className="text-lg font-semibold">{property.totalRooms}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Occupied</p>
            <p className="text-lg font-semibold text-emerald-600">
              {property.occupiedRooms}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Vacant</p>
            <p className="text-lg font-semibold text-amber-600">
              {property.vacantRooms}
            </p>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Monthly Income</span>
          <span className="text-lg font-bold">
            {formatCurrency(property.monthlyIncome)}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/landlord/properties/${property.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
