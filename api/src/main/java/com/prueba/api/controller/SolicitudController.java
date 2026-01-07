package com.prueba.api.controller;

import com.prueba.api.dto.SolicitudRequest;
import com.prueba.api.dto.SolicitudResponse;
import com.prueba.api.service.SolicitudService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/solicitudes")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
@Tag(name = "Solicitudes", description = "Gestión de solicitudes y priorización")
@SecurityRequirement(name = "bearerAuth")
public class SolicitudController {

    private final SolicitudService service;

    @Operation(
            summary = "Crear una solicitud",
            description = "Permite crear una nueva solicitud. Disponible para usuarios autenticados."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Solicitud creada correctamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "401", description = "No autenticado")
    })
    @PostMapping
    public ResponseEntity<SolicitudResponse> crearSolicitud(
            @Valid @RequestBody SolicitudRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.crearSolicitud(request));
    }

    @Operation(
            summary = "Listar todas las solicitudes",
            description = "Solo disponible para administradores"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Listado obtenido"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado")
    })
    @GetMapping
    public ResponseEntity<List<SolicitudResponse>> listarTodas() {
        return ResponseEntity.ok(service.listarTodas());
    }

    @Operation(
            summary = "Obtener solicitudes ordenadas por prioridad",
            description = "Devuelve las solicitudes ordenadas por prioridad calculada"
    )
    @GetMapping("/priorizadas")
    public ResponseEntity<List<SolicitudResponse>> listarPrioridad() {
        return ResponseEntity.ok(service.obtenerOrdenadasPorPrioridad());
    }
}
