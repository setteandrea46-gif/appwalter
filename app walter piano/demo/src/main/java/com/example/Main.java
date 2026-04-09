package com.example;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.Executors;

public class Main {
    private static final int DEFAULT_PORT = 8080;
    private static final Map<String, String> CONTENT_TYPES = new HashMap<>();

    static {
        CONTENT_TYPES.put(".html", "text/html; charset=UTF-8");
        CONTENT_TYPES.put(".css", "text/css; charset=UTF-8");
        CONTENT_TYPES.put(".js", "application/javascript; charset=UTF-8");
        CONTENT_TYPES.put(".json", "application/json; charset=UTF-8");
        CONTENT_TYPES.put(".svg", "image/svg+xml");
        CONTENT_TYPES.put(".png", "image/png");
        CONTENT_TYPES.put(".jpg", "image/jpeg");
        CONTENT_TYPES.put(".ico", "image/x-icon");
    }

    public static void main(String[] args) throws IOException {
        int port = resolvePort(args);
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.createContext("/", Main::handleRequest);
        server.setExecutor(Executors.newFixedThreadPool(4));
        server.start();

        System.out.println("Walter Piano Planner disponibile su http://localhost:" + port);
        System.out.println("Premi Ctrl+C per fermare il server.");
    }

    private static int resolvePort(String[] args) {
        if (args.length > 0) {
            return Integer.parseInt(args[0]);
        }

        String envPort = System.getenv("PORT");
        if (envPort != null && !envPort.isBlank()) {
            return Integer.parseInt(envPort);
        }

        return DEFAULT_PORT;
    }

    private static void handleRequest(HttpExchange exchange) throws IOException {
        if (!"GET".equalsIgnoreCase(exchange.getRequestMethod())) {
            sendText(exchange, 405, "Metodo non supportato");
            return;
        }

        String resourcePath = normalizePath(exchange.getRequestURI());
        try (InputStream resourceStream = Main.class.getResourceAsStream(resourcePath)) {
            if (resourceStream == null) {
                sendText(exchange, 404, "Risorsa non trovata");
                return;
            }

            byte[] body = resourceStream.readAllBytes();
            exchange.getResponseHeaders().set("Content-Type", contentTypeFor(resourcePath));
            exchange.sendResponseHeaders(200, body.length);
            try (OutputStream outputStream = exchange.getResponseBody()) {
                outputStream.write(body);
            }
        }
    }

    private static String normalizePath(URI requestUri) {
        String path = requestUri.getPath();
        if (path == null || path.equals("/") || path.isBlank()) {
            return "/static/index.html";
        }

        String normalized = path.startsWith("/") ? path : "/" + path;
        if (normalized.equals("/index.html")) {
            return "/static/index.html";
        }
        return "/static" + normalized;
    }

    private static String contentTypeFor(String resourcePath) {
        return CONTENT_TYPES.entrySet()
            .stream()
            .filter(entry -> resourcePath.endsWith(entry.getKey()))
            .map(Map.Entry::getValue)
            .findFirst()
            .orElse("application/octet-stream");
    }

    private static void sendText(HttpExchange exchange, int statusCode, String message) throws IOException {
        byte[] body = message.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=UTF-8");
        exchange.sendResponseHeaders(statusCode, body.length);
        try (OutputStream outputStream = exchange.getResponseBody()) {
            outputStream.write(body);
        }
    }
}
