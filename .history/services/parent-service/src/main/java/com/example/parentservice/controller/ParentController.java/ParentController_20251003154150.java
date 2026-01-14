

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
       
        List<Parent> parents = new ArrayList<>();
        parents.add(new Parent(1, "Mansi", "mansi@gmail.com"));
        parents.add(new Parent(2, "Prisha", "prisha@gmail.com"));
        return parents;
    }
}
