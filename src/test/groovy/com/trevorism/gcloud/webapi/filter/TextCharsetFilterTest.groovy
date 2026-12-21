package com.trevorism.gcloud.webapi.filter

import io.micronaut.http.HttpHeaders
import io.micronaut.http.HttpRequest
import io.micronaut.http.HttpResponse
import io.micronaut.http.MediaType
import org.junit.jupiter.api.Test

class TextCharsetFilterTest {

    private final TextCharsetFilter filter = new TextCharsetFilter()

    private String contentTypeAfterFilter(String path, def response) {
        filter.declareUtf8(HttpRequest.GET(path), response)
        return response.headers.get(HttpHeaders.CONTENT_TYPE)
    }

    @Test
    void testMarkdownCopiesAreServedAsUtf8Markdown() {
        assert contentTypeAfterFilter("/docs/architecture.md", HttpResponse.ok().contentType(MediaType.TEXT_PLAIN)) ==
                "text/markdown; charset=utf-8"
    }

    @Test
    void testTextFilesAreServedAsUtf8Text() {
        assert contentTypeAfterFilter("/llms.txt", HttpResponse.ok().contentType(MediaType.TEXT_PLAIN)) ==
                "text/plain; charset=utf-8"
    }

    @Test
    void testOtherResponsesKeepTheirContentType() {
        assert contentTypeAfterFilter("/sitemap.xml", HttpResponse.ok().contentType(MediaType.APPLICATION_XML)) ==
                MediaType.APPLICATION_XML
        assert contentTypeAfterFilter("/docs/nope.md", HttpResponse.notFound()) == null
    }
}
