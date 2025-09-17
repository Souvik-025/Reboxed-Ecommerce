package com.reboxed.controller.pub;

import java.net.MalformedURLException;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.reboxed.dto.LoginRequestDto;
import com.reboxed.dto.product.ProductRequestDto;
import com.reboxed.dto.product.ProductResponseDto;
import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.service.product.ProductService;
import com.reboxed.service.user.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class PublicController {

	private final UserService us;
	private final ProductService ps;

	@PostMapping("/register")
	public ResponseEntity<?> registerUser(@RequestBody UserRequestDto user) {
		return ResponseEntity.status(HttpStatus.CREATED).body(us.saveUser(user));
	}

	@PostMapping("/login")
	public ResponseEntity<?> userLogin(@RequestBody LoginRequestDto credential) {
		System.out.println(credential);
		String token = us.login(credential.getUsername(), credential.getPassword());
		System.out.println(token);
		return ResponseEntity.ok(token);
	}

	@PostMapping("/browseproduct")
	public ResponseEntity<List<ProductResponseDto>> getProducts(@RequestBody ProductRequestDto category) {
		return ResponseEntity.ok(ps.findProduct(category.getProductCategory()));
	}
	
	@GetMapping("/images/{category}/{filename}")
	public ResponseEntity<Resource> serveImage(@PathVariable("category") String category, @PathVariable("filename")String fileName) throws MalformedURLException{
		
		Path imagePath = Paths.get("src/main/resources/static/images", category, fileName);
		Resource resource = new UrlResource(imagePath.toUri());
		
		if(!resource.exists())
			return ResponseEntity.notFound().build();
		
		return ResponseEntity.ok()
							.contentType(MediaType.IMAGE_JPEG)
							.body(resource);
	}
	
	@PostMapping("/searchproduct/{searchValue}")
	public ResponseEntity<List<ProductResponseDto>> getSearchedProducts(@PathVariable("searchValue")String searchValue){
		return ResponseEntity.ok(ps.searchProduct(searchValue));
	}

}
