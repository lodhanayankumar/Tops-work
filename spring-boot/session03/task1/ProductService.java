package com.shopdesk.hardwareshop.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.shopdesk.hardwareshop.model.Product;
import com.shopdesk.hardwareshop.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

//get all products
    public List<Product> getAllProducts() {

        List<Product> products = new ArrayList<>();
        productRepository.findAll().forEach(products::add);
        return products;
    }

//get product by id
    public Optional<Product> getProductById(long id) {
        return productRepository.findById(id);
    }

//add product
    public Product addProduct(Product product) {

        product.setId(0);

        return productRepository.save(product);
    }

// update product
    public Optional<Product> updateProduct(long id, Product product) {

        Optional<Product> existing = productRepository.findById(id);

        if (existing.isEmpty()) {
            return Optional.empty();
        }

        product.setId(id);

        return Optional.of(productRepository.save(product));
    }

//delete product
    public boolean deleteProduct(long id) {

        if (!productRepository.existsById(id)) {
            return false;
        }
        productRepository.deleteById(id);
        return true;
    }

    public Product sellProduct(long id, int quantity) {

        if (quantity <= 0) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "quantity must be greater than zero");
        }

        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,"Product not found"));

        if (quantity > product.getQuantity()) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,"insufficient stock");
        }

        product.setQuantity(product.getQuantity() - quantity);

        return productRepository.save(product);
    }
}
