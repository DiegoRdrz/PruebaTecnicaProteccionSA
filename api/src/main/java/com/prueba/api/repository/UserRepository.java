package com.prueba.api.repository;

import com.prueba.api.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repositorio para operaciones CRUD de usuarios
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Busca un usuario por su username
     */
    Optional<User> findByUsername(String username);

    /**
     * Busca un usuario por su email
     */
    Optional<User> findByEmail(String email);

    /**
     * Verifica si existe un usuario con ese username
     */
    Boolean existsByUsername(String username);

    /**
     * Verifica si existe un usuario con ese email
     */
    Boolean existsByEmail(String email);
}
