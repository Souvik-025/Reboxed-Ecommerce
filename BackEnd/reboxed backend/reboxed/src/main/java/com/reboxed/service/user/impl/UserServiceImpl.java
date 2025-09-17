package com.reboxed.service.user.impl;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.reboxed.config.JwtUtils;
import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.entity.Role;
import com.reboxed.entity.User;
import com.reboxed.mapper.UserMapper;
import com.reboxed.repository.user.UserRepo;
import com.reboxed.service.user.UserAuthenticationService;
import com.reboxed.service.user.UserService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

	private final UserMapper um;
	private final UserRepo ur;
	private final PasswordEncoder encoder;
	private final AuthenticationManager authManager;
	private final JwtUtils jwtUtils;
	private final UserAuthenticationService uas;

	@Override
	public User saveUser(UserRequestDto dto) {
		dto.setRole(Role.USER);
		dto.setPassword(encoder.encode(dto.getPassword()));
		return ur.save(um.toEntity(dto));
	}

	@Override
	public String login(String username, String password) {
		Authentication auth = authManager.authenticate(new UsernamePasswordAuthenticationToken(username, password));
		SecurityContextHolder.getContext().setAuthentication(auth);

		return jwtUtils.generateToken((UserDetails) auth.getPrincipal());
	}

	@Override
	public User getCurrentUser() {
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();

		if (auth == null || !auth.isAuthenticated())
			throw new RuntimeException("Unauthorized Access");

		String username = null;

		Object principal = auth.getPrincipal();

		if (principal instanceof UserDetails)
			username = ((UserDetails) principal).getUsername();
		else
			username = principal.toString();

		return ur.findUserByIdOrPhone(username).orElseThrow(() -> new RuntimeException("User not found"));
	}

	@Override
	public String updateUserDetails(UserRequestDto user) {
		String username = SecurityContextHolder.getContext().getAuthentication().getName();
		User oldUser = ur.findUserByIdOrPhone(username)
				.orElseThrow(() -> new RuntimeException("Internal Server Issue during updating user"));
		if(user.getEmail() != null && ur.existsByEmail(user.getEmail()))
			return "Duplicate Email";
			
		oldUser.setAddress(user.getAddress() != null ? user.getAddress() : oldUser.getAddress());
		oldUser.setEmail(user.getEmail() != null ? user.getEmail() : oldUser.getEmail());
		oldUser.setUsername(user.getUsername() != null ? user.getUsername() : oldUser.getUsername());
		oldUser.setPhoneNo(user.getPhoneNo() != null ? user.getPhoneNo() : oldUser.getPhoneNo());
		User updatedUser = ur.save(oldUser);
		
		UserDetails userDetails = uas.loadUserByUsername(updatedUser.getEmail());
		Authentication newAuthentication = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
		SecurityContextHolder.getContext().setAuthentication(newAuthentication);
		return jwtUtils.generateToken(userDetails);

	}

	@Override
	public String resetPassword(String oldPassword, String newPassword) {
		String username = SecurityContextHolder.getContext().getAuthentication().getName();
		User oldPassUser = ur.findUserByIdOrPhone(username).orElseThrow(() -> new RuntimeException("Internal Server Issue during updating user"));
		
		if(encoder.matches(oldPassword, oldPassUser.getPassword())){
			
			oldPassUser.setPassword(encoder.encode(newPassword));
			
			User newPassUser = ur.save(oldPassUser);
			
			UserDetails userDetails = uas.loadUserByUsername(newPassUser.getEmail());
			Authentication auth = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
			SecurityContextHolder.getContext().setAuthentication(auth);
			
			return jwtUtils.generateToken(userDetails);
			
		}
		
		return "Wrong password";
	}

}
