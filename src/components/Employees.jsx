import React, { Component } from "react";
import Table from "./common/table/Table";

class Employees extends Component {
  state = {
    employees: []
  };

  //Fetch employees from API
  // TODO: Extract API base URL to environment variable or config file
  fetchEmployees = async () => {
    await fetch(`http://localhost:8080/api/employees/`)
      .then(response => response.json())
      .then(employees => this.setState({ ...employees }));
  };

  //Delete employeer by Id & update the state
  handleDelite = async id => {
    await fetch(`http://localhost:8080/api/employees/${id}`, {
      method: "delete"
    }).then(async () => {
      await this.fetchEmployees();
    });
  };

  componentDidMount = async () => {
    await this.fetchEmployees();
  };

  render() {
    const { employees } = this.state;

    // TODO: Fix mutation issue - this filter mutates the array but doesn't return anything
    employees.filter(e => {
      if (e.assigned === 0) {
        return (e.assigned = "No");
      } else if (e.assigned === 1) {
        return (e.assigned = "Yes");
      }
      return e.assigned;
    });

    return (
      <Table
        employees={employees}
        handleDelite={this.handleDelite}
        onUpdate={this.fetchEmployees}
      />
    );
  }
}

export default Employees;
