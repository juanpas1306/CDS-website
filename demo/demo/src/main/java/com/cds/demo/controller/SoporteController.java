package com.cds.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;

public class SoporteController {


    @GetMapping("/soporte")
public String soporte() {
    return "soporte";
}
    
}
