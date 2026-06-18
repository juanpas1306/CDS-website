package com.cds.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

import com.cds.demo.dtos.CotizacionDTO;
import com.cds.demo.service.EmailService;

public class CotizacionController {
    
@GetMapping("/cotizacion")
public String cotizacion() {
    return "cotizacion";
}

@Autowired
private EmailService emailService;

@PostMapping("/cotizacion")
public String enviarCotizacion(CotizacionDTO dto) {
    emailService.enviarCotizacion(dto);
    return "redirect:/cotizacion?success";
}


}
