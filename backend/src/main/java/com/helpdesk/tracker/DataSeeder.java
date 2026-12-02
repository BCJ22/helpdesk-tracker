package com.helpdesk.tracker;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final AppUserRepository users;
    private final PasswordEncoder encoder;

    public DataSeeder(AppUserRepository users, PasswordEncoder encoder) {
        this.users = users;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        seed("admin", "admin123", Role.ADMIN);
        seed("tech", "tech123", Role.TECHNICIAN);
        seed("user", "user123", Role.USER);
    }

    private void seed(String username, String rawPassword, Role role) {
        if (users.findByUsername(username).isEmpty()) {
            AppUser u = new AppUser();
            u.setUsername(username);
            u.setPassword(encoder.encode(rawPassword));
            u.setRole(role);
            users.save(u);
        }
    }
}