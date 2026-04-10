import { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from './ui/table';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

function DataTable({ columns, data = [], filterKey, placeholder = "Search records...", className }) {
    const [filterValue, setFilterValue] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const filteredData = data.filter((item) => {
        if (!filterKey) return true;
        const value = item[filterKey];
        return String(value).toLowerCase().includes(filterValue.toLowerCase());
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className={cn("space-y-6", className)}>
            {filterKey && (
                <div className="relative max-w-sm group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 group-focus-within:text-primary-500 transition-colors" />
                    <Input
                        placeholder={placeholder}
                        value={filterValue}
                        onChange={(e) => {
                            setFilterValue(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="pl-11 bg-white border-neutral-200 rounded-xl focus:bg-white"
                    />
                </div>
            )}

            <Table>
                <TableHeader>
                    <TableRow>
                        {columns.map((column, idx) => (
                            <TableHead key={idx}>{column.header}</TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {paginatedData.length > 0 ? (
                        paginatedData.map((row, i) => (
                            <TableRow key={i} className="group overflow-hidden">
                                {columns.map((column, idx) => (
                                    <TableCell key={idx}>
                                        {column.cell ? column.cell(row) : row[column.accessor]}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={columns.length} className="h-32 text-center text-neutral-400 font-medium italic">
                                No results found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            {totalPages > 1 && (
                <div className="flex items-center justify-between py-2">
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                        Showing <span className="text-neutral-900">{startIndex + 1}</span> to <span className="text-neutral-900">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of {filteredData.length} entries
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="h-10 px-4 rounded-xl border-neutral-200 text-xs font-bold"
                        >
                            <ChevronLeft className="h-4 w-4 mr-1.5" />
                            Previous
                        </Button>
                        <div className="flex items-center gap-1">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={cn(
                                        "w-10 h-10 rounded-xl text-xs font-bold transition-all",
                                        currentPage === i + 1
                                            ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
                                            : "text-neutral-500 hover:bg-neutral-100"
                                    )}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="h-10 px-4 rounded-xl border-neutral-200 text-xs font-bold"
                        >
                            Next
                            <ChevronRight className="h-4 w-4 ml-1.5" />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DataTable;
