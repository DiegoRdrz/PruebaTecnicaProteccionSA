package com.prueba.api.dto;

import com.prueba.api.entity.TipoSolicitud;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class SolicitudResponse {

    @Schema(example = "1")
    private Long id;

    private TipoSolicitud tipo;

    private int prioridadManual;

    private LocalDateTime fechaCreacion;

    private String usuario;

    @Schema(description = "Prioridad calculada según reglas")
    private int prioridadCalculada;
}
