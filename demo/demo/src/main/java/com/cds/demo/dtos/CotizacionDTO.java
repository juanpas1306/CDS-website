package com.cds.demo.dtos;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CotizacionDTO {

    @NotBlank(message = "Escribe tu nombre.")
    @Size(max = 120, message = "El nombre es demasiado largo.")
    private String nombre;

    @NotBlank(message = "Escribe un teléfono para contactarte.")
    @Size(max = 30, message = "El teléfono es demasiado largo.")
    private String telefono;

    @NotBlank(message = "Escribe tu correo electrónico.")
    @Email(message = "Revisa el correo. Ejemplo: nombre@empresa.com")
    @Size(max = 160, message = "El correo es demasiado largo.")
    private String correo;

    @NotBlank(message = "Elige un tipo de seguro.")
    @Size(max = 60, message = "Elige un tipo de seguro de la lista.")
    private String tipoSeguro;

    @Size(max = 3000, message = "El mensaje es demasiado largo.")
    private String mensaje;

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }

    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }

    public String getTipoSeguro() { return tipoSeguro; }
    public void setTipoSeguro(String tipoSeguro) { this.tipoSeguro = tipoSeguro; }

    public String getMensaje() { return mensaje; }
    public void setMensaje(String mensaje) { this.mensaje = mensaje; }
}