package com.example.parentservice.controller;

import com.example.parentservice.model.Parent;
import com.example.parentservice.repository.ParentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/parents")
public class ParentController {

    private final ParentRepository parentRepository;
package com.example.parentservice.controller;

import com.example.parentservice.entity.Parent;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.ArrayList;

@RestController
public class ParentController {

    @GetMapping("/parents")
    public List<Parent> getAllParents() {
        // सुरुवातीला dummy data
        List<Parent> list = new ArrayList<>();
        list.add(new Parent(1L, "Rahul", "rahul@gmail.com"));
        return list;
    }
}
package com.example.parentservice.controller;

import com.example.parentservice.entity.Parent;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.ArrayList;

@RestController
public class ParentController {

    @GetMapping("/parents")
    public List<Parent> getAllParents() {
        
        List<Parent> list = new ArrayList<>();
        list.add(new Parent(1L, "Rahul", "rahul@gmail.com"));
        return list;
    }
}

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
