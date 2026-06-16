package com.cds.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;

public class CotizacionController {
    
@GetMapping("/cotizacion")
public String cotizacion() {
    return "cotizacion";
}


}
