Feature: Pages crawlers can read
  In order to be found through search and shared links, every page must be readable without JavaScript

  Scenario: A crawler reads the home page
    Given the application is alive
    When a crawler requests "/"
    Then the response status is 200
    And the page has a heading readable without JavaScript
    And the page is canonical at "https://www.trevorism.com/"
    And the page describes itself with structured data

  Scenario: A crawler reads the architecture
    Given the application is alive
    When a crawler requests "/docs/architecture"
    Then the response status is 200
    And the page has a heading readable without JavaScript
    And the page is canonical at "https://www.trevorism.com/docs/architecture"

  Scenario: A crawler reads the docs overview
    Given the application is alive
    When a crawler requests "/docs"
    Then the response status is 200
    And the page has a heading readable without JavaScript
    And the page is canonical at "https://www.trevorism.com/docs"

  Scenario: A crawler reads a task page
    Given the application is alive
    When a crawler requests "/docs/auth"
    Then the response status is 200
    And the page has a heading readable without JavaScript
    And the page is canonical at "https://www.trevorism.com/docs/auth"
    And the page describes itself with structured data

  Scenario: Unknown pages are not found
    Given the application is alive
    When a crawler requests "/no-such-page"
    Then the response status is 404

  Scenario: App pages load but stay out of the index
    Given the application is alive
    When a crawler requests "/change/some-tenant-guid"
    Then the response status is 200
    And the page is not indexed

  Scenario: The header bar is laid out before JavaScript runs
    Given the application is alive
    When a crawler requests "/"
    Then the page's stylesheet carries the header bar's styles

  Scenario: Visitors can ask for work
    Given the application is alive
    When a crawler requests "/work-with-us"
    Then the response status is 200
    And the page has a heading readable without JavaScript

  Scenario Outline: Retired pages point to the pages that replaced them
    Given the application is alive
    When a crawler requests "<retired>" without following redirects
    Then the response status is 301
    And it redirects to "<replacement>"

    Examples:
      | retired       | replacement   |
      | /work-with-me | /work-with-us |
      | /contact      | /work-with-us |
      | /assessment   | /work-with-us |
      | /services     | /pricing      |
      | /no-lock-in   | /docs         |
      | /ai           | /docs         |

  Scenario: A work request without a valid email is refused
    Given the application is alive
    When an assessment request without a valid email is submitted
    Then the response status is 400

  Scenario: The sitemap lists the pages
    Given the application is alive
    When a crawler requests "/sitemap.xml"
    Then the response status is 200
    And the page contains "<loc>https://www.trevorism.com/docs</loc>"
    And the page contains "<loc>https://www.trevorism.com/docs/quickstart</loc>"
    And the page contains "<loc>https://www.trevorism.com/docs/architecture</loc>"
    And the page contains "<loc>https://www.trevorism.com/pricing</loc>"
    And the page contains "<loc>https://www.trevorism.com/work-with-us</loc>"
    And the page does not contain "<loc>https://www.trevorism.com/ai</loc>"

  Scenario: AI assistants find the docs through llms.txt
    Given the application is alive
    When a crawler requests "/llms.txt"
    Then the response status is 200
    And the page contains "https://www.trevorism.com/docs/auth.md"

  Scenario: A docs page has a Markdown copy
    Given the application is alive
    When a crawler requests "/docs/auth.md"
    Then the response status is 200
    And the response is UTF-8 Markdown

  Scenario: The docs search index is published
    Given the application is alive
    When a crawler requests "/pagefind/pagefind.js"
    Then the response status is 200
