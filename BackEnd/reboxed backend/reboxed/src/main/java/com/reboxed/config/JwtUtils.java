package com.reboxed.config;

import java.util.Date;
import java.util.function.Function;

import javax.crypto.SecretKey;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtils {

	private final String SECRET_KEY = "w2rR7TcJxSlnjV8q1pYdYwUIX1Kn5Xc=";

	private final SecretKey key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes());

	private final long expiration = 1000 * 60 * 20;

	public final String generateToken(UserDetails userDetails) {
		return Jwts.builder().setSubject(userDetails.getUsername()).claim("authorities", userDetails.getAuthorities())
				.setIssuedAt(new Date()).setExpiration(new Date(System.currentTimeMillis() + expiration))
				.signWith(key, SignatureAlgorithm.HS256).compact();
	}

	public final String extractUsername(String token) {
		return extractClaims(token, Claims::getSubject);
	}

	public final Date extractExpiration(String token) {
		return extractClaims(token, Claims::getExpiration);
	}

	public final Boolean isTokenValid(UserDetails userDetails, String token) {
		return userDetails.getUsername().equals(extractUsername(token)) && !isExpired(token);
	}

	private final Boolean isExpired(String token) {
		return extractExpiration(token).before(new Date());
	}

	private final <T> T extractClaims(String token, Function<Claims, T> resolve) {
		return resolve.apply(extractAllClaims(token));
	}

	private final Claims extractAllClaims(String token) {
		return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();
	}
}
