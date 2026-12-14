import React, { useEffect, useState } from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../apis/Apis";

function CreateEmployee() {
  const submitLabel = "Create Employee";
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [surname, setSurname] = useState("");
  const [givenName, setGivenName] = useState("");
  const [salary, setSalary] = useState("");
  const [gender, setGender] = useState("Male");
  const [birthdate, setBirthdate] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    api("/departments")
      .then((data) => { if (active) setDepartments(data); })
      .catch(() => {
        if (active) setErrorMsg("Cannot load departments. Please start the API server on port 9999 and reload.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const today = new Date();
  const maxBirthdate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || loading) return;
    setErrorMsg("");

    if (
      !surname.trim() ||
      !givenName.trim() ||
      salary === "" ||
      !Number.isFinite(Number(salary)) ||
      Number(salary) < 0 ||
      !birthdate ||
      !departments.some((department) => String(department.id) === departmentId) ||
      birthdate > maxBirthdate
    ) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    const payload = {
      empName: {
        firstName: givenName.trim(),
        lastName: surname.trim(),
      },
      empSalary: Number(salary),
      empGender: gender,
      empBirthdate: birthdate,
      depId: Number(departmentId),
      supervisorId: null,
      dependents: [],
    };

    setSaving(true);
    try {
      await api("/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      navigate("/");
    } catch (err) {
      setErrorMsg("Failed to save employee. Please check server connection.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container className="employee-form" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4 fw-bold">{submitLabel}</h2>
      {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}
      {loading && <p role="status">Loading departments...</p>}
      <Form onSubmit={handleSubmit}>
        <fieldset disabled={saving || loading}>
        <Form.Group className="mb-3" controlId="surname">
          <Form.Label>Last Name (Họ)</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter last name"
            required
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="givenName">
          <Form.Label>First Name (Tên)</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter first name"
            required
            value={givenName}
            onChange={(e) => setGivenName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="salary">
          <Form.Label>Salary (Mức lương)</Form.Label>
          <Form.Control
            type="number"
            min="0"
            placeholder="Enter salary"
            required
            step="any"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="gender">
          <Form.Label>Gender (Giới tính)</Form.Label>
          <Form.Select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="birthdate">
          <Form.Label>Birthdate</Form.Label>
          <Form.Control
            type="date"
            max={maxBirthdate}
            required
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-4" controlId="departmentId">
          <Form.Label>Department (Phòng ban)</Form.Label>
          <Form.Select
            required
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
          >
            <option value="">-- Select Department --</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.depName}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <div className="d-flex gap-2">
          <Button variant="success" type="submit" disabled={saving || loading || departments.length === 0}>
            {saving ? "Saving..." : submitLabel}
          </Button>
          <Button
            variant="outline-secondary"
            type="button"
            onClick={() => navigate("/")}
          >
            Cancel
          </Button>
        </div>
        </fieldset>
      </Form>
    </Container>
  );
}

export default CreateEmployee;
