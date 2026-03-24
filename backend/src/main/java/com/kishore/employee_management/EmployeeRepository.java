package com.kishore.employee_management;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    // That's it! By just extending JpaRepository, Spring Boot automatically gives us 
    // built-in methods to save, delete, and find employees. No SQL required!
}