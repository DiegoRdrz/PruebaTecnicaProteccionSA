package com.prueba.api.exception;

/**
 * Excepción lanzada cuando se intenta registrar un usuario que ya existe
 */
public class UserAlreadyExistsException extends RuntimeException {
    public UserAlreadyExistsException(String message) {
        super(message);
    }
}
