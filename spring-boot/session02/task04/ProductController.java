
package com.shopdesk.hardwareshop.controller;

import java.util.ArrayList;
import java.util.List;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.HttpStatus;
import com.shopdesk.hardwareshop.model.Product;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private List<Product> products = new ArrayList<>();
    private long nextId = 6;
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

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable long id) {

    for (Product product : products) {

        if (product.getId() == id) {
            return ResponseEntity.ok(product);
        }
    }
           return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Product> addProduct(@RequestBody Product product) {

    Product newProduct = new Product(
        nextId++,
        product.getProductName(),
        product.getCategory(),
        product.getQuantity(),
        product.getUnitPrice()
    );

    products.add(newProduct);

    return ResponseEntity.status(HttpStatus.CREATED).body(newProduct);
}

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable long id, @RequestBody Product updatedProduct) {

     for (Product product : products) {
         if (product.getId() == id) {
             product.setProductName(updatedProduct.getProductName());
             product.setCategory(updatedProduct.getCategory());
             product.setQuantity(updatedProduct.getQuantity());
             product.setUnitPrice(updatedProduct.getUnitPrice());

             return ResponseEntity.ok(product);
         }
     }
     return ResponseEntity.notFound().build();
 }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct( @PathVariable long id) {

        for (int i = 0; i < products.size(); i++) {
            if (products.get(i).getId() == id) {
                products.remove(i);
                return ResponseEntity.noContent().build();
            }
        }
        return ResponseEntity.notFound().build();
    }
}
