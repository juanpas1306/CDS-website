package com.cds.demo.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;



@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/cotizacion")
    public String cotizacion() {
        return "cotizacion";
    }

    @GetMapping("/soporte")
    public String soporte() {
        return "soporte";
    }



}
