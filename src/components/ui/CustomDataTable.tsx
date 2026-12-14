import React, { useEffect, useState } from "react";
import {
  ChevronDown as KeyboardArrowDown,
  ChevronUp as KeyboardArrowUpOutlined,
  MoreVertical as MoreVertIcon,
} from "lucide-react";
import YamlUploadDropzone from "@/components/yaml/YamlUploadDropzone";

type Column<T> = {
  key: string;
  header: string;
  className?: string;
  type?: string;
  render?: (row: T) => React.ReactNode;
  width?: string;
};

type CustomDataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  expandableRowRender?: (row: T) => React.ReactNode;
  getRowKey: (row: T) => string | number;
  uploadDropzone?: boolean;
  uploadFunction?: (file: File) => void;
  closeMenuRowKey?: any;
};

export default function CustomDataTable<T>({
  columns,
  data,
  expandableRowRender,
  getRowKey,
  uploadDropzone,
  uploadFunction,
  closeMenuRowKey,
}: CustomDataTableProps<T>) {
  const [expandedRows, setExpandedRows] = useState<Set<string | number>>(
    new Set(),
  );
  const [filterText, setFilterText] = useState("");
  const [openMenuRowKey, setOpenMenuRowKey] = useState<string | number | null>(
    null,
  );

  const toggleRow = (key: string | number) => {
    const newSet = new Set(expandedRows);
    newSet.has(key) ? newSet.delete(key) : newSet.add(key);
    setExpandedRows(newSet);
  };

  const toggleMenu = (rowKey: string | number) => {
    setOpenMenuRowKey((prev) => (prev === rowKey ? null : rowKey));
  };

  const filteredData = data?.filter((row) =>
    columns.some((col) => {
      const value = (row as any)[col.key];
      return (
        value !== undefined &&
        value !== null &&
        String(value).toLowerCase().includes(filterText.toLowerCase())
      );
    }),
  );

  useEffect(() => {
    setOpenMenuRowKey(null);
  }, [closeMenuRowKey]);

  return (
    <div className="w-full">
      <div className="flex justify-end mb-2">
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Search"
          className="px-3 py-2 border border-ds-border-strong bg-ds-surface text-ds-text rounded focus:outline-none focus:ring-2 focus:ring-ds-focus"
        />
        {uploadDropzone ? (
          <YamlUploadDropzone onUpload={uploadFunction}></YamlUploadDropzone>
        ) : null}
      </div>

      <div className="overflow-x-auto min-w-0">
        <table className="w-full min-w-max text-sm text-ds-text-muted table-auto">
          <thead className="bg-ds-surface-raised text-xs uppercase">
            <tr>
              {columns.map((col, index) => (
                <th
                  key={col.key + index}
                  className={`px-4 py-2 text-start ${col.className || ""} ${col.width || ""}`}
                >
                  {col.header}
                </th>
              ))}
              {expandableRowRender && (
                <th className="px-4 py-2 text-start">Expand</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredData && filteredData.length > 0 ? (
              filteredData.map((row, index) => {
                const rowKey = getRowKey(row);
                const isExpanded = expandedRows.has(rowKey);
                const isMenuOpen = openMenuRowKey === rowKey;

                return (
                  <React.Fragment key={String(rowKey)}>
                    <tr className="border-b border-ds-border hover:bg-ds-surface-raised/50 relative">
                      {columns.map((col, index) => {
                        if (col.type === "action") {
                          return (
                            <td
                              key={col.key + index}
                              className="px-4 py-2 text-start relative"
                            >
                              <div className="flex items-center space-x-2">
                                <div className="relative">
                                  <span
                                    className="cursor-pointer text-ds-text-muted"
                                    onClick={() => toggleMenu(rowKey)}
                                  >
                                    <MoreVertIcon fontSize="medium" />
                                  </span>
                                  {isMenuOpen && col.render && (
                                    <div className="absolute right-0 z-50 mt-2 w-40 bg-ds-surface border border-ds-border rounded shadow-lg">
                                      {col.render(row)}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                          );
                        }

                        return (
                          <td
                            key={col.key + index}
                            className={`px-4 py-2 text-start ${col.className || ""} max-w-[200px] whitespace-nowrap overflow-hidden text-ellipsis`}
                          >
                            {col.render
                              ? col.render(row)
                              : (row as any)[col.key]}
                          </td>
                        );
                      })}

                      {expandableRowRender && (
                        <td
                          className="px-4 py-2 text-start cursor-pointer"
                          onClick={() => toggleRow(rowKey)}
                        >
                          {isExpanded ? (
                            <span className="text-ds-text-muted">
                              <KeyboardArrowUpOutlined fontSize="medium" />
                            </span>
                          ) : (
                            <span className="text-ds-text-muted">
                              <KeyboardArrowDown fontSize="medium" />
                            </span>
                          )}
                        </td>
                      )}
                    </tr>

                    {expandableRowRender && isExpanded && (
                      <tr>
                        <td
                          colSpan={columns.length + 1}
                          className="bg-ds-surface-raised p-4"
                        >
                          {expandableRowRender(row)}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (expandableRowRender ? 1 : 0)}
                  className="text-center py-6 text-ds-text-subtle text-2xl"
                >
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
