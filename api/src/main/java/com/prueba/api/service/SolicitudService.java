package com.prueba.api.service;

import com.prueba.api.dto.SolicitudRequest;
import com.prueba.api.dto.SolicitudResponse;
import com.prueba.api.entity.Solicitud;
import com.prueba.api.exception.BusinessRuleException;
import com.prueba.api.exception.ResourceNotFoundException;
import com.prueba.api.repository.SolicitudRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SolicitudService {

    private final SolicitudRepository repository;
    private final PrioridadRuleEngine ruleEngine;

    public SolicitudResponse crearSolicitud(SolicitudRequest request) {

        validarPrioridad(request.getPrioridadManual());

        Solicitud solicitud = Solicitud.builder()
                .tipo(request.getTipo())
                .prioridadManual(request.getPrioridadManual())
                .usuario(request.getUsuario())
                .fechaCreacion(LocalDateTime.now())
                .build();

        Solicitud guardada = repository.save(solicitud);

        return mapToResponse(guardada);
    }

    public List<SolicitudResponse> obtenerOrdenadasPorPrioridad() {

        List<Solicitud> solicitudes = repository.findAll();

        if (solicitudes.isEmpty()) {
            throw new ResourceNotFoundException("No existen solicitudes registradas");
        }

        return solicitudes.stream()
                .sorted(Comparator.comparingInt(
                        (Solicitud s) -> ruleEngine.calcularPrioridad(s)
                ).reversed())
                .map(this::mapToResponse)
                .toList();
    }

    public List<SolicitudResponse> listarTodas() {

        List<Solicitud> solicitudes = repository.findAll();

        if (solicitudes.isEmpty()) {
            throw new ResourceNotFoundException("No existen solicitudes registradas");
        }

        return solicitudes.stream()
                .map(this::mapToResponse)
                .toList();
    }

    /* =====================
       VALIDACIONES DE NEGOCIO
       ===================== */

    private void validarPrioridad(int prioridad) {
        if (prioridad < 1 || prioridad > 5) {
            throw new BusinessRuleException(
                    "La prioridad manual debe estar entre 1 y 5"
            );
        }
    }

    /* =====================
       MAPPER PRIVADO
       ===================== */

    private SolicitudResponse mapToResponse(Solicitud solicitud) {
        return SolicitudResponse.builder()
                .id(solicitud.getId())
                .tipo(solicitud.getTipo())
                .prioridadManual(solicitud.getPrioridadManual())
                .fechaCreacion(solicitud.getFechaCreacion())
                .usuario(solicitud.getUsuario())
                .prioridadCalculada(ruleEngine.calcularPrioridad(solicitud))
                .build();
    }
}
