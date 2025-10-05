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
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Sensor } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ChevronDown, Filter } from 'lucide-react';

type SensorTableProps = {
  sensors: Sensor[];
};

export function SensorTable({ sensors: initialSensors }: SensorTableProps) {
  const [sensors, setSensors] = React.useState(initialSensors);
  const [filter, setFilter] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string[]>([]);

  React.useEffect(() => {
    let filtered = initialSensors;
    if (filter) {
      filtered = filtered.filter(
        (sensor) =>
          sensor.name.toLowerCase().includes(filter.toLowerCase()) ||
          sensor.id.toLowerCase().includes(filter.toLowerCase())
      );
    }
    if (statusFilter.length > 0) {
      filtered = filtered.filter((sensor) =>
        statusFilter.includes(sensor.status)
      );
    }
    setSensors(filtered);
  }, [filter, statusFilter, initialSensors]);

  return (
    <div>
        <div className="flex items-center py-4 gap-2">
            <Input
                placeholder="Filter sensors..."
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="max-w-sm"
            />
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="ml-auto">
                        <Filter className="mr-2 h-4 w-4" />
                        Status <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {['Online', 'Offline', 'Warning'].map((status) => (
                    <DropdownMenuCheckboxItem
                        key={status}
                        className="capitalize"
                        checked={statusFilter.includes(status)}
                        onCheckedChange={(value) => {
                        if (value) {
                            setStatusFilter([...statusFilter, status]);
                        } else {
                            setStatusFilter(statusFilter.filter((s) => s !== status));
                        }
                        }}
                    >
                        {status}
                    </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Sensor ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Last Update</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sensors.map((sensor) => (
              <TableRow key={sensor.id}>
                <TableCell className="font-medium font-code">{sensor.id}</TableCell>
                <TableCell>{sensor.name}</TableCell>
                <TableCell>
                  <Badge
                    className={cn({
                      'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400': sensor.status === 'Online',
                      'bg-red-500/20 text-red-700 dark:bg-red-500/10 dark:text-red-400': sensor.status === 'Offline',
                      'bg-yellow-500/20 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400': sensor.status === 'Warning',
                    })}
                  >
                    {sensor.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {sensor.value} {sensor.unit}
                </TableCell>
                <TableCell>{sensor.location}</TableCell>
                <TableCell>{sensor.timestamp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
