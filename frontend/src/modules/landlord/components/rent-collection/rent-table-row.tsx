import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/modules/landlord/components/rent-collection/status-badge";
import { PAYMENT_METHOD_LABELS } from "@/modules/landlord/constants/rent-collection";
import type { RentRecord } from "@/modules/landlord/types/rent-collection";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";
import { formatDate } from "@/modules/landlord/utils/format-date";

interface RentTableRowProps {
  record: RentRecord;
  onRowClick: (record: RentRecord) => void;
  onCollectRent: (record: RentRecord) => void;
}

export function RentTableRow({ record, onRowClick, onCollectRent }: RentTableRowProps) {
  return (
    <TableRow
      className="cursor-pointer transition-colors hover:bg-muted/50"
      onClick={() => onRowClick(record)}
    >
      <TableCell className="font-medium">{record.tenantName}</TableCell>
      <TableCell>{record.roomNumber}</TableCell>
      <TableCell className="max-w-[160px] truncate">{record.propertyName}</TableCell>
      <TableCell>{formatCurrency(record.monthlyRent)}</TableCell>
      <TableCell>{formatDate(record.dueDate)}</TableCell>
      <TableCell>
        {record.paymentDate ? formatDate(record.paymentDate) : "—"}
      </TableCell>
      <TableCell>
        <StatusBadge status={record.status} />
      </TableCell>
      <TableCell>
        {record.lateFee > 0 ? formatCurrency(record.lateFee) : "—"}
      </TableCell>
      <TableCell>
        {record.paymentMethod ? PAYMENT_METHOD_LABELS[record.paymentMethod] : "—"}
      </TableCell>
      <TableCell>
        <Button
          size="sm"
          variant="outline"
          onClick={(event) => {
            event.stopPropagation();
            onCollectRent(record);
          }}
        >
          Collect Rent
        </Button>
      </TableCell>
    </TableRow>
  );
}
