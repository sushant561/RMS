import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RentTableRow } from "@/modules/landlord/components/rent-collection/rent-table-row";
import type { RentRecord } from "@/modules/landlord/types/rent-collection";

interface RentCollectionTableProps {
  records: RentRecord[];
  onRowClick: (record: RentRecord) => void;
  onCollectRent: (record: RentRecord) => void;
}

export function RentCollectionTable({
  records,
  onRowClick,
  onCollectRent,
}: RentCollectionTableProps) {
  if (records.length === 0) {
    return (
      <Card className="shadow-sm">
        <CardContent className="flex min-h-48 items-center justify-center py-10 text-center">
          <p className="text-sm text-muted-foreground">No rent records found.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Rent Collection Records</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tenant Name</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Property</TableHead>
              <TableHead>Monthly Rent</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Payment Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Late Fee</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => (
              <RentTableRow
                key={record.id}
                record={record}
                onRowClick={onRowClick}
                onCollectRent={onCollectRent}
              />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
