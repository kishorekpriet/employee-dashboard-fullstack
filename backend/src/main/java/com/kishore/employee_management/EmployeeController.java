package com.kishore.employee_management;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity; // ADD THIS LINE
import org.springframework.web.bind.annotation.*;

import java.util.HashMap; // ADD THIS LINE
import java.util.List;
import java.util.Map;     // ADD THIS LINE
@CrossOrigin(origins = "http://localhost:5173") // This allows your React app to connect!
@RestController
@RequestMapping("/api/v1/")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    // GET API: Returns a list of all employees
    @GetMapping("/employees")
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // POST API: Saves a new employee to the database
    @PostMapping("/employees")
    public Employee createEmployee(@RequestBody Employee employee) {
        return employeeRepository.save(employee);
    }
 // PUT API: Updates an existing employee by their ID
    @PutMapping("/employees/{id}")
    public Employee updateEmployee(@PathVariable Long id, @RequestBody Employee employeeDetails) {
        
        // 1. Find the employee in the database by their ID
        Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Employee not exist with id: " + id));

        // 2. Update their details with the new information
        employee.setFirstName(employeeDetails.getFirstName());
        employee.setLastName(employeeDetails.getLastName());
        employee.setEmailId(employeeDetails.getEmailId());

        // 3. Save the updated employee back to MySQL
        return employeeRepository.save(employee);
    }
 // DELETE API: Deletes an employee from the database
    @DeleteMapping("/employees/{id}")
    public ResponseEntity<Map<String, Boolean>> deleteEmployee(@PathVariable Long id) {
        
        Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Employee not exist with id: " + id));

        employeeRepository.delete(employee);
        
        Map<String, Boolean> response = new HashMap<>();
        response.put("deleted", Boolean.TRUE);
        return ResponseEntity.ok(response);
    }
}