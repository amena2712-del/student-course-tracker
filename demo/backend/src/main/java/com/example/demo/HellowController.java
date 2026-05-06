package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.time.LocalDate;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class HellowController {

    private final StudentRepository repo;

    public HellowController(StudentRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/students")
    public List<Student> getStudents() {
        return repo.findAll();
    }

    @PostMapping("/students")
    public Student addStudent(@RequestBody Student student) {
        if ("Completed".equalsIgnoreCase(student.getStatus())) {
            student.setCompletedDate(LocalDate.now().toString());
        }
        return repo.save(student);
    }

    @PutMapping("/students/{id}")
    public Student updateStudent(@PathVariable int id, @RequestBody Student student) {
        student.setStudentId(id);

        if ("Completed".equalsIgnoreCase(student.getStatus())) {
            student.setCompletedDate(LocalDate.now().toString());
        } else {
            student.setCompletedDate(null);
        }

        return repo.save(student);
    }

    @DeleteMapping("/students/{id}")
    public void deleteStudent(@PathVariable int id) {
        repo.deleteById(id);
    }
}