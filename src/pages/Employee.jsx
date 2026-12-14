import React, { useEffect, useState } from "react";
import api from "../apis/Apis";

const Employee = () => {
  const [search, setSearch] = useState("");
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [employeeList, setEmployeeList] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadEmployee() {
      try {
        const [employees, departmentList, projectList, workList] =
          await Promise.all([
            api("/employees"),
            api("/departments"),
            api("/projects"),
            api("/workons"),
          ]);
        if (active) {
          setEmployeeList(employees);
          setDepartments(departmentList);
          setProjects(projectList);
          setWorkons(workList);
        }
      } catch (error) {
        if (active)
          setError(
            "Cannot load data. Please start the API server on port 9999.",
          );
      } finally {
        if (active) setLoading(false);
      }
    }
    loadEmployee();
    return () => {
      active = false;
    };
  }, []);

  const filteredEmployees = employeeList.filter((employee) => {
    const fullName = `${employee.empName?.lastName || ""} ${employee.empName?.firstName || ""}`;
    const matchesSearch = fullName
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesDepartment =
      selectedDepartments.length === 0 ||
      selectedDepartments.includes(String(employee.depId));
    return matchesSearch && matchesDepartment;
  });

  function toggleDepartment(id) {
    const departmentId = String(id);
    setSelectedDepartments((current) =>
      current.includes(departmentId)
        ? current.filter((item) => item !== departmentId)
        : [...current, departmentId],
    );
  }

  return (
    <div className="form-main">
      <section className="checkbox">
        <h3>Departments Filter (checkbox)</h3>
        {departments.map((department) => (
          <label className="department-option" key={department.id}>
            <input
              type="checkbox"
              checked={selectedDepartments.includes(String(department.id))}
              onChange={() => toggleDepartment(department.id)}
            />{" "}
            {department.depName}
          </label>
        ))}
        <button type="button" disabled>
          Reset Filter
        </button>
      </section>
      <section className="table-main">
        <h2>Employee Directory</h2>
        <div className="newSearch">
          <input
            placeholder="Search employees..."
            aria-label="Search employees"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {loading && <p role="status">Loading...</p>}
        {error && <p role="alert">{error}</p>}
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Salary</th>
                <th>Department</th>
                <th>Dependents</th>
                <th>
                  Participating Projects
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => {
                const department = departments.find(
                  (item) => String(item.id) === String(employee.depId),
                );
                const assignments = workons.filter(
                  (item) => String(item.empId) === String(employee.id),
                );
                return (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>
                      {employee.empName?.lastName} {employee.empName?.firstName}
                    </td>
                    <td>
                      {Number(employee.empSalary).toLocaleString("vi-VN")} VNĐ
                    </td>
                    <td>{department?.depName || employee.depId}</td>
                    <td>{employee.dependents?.length || 0}</td>
                    <td>
                      {assignments.map((assignment) => {
                        const project = projects.find(
                          (item) =>
                            String(item.id) === String(assignment.proId),
                        );
                        return (
                          <div key={assignment.id}>
                            {project?.proName || assignment.proId} ({Number(assignment.workHours || 0)} hours)
                          </div>
                        );
                      })}
                      {assignments.length === 0 && "—"}
                    </td>
                    <td className="actions">
                      <button type="button">Detail</button>{" "}
                      <button type="button">Edit</button>{" "}
                      <button type="button">Delete</button>
                    </td>
                  </tr>
                );
              })}
              {!loading && !error && filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={7}>No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Employee;
