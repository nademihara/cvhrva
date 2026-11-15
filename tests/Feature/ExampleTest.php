<?php

namespace Tests\Feature;

use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * Test the home page returns 200 and expected content.
     */
    public function test_the_home_page_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Nameless page:');
        $response->assertSee('Recall');
    }

    /**
     * Test the about page returns 200 and expected content.
     */
    public function test_the_about_page_returns_a_successful_response(): void
    {
        $response = $this->get('/about');

        $response->assertStatus(200);
        $response->assertSee('Another place');
        $response->assertSee('Love');
    }
}
