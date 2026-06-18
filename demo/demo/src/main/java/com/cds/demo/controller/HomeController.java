    package com.cds.demo.controller;

    import org.springframework.stereotype.Controller;
    import org.springframework.web.bind.annotation.GetMapping;
    import org.springframework.web.bind.annotation.PostMapping;
    import com.cds.demo.service.EmailService;
    import com.cds.demo.dtos.CotizacionDTO;
    import org.springframework.beans.factory.annotation.Autowired;
    import com.cds.demo.dtos.CotizacionDTO;



    @Controller
    public class HomeController {

        @Autowired
        private EmailService emailService;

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

        @PostMapping("/cotizacion")
        public String enviarCotizacion(CotizacionDTO dto) {
            emailService.enviarCotizacion(dto);
            return "redirect:/cotizacion?success";
        }


    }
