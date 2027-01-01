
package com.shopdesk.hardwareshop.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shopdesk.hardwareshop.model.Product;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private List<Product> products = new ArrayList<>();

    public ProductController() {
        products.add(new Product(1, "Hammer", "Tools", 20, 250));
        products.add(new Product(2, "Screwdriver", "Tools", 30, 150));
        products.add(new Product(3, "Drill Machine", "Electronics", 10, 2500));
        products.add(new Product(4, "Paint Brush", "Painting", 25, 100));
        products.add(new Product(5, "Cement Bag", "Building Material", 50, 400));
    }

    @GetMapping
    public List<Product> getAllProducts() {

        return products;
    }
}
