package com.reboxed.service.product;

import java.io.IOException;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.reboxed.dto.product.ProductRequestDto;
import com.reboxed.dto.product.ProductResponseDto;
import com.reboxed.entity.Product;
import com.reboxed.entity.ProductCategory;
import com.reboxed.entity.ProductImageDetail;

public interface ProductService {
	
	public String saveProduct(ProductRequestDto product, MultipartFile[] images);
	
	public List<ProductImageDetail> saveImages(MultipartFile[] images, Product prodInfo) throws IllegalStateException, IOException;
	
	public List<ProductResponseDto> findProduct(ProductCategory prodCat);
	
	public List<ProductResponseDto> searchProduct(String search);

}
