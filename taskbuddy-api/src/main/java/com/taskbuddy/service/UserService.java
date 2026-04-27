package com.taskbuddy.service;

import com.taskbuddy.model.User;
import com.taskbuddy.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository repository;

    public User register(User user) {
        if (repository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        if (user.getAvatar() == null && user.getUsername() != null) {
            user.setAvatar(user.getUsername().substring(0, 1).toUpperCase());
        }
        return repository.save(user);
    }

    public Optional<User> login(String email, String password) {
        return repository.findByEmail(email)
                .filter(user -> user.getPassword().equals(password));
    }

    public Optional<User> getUserById(String id) {
        return repository.findById(id);
    }

    public User updateUser(String id, User userDetails) {
        User user = repository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setUsername(userDetails.getUsername());
        user.setBio(userDetails.getBio());
        user.setAvatar(userDetails.getAvatar());
        // In a real app, don't update password like this
        return repository.save(user);
    }

    public List<User> getAllUsers() {
        return repository.findAll();
    }

    public void deleteUser(String id) {
        repository.deleteById(id);
    }
}
