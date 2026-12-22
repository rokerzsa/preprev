package library;

import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.*;
import org.springframework.mock.web.MockServletContext;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.context.support.AnnotationConfigWebApplicationContext;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import static library.OrderApiTest.*;
import static org.mockito.Mockito.*;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.*;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.test.web.servlet.setup.MockMvcBuilders.webAppContextSetup;

class SecuredOrdersTest {
    @Configuration(proxyBeanMethods=false)
    @EnableWebMvc @EnableWebSecurity
    @Import({OrderErrors.class, Controller.class})
    static class Config {
        @Bean Service service() { return mock(Service.class); }
        @Bean SecurityFilterChain chain(HttpSecurity http) throws Exception {
            return http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).build();
        }
    }
    @Test void securityBeforeValidation() throws Exception {
        try (var ctx = new AnnotationConfigWebApplicationContext()) {
            ctx.setServletContext(new MockServletContext());
            ctx.register(Config.class);
            ctx.refresh();
            var mvc = webAppContextSetup(ctx).apply(springSecurity()).build();
            var service = ctx.getBean(Service.class);
            String valid = "{\"reference\":\"A\",\"items\":[{\"quantity\":1}]}";
            String invalid = valid.replace("1", "0");
            mvc.perform(post("/orders").with(user("alice")).contentType(APPLICATION_JSON).content(valid))
                .andExpect(status().isForbidden());
            mvc.perform(post("/orders").with(user("alice")).with(csrf())
                    .contentType(APPLICATION_JSON).content(invalid))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("INVALID_ORDER"));
            verifyNoInteractions(service);
            when(service.create(any())).thenReturn(new OrderView("A"));
            mvc.perform(post("/orders").with(user("alice")).with(csrf())
                    .contentType(APPLICATION_JSON).content(valid))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.reference").value("A"));
            verify(service).create(new CreateOrder("A", List.of(new Item(1))));
        }
    }
}
