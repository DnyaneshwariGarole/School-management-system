package com.example.parentservice.controller;

import com.example.parentservice.model.Parent;
import com.example.parentservice.repository.ParentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/parents")
public class ParentController {

    private final ParentRepository parentRepository;

    public ParentController(ParentRepository parentRepository) {
        this.parentRepository = parentRepository;
    }

    // GET API
    @GetMapping
    public List<Parent> getAllParents() {
        return parentRepository.findAll();
    }

    // POST API 
    @PostMapping
    public Parent addParent(@RequestBody Parent parent) {
        return parentRepository.save(parent);
    }
}
