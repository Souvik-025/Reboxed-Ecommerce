package com.reboxed.controller.admin;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.service.admin.AdminService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {
	
	private final AdminService ads;

	@PostMapping("/getall")
	public ResponseEntity<?> getAllUser(Principal p){
		return ResponseEntity.ok(ads.getAllUser(p.getName()));
	}
	
	@PostMapping("/add-admin")
	public ResponseEntity<?> addUser(@RequestBody UserRequestDto user){
		return ResponseEntity.ok(ads.addAdminUser(user));
	}
	
	@PostMapping("/checkadmin")
	public ResponseEntity<?> checkAdmin()
	{
		return ResponseEntity.ok("ADMIN");
	}
	
}
