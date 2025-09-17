package com.reboxed.repository.product;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.reboxed.entity.Product;
import com.reboxed.entity.ProductCategory;

@Repository
public interface ProductRepo extends JpaRepository<Product, Long> {

	@Query("SELECT prod FROM Product prod where prod.productCategory=:category AND prod.isSold=false")
	public List<Product> getProductOnCategory(@Param("category") ProductCategory category);

	@Query("SELECT prod FROM Product prod WHERE LOWER(prod.title) like CONCAT('%', :search, '%') OR LOWER(prod.productCategory) like CONCAT('%', :search, '%')")
	public List<Product> getSearchResult(@Param("search") String search);

}
