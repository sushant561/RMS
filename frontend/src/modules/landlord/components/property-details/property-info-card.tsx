import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PROPERTIES_SECTION_ID } from "@/modules/landlord/constants/dashboard";
import type { PropertyDetail } from "@/modules/landlord/types/property";

interface PropertyInfoCardProps {
  property: PropertyDetail;
}

export function PropertyInfoCard({ property }: PropertyInfoCardProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="space-y-4">
        <Link
          href={`/landlord#${PROPERTIES_SECTION_ID}`}
          className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Properties
        </Link>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <CardTitle className="text-2xl">{property.name}</CardTitle>
            <p className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>{property.fullAddress}</span>
            </p>
          </div>
          <Badge variant="secondary" className="w-fit capitalize">
            {property.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm font-medium text-muted-foreground">Property Statistics</p>
      </CardContent>
    </Card>
  );
}
