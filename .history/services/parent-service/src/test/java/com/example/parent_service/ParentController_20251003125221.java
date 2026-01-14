package com.example.parentservice.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ParentController {

    // Test API
    @GetMapping("/hello")
    public String helloParent() {
        return "Hello Parent Dashboard is Working!";
    }
}
