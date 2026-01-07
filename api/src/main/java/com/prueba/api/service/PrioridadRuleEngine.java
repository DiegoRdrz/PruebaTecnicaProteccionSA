package com.prueba.api.service;

import com.prueba.api.entity.Solicitud;
import com.prueba.api.entity.TipoSolicitud;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.LocalDateTime;

@Component
public class PrioridadRuleEngine {

    public int calcularPrioridad(Solicitud solicitud) {

        int prioridad = solicitud.getPrioridadManual();

        // Regla 1: INCIDENTE tiene más peso
        if (solicitud.getTipo() == TipoSolicitud.INCIDENTE) {
            prioridad += 5;
        }

        // Regla 2: solicitudes más antiguas suben prioridad
        long dias = Duration.between(
                solicitud.getFechaCreacion(),
                LocalDateTime.now()
        ).toDays();

        prioridad += dias; // +1 por cada día

        return prioridad;
    }
}
