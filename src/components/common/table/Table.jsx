import React, { Component } from "react";
import { Link } from "react-router-dom";
import ExportCSV from "../exportCSV/ExportCSV";

class Table extends Component {
  state = {
    data: {
      name: "",
      code: "",
      profession: "",
      color: "",
      city: "",
      branch: "",
      assigned: null
    },
    errors: {},
    currentPage: 1,
    pageSize: 10,
    searchText: "",
    sortColumn: null,
    sortDirection: "asc",
    editingCell: null,
    editedValue: ""
  };

  // Get columns configuration
  getColumns = () => {
    return [
      {
        dataField: "color",
        text: "Color",
        editor: {
          type: "SELECT",
          options: [
            { value: "#FF6600", label: "#FF6600" },
            { value: "yellow", label: "yellow" },
            { value: "green", label: "green" },
            { value: "#333333", label: "#333333" },
            { value: "red", label: "red" }
          ]
        },
        headerStyle: { width: "3em" },
        align: "center",
        formatter: (cell) => <i style={{ color: cell }} className="fas fa-circle" />
      },
      {
        dataField: "name",
        text: "Name",
        sort: true
      },
      {
        dataField: "code",
        text: "Code",
        editor: {
          type: "SELECT",
          options: [
            { value: "F100", label: "F100" },
            { value: "F101", label: "F101" },
            { value: "F102", label: "F102" },
            { value: "F103", label: "F103" },
            { value: "F104", label: "F104" },
            { value: "F105", label: "F105" },
            { value: "F106", label: "F106" }
          ]
        },
        sort: true
      },
      {
        dataField: "city",
        text: "City",
        editor: {
          type: "SELECT",
          options: [
            { value: "Toronto", label: "Toronto" },
            { value: "Brampton", label: "Brampton" },
            { value: "Bolton", label: "Bolton" }
          ]
        },
        sort: true
      },
      {
        dataField: "profession",
        text: "Profession",
        editor: {
          type: "SELECT",
          options: [
            { value: "Drywall Installer", label: "Drywall Installer" },
            { value: "Runner", label: "Runner" }
          ]
        },
        sort: true
      },
      {
        dataField: "branch",
        text: "Branch",
        editor: {
          type: "SELECT",
          options: [
            { value: "Abacus", label: "Abacus" },
            { value: "Pillsworth", label: "Pillsworth" }
          ]
        },
        sort: true
      },
      {
        dataField: "assigned",
        text: "Assigned",
        editor: {
          type: "SELECT",
          options: [
            { value: "Yes", label: "Yes" },
            { value: "No", label: "No" }
          ]
        },
        headerStyle: { width: "6em" },
        sort: true
      },
      {
        dataField: "delete",
        text: "",
        csvExport: false,
        align: "center",
        editable: false,
        headerStyle: { width: "4.5em" },
        formatter: () => (
          <button className="btn btn-danger btn-sm">Delete</button>
        ),
        events: {
          onClick: (e, column, columnIndex, row, rowIndex) => {
            this.props.handleDelite(row.id);
          }
        }
      }
    ];
  };

  // CSV Export functionality
  exportToCSV = () => {
    const { employees } = this.props;
    const columns = this.getColumns();
    const { filteredData } = this.getFilteredAndSortedData();
    
    // Get columns that should be exported (skip delete column)
    const exportColumns = columns.filter(col => col.csvExport !== false);
    
    // Create CSV header
    const headers = exportColumns.map(col => col.text || col.dataField).join(",");
    
    // Create CSV rows
    const rows = filteredData.map(row => {
      return exportColumns.map(col => {
        let value = row[col.dataField];
        
        // Apply formatter if exists (except for delete column)
        if (col.formatter && col.dataField !== "delete") {
          // For formatters, we need the raw value for CSV
          value = row[col.dataField];
        }
        
        // Escape commas and quotes in CSV
        if (typeof value === "string") {
          value = value.replace(/"/g, '""');
          if (value.includes(",") || value.includes('"') || value.includes("\n")) {
            value = `"${value}"`;
          }
        }
        
        return value || "";
      }).join(",");
    });
    
    // Combine header and rows
    const csvContent = [headers, ...rows].join("\n");
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "employees.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter and sort data
  getFilteredAndSortedData = () => {
    const { employees } = this.props;
    const columns = this.getColumns();
    const { searchText, sortColumn, sortDirection } = this.state;
    
    // Filter data
    let filtered = employees;
    if (searchText) {
      filtered = employees.filter(row => {
        return columns.some(col => {
          if (col.dataField === "delete") return false;
          const value = row[col.dataField];
          return value && value.toString().toLowerCase().includes(searchText.toLowerCase());
        });
      });
    }
    
    // Sort data
    if (sortColumn) {
      filtered = [...filtered].sort((a, b) => {
        let aVal = a[sortColumn];
        let bVal = b[sortColumn];
        
        // Handle null/undefined
        if (aVal == null) aVal = "";
        if (bVal == null) bVal = "";
        
        // Convert to string for comparison
        aVal = aVal.toString().toLowerCase();
        bVal = bVal.toString().toLowerCase();
        
        if (sortDirection === "asc") {
          return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        } else {
          return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
        }
      });
    }
    
    return { filteredData: filtered };
  };

  // Pagination
  getPaginatedData = () => {
    const { currentPage, pageSize } = this.state;
    const { filteredData } = this.getFilteredAndSortedData();
    
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filteredData.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredData.length / pageSize);
    
    return { paginatedData, totalPages };
  };

  handlePageChange = (page) => {
    this.setState({ currentPage: page });
  };

  handleSearchChange = (e) => {
    this.setState({ searchText: e.target.value, currentPage: 1 });
  };

  handleSort = (dataField) => {
    const { sortColumn, sortDirection } = this.state;
    
    if (sortColumn === dataField) {
      this.setState({
        sortDirection: sortDirection === "asc" ? "desc" : "asc"
      });
    } else {
      this.setState({
        sortColumn: dataField,
        sortDirection: "asc"
      });
    }
  };

  handleCellClick = (row, column) => {
    if (column.editor && column.editable !== false) {
      this.setState({
        editingCell: { rowId: row.id, dataField: column.dataField },
        editedValue: row[column.dataField] || ""
      });
    }
  };

  handleCellChange = (e) => {
    this.setState({ editedValue: e.target.value });
  };

  handleCellBlur = async (row, column) => {
    const { editingCell, editedValue } = this.state;
    
    if (!editingCell) return;
    
    const { handleDelite } = this.props;
    
    // Validation
    if (editedValue.length < 1) {
      this.setState({ editingCell: null });
      return;
    }
    
    // Update row data
    const updatedRow = { ...row, [column.dataField]: editedValue };
    
    // API call
    let item = {
      name: updatedRow.name,
      code: updatedRow.code,
      profession: updatedRow.profession,
      color: updatedRow.color,
      city: updatedRow.city,
      branch: updatedRow.branch,
      assigned: updatedRow.assigned
    };
    
    // TODO: Extract API base URL to environment variable or config file
    try {
      await fetch(`http://localhost:8080/api/employees/${row.id}`, {
        method: "put",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ user: item })
      });
      
      // Refresh data after update
      if (this.props.onUpdate) {
        await this.props.onUpdate();
      }
    } catch (error) {
      console.error("Error updating employee:", error);
    }
    
    this.setState({ editingCell: null });
  };

  handleKeyDown = (e, row, column) => {
    if (e.key === "Enter") {
      this.handleCellBlur(row, column);
    } else if (e.key === "Escape") {
      this.setState({ editingCell: null });
    }
  };

  renderCellContent = (row, column) => {
    const { editingCell, editedValue } = this.state;
    const isEditing = editingCell && 
                      editingCell.rowId === row.id && 
                      editingCell.dataField === column.dataField;
    
    if (isEditing && column.editor) {
      if (column.editor.type === "SELECT") {
        return (
          <select
            value={editedValue}
            onChange={this.handleCellChange}
            onBlur={() => this.handleCellBlur(row, column)}
            onKeyDown={(e) => this.handleKeyDown(e, row, column)}
            autoFocus
            className="form-control form-control-sm"
            style={{ width: "100%" }}
          >
            {column.editor.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      }
      return (
        <input
          type="text"
          value={editedValue}
          onChange={this.handleCellChange}
          onBlur={() => this.handleCellBlur(row, column)}
          onKeyDown={(e) => this.handleKeyDown(e, row, column)}
          autoFocus
          className="form-control form-control-sm"
        />
      );
    }
    
    // Render formatter if exists
    if (column.formatter) {
      return column.formatter(row[column.dataField], row, row.id);
    }
    
    return row[column.dataField];
  };

  render() {
    const { employees, handleDelite } = this.props;
    const { currentPage, searchText, sortColumn, sortDirection } = this.state;
    
    const columns = this.getColumns();
    const { paginatedData, totalPages } = this.getPaginatedData();
    const { filteredData } = this.getFilteredAndSortedData();
    
    // CSV export props
    const csvProps = {
      onExport: this.exportToCSV
    };
    
    return (
      <div>
        <div className="mb-3">
          <Link
            to="/employees/new"
            className="btn btn-primary btn-sm mr-2"
            role="button"
          >
            New Employer
          </Link>
          <ExportCSV {...csvProps} />
        </div>
        
        {/* Search Bar */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search..."
            value={searchText}
            onChange={this.handleSearchChange}
          />
        </div>
        <hr />
        
        {/* Table */}
        <div className="table-responsive">
          <table className="table table-striped table-hover table-sm">
            <thead>
              <tr>
                {columns.map(column => (
                  <th
                    key={column.dataField}
                    style={column.headerStyle || {}}
                    className={column.sort ? "clickable" : ""}
                    onClick={() => column.sort && this.handleSort(column.dataField)}
                  >
                    {column.text}
                    {column.sort && sortColumn === column.dataField && (
                      <span className="ml-2">
                        {sortDirection === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="text-center">
                    Table is Empty
                  </td>
                </tr>
              ) : (
                paginatedData.map(row => (
                  <tr key={row.id}>
                    {columns.map(column => (
                      <td
                        key={column.dataField}
                        style={{
                          textAlign: column.align || "left",
                          ...(column.headerStyle || {})
                        }}
                        onClick={() => {
                          if (column.editor && column.editable !== false && column.dataField !== "delete") {
                            this.handleCellClick(row, column);
                          }
                        }}
                        className={
                          column.editor && column.editable !== false
                            ? "clickable"
                            : ""
                        }
                      >
                        {column.dataField === "delete" ? (
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelite(row.id);
                            }}
                          >
                            Delete
                          </button>
                        ) : (
                          this.renderCellContent(row, column)
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <nav>
            <ul className="pagination justify-content-center">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => this.handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
              </li>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <li
                  key={page}
                  className={`page-item ${currentPage === page ? "active" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => this.handlePageChange(page)}
                  >
                    {page}
                  </button>
                </li>
              ))}
              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => this.handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        )}
        
        <div className="text-center mt-2">
          Showing {paginatedData.length > 0 ? (currentPage - 1) * this.state.pageSize + 1 : 0} to{" "}
          {Math.min(currentPage * this.state.pageSize, filteredData.length)} of{" "}
          {filteredData.length} entries
        </div>
      </div>
    );
  }
}

export default Table; 