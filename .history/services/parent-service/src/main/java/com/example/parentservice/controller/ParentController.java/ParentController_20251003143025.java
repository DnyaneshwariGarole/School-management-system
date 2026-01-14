

package com.example.parentservice.controller;

import com.example.parentservice.entity.Parent;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
public class ParentController {

    @GetMapping("/parents")
    public List<Parent> getAllParents() {
        // For now, return some dummy data
        List<Parent> parents = new ArrayList<>();
        parents.add(new Parent(1L, "John Doe", "john@example.com"));
        parents.add(new Parent(2L, "Jane Smith", "jane@example.com"));
        return parents;
    }
}
