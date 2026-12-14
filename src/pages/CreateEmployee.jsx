import React, { useEffect, useState } from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../apis/Apis";

function CreateEmployee() {
  const [departments, setDepartments] = useState([]);
  const [surname, setSurname] = useState("");
  const [givenName, setGivenName] = useState("");
  const [salary, setSalary] = useState("");
  const [gender, setGender] = useState("Male");
  const [birthdate, setBirthdate] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api("/departments")
      .then(setDepartments)
      .catch(() => setError("Cannot load departments. Please start the API server."));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const employees = await api("/employees");
      const ids = employees.map((employee) => Number(employee.id)).filter(Number.isInteger);
      const nextId = String(Math.max(0, ...ids) + 1);

      await api("/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: nextId,
          empName: { firstName: givenName, lastName: surname },
          empSalary: Number(salary),
          empGender: gender,
          empBirthdate: birthdate,
          depId: Number(departmentId),
          supervisorId: null,
          dependents: [],
        }),
      });

      navigate("/");
    } catch (err) {
      setError("Cannot create employee. Please check the API server.");
    }
  }

  return (
    <Container className="employee-form" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4 fw-bold">Create Employee</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="create-last-name">
          <Form.Label>Last Name (Họ)</Form.Label>
          <Form.Control
            required
            value={surname}
            onChange={(event) => setSurname(event.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="create-first-name">
          <Form.Label>First Name (Tên)</Form.Label>
          <Form.Control
            required
            value={givenName}
            onChange={(event) => setGivenName(event.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="create-salary">
          <Form.Label>Salary (Lương)</Form.Label>
          <Form.Control
            required
            type="number"
            min="0"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="create-gender">
          <Form.Label>Gender (Giới tính)</Form.Label>
          <Form.Select value={gender} onChange={(event) => setGender(event.target.value)}>
            <option value="Male">Male (Nam)</option>
            <option value="Female">Female (Nữ)</option>
            <option value="Other">Other (Khác)</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="create-birthdate">
          <Form.Label>Birthdate (Ngày sinh)</Form.Label>
          <Form.Control
            required
            type="date"
            value={birthdate}
            onChange={(event) => setBirthdate(event.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-4" controlId="create-department">
          <Form.Label>Department (Phòng ban)</Form.Label>
          <Form.Select
            required
            value={departmentId}
            onChange={(event) => setDepartmentId(event.target.value)}
          >
            <option value="">-- Chọn phòng ban --</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.depName}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Button variant="success" type="submit" className="me-2">
          Create
        </Button>
        <Button variant="outline-secondary" type="button" onClick={() => navigate("/")}>
          Cancel
        </Button>
      </Form>
    </Container>
  );
}

export default CreateEmployee;
