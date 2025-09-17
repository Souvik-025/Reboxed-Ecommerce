package com.reboxed.service.product.impl;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.reboxed.dto.product.ProductRequestDto;
import com.reboxed.dto.product.ProductResponseDto;
import com.reboxed.entity.Product;
import com.reboxed.entity.ProductCategory;
import com.reboxed.entity.ProductImageDetail;
import com.reboxed.mapper.ProductMapper;
import com.reboxed.repository.product.ProductImgRepo;
import com.reboxed.repository.product.ProductRepo;
import com.reboxed.service.product.ProductService;
import com.reboxed.service.user.UserService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

	private final ProductMapper pm;
	private final UserService us;
	private final ProductImgRepo pir;
	private final ProductRepo pr;

	@Override
	public String saveProduct(ProductRequestDto product, MultipartFile[] images) {
		product.setUser(us.getCurrentUser());
		product.setIsSold(false);
		Product entityProd = pm.toEntity(product);
		pr.save(entityProd);

		try {
			saveImages(images, entityProd);
		} catch (Exception e) {
			e.printStackTrace(); // or use a logger
			throw new RuntimeException("Failed to save product or upload images");
		}

		return "Images Uploaded and save successfully for user " + entityProd.getUser().getUsername();
	}

	@Override
	public List<ProductImageDetail> saveImages(MultipartFile[] images, Product prodInfo)
			throws IllegalStateException, IOException {

		String folderPath = "C:/Users/Devil/Documents/Fullstack Project/BackEnd/reboxed backend/reboxed/src/main/resources/static/images/"
				+ prodInfo.getProductCategory() + "/";

		File folder = new File(folderPath);

		if (!folder.exists())
			folder.mkdirs();
		List<ProductImageDetail> pd = new ArrayList<ProductImageDetail>();
		for (MultipartFile image : images) {

			String uniqueFileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
			String filePath = folderPath + uniqueFileName;

			pd.add(pir.save(ProductImageDetail.builder().imgName(uniqueFileName).imgType(image.getContentType())
					.imgPath(filePath).product(prodInfo).build()));
			File imgFile = new File(filePath);
			image.transferTo(imgFile);
			imgFile.setReadable(true, false);
		}
		if (!pd.isEmpty())
			return pd;
		throw new RuntimeException("Internal Server Issue");
	}

	@Override
	public List<ProductResponseDto> findProduct(ProductCategory prodCat) {
		List<ProductResponseDto> prodResList = new LinkedList<ProductResponseDto>();
		List<Product> products = pr.getProductOnCategory(prodCat);
		
		if (products != null) {
			products.stream().forEach(prod ->{
				List<String> al = new ArrayList<String>();
				prod.getProductImg().stream().forEach(img ->{
					al.add("http://localhost:8080/images/"+prodCat.name()+"/"+img.getImgName());
				});
				prodResList.add(ProductResponseDto.builder().title(prod.getTitle())
						.description(prod.getDescription()).price(prod.getPrice())
						.username(prod.getUser().getUsername())
						.images(al).build());
			});
			return prodResList;
		}
		throw new RuntimeException("No products found for category: ");
	}

	@Override
	public List<ProductResponseDto> searchProduct(String search) {
		List<ProductResponseDto> prodResList = new LinkedList<ProductResponseDto>();
		List<Product> products = pr.getSearchResult(search.toLowerCase());
		
		if (products != null) {
			products.stream().forEach(prod ->{
				List<String> al = new ArrayList<String>();
				prod.getProductImg().stream().forEach(img ->{
					al.add("http://localhost:8080/images/"+prod.getProductCategory().name()+"/"+img.getImgName());
				});
				prodResList.add(ProductResponseDto.builder().title(prod.getTitle())
						.description(prod.getDescription()).price(prod.getPrice())
						.username(prod.getUser().getUsername())
						.images(al).build());
			});
			return prodResList;
		}
		return prodResList;
	}

}
