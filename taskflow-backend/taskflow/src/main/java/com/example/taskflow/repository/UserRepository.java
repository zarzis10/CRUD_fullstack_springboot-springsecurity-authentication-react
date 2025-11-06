package com.example.taskflow.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.taskflow.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByUsername(String username);

}
