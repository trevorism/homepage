package com.trevorism.gcloud.webapi.filter

import io.micronaut.http.HttpHeaders
import io.micronaut.http.HttpRequest
import io.micronaut.http.MutableHttpResponse
import io.micronaut.http.annotation.ResponseFilter
import io.micronaut.http.annotation.ServerFilter

@ServerFilter("/**")
class TextCharsetFilter {

    static final Map<String, String> UTF8_TYPES_BY_EXTENSION = [
            ".md" : "text/markdown; charset=utf-8",
            ".txt": "text/plain; charset=utf-8"
    ]

    @ResponseFilter
    void declareUtf8(HttpRequest<?> request, MutableHttpResponse<?> response) {
        String contentType = UTF8_TYPES_BY_EXTENSION.find { request.path.endsWith(it.key) }?.value
        if (contentType && response.status.code == 200) {
            response.headers.set(HttpHeaders.CONTENT_TYPE, contentType)
        }
    }
}
