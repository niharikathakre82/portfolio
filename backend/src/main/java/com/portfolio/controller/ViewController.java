package com.portfolio.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class ViewController {

    /**
     * Forwards clean public portfolio URLs (e.g. /portfolio/kapil-chilhate)
     * directly to the public portfolio HTML showcase page.
     */
    @GetMapping("/portfolio/{slug:[a-zA-Z0-9_-]+}")
    public String forwardToPortfolio(@PathVariable String slug) {
        return "forward:/portfolio.html";
    }
}
