package com.prueba.api.dto;

import com.prueba.api.entity.TipoSolicitud;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SolicitudRequest {

    @NotNull
    @Schema(example = "INCIDENTE")
    private TipoSolicitud tipo;

    @Min(1)
    @Max(5)
    @Schema(example = "3")
    private int prioridadManual;

    @NotBlank
    @Schema(example = "juan.perez")
    private String usuario;
}


