package org.CLRK.BootCamp.config;

import javax.crypto.SecretKey;
import java.util.Date;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

    private static final String SECRET =
        "bootcampSecretKey123bootcampSecretKey123"; // 32+ chars

    private final SecretKey key =
        Keys.hmacShaKeyFor(SECRET.getBytes());

    // ✅ GENERATE TOKEN WITH ROLE
    public String generateToken(String username, String role) {

        return Jwts.builder()
                .setSubject(username)
                .claim("role", role)           // 🔥 ADD ROLE HERE
                .setIssuedAt(new Date())
                .setExpiration(
                    new Date(System.currentTimeMillis() + 60 * 60 * 1000)
                )
                .signWith(key)
                .compact();
    }

    // ✅ EXTRACT USERNAME
    public String extractUsername(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    // ✅ EXTRACT ROLE
    public String extractRole(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody()
                .get("role", String.class);
    }
}
