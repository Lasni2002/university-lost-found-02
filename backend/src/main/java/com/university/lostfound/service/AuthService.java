package com.university.lostfound.service;

import com.university.lostfound.dto.AuthResponse;
import com.university.lostfound.dto.LoginRequest;
import com.university.lostfound.dto.RegisterRequest;
import com.university.lostfound.entity.User;
import com.university.lostfound.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists!");
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .passwordHash(request.getPassword())
                .role("STUDENT")
                .build();

        User savedUser = userRepository.save(user);

        return new AuthResponse(
                savedUser.getUserId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getPhone(), // <--- මේක එකතු කළා
                savedUser.getRole(),
                "Registration Successful!"
        );
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        if (!user.getPasswordHash().equals(request.getPassword())) {
            throw new RuntimeException("Invalid Password!");
        }

        return new AuthResponse(
                user.getUserId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(), // <--- මේක එකතු කළා
                user.getRole(),
                "Login Successful!"
        );
    }
}