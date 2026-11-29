package com.university.lostfound.service;

import com.university.lostfound.dto.ChangePasswordRequest;
import com.university.lostfound.dto.ProfileUpdateRequest;
import com.university.lostfound.entity.User;
import com.university.lostfound.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User updateProfile(Long userId, ProfileUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());

        return userRepository.save(user);
    }

    public User changePassword(Long userId, ChangePasswordRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        if (!user.getPasswordHash().equals(request.getCurrentPassword())) {
            throw new RuntimeException("Current password is incorrect!");
        }

        user.setPasswordHash(request.getNewPassword());

        return userRepository.save(user);
    }
}