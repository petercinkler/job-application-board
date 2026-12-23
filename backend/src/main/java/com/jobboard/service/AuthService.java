package com.jobboard.service;

import com.jobboard.dto.*;
import com.jobboard.entity.User;
import com.jobboard.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    public AuthResponseDto register(AuthRequestDto authRequest) {
        // Check if username already exists
        if (userRepository.existsByUsername(authRequest.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        
        // Check if email already exists
        if (userRepository.existsByEmail(authRequest.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        // Create new user
        User user = new User(
            authRequest.getEmail(),
            authRequest.getUsername(),
            passwordEncoder.encode(authRequest.getPassword()),
            authRequest.getFirstName(),
            authRequest.getLastName()
        );
        
        userRepository.save(user);
        
        return createAuthResponse(user);
    }
    
    public AuthResponseDto login(AuthRequestDto authRequest) {
        // Find user by username
        User user = userRepository.findByUsername(authRequest.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        
        // Check password
        if (!passwordEncoder.matches(authRequest.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        return createAuthResponse(user);
    }
    
    private AuthResponseDto createAuthResponse(User user) {
        AuthResponseDto response = new AuthResponseDto();
        response.setToken("mock-jwt-token-" + user.getId()); // In production, generate real JWT
        response.setType("Bearer");
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setUsername(user.getUsername());
        
        return response;
    }
}
