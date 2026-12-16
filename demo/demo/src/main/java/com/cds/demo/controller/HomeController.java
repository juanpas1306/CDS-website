package com.cds.demo.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.MailException;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.cds.demo.dtos.CotizacionDTO;
import com.cds.demo.service.EmailService;

import jakarta.validation.Valid;

@Controller
public class HomeController {

    private static final Logger log = LoggerFactory.getLogger(HomeController.class);

    @Autowired
    private EmailService emailService;

    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/cotizacion")
    public String cotizacion(@RequestParam(required = false) String tipo, Model model) {
        CotizacionDTO dto = new CotizacionDTO();
        dto.setTipoSeguro(tipo);
        model.addAttribute("cotizacion", dto);
        return "cotizacion";
    }

    @GetMapping("/soporte")
    public String soporte(Model model) {
        model.addAttribute("paginaActual", "soporte");
        return "soporte";
    }

    @PostMapping("/cotizacion")
    public String enviarCotizacion(@Valid @ModelAttribute("cotizacion") CotizacionDTO dto,
                                   BindingResult errores, Model model) {
        if (errores.hasErrors()) {
            return "cotizacion";
        }

        try {
            emailService.enviarCotizacion(dto);
        } catch (MailException e) {
            // Sin datos del cliente en el log
            log.error("No se pudo enviar el correo de cotización", e);
            model.addAttribute("envioFallido", true);
            return "cotizacion";
        }

        return "redirect:/cotizacion?success";
    }
}
