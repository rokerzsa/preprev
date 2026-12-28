package library.checkout;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class CheckoutApplication {
    private final CheckoutService checkout;

    CheckoutApplication(CheckoutService checkout) {
        this.checkout = checkout;
    }

    public static void main(String[] args) {
        SpringApplication.run(CheckoutApplication.class, args);
    }

    @Bean
    CommandLineRunner recoverCheckoutWorker() {
        return args -> checkout.start();
    }

    @PostMapping("/orders")
    ResponseEntity<CheckoutService.Order> create(
            @RequestHeader("Idempotency-Key") String key, @RequestBody OrderRequest request) {
        var result = checkout.accept(key, request.sku(), Boolean.TRUE.equals(request.loseReceipt()));
        var response = result.replay() ? ResponseEntity.ok() : ResponseEntity.accepted();
        return response.header("Location", "/orders/" + result.order().id()).body(result.order());
    }

    @GetMapping("/orders/{id}")
    CheckoutService.Order status(@PathVariable String id) {
        return checkout.status(id);
    }

    @GetMapping("/metrics")
    CheckoutService.Metrics metrics() {
        return checkout.metrics();
    }

    @GetMapping("/ready")
    ResponseEntity<Void> readiness() {
        return ResponseEntity.status(checkout.ready() ? HttpStatus.NO_CONTENT : HttpStatus.SERVICE_UNAVAILABLE)
                .build();
    }

    record OrderRequest(String sku, Boolean loseReceipt) {}
}
