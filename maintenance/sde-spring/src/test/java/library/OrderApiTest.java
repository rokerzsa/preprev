package library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.*;
import org.junit.jupiter.api.Test;
import org.springframework.http.*;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.junit.jupiter.api.Assertions.*;

class OrderApiTest {
    static class DuplicateReference extends RuntimeException {}
    record OrderView(String reference) {}
    static class Service {
        int calls;
        Set<String> refs = new HashSet<>();
        OrderView create(CreateOrder body) {
            calls++;
            if (!refs.add(body.reference())) throw new DuplicateReference();
            return new OrderView(body.reference());
        }
    }
    @RestController
    static class Controller {
        final Service service;
        Controller(Service service) { this.service = service; }
        @PostMapping(path="/orders", consumes="application/json", produces="application/json")
    @ResponseStatus(HttpStatus.CREATED)
    OrderView create(@Valid @RequestBody CreateOrder body) {
        return service.create(body);
    }
    }
    record Item(@Positive int quantity) {}
    record CreateOrder(@NotBlank String reference,
                       @NotEmpty List<@NotNull @Valid Item> items) {}
    
    @RestControllerAdvice
    static class OrderErrors {
        record Failure(int status, String code) {}
        @ExceptionHandler(HttpMessageNotReadableException.class)
        @ResponseStatus(HttpStatus.BAD_REQUEST)
        Failure malformed() { return new Failure(400, "INVALID_JSON"); }
    
        @ExceptionHandler(MethodArgumentNotValidException.class)
        @ResponseStatus(HttpStatus.BAD_REQUEST)
        Failure invalid() { return new Failure(400, "INVALID_ORDER"); }
    
        @ExceptionHandler(DuplicateReference.class)
        @ResponseStatus(HttpStatus.CONFLICT)
        Failure duplicate() { return new Failure(409, "REFERENCE_EXISTS"); }
    }
    @Test void contracts() throws Exception {
        var controller = new Controller(new Service());
        var mvc = MockMvcBuilders.standaloneSetup(controller).setControllerAdvice(new OrderErrors()).build();
        String valid = "{\"reference\":\"A\",\"items\":[{\"quantity\":1}]}";
        mvc.perform(post("/orders").contentType(MediaType.TEXT_PLAIN).accept(MediaType.APPLICATION_JSON).content(valid))
            .andExpect(status().isUnsupportedMediaType());
        mvc.perform(post("/orders").contentType(MediaType.APPLICATION_JSON).accept(MediaType.APPLICATION_XML).content(valid))
            .andExpect(status().isNotAcceptable());
        assertEquals(0, controller.service.calls);
        mvc.perform(post("/orders").contentType(MediaType.APPLICATION_JSON).content("{"))
            .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("INVALID_JSON"));
        mvc.perform(post("/orders").contentType(MediaType.APPLICATION_JSON).content(valid.replace("1","0")))
            .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("INVALID_ORDER"));
        assertEquals(0, controller.service.calls);
        mvc.perform(post("/orders").contentType(MediaType.APPLICATION_JSON).content(valid))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.reference").value("A"));
        mvc.perform(post("/orders").contentType(MediaType.APPLICATION_JSON).content(valid))
            .andExpect(status().isConflict()).andExpect(jsonPath("$.code").value("REFERENCE_EXISTS"));
        assertEquals(1, controller.service.refs.size());
    }
}
