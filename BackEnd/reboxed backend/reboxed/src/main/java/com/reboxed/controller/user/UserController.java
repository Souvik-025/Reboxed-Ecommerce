package com.reboxed.controller.user;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.reboxed.dto.ResetPasswordDto;
import com.reboxed.dto.product.ProductRequestDto;
import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.service.product.ProductService;
import com.reboxed.service.user.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {

	private final ProductService ps;
	private final UserService us;

	@PostMapping("/addproduct")
	public ResponseEntity<?> addProduct(@RequestPart ProductRequestDto productDetail,
			@RequestPart("images") MultipartFile[] images) {
		return ResponseEntity.ok(ps.saveProduct(productDetail, images));
	}

	@PutMapping("/updateuser")
	public ResponseEntity<?> updateUserDetails(@RequestBody UserRequestDto user) {
		return ResponseEntity.ok(us.updateUserDetails(user));
	}

	@PutMapping("/resetpassword")
	public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordDto passDto) {
		return ResponseEntity.ok(us.resetPassword(passDto.getOldPassword(), passDto.getNewPassword()));
	}
	
	@PostMapping("/getusername")
	public ResponseEntity<?> getUserName(Principal principal){
		return ResponseEntity.ok(us.getCurrentUser().getUsername());
	}

}
