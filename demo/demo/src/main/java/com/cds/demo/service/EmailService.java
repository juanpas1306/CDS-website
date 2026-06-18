package com.cds.demo.service;

import com.cds.demo.dtos.CotizacionDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void enviarCotizacion(CotizacionDTO dto) {

        SimpleMailMessage email = new SimpleMailMessage();

        email.setTo("alvarofa.emi@gmail.com");
        email.setSubject("Nueva solicitud de cotización - CDS Seguros");

        email.setText(
                "Nueva solicitud de cotización\n\n" +
                "Nombre: " + dto.getNombre() + "\n" +
                "Teléfono: " + dto.getTelefono() + "\n" +
                "Correo: " + dto.getCorreo() + "\n" +
                "Tipo de seguro: " + dto.getTipoSeguro() + "\n\n" +
                "Mensaje:\n" + dto.getMensaje()
        );

        mailSender.send(email);
    }
}