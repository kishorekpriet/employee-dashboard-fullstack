import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [employees, setEmployees] = useState([]);
  
  // Form State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [emailId, setEmailId] = useState('');
  
  // New State to track if we are editing an existing person
  const [editingId, setEditingId] = useState(null);

  // 1. READ (Get all employees)
  const fetchEmployees = () => {
    axios.get('http://localhost:8081/api/v1/employees')
      .then(response => {
        setEmployees(response.data);
      })
      .catch(error => console.error("Error fetching data:", error));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // 2. CREATE or UPDATE (Save Employee)
  const saveEmployee = (e) => {
    e.preventDefault(); 
    const employee = { firstName, lastName, emailId };

    if (editingId) {
      // UPDATE an existing employee (PUT Request)
      axios.put(`http://localhost:8081/api/v1/employees/${editingId}`, employee)
        .then(() => {
          fetchEmployees();
          resetForm();
        })
        .catch(error => console.error("Error updating employee:", error));
    } else {
      // CREATE a new employee (POST Request)
      axios.post('http://localhost:8081/api/v1/employees', employee)
        .then(() => {
          fetchEmployees();
          resetForm();
        })
        .catch(error => console.error("Error saving employee:", error));
    }
  };

  // 3. DELETE (Remove Employee)
  const deleteEmployee = (id) => {
    axios.delete(`http://localhost:8081/api/v1/employees/${id}`)
      .then(() => {
        fetchEmployees(); // Refresh the table after deleting
      })
      .catch(error => console.error("Error deleting employee:", error));
  };

  // Helper to load data into the form when "Edit" is clicked
  const editEmployee = (employee) => {
    setFirstName(employee.firstName);
    setLastName(employee.lastName);
    setEmailId(employee.emailId);
    setEditingId(employee.id); // Set the ID so the save function knows it's an update
  };

  // Helper to clear the form
  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmailId('');
    setEditingId(null);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Enterprise Employee Directory</h2>

      {/* THE FORM */}
      <div className="card shadow mb-4">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">{editingId ? "Update Employee" : "Add New Employee"}</h5>
          {editingId && <button className="btn btn-sm btn-light" onClick={resetForm}>Cancel Edit</button>}
        </div>
        <div className="card-body">
          <form onSubmit={saveEmployee}>
            <div className="row g-3 align-items-center">
              <div className="col-md-3">
                <input type="text" className="form-control" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
              </div>
              <div className="col-md-3">
                <input type="text" className="form-control" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
              </div>
              <div className="col-md-4">
                <input type="email" className="form-control" placeholder="Email Address" value={emailId} onChange={(e) => setEmailId(e.target.value)} required />
              </div>
              <div className="col-md-2">
                <button type="submit" className={`btn w-100 ${editingId ? 'btn-warning' : 'btn-success'}`}>
                  {editingId ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* THE TABLE */}
      <div className="card shadow">
        <div className="card-body">
          <table className="table table-bordered table-hover mb-0 text-center align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.firstName}</td>
                  <td>{employee.lastName}</td>
                  <td>{employee.emailId}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => editEmployee(employee)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => deleteEmployee(employee.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;