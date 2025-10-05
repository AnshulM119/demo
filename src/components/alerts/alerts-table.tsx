'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Alert } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ChevronDown, Filter } from 'lucide-react';

type AlertsTableProps = {
  alerts: Alert[];
};

export function AlertsTable({ alerts: initialAlerts }: AlertsTableProps) {
  const [alerts, setAlerts] = React.useState(initialAlerts);
  const [severityFilter, setSeverityFilter] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(0);
  const alertsPerPage = 5;

  React.useEffect(() => {
    let filtered = initialAlerts;
    if (severityFilter.length > 0) {
      filtered = filtered.filter((alert) =>
        severityFilter.includes(alert.severity)
      );
    }
    setAlerts(filtered);
    setPage(0);
  }, [severityFilter, initialAlerts]);

  const paginatedAlerts = alerts.slice(page * alertsPerPage, (page + 1) * alertsPerPage);
  const pageCount = Math.ceil(alerts.length / alertsPerPage);

  return (
    <div>
        <div className="flex items-center py-4 gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" />
                        Severity <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {['Critical', 'High', 'Medium', 'Low'].map((severity) => (
                    <DropdownMenuCheckboxItem
                        key={severity}
                        className="capitalize"
                        checked={severityFilter.includes(severity)}
                        onCheckedChange={(value) => {
                        if (value) {
                            setSeverityFilter([...severityFilter, severity]);
                        } else {
                            setSeverityFilter(severityFilter.filter((s) => s !== severity));
                        }
                        }}
                    >
                        {severity}
                    </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Severity</TableHead>
              <TableHead>Sensor</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedAlerts.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell>
                  <Badge
                    variant={
                      alert.severity === 'Critical'
                        ? 'destructive'
                        : 'secondary'
                    }
                    className={cn({
                      'bg-red-500/80 text-white': alert.severity === 'Critical',
                      'bg-yellow-500/80 text-white': alert.severity === 'High',
                      'bg-blue-500/80 text-white': alert.severity === 'Medium',
                    })}
                  >
                    {alert.severity}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">{alert.sensor}</TableCell>
                <TableCell>{alert.message}</TableCell>
                <TableCell>{alert.timestamp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage(p => Math.max(0, p - 1))}
          disabled={page === 0}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage(p => Math.min(pageCount - 1, p + 1))}
          disabled={page === pageCount - 1}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
